// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// @title SplitFund
/// @notice All-or-nothing crowdfunding escrow for a single ERC-20 (tUSD8 on Aevum testnet).
///         A creator opens a campaign with a beneficiary, a goal and a deadline. Anyone can
///         pledge; an authorised matching agent can add matching pledges from its own
///         balance, bounded by a per-campaign match cap fixed at creation. After the
///         deadline the campaign is settled exactly once: if pledges reached the goal the
///         beneficiary withdraws the whole pot, otherwise every pledger reclaims exactly
///         what they pledged. Nobody has to trust the creator with the funds.
contract SplitFund is ReentrancyGuard {
    using SafeERC20 for IERC20;

    /// @notice The token all campaigns are denominated in (tUSD8 on Aevum).
    IERC20 public immutable token;

    struct Campaign {
        address creator;
        address beneficiary;
        uint256 goal;
        uint256 deadline; // unix timestamp; pledges close at this time
        uint256 totalPledged;
        address matchingAgent; // may call pledgeMatch; address(0) = no agent
        uint256 matchCap; // max total the agent may add via pledgeMatch
        uint256 matchedTotal; // match added so far
        bool settled;
        bool goalMet; // meaningful only once settled
        bool withdrawn; // beneficiary has taken the pot
    }

    Campaign[] public campaigns;

    /// @notice campaignId => pledger => amount still held in escrow for that pledger.
    /// @dev Zeroed on refund. On success the pot is paid out in bulk by `withdraw`,
    ///      and `refund` is disabled, so entries are never double-spent.
    mapping(uint256 => mapping(address => uint256)) public pledges;

    event CampaignCreated(
        uint256 indexed campaignId,
        address indexed creator,
        address indexed beneficiary,
        uint256 goal,
        uint256 deadline,
        address matchingAgent,
        uint256 matchCap
    );
    event Pledged(uint256 indexed campaignId, address indexed pledger, uint256 amount, uint256 totalPledged);
    event MatchPledged(
        uint256 indexed campaignId, address indexed agent, uint256 amount, uint256 matchedTotal, uint256 totalPledged
    );
    event Settled(uint256 indexed campaignId, bool goalMet, uint256 totalPledged);
    event Withdrawn(uint256 indexed campaignId, address indexed beneficiary, uint256 amount);
    event Refunded(uint256 indexed campaignId, address indexed pledger, uint256 amount);

    error ZeroAddress();
    error ZeroAmount();
    error ZeroGoal();
    error ZeroDuration();
    error UnknownCampaign();
    error CampaignEnded();
    error CampaignNotEnded();
    error AlreadySettled();
    error NotSettled();
    error GoalNotMet();
    error GoalMetNoRefund();
    error NotBeneficiary();
    error NotMatchingAgent();
    error MatchCapExceeded();
    error AlreadyWithdrawn();
    error NothingToRefund();

    constructor(address token_) {
        if (token_ == address(0)) revert ZeroAddress();
        token = IERC20(token_);
    }

    /// @notice Open a new campaign. Returns its id.
    /// @param beneficiary Who receives the pot if the goal is met (may differ from creator).
    /// @param goal Target in token units (tUSD8 has 6 decimals).
    /// @param durationSeconds Pledging window from now.
    /// @param matchingAgent Optional agent allowed to add matching pledges (address(0) = none).
    /// @param matchCap Max total the agent may add across the whole campaign.
    function createCampaign(
        address beneficiary,
        uint256 goal,
        uint256 durationSeconds,
        address matchingAgent,
        uint256 matchCap
    ) external returns (uint256 campaignId) {
        if (beneficiary == address(0)) revert ZeroAddress();
        if (goal == 0) revert ZeroGoal();
        if (durationSeconds == 0) revert ZeroDuration();

        campaignId = campaigns.length;
        uint256 deadline = block.timestamp + durationSeconds;
        campaigns.push(
            Campaign({
                creator: msg.sender,
                beneficiary: beneficiary,
                goal: goal,
                deadline: deadline,
                totalPledged: 0,
                matchingAgent: matchingAgent,
                matchCap: matchCap,
                matchedTotal: 0,
                settled: false,
                goalMet: false,
                withdrawn: false
            })
        );
        emit CampaignCreated(campaignId, msg.sender, beneficiary, goal, deadline, matchingAgent, matchCap);
    }

    /// @notice Pledge `amount` of the token to a campaign. Requires a prior ERC-20 approval.
    function pledge(uint256 campaignId, uint256 amount) external nonReentrant {
        Campaign storage c = _campaign(campaignId);
        if (amount == 0) revert ZeroAmount();
        if (block.timestamp >= c.deadline) revert CampaignEnded();

        pledges[campaignId][msg.sender] += amount;
        c.totalPledged += amount;
        token.safeTransferFrom(msg.sender, address(this), amount);
        emit Pledged(campaignId, msg.sender, amount, c.totalPledged);
    }

    /// @notice Add a matching pledge from the authorised agent's own balance.
    /// @dev The match is recorded as a pledge by the agent itself, so on a missed goal the
    ///      agent reclaims it through the normal `refund` path. Cumulative matches can
    ///      never exceed the campaign's match cap.
    function pledgeMatch(uint256 campaignId, uint256 amount) external nonReentrant {
        Campaign storage c = _campaign(campaignId);
        if (msg.sender != c.matchingAgent) revert NotMatchingAgent();
        if (amount == 0) revert ZeroAmount();
        if (block.timestamp >= c.deadline) revert CampaignEnded();
        if (c.matchedTotal + amount > c.matchCap) revert MatchCapExceeded();

        c.matchedTotal += amount;
        pledges[campaignId][msg.sender] += amount;
        c.totalPledged += amount;
        token.safeTransferFrom(msg.sender, address(this), amount);
        emit MatchPledged(campaignId, msg.sender, amount, c.matchedTotal, c.totalPledged);
    }

    /// @notice Close a campaign after its deadline. Permissionless; runs exactly once.
    function settle(uint256 campaignId) external {
        Campaign storage c = _campaign(campaignId);
        if (block.timestamp < c.deadline) revert CampaignNotEnded();
        if (c.settled) revert AlreadySettled();

        c.settled = true;
        c.goalMet = c.totalPledged >= c.goal;
        emit Settled(campaignId, c.goalMet, c.totalPledged);
    }

    /// @notice Pay the whole pot to the beneficiary. Only after a successful settle.
    function withdraw(uint256 campaignId) external nonReentrant {
        Campaign storage c = _campaign(campaignId);
        if (msg.sender != c.beneficiary) revert NotBeneficiary();
        if (!c.settled) revert NotSettled();
        if (!c.goalMet) revert GoalNotMet();
        if (c.withdrawn) revert AlreadyWithdrawn();

        c.withdrawn = true;
        uint256 amount = c.totalPledged;
        token.safeTransfer(c.beneficiary, amount);
        emit Withdrawn(campaignId, c.beneficiary, amount);
    }

    /// @notice Reclaim your own pledge after a campaign settles below its goal.
    function refund(uint256 campaignId) external nonReentrant {
        Campaign storage c = _campaign(campaignId);
        if (!c.settled) revert NotSettled();
        if (c.goalMet) revert GoalMetNoRefund();

        uint256 amount = pledges[campaignId][msg.sender];
        if (amount == 0) revert NothingToRefund();
        pledges[campaignId][msg.sender] = 0;
        token.safeTransfer(msg.sender, amount);
        emit Refunded(campaignId, msg.sender, amount);
    }

    function campaignCount() external view returns (uint256) {
        return campaigns.length;
    }

    function _campaign(uint256 campaignId) internal view returns (Campaign storage c) {
        if (campaignId >= campaigns.length) revert UnknownCampaign();
        c = campaigns[campaignId];
    }
}
