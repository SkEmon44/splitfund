/**
 * One-off: settle campaign 0 (missed goal) and refund the project wallet.
 * Key comes from AGENT_PRIVATE_KEY env only; never printed or written.
 */
import { readFileSync } from "node:fs";
import {
  createPublicClient,
  createWalletClient,
  formatUnits,
  http,
  type Address,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { aevumTestnet, erc20Abi, splitfundAbi, txUrl } from "@aevum-kit/aevum";

const deployments = JSON.parse(
  readFileSync(new URL("../deployments.json", import.meta.url), "utf8"),
);
const SPLITFUND = deployments.splitfund.address as Address;
const WALLET = deployments.splitfund.deployer as Address;
const CAMPAIGN_ID = 0n;

const key = process.env.AGENT_PRIVATE_KEY?.trim();
if (!key) {
  console.error("AGENT_PRIVATE_KEY missing from environment");
  process.exit(1);
}
const account = privateKeyToAccount(
  (key.startsWith("0x") ? key : `0x${key}`) as `0x${string}`,
);
if (account.address.toLowerCase() !== WALLET.toLowerCase()) {
  console.error(`key address ${account.address} != project wallet ${WALLET}; refusing`);
  process.exit(1);
}

const client = createPublicClient({
  chain: aevumTestnet,
  transport: http(aevumTestnet.rpcUrls.default.http[0]),
});
const wallet = createWalletClient({
  account,
  chain: aevumTestnet,
  transport: http(aevumTestnet.rpcUrls.default.http[0]),
});

async function readState() {
  const c = await client.readContract({
    address: SPLITFUND,
    abi: splitfundAbi,
    functionName: "campaigns",
    args: [CAMPAIGN_ID],
  });
  const token = await client.readContract({
    address: SPLITFUND,
    abi: splitfundAbi,
    functionName: "token",
  });
  const decimals = await client.readContract({
    address: token,
    abi: erc20Abi,
    functionName: "decimals",
  });
  const escrow = await client.readContract({
    address: token,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [SPLITFUND],
  });
  const walletBal = await client.readContract({
    address: token,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [WALLET],
  });
  const block = await client.getBlock();
  return {
    goal: c[2],
    deadline: c[3],
    totalPledged: c[4],
    settled: c[8],
    goalMet: c[9],
    withdrawn: c[10],
    decimals,
    escrow,
    walletBal,
    blockTs: block.timestamp,
    blockNumber: block.number,
  };
}

function show(label: string, s: Awaited<ReturnType<typeof readState>>) {
  console.log(
    `${label}: goal=${formatUnits(s.goal, s.decimals)} totalPledged=${formatUnits(s.totalPledged, s.decimals)} ` +
      `deadline=${s.deadline} blockTs=${s.blockTs} settled=${s.settled} goalMet=${s.goalMet} withdrawn=${s.withdrawn} ` +
      `escrow=${formatUnits(s.escrow, s.decimals)} wallet=${formatUnits(s.walletBal, s.decimals)} block=${s.blockNumber}`,
  );
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

let state = await readState();
show("BEFORE", state);

let settleTx: string | null = null;
let refundTx: string | null = null;

if (!state.settled) {
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      const { request } = await client.simulateContract({
        account,
        address: SPLITFUND,
        abi: splitfundAbi,
        functionName: "settle",
        args: [CAMPAIGN_ID],
      });
      settleTx = await wallet.writeContract({ ...request, type: "legacy" });
      console.log(`settle tx: ${settleTx} ${txUrl(settleTx as `0x${string}`)}`);
      const receipt = await client.waitForTransactionReceipt({
        hash: settleTx as `0x${string}`,
      });
      console.log(`settle receipt status: ${receipt.status} block ${receipt.blockNumber}`);
      break;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.log(`settle attempt ${attempt} failed: ${msg.split("\n")[0]}`);
      if (attempt === 6) throw err;
      await sleep(60_000);
    }
  }
  state = await readState();
  show("AFTER SETTLE", state);
} else {
  console.log("already settled; skipping settle");
}

if (state.settled && !state.goalMet) {
  try {
    const { request } = await client.simulateContract({
      account,
      address: SPLITFUND,
      abi: splitfundAbi,
      functionName: "refund",
      args: [CAMPAIGN_ID],
    });
    refundTx = await wallet.writeContract({ ...request, type: "legacy" });
    console.log(`refund tx: ${refundTx} ${txUrl(refundTx as `0x${string}`)}`);
    const receipt = await client.waitForTransactionReceipt({
      hash: refundTx as `0x${string}`,
    });
    console.log(`refund receipt status: ${receipt.status} block ${receipt.blockNumber}`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.log(`refund failed: ${msg.split("\n").slice(0, 3).join(" | ")}`);
    throw err;
  }
} else {
  console.log(`no refund path: settled=${state.settled} goalMet=${state.goalMet}`);
}

state = await readState();
show("FINAL", state);
console.log(JSON.stringify({ settleTx, refundTx }));
