"use client";

import { addressUrl, erc20Abi, getLogsChunked, splitfundAbi, txUrl } from "@aevum-kit/aevum";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { formatUnits, getAbiItem, isAddress, parseUnits, type Address, type PublicClient } from "viem";
import { useAccount, useConfig, usePublicClient, useReadContract, useReadContracts } from "wagmi";
import { readContract, waitForTransactionReceipt, writeContract } from "wagmi/actions";
import { useToken } from "@/components/useToken";
import { explain } from "@/lib/errors";
import { useNetwork } from "@/lib/network";
import { short } from "@/lib/order";

const ZERO = "0x0000000000000000000000000000000000000000";

interface Campaign {
  creator: Address;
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

function asCampaign(raw: unknown): Campaign | undefined {
  if (!Array.isArray(raw)) return undefined;
  return {
    creator: raw[0] as Address,
    beneficiary: raw[1] as Address,
    goal: raw[2] as bigint,
    deadline: raw[3] as bigint,
    totalPledged: raw[4] as bigint,
    matchingAgent: raw[5] as Address,
    matchCap: raw[6] as bigint,
    matchedTotal: raw[7] as bigint,
    settled: raw[8] as boolean,
    goalMet: raw[9] as boolean,
    withdrawn: raw[10] as boolean,
  };
}

function timeLeft(deadline: bigint): string {
  const secs = Number(deadline) - Math.floor(Date.now() / 1000);
  if (secs <= 0) return "ended";
  const d = Math.floor(secs / 86400);
  const h = Math.floor((secs % 86400) / 3600);
  const m = Math.floor((secs % 3600) / 60);
  if (d > 0) return `${d}d ${h}h left`;
  if (h > 0) return `${h}h ${m}m left`;
  return `${m}m left`;
}

function statusOf(c: Campaign): { label: string; good: boolean } {
  if (c.settled) {
    if (c.goalMet) return { label: c.withdrawn ? "Settled · paid out" : "Settled · goal met", good: true };
    return { label: "Settled · goal missed — refunds open", good: false };
  }
  return Number(c.deadline) * 1000 > Date.now()
    ? { label: "Open", good: true }
    : { label: "Ended · awaiting settle", good: false };
}

export default function SplitFundPage() {
  const { net } = useNetwork();
  const appChain = net.chain;
  const splitfund = net.splitfund;
  const token = useToken();
  const { address, isConnected } = useAccount();
  const [selected, setSelected] = useState<number>(0);

  const count = useReadContract({
    address: splitfund,
    abi: splitfundAbi,
    functionName: "campaignCount",
    chainId: appChain.id,
    query: { enabled: Boolean(splitfund), refetchInterval: 15_000 },
  });
  const n = Number(count.data ?? 0n);

  const list = useReadContracts({
    contracts: Array.from({ length: n }, (_, i) => ({
      address: splitfund!,
      abi: splitfundAbi,
      functionName: "campaigns" as const,
      args: [BigInt(i)] as const,
      chainId: appChain.id,
    })),
    query: { enabled: Boolean(splitfund) && n > 0, refetchInterval: 15_000 },
  });
  const campaigns = (list.data ?? []).map((r) => asCampaign(r.result));

  return (
    <main className="shell">
      <div className="page-head">
        <div>
          <p className="eyebrow">SplitFund · Crowdfunding on Aevum</p>
          <h1>All-or-nothing crowdfunding, with an AI matching agent</h1>
          <p className="lede">
            Pledges are held in escrow by the contract — never by the creator. If the goal is reached by the
            deadline, the beneficiary withdraws the pot. If it is missed, every pledger reclaims exactly what
            they pledged. Campaigns can name a matching agent whose automatic 1:1 matches are capped on-chain.
          </p>
        </div>
        {splitfund && (
          <div className="score">
            <span className="score-num">{n}</span>
            <span className="fine">
              campaigns · contract{" "}
              <a href={addressUrl(splitfund)} target="_blank" rel="noreferrer">
                {short(splitfund)}
              </a>
            </span>
          </div>
        )}
      </div>

      {!splitfund ? (
        <div className="card empty">
          No SplitFund configured for {net.label}. Set <code>NEXT_PUBLIC_SPLITFUND_{net.key.toUpperCase()}</code>{" "}
          in <code>web/.env.local</code>.
        </div>
      ) : (
        <>
          <section className="stack" style={{ gap: 16 }}>
            {campaigns.length === 0 && <div className="card empty">No campaigns yet — create the first one below.</div>}
            {campaigns.map((c, i) =>
              c ? (
                <CampaignCard
                  key={i}
                  id={i}
                  c={c}
                  decimals={token.decimals}
                  symbol={token.symbol}
                  active={selected === i}
                  onSelect={() => setSelected(i)}
                />
              ) : null,
            )}
          </section>

          {campaigns[selected] && (
            <CampaignDetail
              key={selected}
              id={selected}
              c={campaigns[selected]!}
              splitfund={splitfund}
              onChanged={() => {
                count.refetch();
                list.refetch();
              }}
            />
          )}

          <CreateCampaign splitfund={splitfund} onCreated={() => { count.refetch(); list.refetch(); }} />
        </>
      )}
      {!isConnected && (
        <p className="fine">Connect a wallet (top right) to pledge, settle, withdraw or refund.</p>
      )}
    </main>
  );
}

function CampaignCard({
  id,
  c,
  decimals,
  symbol,
  active,
  onSelect,
}: {
  id: number;
  c: Campaign;
  decimals: number;
  symbol: string;
  active: boolean;
  onSelect: () => void;
}) {
  const pct = c.goal > 0n ? Math.min(100, Number((c.totalPledged * 100n) / c.goal)) : 0;
  const st = statusOf(c);
  const hasAgent = c.matchingAgent !== ZERO;
  return (
    <button type="button" className="card" onClick={onSelect} style={{ textAlign: "left", cursor: "pointer", width: "100%" }}>
      <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
        <h2>
          Campaign #{id} {active && <span className="tag">selected</span>}
        </h2>
        <span className={`status-pill ${st.good ? "good" : ""}`}>{st.label}</span>
      </div>
      <p className="sub">
        Beneficiary {short(c.beneficiary)} · {timeLeft(c.deadline)} · ends{" "}
        {new Date(Number(c.deadline) * 1000).toLocaleString()}
      </p>
      <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: `${pct}%` }} />
      </div>
      <p className="sub" style={{ marginTop: 10 }}>
        <strong>
          {formatUnits(c.totalPledged, decimals)} / {formatUnits(c.goal, decimals)} {symbol}
        </strong>{" "}
        raised ({pct}%)
        {hasAgent && (
          <>
            {" "}· 🤖 Agent matching: matched {formatUnits(c.matchedTotal, decimals)} of{" "}
            {formatUnits(c.matchCap, decimals)} {symbol} cap
          </>
        )}
      </p>
    </button>
  );
}

function CampaignDetail({
  id,
  c,
  splitfund,
  onChanged,
}: {
  id: number;
  c: Campaign;
  splitfund: Address;
  onChanged: () => void;
}) {
  const { net } = useNetwork();
  const appChain = net.chain;
  const config = useConfig();
  const token = useToken();
  const { address, isConnected } = useAccount();
  const client = usePublicClient({ chainId: appChain.id }) as PublicClient | undefined;
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastTx, setLastTx] = useState<string | null>(null);

  const myPledge = useReadContract({
    address: splitfund,
    abi: splitfundAbi,
    functionName: "pledges",
    args: address ? [BigInt(id), address] : undefined,
    chainId: appChain.id,
    query: { enabled: Boolean(address), refetchInterval: 15_000 },
  });

  const feed = useQuery({
    queryKey: ["splitfund-feed", appChain.id, splitfund, id],
    enabled: Boolean(client),
    refetchInterval: 30_000,
    queryFn: async () => {
      const head = await client!.getBlockNumber();
      let from = net.deployBlock ?? (head > 20_000n ? head - 20_000n : 0n);
      const pledged = getAbiItem({ abi: splitfundAbi, name: "Pledged" });
      const matched = getAbiItem({ abi: splitfundAbi, name: "MatchPledged" });
      const [p, m] = await Promise.all([
        getLogsChunked(client!, { address: splitfund, event: pledged, args: { campaignId: BigInt(id) }, fromBlock: from, toBlock: head }),
        getLogsChunked(client!, { address: splitfund, event: matched, args: { campaignId: BigInt(id) }, fromBlock: from, toBlock: head }),
      ]);
      const rows = [
        ...p.map((l) => ({ kind: "Pledge" as const, who: l.args.pledger!, amount: l.args.amount!, hash: l.transactionHash, block: l.blockNumber })),
        ...m.map((l) => ({ kind: "🤖 Agent match" as const, who: l.args.agent!, amount: l.args.amount!, hash: l.transactionHash, block: l.blockNumber })),
      ].sort((a, b) => (a.block < b.block ? 1 : -1));
      return rows;
    },
  });

  const ended = Number(c.deadline) * 1000 <= Date.now();
  const isBeneficiary = address?.toLowerCase() === c.beneficiary.toLowerCase();
  const agentPct = c.matchCap > 0n ? Math.min(100, Number((c.matchedTotal * 100n) / c.matchCap)) : 0;

  async function run(label: string, fn: () => Promise<string>) {
    setBusy(label);
    setError(null);
    try {
      const hash = await fn();
      setLastTx(hash);
      onChanged();
      myPledge.refetch();
      feed.refetch();
    } catch (e) {
      setError(explain(e));
    } finally {
      setBusy(null);
    }
  }

  async function send(fnName: "pledge" | "settle" | "withdraw" | "refund", args: readonly unknown[]) {
    const hash = await writeContract(config, {
      address: splitfund,
      abi: splitfundAbi,
      functionName: fnName,
      args: args as never,
      chainId: appChain.id,
    });
    await waitForTransactionReceipt(config, { hash, chainId: appChain.id });
    return hash;
  }

  async function pledge() {
    if (!token.address || !address) throw new Error("Connect a wallet first.");
    const value = parseUnits(amount || "0", token.decimals);
    if (value <= 0n) throw new Error("Enter an amount above zero.");
    const allowance = await readContract(config, {
      address: token.address,
      abi: erc20Abi,
      functionName: "allowance",
      args: [address, splitfund],
      chainId: appChain.id,
    });
    if (allowance < value) {
      const approveHash = await writeContract(config, {
        address: token.address,
        abi: erc20Abi,
        functionName: "approve",
        args: [splitfund, value],
        chainId: appChain.id,
      });
      await waitForTransactionReceipt(config, { hash: approveHash, chainId: appChain.id });
    }
    return send("pledge", [BigInt(id), value]);
  }

  return (
    <section className="card">
      <h2>Campaign #{id} — details</h2>
      <p className="sub">Funds sit in the SplitFund contract until settlement. Nobody — not even the creator — can move them early.</p>
      <dl className="kv">
        <dt>Beneficiary</dt>
        <dd>
          <a href={addressUrl(c.beneficiary)} target="_blank" rel="noreferrer">{c.beneficiary}</a>
        </dd>
        <dt>Goal</dt>
        <dd>{formatUnits(c.goal, token.decimals)} {token.symbol}</dd>
        <dt>Raised</dt>
        <dd>{formatUnits(c.totalPledged, token.decimals)} {token.symbol}</dd>
        <dt>Deadline</dt>
        <dd>{new Date(Number(c.deadline) * 1000).toLocaleString()} ({timeLeft(c.deadline)})</dd>
        <dt>Your pledge</dt>
        <dd>{formatUnits((myPledge.data as bigint | undefined) ?? 0n, token.decimals)} {token.symbol}</dd>
        {c.matchingAgent !== ZERO && (
          <>
            <dt>Matching agent</dt>
            <dd>
              🤖 <a href={addressUrl(c.matchingAgent)} target="_blank" rel="noreferrer">{short(c.matchingAgent)}</a> —
              matched {formatUnits(c.matchedTotal, token.decimals)} of {formatUnits(c.matchCap, token.decimals)}{" "}
              {token.symbol} cap ({agentPct}%)
              <div className="progress" style={{ marginTop: 8 }}>
                <span style={{ width: `${agentPct}%` }} />
              </div>
            </dd>
          </>
        )}
      </dl>

      <div className="row" style={{ gap: 10, marginTop: 18, flexWrap: "wrap" }}>
        <input
          className="field"
          inputMode="decimal"
          placeholder={`Amount in ${token.symbol}`}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          disabled={!isConnected || ended || c.settled}
          style={{ maxWidth: 220 }}
        />
        <button
          type="button"
          className="btn"
          disabled={!isConnected || ended || c.settled || busy !== null}
          onClick={() => run("Pledging…", pledge)}
        >
          {busy === "Pledging…" ? "Pledging…" : "Approve + pledge"}
        </button>
        {ended && !c.settled && (
          <button type="button" className="btn" disabled={!isConnected || busy !== null} onClick={() => run("Settling…", () => send("settle", [BigInt(id)]))}>
            {busy === "Settling…" ? "Settling…" : "Settle campaign"}
          </button>
        )}
        {c.settled && c.goalMet && isBeneficiary && !c.withdrawn && (
          <button type="button" className="btn" disabled={busy !== null} onClick={() => run("Withdrawing…", () => send("withdraw", [BigInt(id)]))}>
            {busy === "Withdrawing…" ? "Withdrawing…" : "Withdraw pot"}
          </button>
        )}
        {c.settled && !c.goalMet && ((myPledge.data as bigint | undefined) ?? 0n) > 0n && (
          <button type="button" className="btn" disabled={busy !== null} onClick={() => run("Refunding…", () => send("refund", [BigInt(id)]))}>
            {busy === "Refunding…" ? "Refunding…" : "Refund my pledge"}
          </button>
        )}
      </div>
      {error && (
        <div className="banner" role="alert" style={{ marginTop: 14 }}>
          <span>{error}</span>
        </div>
      )}
      {lastTx && (
        <p className="fine" style={{ marginTop: 12 }}>
          Last transaction:{" "}
          <a href={txUrl(lastTx)} target="_blank" rel="noreferrer">{short(lastTx, 10, 8)}</a> — this is your
          verifiable on-chain receipt.
        </p>
      )}

      <h3 style={{ marginTop: 24 }}>Pledge feed (on-chain events)</h3>
      {feed.isLoading && <p className="fine">Reading events in 1,000-block chunks…</p>}
      {feed.data && feed.data.length === 0 && <p className="fine">No pledges yet.</p>}
      {feed.data && feed.data.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Type</th><th>From</th><th>Amount</th><th>Tx</th></tr>
            </thead>
            <tbody>
              {feed.data.map((r, i) => (
                <tr key={`${r.hash}-${i}`}>
                  <td>{r.kind}</td>
                  <td>{short(r.who)}</td>
                  <td>{formatUnits(r.amount, token.decimals)} {token.symbol}</td>
                  <td>
                    <a href={txUrl(r.hash)} target="_blank" rel="noreferrer">{short(r.hash, 8, 6)}</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function CreateCampaign({ splitfund, onCreated }: { splitfund: Address; onCreated: () => void }) {
  const { net } = useNetwork();
  const appChain = net.chain;
  const config = useConfig();
  const token = useToken();
  const { address, isConnected } = useAccount();
  const [beneficiary, setBeneficiary] = useState("");
  const [goal, setGoal] = useState("");
  const [hours, setHours] = useState("24");
  const [agent, setAgent] = useState("");
  const [cap, setCap] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tx, setTx] = useState<string | null>(null);

  async function create() {
    setBusy(true);
    setError(null);
    try {
      const ben = (beneficiary.trim() || address || "") as Address;
      if (!isAddress(ben)) throw new Error("Beneficiary must be a valid address.");
      const agentAddr = agent.trim() ? (agent.trim() as Address) : (ZERO as Address);
      if (agent.trim() && !isAddress(agentAddr)) throw new Error("Matching agent must be a valid address (or empty).");
      const hash = await writeContract(config, {
        address: splitfund,
        abi: splitfundAbi,
        functionName: "createCampaign",
        args: [
          ben,
          parseUnits(goal || "0", token.decimals),
          BigInt(Math.max(1, Math.round(Number(hours) * 3600))),
          agentAddr,
          parseUnits(cap || "0", token.decimals),
        ],
        chainId: appChain.id,
      });
      await waitForTransactionReceipt(config, { hash, chainId: appChain.id });
      setTx(hash);
      onCreated();
    } catch (e) {
      setError(explain(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="card">
      <h2>Start a campaign</h2>
      <p className="sub">
        The beneficiary and the matching agent&apos;s cap are fixed at creation and enforced by the contract.
      </p>
      <div className="stack" style={{ gap: 10, maxWidth: 480 }}>
        <input className="field" placeholder={`Beneficiary address (default: your wallet)`} value={beneficiary} onChange={(e) => setBeneficiary(e.target.value)} />
        <input className="field" inputMode="decimal" placeholder={`Goal in ${token.symbol}`} value={goal} onChange={(e) => setGoal(e.target.value)} />
        <input className="field" inputMode="numeric" placeholder="Duration in hours" value={hours} onChange={(e) => setHours(e.target.value)} />
        <input className="field" placeholder="Matching agent address (optional)" value={agent} onChange={(e) => setAgent(e.target.value)} />
        <input className="field" inputMode="decimal" placeholder={`Agent match cap in ${token.symbol} (0 = none)`} value={cap} onChange={(e) => setCap(e.target.value)} />
        <button type="button" className="btn" disabled={!isConnected || busy} onClick={create}>
          {busy ? "Creating…" : "Create campaign"}
        </button>
      </div>
      {error && (
        <div className="banner" role="alert" style={{ marginTop: 14 }}>
          <span>{error}</span>
        </div>
      )}
      {tx && (
        <p className="fine" style={{ marginTop: 12 }}>
          Created:{" "}
          <a href={txUrl(tx)} target="_blank" rel="noreferrer">{short(tx, 10, 8)}</a>
        </p>
      )}
    </section>
  );
}
