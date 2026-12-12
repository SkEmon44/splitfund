<p align="center"><img src="docs/assets/logo.svg" alt="SplitFund" width="420"></p>

<p align="center">
  <a href="https://skemon44.github.io/splitfund/"><b>Live demo</b></a> ·
  <a href="https://raw.githack.com/SkEmon44/splitfund/main/docs/demo.html">Demo page (mirror)</a> ·
  <a href="docs/splitfund-demo.mp4">60s demo video</a> ·
  <a href="https://explorer-test.qday.info/address/0xd9ec0d07e721a3d6ace930bc27d3b2aceeb7f376">Contract on explorer</a>
</p>

# SplitFund — all-or-nothing crowdfunding with an AI matching agent

**Entry for the QDay Aevum Builder Challenge #1** (DoraHacks) · Primary track:
**Crowdfunding** · Secondary track: **Native AI Assistants** · Entrant: SkEmon44 (solo)

SplitFund is a tUSD8 crowdfunding escrow on **QDay Aevum Testnet** (chain 44005).
A creator opens a campaign with a goal, a deadline and a beneficiary. Anyone can
pledge from their wallet. A campaign can also name an **AI matching agent** that
automatically matches human pledges 1:1 from its own balance — bounded by a
**match cap fixed on-chain at creation**, so the agent can never overspend.

When the deadline passes, anyone settles the campaign:

- **Goal met** → the beneficiary withdraws the whole pot (pledges + matches).
- **Goal missed** → every pledger — human or agent — reclaims exactly what they
  pledged, enforced by the contract.

Funds sit in the contract the whole time. Nobody, not even the creator, can move
them early, redirect them, or change the terms after creation. Every state
change emits an event, so every pledge, match, settlement, withdrawal and refund
is a **verifiable on-chain receipt** anyone can check in the explorer.

## Why this maps to the judging criteria

| Criterion | How SplitFund answers it |
|---|---|
| **Innovation (20)** | Agent matching *inside* an all-or-nothing escrow: the agent is a first-class pledger with an on-chain capped budget, not a bot holding a blank cheque. Its match is refunded on a miss, like everyone else's money. |
| **UX (15)** | One page: campaign cards with progress bars and live status, a pledge form (approve + pledge in one flow), plain-language errors, and an event feed where agent matches are visibly marked 🤖. |
| **Technical (15)** | Shanghai-safe Solidity with 16 unit tests + fork tests against the real tUSD8; the agent reconciles against on-chain totals before acting (idempotent, safe to re-run); log reads chunked to Aevum's 1,000-block limit; legacy transactions throughout. |
| **Utility (15)** | Community/NGO/creator fundraising where donors don't have to trust the organiser — a very real pattern in Bangladesh and everywhere else. Matching budgets let a sponsor double a community's giving, transparently. |
| **Safety (15)** | Least privilege by design: terms are immutable after creation; the agent's power is exactly its match cap; pledges are zeroed before refunds are paid (no double-claim); reentrancy guards on every fund-moving call; the agent key lives only in an environment variable and the script refuses to send if the key doesn't match the campaign's authorised agent. |
| **Demo (10)** | Real campaigns on the real testnet, including a live agent match and a complete goal-met → settle → withdraw cycle (hashes below). |
| **Docs (10)** | This README, the build log (`BUILD-LOG.md`), and heavily commented contract/agent code. |

## Architecture

```
┌────────────┐   pledge()      ┌──────────────────────┐
│   Human    │ ───────────────▶│                      │
│  (wallet)  │                 │   SplitFund.sol      │  settle() after deadline
└────────────┘                 │   escrow on Aevum    │ ──────────────┐
                               │   testnet (44005)    │               ▼
┌────────────┐  pledgeMatch()  │                      │   goal met → withdraw() → beneficiary
│ AI matcher │ ───────────────▶│  cap enforced here,  │   goal missed → refund() → each pledger
│ agent/     │  polls Pledged  │  not in the script   │
│ matcher.ts │  events (HTTPS, └──────────────────────┘
└────────────┘  ≤1,000-block chunks)
        ▲
        │ reads campaign state + events
┌────────────┐
│  Web UI    │  web/ (Next.js + wagmi/RainbowKit) — list, pledge,
│ /splitfund │  settle, withdraw, refund, live event feed
└────────────┘
```

- `contracts/src/SplitFund.sol` — the escrow (~230 lines, Solidity 0.8.24,
  `evm_version = shanghai`, OpenZeppelin `SafeERC20` + `ReentrancyGuard`).
- `agent/matcher.ts` — Node + viem matching agent. **Dry-run by default**;
  `--live` sends transactions. Polls `Pledged` events (Aevum has no WebSocket
  RPC), computes the unmatched remainder from on-chain totals, and calls
  `pledgeMatch` for exactly that amount.
- `web/` — the starter kit's Next.js app plus a `/splitfund` page (campaign
  list, detail, pledge form, agent-match indicator, event feed, create form).
- `packages/aevum/` — the kit's shared chain/token helpers, extended with the
  SplitFund ABI.

## Live deployment (QDay Aevum Testnet, chain 44005)

| Thing | Value |
|---|---|
| SplitFund contract | [`0xd9ec0d07e721a3d6ace930bc27d3b2aceeb7f376`](https://explorer-test.qday.info/address/0xd9ec0d07e721a3d6ace930bc27d3b2aceeb7f376) |
| Deploy tx | [`0xdbde417d…a7111`](https://explorer-test.qday.info/tx/0xdbde417da35bc781c92085b571c388e252cfcc6f41fcb292eb2dc77a37ba7111) (block 5281121) |
| Token (tUSD8) | [`0x456569838f1d43009A91ebA4263147Afd7233483`](https://explorer-test.qday.info/address/0x456569838f1d43009A91ebA4263147Afd7233483) |
| Deployer / demo wallet | `0x7da94452e0366341f703ED74ac5856DdD301310C` (plays creator, pledger, agent and beneficiary in the demo, so funds return either way) |

### Demo campaign 0 — agent matching, then missed-goal settle + refund

Goal 3 tUSD8 · match cap 1.5 tUSD8 · beneficiary = demo wallet.

| Step | Tx |
|---|---|
| Create campaign | [`0x4728691a…f26d`](https://explorer-test.qday.info/tx/0x4728691ab2219a5e7acf82d18abe9e1b52e2681f4ae97433208c29f3e861f26d) |
| Human pledge 1 tUSD8 | [`0x9793bc4f…145e`](https://explorer-test.qday.info/tx/0x9793bc4fbf803758afca1f964ae7ac27ea15bd2c5b108bb635c4205ae1d9145e) |
| 🤖 Agent match 1 tUSD8 (sent by `agent/matcher.ts --live`) | [`0x48b5ab67…0ac2`](https://explorer-test.qday.info/tx/0x48b5ab675d2a468bb7d5a7e9125ff77a162e85352cc2b50f2448ce9cca760ac2) |
| Settle after deadline (goal missed, 2 of 3) | [`0x24b21231…9fbbf`](https://explorer-test.qday.info/tx/0x24b21231d40d5e43809bd3a4e41d2c1ae8ea6b98d730cb554ceefe3b0359fbbf) |
| Refund both pledges (2 tUSD8 back to wallet) | [`0xe5f763cb…fc1b6`](https://explorer-test.qday.info/tx/0xe5f763cb5f8d7b4b82f94cfe6588907032b70453ebdcbe8149c25601753fc1b6) |

State after the match: 2 of 3 tUSD8 raised, 1 of 1.5 tUSD8 cap used. After
the deadline the campaign settled as goal-missed and both pledges (human +
agent) were refunded in full — the safety path, proven live on-chain. Escrow
back to 0; wallet back to 5.0 tUSD8.

### Demo campaign 1 — full success path (10-minute campaign)

Goal 0.5 tUSD8, pledged in full, then settled and withdrawn end-to-end:

| Step | Tx |
|---|---|
| Create campaign | [`0x9bb8cd8a…9404`](https://explorer-test.qday.info/tx/0x9bb8cd8aea23a393ea940cae6e4851379cdc439a95bb5ff79150110734e99404) |
| Pledge 0.5 tUSD8 | [`0xb2661afd…3583`](https://explorer-test.qday.info/tx/0xb2661afdc275b9ef0b5c80726971ab1371362036866afb6053312d6c8be53583) |
| Settle (goal met) | [`0x6e477168a3b5d6d6a6a092df7aa196f4ddf3b166d9e60d9450a438fb1e6ed8e1`](https://explorer-test.qday.info/tx/0x6e477168a3b5d6d6a6a092df7aa196f4ddf3b166d9e60d9450a438fb1e6ed8e1) |
| Withdraw pot to beneficiary | [`0x883a2cb30aff6bc01f28ff8f2571dba1e75941b9d8e3155bb564f17ded6a9ba3`](https://explorer-test.qday.info/tx/0x883a2cb30aff6bc01f28ff8f2571dba1e75941b9d8e3155bb564f17ded6a9ba3) |

The machine-readable record of every deployment and demo transaction is in
[`deployments.json`](deployments.json).

## Run it yourself

Prerequisites: Node ≥ 22, pnpm 10, Foundry. Everything below runs against the
public Aevum testnet RPC; test tokens come from the QDay Discord faucet
(`/faucet` after ✅-verify — 1 tQDAY + 5 tUSD8, once per address).

```bash
pnpm install

# Contracts: unit tests + fork tests against the real tUSD8
cd contracts && forge test --no-match-path 'test/fork/*'
forge test --match-path 'test/fork/*' --fork-url https://rpc-test.qday.info

# Web UI (points at the deployed SplitFund via web/.env.local)
pnpm --filter web dev          # http://localhost:3000/splitfund
pnpm --filter web build        # production build

# Matching agent — dry-run first (no key needed, sends nothing)
pnpm --filter agent matcher -- --once
# …then live, with the agent key in the environment only:
AGENT_PRIVATE_KEY=0x… pnpm --filter agent matcher -- --live --once
```

Deploy your own SplitFund (testnet only; the script refuses other chains):

```bash
cd contracts
forge script script/DeploySplitFund.s.sol \
  --rpc-url https://rpc-test.qday.info --broadcast --legacy \
  --private-key $YOUR_TESTNET_KEY
```

## Assumptions & limitations

- Testnet only, test tokens only; nothing here is audited for mainnet value.
- The demo uses one wallet for every role (creator/pledger/agent/beneficiary)
  so no test funds can be lost; the contract itself is role-agnostic and the
  unit tests exercise separate actors.
- The matching agent is a single trusted script run by the campaign's sponsor;
  the *contract* is what bounds its power (cap + deadline + refund symmetry).
- Aevum quirks honoured throughout: Shanghai EVM only, no WebSocket (HTTPS
  polling), ≤1,000-block `eth_getLogs` ranges, legacy transactions, and no
  explorer contract verification yet (hence the address + tx-hash evidence
  above, and `deployments.json`).

## Roadmap

- EIP-3009 gasless pledges via the kit's relayer pattern (pledge by signature).
- Per-pledge match ratios (e.g. match 50%) and time-decaying match budgets.
- Campaign pages with shareable links + QR, and a public receipts index.
- Mainnet deployment path via the QDay builder program.

## License & credits

MIT (see [LICENSE](LICENSE)).

**Based on the Aevum Starter Kit (MIT, PQA Labs)** —
https://github.com/qday-io/aevum-starter-kit — which provides the chain/token
helpers, the Next.js shell, the relayer example and the Shanghai safeguards
this project builds on. The kit's own guide is preserved in
[`docs/starter-kit.md`](docs/starter-kit.md). Third-party notices:
[NOTICE.md](NOTICE.md).
