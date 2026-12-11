import { parseAbi, type Address } from "viem";

/** tUSD8 on Aevum testnet: a USDC-style token (FiatTokenV2) with 6 decimals, EIP-2612 and EIP-3009. */
export const TUSD8_ADDRESS: Address = "0x456569838f1d43009A91ebA4263147Afd7233483";
export const TUSD8_DECIMALS = 6;

/** EIP-712 domain of tUSD8. MockUSD8 (local) uses the same name and version. */
export function tusd8Domain(chainId: number, verifyingContract: Address) {
  return { name: "tUSD8", version: "2", chainId, verifyingContract } as const;
}

export const erc20Abi = parseAbi([
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function balanceOf(address) view returns (uint256)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "event Transfer(address indexed from, address indexed to, uint256 value)",
]);

export const eip3009Abi = parseAbi([
  "function authorizationState(address authorizer, bytes32 nonce) view returns (bool)",
  "function transferWithAuthorization(address from, address to, uint256 value, uint256 validAfter, uint256 validBefore, bytes32 nonce, uint8 v, bytes32 r, bytes32 s)",
  "function receiveWithAuthorization(address from, address to, uint256 value, uint256 validAfter, uint256 validBefore, bytes32 nonce, uint8 v, bytes32 r, bytes32 s)",
]);

/** ABI of contracts/src/SplitFund.sol — all-or-nothing tUSD8 crowdfunding escrow. */
export const splitfundAbi = parseAbi([
  "function token() view returns (address)",
  "function campaignCount() view returns (uint256)",
  "function campaigns(uint256) view returns (address creator, address beneficiary, uint256 goal, uint256 deadline, uint256 totalPledged, address matchingAgent, uint256 matchCap, uint256 matchedTotal, bool settled, bool goalMet, bool withdrawn)",
  "function pledges(uint256 campaignId, address pledger) view returns (uint256)",
  "function createCampaign(address beneficiary, uint256 goal, uint256 durationSeconds, address matchingAgent, uint256 matchCap) returns (uint256 campaignId)",
  "function pledge(uint256 campaignId, uint256 amount)",
  "function pledgeMatch(uint256 campaignId, uint256 amount)",
  "function settle(uint256 campaignId)",
  "function withdraw(uint256 campaignId)",
  "function refund(uint256 campaignId)",
  "event CampaignCreated(uint256 indexed campaignId, address indexed creator, address indexed beneficiary, uint256 goal, uint256 deadline, address matchingAgent, uint256 matchCap)",
  "event Pledged(uint256 indexed campaignId, address indexed pledger, uint256 amount, uint256 totalPledged)",
  "event MatchPledged(uint256 indexed campaignId, address indexed agent, uint256 amount, uint256 matchedTotal, uint256 totalPledged)",
  "event Settled(uint256 indexed campaignId, bool goalMet, uint256 totalPledged)",
  "event Withdrawn(uint256 indexed campaignId, address indexed beneficiary, uint256 amount)",
  "event Refunded(uint256 indexed campaignId, address indexed pledger, uint256 amount)",
  "error ZeroAddress()",
  "error ZeroAmount()",
  "error ZeroGoal()",
  "error ZeroDuration()",
  "error UnknownCampaign()",
  "error CampaignEnded()",
  "error CampaignNotEnded()",
  "error AlreadySettled()",
  "error NotSettled()",
  "error GoalNotMet()",
  "error GoalMetNoRefund()",
  "error NotBeneficiary()",
  "error NotMatchingAgent()",
  "error MatchCapExceeded()",
  "error AlreadyWithdrawn()",
  "error NothingToRefund()",
]);

/** ABI of contracts/src/Checkout.sol. */
export const checkoutAbi = parseAbi([
  "function token() view returns (address)",
  "function merchant() view returns (address)",
  "function pay(bytes32 orderId, uint256 amount)",
  "function payWithAuthorization(bytes32 orderId, address from, uint256 amount, uint256 validAfter, uint256 validBefore, uint8 v, bytes32 r, bytes32 s)",
  "function authorizationNonce(bytes32 orderId) view returns (bytes32)",
  "function isPaid(bytes32 orderId) view returns (bool)",
  "function paymentOf(bytes32 orderId) view returns ((address payer, uint64 paidAt, uint256 amount))",
  "event Paid(bytes32 indexed orderId, address indexed payer, uint256 amount)",
  "error AlreadyPaid(bytes32 orderId)",
  "error ZeroAmount()",
  "error ZeroAddress()",
]);
