/**
 * SplitFund matching agent.
 *
 * Watches one SplitFund campaign and automatically matches human pledges 1:1
 * with `pledgeMatch`, up to the campaign's on-chain match cap. The cap is
 * enforced by the contract itself — this script can never exceed it, and the
 * match is the agent's own pledge (refundable to the agent if the goal misses).
 *
 * Aevum has no WebSocket RPC, so the agent polls `Pledged` events in
 * ≤1,000-block chunks (the kit's `getLogsChunked`) and reconciles against the
 * campaign's on-chain totals before acting, which makes every pass idempotent:
 * re-running it never double-matches.
 *
 * Modes:
 *   dry-run (default)  prints what it WOULD pledge; needs no key, sends nothing.
 *   --live             actually sends pledgeMatch transactions.
 *   --once             a single pass, then exit (default: keep polling).
 *
 * Usage:
 *   pnpm --filter agent matcher                # dry-run, campaign from env
 *   pnpm --filter agent matcher -- --once      # one dry-run pass
 *   AGENT_PRIVATE_KEY=0x… pnpm --filter agent matcher -- --live --once
 *
 * The agent key is read from the AGENT_PRIVATE_KEY environment variable only.
 * It is never printed, logged or written to disk by this script. Use a
 * dedicated testnet wallet whose only power is its capped on-chain budget.
 */
import { readFileSync } from "node:fs";
import {
  createPublicClient,
  createWalletClient,
  formatUnits,
  getAbiItem,
  http,
  isAddress,
  type Address,
  type PublicClient,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { aevumTestnet, erc20Abi, getLogsChunked, splitfundAbi, txUrl } from "@aevum-kit/aevum";

// ---------------------------------------------------------------- config ---

const args = process.argv.slice(2);
const LIVE = args.includes("--live");
const ONCE = args.includes("--once");

function argValue(flag: string): string | undefined {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : undefined;
}

const rpcUrl = process.env.RPC_URL?.trim() || aevumTestnet.rpcUrls.default.http[0];
const pollSeconds = Number(process.env.POLL_SECONDS ?? "20");

function splitfundAddress(): Address {
  const fromEnv = process.env.SPLITFUND_ADDRESS?.trim();
  if (fromEnv) {
    if (!isAddress(fromEnv)) throw new Error(`SPLITFUND_ADDRESS is not an address: ${fromEnv}`);
    return fromEnv;
  }
  const deployments = JSON.parse(readFileSync(new URL("../deployments.json", import.meta.url), "utf8"));
  return deployments.splitfund.address as Address;
}

function startBlock(): bigint {
  if (process.env.FROM_BLOCK) return BigInt(process.env.FROM_BLOCK);
  try {
    const deployments = JSON.parse(readFileSync(new URL("../deployments.json", import.meta.url), "utf8"));
    return BigInt(deployments.splitfund.deployBlock);
  } catch {
    return 0n;
  }
}

const SPLITFUND = splitfundAddress();
const CAMPAIGN_ID = BigInt(argValue("--campaign") ?? process.env.CAMPAIGN_ID ?? "0");

// ---------------------------------------------------------------- clients --

const client: PublicClient = createPublicClient({ chain: aevumTestnet, transport: http(rpcUrl) });

const account = (() => {
  if (!LIVE) return undefined;
  const key = process.env.AGENT_PRIVATE_KEY?.trim();
  if (!key) {
    console.error("--live needs AGENT_PRIVATE_KEY in the environment (a dedicated testnet wallet).");
    process.exit(1);
  }
  return privateKeyToAccount((key.startsWith("0x") ? key : `0x${key}`) as `0x${string}`);
})();

const wallet = account
  ? createWalletClient({ account, chain: aevumTestnet, transport: http(rpcUrl) })
  : undefined;

// ---------------------------------------------------------------- helpers --

interface CampaignState {
  beneficiary: Address;
  goal: bigint;
  deadline: bigint;
  totalPledged: bigint;
  matchingAgent: Address;
  matchCap: bigint;
  matchedTotal: bigint;
  settled: boolean;
  goalMet: boolean;
  withdrawn: boolean;
}

async function readCampaign(): Promise<CampaignState> {
  const c = await client.readContract({
    address: SPLITFUND,
    abi: splitfundAbi,
    functionName: "campaigns",
    args: [CAMPAIGN_ID],
  });
  return {
    beneficiary: c[1],
    goal: c[2],
    deadline: c[3],
    totalPledged: c[4],
    matchingAgent: c[5],
    matchCap: c[6],
    matchedTotal: c[7],
    settled: c[8],
    goalMet: c[9],
    withdrawn: c[10],
  };
}

/** How much the agent still owes this campaign under 1:1 matching. */
function pendingMatch(s: CampaignState): bigint {
  const humanPledged = s.totalPledged - s.matchedTotal;
  const desired = humanPledged < s.matchCap ? humanPledged : s.matchCap;
  return desired > s.matchedTotal ? desired - s.matchedTotal : 0n;
}

let lastScanned = startBlock() - 1n; // last block already scanned for Pledged events

async function scanNewPledges(agent: Address, decimals: number): Promise<void> {
  const head = await client.getBlockNumber();
  if (head <= lastScanned) return;
  const logs = await getLogsChunked(client, {
    address: SPLITFUND,
    event: getAbiItem({ abi: splitfundAbi, name: "Pledged" }),
    args: { campaignId: CAMPAIGN_ID },
    fromBlock: lastScanned + 1n,
    toBlock: head,
  });
  for (const log of logs) {
    const pledger = log.args.pledger!;
    const amount = log.args.amount!;
    const tag = pledger.toLowerCase() === agent.toLowerCase() ? "agent (skipped)" : "human";
    console.log(
      `  Pledged event block ${log.blockNumber}: ${tag} ${pledger} pledged ${formatUnits(amount, decimals)} tUSD8 (tx ${log.transactionHash})`,
    );
  }
  lastScanned = head;
}

async function pass(token: Address, decimals: number): Promise<boolean> {
  const s = await readCampaign();
  const now = BigInt(Math.floor(Date.now() / 1000));
  console.log(
    `Campaign ${CAMPAIGN_ID}: raised ${formatUnits(s.totalPledged, decimals)} / ${formatUnits(s.goal, decimals)} tUSD8` +
      ` (agent matched ${formatUnits(s.matchedTotal, decimals)} of ${formatUnits(s.matchCap, decimals)} cap),` +
      ` settled=${s.settled}, deadline ${new Date(Number(s.deadline) * 1000).toISOString()}`,
  );

  if (s.settled) {
    console.log(`Campaign is settled (goalMet=${s.goalMet}). Nothing left to match.`);
    return false; // stop
  }
  await scanNewPledges(s.matchingAgent, decimals);

  const pending = pendingMatch(s);
  if (pending === 0n) {
    console.log("  No unmatched human pledges. Nothing to do.");
    return now < s.deadline;
  }

  console.log(
    `  Pending 1:1 match: ${formatUnits(pending, decimals)} tUSD8 (cap remaining ${formatUnits(s.matchCap - s.matchedTotal, decimals)}).`,
  );
  if (!LIVE || !wallet || !account) {
    console.log("  DRY-RUN: would call pledgeMatch now. Re-run with --live to send it.");
    return now < s.deadline;
  }
  if (account.address.toLowerCase() !== s.matchingAgent.toLowerCase()) {
    console.error(
      `  Configured key is ${account.address} but the campaign's matching agent is ${s.matchingAgent}. Refusing to send.`,
    );
    return false;
  }

  // Allowance: pledgeMatch pulls from the agent via transferFrom.
  const allowance = await client.readContract({
    address: token,
    abi: erc20Abi,
    functionName: "allowance",
    args: [account.address, SPLITFUND],
  });
  if (allowance < pending) {
    console.log(`  Approving ${formatUnits(pending, decimals)} tUSD8 for SplitFund…`);
    const approveHash = await wallet.writeContract({
      address: token,
      abi: erc20Abi,
      functionName: "approve",
      args: [SPLITFUND, pending],
      type: "legacy",
    });
    const r = await client.waitForTransactionReceipt({ hash: approveHash });
    console.log(`  approve ${r.status}: ${txUrl(approveHash)}`);
    if (r.status !== "success") return true;
  }

  const balance = await client.readContract({
    address: token,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [account.address],
  });
  if (balance < pending) {
    console.error(`  Agent balance ${formatUnits(balance, decimals)} tUSD8 is below the pending match. Skipping.`);
    return true;
  }

  await client.simulateContract({
    account: account.address,
    address: SPLITFUND,
    abi: splitfundAbi,
    functionName: "pledgeMatch",
    args: [CAMPAIGN_ID, pending],
  });
  const hash = await wallet.writeContract({
    address: SPLITFUND,
    abi: splitfundAbi,
    functionName: "pledgeMatch",
    args: [CAMPAIGN_ID, pending],
    type: "legacy",
  });
  const receipt = await client.waitForTransactionReceipt({ hash });
  console.log(`  pledgeMatch ${receipt.status}: ${txUrl(hash)}`);
  return now < s.deadline;
}

// ------------------------------------------------------------------- main --

const token = await client.readContract({ address: SPLITFUND, abi: splitfundAbi, functionName: "token" });
const decimals = await client.readContract({ address: token, abi: erc20Abi, functionName: "decimals" });

console.log(`SplitFund matching agent — campaign ${CAMPAIGN_ID} on ${aevumTestnet.name} (chain ${aevumTestnet.id})`);
console.log(`Contract ${SPLITFUND} · mode ${LIVE ? "LIVE" : "dry-run"}${ONCE ? " · single pass" : ` · polling every ${pollSeconds}s`}`);
if (account) console.log(`Agent wallet ${account.address}`);

for (;;) {
  const keepGoing = await pass(token, decimals);
  if (ONCE || !keepGoing) break;
  await new Promise((r) => setTimeout(r, pollSeconds * 1000));
}
console.log("Done.");
