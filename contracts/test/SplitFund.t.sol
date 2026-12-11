// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {SplitFund} from "../src/SplitFund.sol";
import {MockUSD8} from "../src/mocks/MockUSD8.sol";

contract SplitFundTest is Test {
    MockUSD8 internal token;
    SplitFund internal fund;

    address internal creator = makeAddr("creator");
    address internal beneficiary = makeAddr("beneficiary");
    address internal alice = makeAddr("alice");
    address internal bob = makeAddr("bob");
    address internal agent = makeAddr("agent");
    address internal stranger = makeAddr("stranger");

    uint256 internal constant START_BALANCE = 1_000e6; // 1,000 tUSD8 (6 decimals)

    event Pledged(uint256 indexed campaignId, address indexed pledger, uint256 amount, uint256 totalPledged);
    event Settled(uint256 indexed campaignId, bool goalMet, uint256 totalPledged);

    function setUp() public {
        token = new MockUSD8();
        fund = new SplitFund(address(token));
        for (uint256 i = 0; i < 3; i++) {
            address who = [alice, bob, agent][i];
            token.mint(who, START_BALANCE);
            vm.prank(who);
            token.approve(address(fund), type(uint256).max);
        }
    }

    function _create(uint256 goal, uint256 duration, address agent_, uint256 cap) internal returns (uint256 id) {
        vm.prank(creator);
        id = fund.createCampaign(beneficiary, goal, duration, agent_, cap);
    }

    // ---------- creation ----------

    function test_createCampaign_storesTerms() public {
        uint256 id = _create(100e6, 1 days, agent, 30e6);
        assertEq(id, 0);
        assertEq(fund.campaignCount(), 1);
        (
            address creator_,
            address beneficiary_,
            uint256 goal_,
            uint256 deadline_,
            uint256 total_,
            address agent_,
            uint256 cap_,
            uint256 matched_,
            bool settled_,
            bool goalMet_,
            bool withdrawn_
        ) = fund.campaigns(id);
        assertEq(creator_, creator);
        assertEq(beneficiary_, beneficiary);
        assertEq(goal_, 100e6);
        assertEq(deadline_, block.timestamp + 1 days);
        assertEq(total_, 0);
        assertEq(agent_, agent);
        assertEq(cap_, 30e6);
        assertEq(matched_, 0);
        assertFalse(settled_);
        assertFalse(goalMet_);
        assertFalse(withdrawn_);
    }

    function test_createCampaign_revertsOnBadTerms() public {
        vm.startPrank(creator);
        vm.expectRevert(SplitFund.ZeroGoal.selector);
        fund.createCampaign(beneficiary, 0, 1 days, address(0), 0);
        vm.expectRevert(SplitFund.ZeroDuration.selector);
        fund.createCampaign(beneficiary, 100e6, 0, address(0), 0);
        vm.expectRevert(SplitFund.ZeroAddress.selector);
        fund.createCampaign(address(0), 100e6, 1 days, address(0), 0);
        vm.stopPrank();
    }

    // ---------- pledging ----------

    function test_pledge_movesFundsAndTracks() public {
        uint256 id = _create(100e6, 1 days, address(0), 0);

        vm.expectEmit(true, true, false, true);
        emit Pledged(id, alice, 40e6, 40e6);
        vm.prank(alice);
        fund.pledge(id, 40e6);

        vm.prank(bob);
        fund.pledge(id, 25e6);

        assertEq(token.balanceOf(address(fund)), 65e6);
        assertEq(token.balanceOf(alice), START_BALANCE - 40e6);
        assertEq(fund.pledges(id, alice), 40e6);
        assertEq(fund.pledges(id, bob), 25e6);
        (,,,, uint256 total,,,,,,) = fund.campaigns(id);
        assertEq(total, 65e6);
    }

    function test_pledge_revertsZeroAmountAndUnknownCampaign() public {
        uint256 id = _create(100e6, 1 days, address(0), 0);
        vm.prank(alice);
        vm.expectRevert(SplitFund.ZeroAmount.selector);
        fund.pledge(id, 0);

        vm.prank(alice);
        vm.expectRevert(SplitFund.UnknownCampaign.selector);
        fund.pledge(99, 1e6);
    }

    function test_pledge_revertsAfterDeadline() public {
        uint256 id = _create(100e6, 1 days, address(0), 0);
        vm.warp(block.timestamp + 1 days); // exactly at deadline: pledging is closed
        vm.prank(alice);
        vm.expectRevert(SplitFund.CampaignEnded.selector);
        fund.pledge(id, 10e6);
    }

    // ---------- matching agent ----------

    function test_matchPledge_addsAndCountsTowardGoal() public {
        uint256 id = _create(100e6, 1 days, agent, 30e6);
        vm.prank(alice);
        fund.pledge(id, 80e6);
        vm.prank(agent);
        fund.pledgeMatch(id, 20e6);

        (,,,, uint256 total,,, uint256 matched,,,) = fund.campaigns(id);
        assertEq(total, 100e6);
        assertEq(matched, 20e6);
        // The match is the agent's own pledge: refundable to the agent on a miss.
        assertEq(fund.pledges(id, agent), 20e6);
        assertEq(token.balanceOf(address(fund)), 100e6);
    }

    function test_matchPledge_capIsEnforced() public {
        uint256 id = _create(100e6, 1 days, agent, 30e6);
        vm.startPrank(agent);
        fund.pledgeMatch(id, 20e6);
        vm.expectRevert(SplitFund.MatchCapExceeded.selector);
        fund.pledgeMatch(id, 10e6 + 1);
        fund.pledgeMatch(id, 10e6); // exactly up to the cap is fine
        vm.expectRevert(SplitFund.MatchCapExceeded.selector);
        fund.pledgeMatch(id, 1);
        vm.stopPrank();
    }

    function test_matchPledge_onlyAuthorisedAgent() public {
        uint256 id = _create(100e6, 1 days, agent, 30e6);
        vm.prank(alice);
        vm.expectRevert(SplitFund.NotMatchingAgent.selector);
        fund.pledgeMatch(id, 10e6);
    }

    // ---------- settle ----------

    function test_settle_revertsBeforeDeadlineAndTwice() public {
        uint256 id = _create(100e6, 1 days, address(0), 0);
        vm.expectRevert(SplitFund.CampaignNotEnded.selector);
        fund.settle(id);

        vm.warp(block.timestamp + 1 days);
        fund.settle(id);
        vm.expectRevert(SplitFund.AlreadySettled.selector);
        fund.settle(id);
    }

    // ---------- success path ----------

    function test_goalMet_beneficiaryWithdrawsPot() public {
        uint256 id = _create(100e6, 1 days, agent, 30e6);
        vm.prank(alice);
        fund.pledge(id, 60e6);
        vm.prank(bob);
        fund.pledge(id, 25e6);
        vm.prank(agent);
        fund.pledgeMatch(id, 15e6); // match pushes the total to exactly the goal

        vm.warp(block.timestamp + 1 days);
        vm.expectEmit(true, false, false, true);
        emit Settled(id, true, 100e6);
        fund.settle(id);

        uint256 before = token.balanceOf(beneficiary);
        vm.prank(beneficiary);
        fund.withdraw(id);
        assertEq(token.balanceOf(beneficiary), before + 100e6);
        assertEq(token.balanceOf(address(fund)), 0);

        vm.prank(beneficiary);
        vm.expectRevert(SplitFund.AlreadyWithdrawn.selector);
        fund.withdraw(id);
    }

    function test_goalMet_pledgersCannotRefund() public {
        uint256 id = _create(100e6, 1 days, address(0), 0);
        vm.prank(alice);
        fund.pledge(id, 100e6);
        vm.warp(block.timestamp + 1 days);
        fund.settle(id);

        vm.prank(alice);
        vm.expectRevert(SplitFund.GoalMetNoRefund.selector);
        fund.refund(id);
    }

    function test_withdraw_onlyBeneficiaryAndAfterSettle() public {
        uint256 id = _create(100e6, 1 days, address(0), 0);
        vm.prank(alice);
        fund.pledge(id, 100e6);

        vm.prank(beneficiary);
        vm.expectRevert(SplitFund.NotSettled.selector);
        fund.withdraw(id);

        vm.warp(block.timestamp + 1 days);
        fund.settle(id);
        vm.prank(stranger);
        vm.expectRevert(SplitFund.NotBeneficiary.selector);
        fund.withdraw(id);
    }

    // ---------- missed-goal path ----------

    function test_goalMissed_everyoneRefundsExactly() public {
        uint256 id = _create(100e6, 1 days, agent, 30e6);
        vm.prank(alice);
        fund.pledge(id, 30e6);
        vm.prank(bob);
        fund.pledge(id, 20e6);
        vm.prank(agent);
        fund.pledgeMatch(id, 10e6);

        vm.warp(block.timestamp + 1 days);
        vm.expectEmit(true, false, false, true);
        emit Settled(id, false, 60e6);
        fund.settle(id);

        vm.prank(alice);
        fund.refund(id);
        vm.prank(bob);
        fund.refund(id);
        vm.prank(agent);
        fund.refund(id); // agent reclaims its match through the same path

        assertEq(token.balanceOf(alice), START_BALANCE);
        assertEq(token.balanceOf(bob), START_BALANCE);
        assertEq(token.balanceOf(agent), START_BALANCE);
        assertEq(token.balanceOf(address(fund)), 0);
    }

    function test_goalMissed_beneficiaryCannotWithdraw() public {
        uint256 id = _create(100e6, 1 days, address(0), 0);
        vm.prank(alice);
        fund.pledge(id, 10e6);
        vm.warp(block.timestamp + 1 days);
        fund.settle(id);

        vm.prank(beneficiary);
        vm.expectRevert(SplitFund.GoalNotMet.selector);
        fund.withdraw(id);
    }

    function test_doubleRefund_reverts() public {
        uint256 id = _create(100e6, 1 days, address(0), 0);
        vm.prank(alice);
        fund.pledge(id, 10e6);
        vm.warp(block.timestamp + 1 days);
        fund.settle(id);

        vm.startPrank(alice);
        fund.refund(id);
        vm.expectRevert(SplitFund.NothingToRefund.selector);
        fund.refund(id);
        vm.stopPrank();

        // A non-pledger has nothing to refund either.
        vm.prank(stranger);
        vm.expectRevert(SplitFund.NothingToRefund.selector);
        fund.refund(id);
    }

    function test_refund_revertsBeforeSettle() public {
        uint256 id = _create(100e6, 1 days, address(0), 0);
        vm.prank(alice);
        fund.pledge(id, 10e6);
        vm.warp(block.timestamp + 1 days); // deadline passed but not settled yet
        vm.prank(alice);
        vm.expectRevert(SplitFund.NotSettled.selector);
        fund.refund(id);
    }
}
