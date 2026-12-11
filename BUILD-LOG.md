# SplitFund — Build Log

Project: "SplitFund" entry for the QDay Aevum Builder Challenge #1 (DoraHacks).
Plan/research: `../RESEARCH.md`. Primary track: Crowdfunding; secondary: Native AI Assistants.

## Phase 1 — local development (2026-12-09, evening)

### Starter kit
- Source: official kit, https://github.com/qday-io/aevum-starter-kit (MIT, PQA Labs),
  fetched as a codeload tarball of `main` into this directory (git smart-HTTP is
  unreliable through this VM's proxy; tarballs used throughout).
- Submodules were empty in the tarball, so the exact commits pinned by the kit were
  fetched as tarballs from the GitHub API listing:
  - forge-std `3b20d60d14b343ee4f908cb8079495c07f5e8981`
  - openzeppelin-contracts `69c8def5f222ff96f2b5beff05dfba996368aa79`
- **Audit note:** no `postinstall`/`preinstall`/`install` scripts in any kit
  `package.json`; the Makefile is plain, readable shell (submodule fetch + pnpm for
  JS deps, keystore-based deploy targets, nothing hidden); root package.json only
  pins a `ws` override and `esbuild` as a built dependency — both standard. No kit
  install scripts were run in this phase; only `forge build`/`forge test` (which
  compile and run local test code) plus a read-only fork test against the public RPC.
  Nothing suspicious found.

### Contract — `contracts/src/SplitFund.sol` (~230 lines)
All-or-nothing tUSD8 crowdfunding escrow, Solidity 0.8.24, `evm_version = shanghai`
(kit default, unchanged). Uses OpenZeppelin `SafeERC20` + `ReentrancyGuard`.

- `createCampaign(beneficiary, goal, durationSeconds, matchingAgent, matchCap)` —
  creator opens a campaign; agent address and match cap are fixed at creation.
- `pledge(id, amount)` — anyone pledges via `transferFrom` into escrow until the deadline.
- `pledgeMatch(id, amount)` — only the campaign's authorised matching agent; pulls from
  the agent's own balance; cumulative matches can never exceed `matchCap`. A match is
  recorded as the agent's own pledge, so the agent reclaims it via `refund` on a miss.
- `settle(id)` — permissionless, once, only after the deadline; records `goalMet`.
- `withdraw(id)` — beneficiary only, after a successful settle; pays the whole pot once.
- `refund(id)` — after a missed-goal settle, each pledger reclaims exactly their own
  pledge; the pledge is zeroed before transfer, so a second refund reverts.
- Events for every state change: `CampaignCreated`, `Pledged`, `MatchPledged`,
  `Settled`, `Withdrawn`, `Refunded` (these double as the receipt/audit trail).

### Tests — `contracts/test/SplitFund.t.sol` (plain Foundry + kit's MockUSD8)
Run: `cd contracts && forge test --no-match-path 'test/fork/*'`

- **SplitFund: 16/16 passed** — creation terms + bad-terms reverts; pledge flow
  (balances, escrow totals, event); zero-amount/unknown-campaign reverts; pledge
  after deadline reverts; match adds and counts toward the goal; match cap enforced
  exactly (partial fills up to cap OK, 1 unit over reverts); non-agent match reverts;
  settle before deadline / twice reverts; goal-met withdrawal pays beneficiary the
  full pot (incl. match) and a second withdraw reverts; pledgers cannot refund after
  success; missed goal refunds every pledger (incl. agent's match) exactly, contract
  drains to zero; beneficiary cannot withdraw on a miss; double refund reverts;
  refund/withdraw before settle revert.
- Kit's own suites still green: Checkout unit tests 11/11; Aevum fork tests against
  the **real tUSD8** on the live testnet RPC 3/3 (run separately with
  `--fork-url https://rpc-test.qday.info` — also proves this VM can reach the RPC,
  which Phase 2 deployment depends on).
- Shanghai safety: `node tools/check-shanghai.mjs contracts/out` →
  "6 bytecode blobs checked: Shanghai-safe."

### Hard limits honoured in this phase
No testnet deployment, no faucet tokens touched, project wallet keys (`~/.qday/`)
untouched, nothing registered or submitted on DoraHacks.

## Left for Phase 2 (10–11 Dec; deadline 11 Dec 14:00 Dhaka)
1. Deploy `SplitFund` to Aevum testnet (chain 44005) via `forge script --legacy`
   with the encrypted keystore deployer once the Discord faucet funds land
   (1 tQDAY + 5 tUSD8 to the project wallet).
2. Smoke-test on the real testnet with cast: create → pledge → settle → withdraw,
   plus a second campaign that misses its goal → settle → refund. Save all tx hashes.
3. Agent matcher script (`agent/matcher.ts`, Node + viem, legacy txs): polls
   `Pledged` events in 1,000-block chunks (kit's `getLogsChunked`), auto-pledges the
   capped match from the agent wallet. Run one live matched pledge on testnet.
4. Web frontend from the kit's Next.js app: campaign list/create, campaign detail
   (progress, pledge box, live pledge feed), receipt page; deploy to Vercel with
   `NEXT_PUBLIC_NETWORKS=aevum`.
5. README (problem, architecture diagram, workflows, deployed addresses + explorer
   links + tx hashes, setup, limitations, roadmap), NOTICE/license credits,
   repo hygiene check (no keys/.env), optional 2–3 min demo video.
6. BUIDL submission on DoraHacks by the user (account "SkEmon44") — target 11:00
   Dhaka, ahead of the 14:00 deadline. Re-verify BUIDL form fields (esp. any demo
   video field and any "bonus track") on the live page at submit time.

## Phase 2 — testnet deployment & demo (2026-12-09, evening)

Faucet funds confirmed on-chain before any transaction: project wallet
`0x7da94452e0366341f703ED74ac5856DdD301310C` held exactly 1 tQDAY + 5 tUSD8.
Key handling: the private key was read from `~/.qday/wallet.txt` into a shell
environment variable per command, never printed or written anywhere; a repo-wide
search afterwards confirmed the key string appears nowhere in the project tree.

### Deployment
- `contracts/script/DeploySplitFund.s.sol` (new): deploys `SplitFund` bound to the
  real tUSD8; refuses any chain other than 44005. Run with
  `forge script --broadcast --legacy`, key from env var only.
- **SplitFund: `0xd9ec0d07e721a3d6ace930bc27d3b2aceeb7f376`**, deploy tx
  `0xdbde417da35bc781c92085b571c388e252cfcc6f41fcb292eb2dc77a37ba7111`, block 5281121.
  `token()` verified = tUSD8 on-chain after deploy.

### Demo campaign 0 — agent matching, missed-goal settle + refund
Goal 3 tUSD8, duration 20 h (deadline 2026-12-10 14:22 Dhaka), beneficiary =
project wallet, matching agent = project wallet, match cap 1.5 tUSD8.

| Step | Tx | Result |
|---|---|---|
| createCampaign | `0x4728691ab2219a5e7acf82d18abe9e1b52e2681f4ae97433208c29f3e861f26d` | campaign id 0 |
| approve 2.5 tUSD8 (one approval covering all demo pledges) | `0x5e3d14d8f8874fe76ca8193e9c50d29088d196844a0908e81e9dcba1e30b510e` | ok |
| pledge 1 tUSD8 | `0x9793bc4fbf803758afca1f964ae7ac27ea15bd2c5b108bb635c4205ae1d9145e` | totalPledged 1.0 |
| **agent match 1 tUSD8 via `agent/matcher.ts --live`** | `0x48b5ab675d2a468bb7d5a7e9125ff77a162e85352cc2b50f2448ce9cca760ac2` | matchedTotal 1.0 of 1.5 cap; totalPledged 2.0 |
| settle after deadline (2026-12-10) | `0x24b21231d40d5e43809bd3a4e41d2c1ae8ea6b98d730cb554ceefe3b0359fbbf` | settled, goalMet = false |
| refund (both pledges, one call) | `0xe5f763cb5f8d7b4b82f94cfe6588907032b70453ebdcbe8149c25601753fc1b6` | 2.0 tUSD8 back; escrow 0; wallet 5.0 |

The missed-goal safety path is now proven live end-to-end, matching the
goal-met path of campaign 1.

### Demo campaign 1 — full success path (10-minute campaign)
Goal 0.5 tUSD8, no agent. Proves create → pledge → settle → withdraw end-to-end.

| Step | Tx |
|---|---|
| createCampaign | `0x9bb8cd8aea23a393ea940cae6e4851379cdc439a95bb5ff79150110734e99404` |
| pledge 0.5 tUSD8 | `0xb2661afdc275b9ef0b5c80726971ab1371362036866afb6053312d6c8be53583` |
| settle (goalMet = true) | `0x6e477168a3b5d6d6a6a092df7aa196f4ddf3b166d9e60d9450a438fb1e6ed8e1` |
| withdraw (pot back to beneficiary) | `0x883a2cb30aff6bc01f28ff8f2571dba1e75941b9d8e3155bb564f17ded6a9ba3` |

Note: the first settle attempt reverted `CampaignNotEnded` because the chain's
block timestamp lagged the wall clock by ~5 minutes; retried after the deadline
actually passed on-chain. Total demo transactions: 9, all deliberate.

### Agent matcher — `agent/matcher.ts` (new workspace package)
Node + viem, legacy txs. Polls `Pledged` events in ≤1,000-block chunks (kit's
`getLogsChunked`), reconciles against on-chain totals (idempotent), and calls
`pledgeMatch` for exactly the unmatched remainder up to the cap. **Dry-run by
default**; `--live` sends; `--once` for a single pass. Key from `AGENT_PRIVATE_KEY`
env var only; refuses to send if the key's address ≠ the campaign's authorised
agent. Verified: dry-run correctly reported "pending match 1 tUSD8"; the live run
produced the match tx above. Typecheck clean.

### Web UI — `/splitfund` page in the kit's Next.js app
- `packages/aevum`: added `splitfundAbi`. `web/src/lib/env.ts`: networks gained a
  `splitfund` address (`NEXT_PUBLIC_SPLITFUND_<NETWORK>`); `web/.env.local` points
  at the deployment + deploy block (public values only; `.env*` is gitignored).
- New page: campaign list with progress/status, detail view (stats, approve+pledge
  form, settle/withdraw/refund buttons by state, 🤖 agent-match indicator with cap
  progress, live Pledged/MatchPledged event feed), and a create-campaign form.
  Header nav gained a "SplitFund" link.
- Verified: `pnpm typecheck` clean (web + agent), `pnpm build` succeeds with the
  `/splitfund` route, and the production server served the page locally with
  HTTP 200. Not hosted yet (Phase 3 decision).

### Docs
- Root `README.md` rewritten as the SplitFund README (concept, judging-criteria
  map, architecture diagram, deployed addresses + all demo tx hashes with explorer
  links, run instructions, limitations, roadmap, MIT + starter-kit credit). The
  kit's original README is preserved at `docs/starter-kit.md`.
- `deployments.json` at the repo root is the machine-readable record.

### Final balances (verified on-chain at the end of Phase 2)
- Wallet tUSD8: **3.0** (2.0 still escrowed in campaign 0; campaign 1's 0.5 returned
  via withdraw). Uncommitted 3.0 — above the 0.5 floor.
- Wallet tQDAY: **0.9982795346** (total gas for all 9 demo txs ≈ 0.00172 tQDAY).
- Escrow (SplitFund) tUSD8 balance: exactly 2.0, matching campaign 0's pot.

## Phase 3 — submission (target 11 Dec 11:00 Dhaka; hard deadline 14:00)
1. Push the repo to a **public GitHub** repository (user's account, SkEmon44);
   double-check no `.env`/keys in history (`.env*` gitignored; key search clean).
2. Optional but recommended: deploy the web demo (Vercel, `NEXT_PUBLIC_NETWORKS=aevum`)
   so judges get a live link; otherwise the BUIDL must say how to run it locally.
3. Optional: record a short (2–3 min) walkthrough video — strengthens the Demo
   score and doubles as preparation if SplitFund reaches the top-5 live demo
   (Demo Day 15 Dec, 3–5 min video call — the user presents).
4. **BUIDL submission on DoraHacks by the user** in his own logged-in session
   (account "SkEmon44") at https://dorahacks.io/hackathon/qday — Muse prepares
   the text; the user submits. Include: track (Crowdfunding), repo link, live demo
   link, contract address + explorer link, the demo tx hashes from
   `deployments.json`, and the exact deployed commit.
5. At submit time, re-verify on the live DoraHacks page: BUIDL form fields (esp.
   any demo-video field) and whether any "bonus track" exists (none found in any
   official source during research).
6. After campaign 0's deadline (2026-12-10 14:22 Dhaka): settle it and refund
   both pledges to close the loop on the safety path, and add those tx hashes to
   `deployments.json` + README if time permits before submission.
