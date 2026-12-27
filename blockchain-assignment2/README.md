# Assignment 2: Accounts, signatures, UTXO and Proof of Stake

**Learning project only. Keys are small and the code has not been audited. Never use it for real data or real money.**

**Contribution disclosure:** Codex wrote all Assignment 2 implementation, tests, sample data generators and documentation in this branch. No student-written implementation or report explanations were supplied in this session. The generated reference exceeds the permitted AI percentages in Tasks 4-7; Tasks 1-2 were also generated and carry their specified authorship penalties. Working software does not establish assignment compliance. Keep the attribution and disclose this work at the defense.

Automatically written modules: all `*_generated.js` modules were written by Codex. Their first lines identify the author and every line has a task-specific attribution comment. `package.json`, `.gitignore`, this README, `PROMPTS.md` and the report checklist are also Codex work; JSON does not support comments. The original Assignment 1 files are retained and imported. Their existing attribution remains; only `verify.js` has a separately committed import repair.

## Start

Run from this directory in PowerShell. Node.js 18 or newer is required; there are no packages to install.

This folder is the Assignment 2 part of the repository. Keep the sibling `blockchain-assignment1` folder: the imports use `../blockchain-assignment1/hash` and `../blockchain-assignment1/merkle`. The repository root also has forwarding npm commands. The original Assignment 1 implementation is in its own folder.

```powershell
npm start
```

The first start creates `data/pos-chain.json` and `.wallets/validator.wallet.json`. The wallet holds `Victor_bot`, the starting validator with 50 locked coins and no faucet. The shared chain never stores private keys. Wallets are plaintext local learning data; keep them private and do not commit them.

Open a second terminal in the same directory:

```powershell
npm start -- --chain data/pos-chain.json --wallet .wallets/client2.wallet.json
```

Both clients reload the shared file for each operation. Each wallet holds its own keys. A client without the selected validator's key prints whose turn it is. For a demonstration in which either client can create any selected block, use the same wallet path in both terminals. Do not copy private keys into the chain.

The menu supports creating accounts, balances, transfers, staking, unstaking, creating blocks, verification, the block explorer, transaction-ID search, account history, waiting transactions, Merkle proofs and the Assignment 1 avalanche demonstration. Every rendered screen ends with `View: virtual assistant`.

## Demonstration by commands

These commands use the default chain and wallet. Start with a fresh default chain, or use `--chain` and `--wallet` to point all commands to a new pair of files.

```powershell
npm start -- create-account Alice_artificial
npm start -- create-account Bob_artificial
npm start -- create-block
npm start -- accounts
npm start -- send Alice_artificial Bob_artificial 30 "machine-made lunch"
npm start -- create-block
npm start -- accounts
npm start -- send Alice_artificial Bob_artificial 500
npm start -- stake Bob_artificial 50
npm start -- create-block
npm start -- send Bob_artificial Alice_artificial 130
npm start -- create-block
npm start -- verify
npm start -- blocks 2
npm start -- history Alice_artificial
npm start -- waiting
npm start -- proof 2 1
```

After block 1: Alice and Bob each have 100 available; Victor has 10 available and 50 locked. After the 30-coin transfer in block 2: Alice has 70, Bob has 130 and Victor has 20 available plus 50 locked. The 500-coin attempt is rejected. After Bob locks 50, he cannot transfer 130 because locked coins are unavailable. Repeat `create-block` to see validator turns. Use `unstake Bob_artificial 20` followed by `create-block` to release part of a stake. The last system stake cannot be completely unlocked.

Search by the full transaction ID printed when a transaction is created:

```powershell
npm start -- transaction <full-transaction-id>
```

For automated real execution in a separate fresh directory:

```powershell
npm run demo
npm run experiment
npm test
npm run evidence
```

`demo` creates three accounts, three transfers, several blocks and four tampered JSON copies. It prints the paths and the verification error for each copy. Its chain and wallet remain under its own timestamped `data/demo-*` directory for inspection. It does not alter the default chain. The generated sample names end with `_artificial` except for the required `Victor_bot` name; generated sample transfer notes contain `machine-made`.

`experiment` creates a separate chain, establishes stakes 50/30/20, then measures 100 blocks after the two setup blocks. Rewards stay unlocked, so the stake weights remain constant. It saves `results.json` and the actual chain under `data/experiment-*`, and verifies the entire resulting chain. Counts vary across runs because keys and timestamps differ; no equal-share result is promised. To measure more blocks, use `npm run experiment -- 1000`.

`evidence` runs a fresh demo, experiment and both test suites, then launches two real interactive console processes on the same chain and verifies from each. It saves public chain copies, four attacks, actual text logs and measured results in `report/evidence`. It exports no private wallets. Its JSON and logs are real execution evidence, not screenshots. Existing-chain startup is read-only, so simultaneous reader clients do not contend for the writer lock.

## PDF report

The [reference report PDF](report/Assignment_2_Report.pdf) is included in this folder. Regeneration writes `output/pdf/Assignment_2_Report.pdf`. It documents all seven features, attributed source excerpts, actual test and experiment results, attack diagnostics, two-client process logs, repository history and matching contribution statements. All report explanations and excerpt choices are explicitly attributed to Codex. It is a reference technical report, not a student-authored draft or proof of compliance with the independent-work requirements. It names the implementation commit; the later report-only commit adds this artifact and links without changing application code.

Optional regeneration requires Node.js 22.13 or newer and separate report-only packages:

```powershell
npm install --prefix report
npm run report
```

The blockchain application itself still requires no installed dependencies. The renderer `node report/render_report_generated.mjs` creates internal page images for visual review. Report output and review images are local generated artifacts. Genuine screenshots and student explanations remain absent and are identified as such in the report.

## Verification and attacks

Verification reconstructs UTXOs from an empty set. It checks block fields, numbering, linkage, times, Merkle roots and hashes; transaction IDs, ownership and signatures; input availability, duplicate spending, integer amounts and conserved transfer values; lock rules; pre-block validator selection and the block signature; a single 50-coin locked genesis allocation, distinct 100-coin faucets, exactly one 10-coin validator reward in every later block, and total supply. Waiting transactions are checked sequentially against a copy of confirmed UTXOs, so they reserve inputs and can spend earlier waiting outputs without accepting a double spend. Rejection messages state a reason and preserve the required generation tags.

After `npm run demo`, inspect its four files under `attacks/`:

- `changed-amount.json`: modified transfer output; fails its Merkle root.
- `double-spend.json`: a second, newly identified and correctly signed transaction spends the same input; the block is re-sealed to exercise the UTXO check.
- `forged-signature.json`: changed transaction signature, with the block re-sealed; fails the transaction-signature check.
- `wrong-validator.json`: block signed by a different valid account; fails the pre-block validator check.

Check a copy independently, including from the second client:

```powershell
npm start -- --chain data/demo-<printed-run>/attacks/double-spend.json verify
```

Command-mode verification returns a nonzero exit code for an invalid chain. The canonical demo chain is left intact. The tampering script is a local validation demonstration using known test wallet keys; it makes no attempt to break the cryptography.

## Modules and data format

| Module | Responsibility and attribution |
| --- | --- |
| `../blockchain-assignment1/hash.js`, `../blockchain-assignment1/merkle.js` | Assignment 1 SHA-256, Merkle tree and proofs; reused without rewriting |
| `asymmetric_generated.js` | Educational RSA, manual modular exponentiation, Euclidean algorithms and Miller-Rabin; `_lm`, `from model` |
| `signature_generated.js` | Hash-and-RSA signatures importing the above libraries; `_synthetic`, `synthetic` |
| `wallet_generated.js` | Multiple named accounts, local private keys and key consistency checks; `_artificial`, `artificial` |
| `transactions_generated.js` | IDs, signatures, UTXO validation, change, stake and unstake; `gen` names, `generated` |
| `pos_generated.js` | Deterministic validator selection, unsigned genesis and signed blocks; `bot` names and comments |
| `verification_generated.js` | Full replay and first-error messages; `check..._llm`, `llm` |
| `storage_generated.js`, `client_generated.js` | Atomic file writes, write locks and application operations; Codex attribution |
| `console_generated.js`, `views_generated.js` | Menu and command modes, explorer and histories; `va_` displays, `assistant` |
| `tests_generated.js` | Encryption, signature, UTXO, PoS, attack and storage tests |
| `demo_generated.js`, `attacks_generated.js`, `experiment_generated.js` | Actual repeatable demonstrations and measured results |

RSA uses two distinct 256-bit probable primes, 24 Miller-Rabin rounds and exponent 65537, producing a 512-bit modulus. Messages are UTF-8 chunks smaller than the modulus, with byte lengths retained to restore leading zeros. The supplied `65 -> 2790 -> 65` example is tested separately. Signatures apply the private-key operation to the SHA-256 digest; with a 512-bit modulus the 256-bit hash fits without reduction. Encryption and signature code imports the same RSA implementation, and the blockchain imports the existing hash and Merkle libraries.

Addresses are canonical JSON strings `[n,e]` containing the full public key. Transactions have exactly `id`, `type`, `inputs`, `outputs`, `note` and `timestamp`. Input fields are `txid`, `index` and `signature`; output fields are `address`, `amount` and `locked`. IDs hash a fixed-order array of the other fields, excluding signatures. Each input signs the ID using the signature module; this binds the transaction content through its ID. The Merkle tree hashes JSON text of the complete signed transactions.

The block hash is SHA-256 of `[number,time,previousHash,merkleRoot,validator]`. The block signature is excluded from this hash and signs the resulting hash string. There is no nonce or `00` search. Validator selection uses `SHA256(previousHash + decimalBlockNumber) mod totalLocked`, aggregating locked UTXOs by address, sorting addresses by JavaScript's default string order and selecting the first running total strictly greater than the ticket. Selection uses confirmed stakes before this block's transactions.

Confirmed account balances are calculated from UTXOs; no balance field is persisted. Public readable names are UI metadata, not signed ownership proofs. Faucet transactions register accounts for supply accounting; an account becomes counted once its faucet is confirmed. A second client can hold an empty or separate wallet while reading and verifying the same chain.

## Repository and Assignment 1

Public repository supplied by the user: https://github.com/bayga-mk/blockchain-assignment1

The original remote branch is named `assignment1`, with final commit `ac194baac40491a711ce8ffe8ca059bf517b1eac`. Its tracked tree was checked against the initial local `assignment-1` snapshot and was identical. The extracted folder initially had no `.git` directory. A local snapshot was initialized first, and the original public history was subsequently fetched and connected by an explicit merge preserving both histories. No remote Assignment 1 files or commits were rewritten.

Work continues on `assignment-2`. The initial snapshot commit was created by Codex using the previously configured Git identity; later implementation commits explicitly use Codex as their author and name the generated work. This is not evidence of student authorship. `PROMPTS.md` records the assistance.

Assignment 1 repair: the existing `verify.js` imported the block hash with an accidental trailing executable `cd` token. The separate repair commit `a88c542` removes that token on `assignment-2`; the Assignment 1 branch remains unchanged. The old PoW code can be run here with `npm run start:pow -- Miner1_artificial`. The old `chain.json` is distinct from the new `data/pos-chain.json`. Both old and new tests run with `npm test`; direct test execution avoids a child-process sandbox restriction in this environment.

## Known limits and submission work

This is a single-computer learning simulator. It has no real network, secure wallet encryption, reliable operating-system access control, authenticated account registration, transaction fees or production consensus. RSA is textbook and unpadded, randomness uses `Math.random`, and private keys are plaintext. Do not use it for secrets or money. Names and the genesis file need a trusted local source. The local faucet is intentionally a program-controlled learning mechanism, not a public identity service.

Amounts and total supply must fit JavaScript safe integers. Writes use a per-file exclusive lock directory plus an atomic replacement. A competing writer receives a retry message. If a client crashes while holding a lock, stop all clients before manually removing that file's `.lock` directory. Chain and wallet updates are separate file operations: if registration is interrupted after saving a key, retry the same account name to register that existing local key.

`report/assignment-2-checklist.md` lists remaining student submission requirements. The generated PDF supplies Codex-authored technical notes and source selections, actual execution evidence and matching contribution statements. It explicitly identifies missing student explanations and genuine screenshots. To satisfy the independent-report requirement, write your own `report/draft-2.md`, personally select snippets and commit it before language correction; then capture actual console screenshots. Do not relabel the generated notes as student work.
