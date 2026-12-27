# Assignment 2 report preparation checklist

Prepared by Codex. This checklist is not the student's own `draft-2.md` and is not a finished report.

## Contribution statements

All Assignment 2 implementation in this session was written by Codex. Do not describe it as student implementation. If no subsequent independent student work was done, the assignment specifies this opening sentence:

> I did not do this assignment myself. It was done by Codex.

The final page must repeat the same truthful statement. If the student later contributes code independently, describe those contributions accurately, with the relevant commits, while preserving attribution for this reference.

## Repository details

- Repository: https://github.com/bayga-mk/blockchain-assignment1
- Assignment 2 branch: `assignment-2`.
- Original public Assignment 1 branch: `assignment1`.
- Original final Assignment 1 commit: `ac194baac40491a711ce8ffe8ca059bf517b1eac`.
- Final Assignment 2 commit: obtain with `git rev-parse HEAD` once all report and code work is committed; confirm it exists on the public branch before submission.
- Record authors and commit list using `git shortlog -sn assignment-2` and `git log assignment-2 --format="%H %an %s"`.
- Explain that the extracted folder lacked Git metadata, the initial local snapshot was made by the assistant using the existing configured identity, and the original remote history was later connected without rewriting it.

## Student draft required

Create `report/draft-2.md` yourself and commit it before requesting language corrections. For each task below, personally choose a 5-20-line snippet, identify its file and line numbers, and write 3-6 sentences explaining its purpose and operation. Keep the existing tool attribution. Do not claim machine-written code as your own.

1. Asymmetric encryption.
2. Digital signature.
3. Accounts and wallets.
4. Transactions and UTXO.
5. Proof of Stake.
6. Full verification.
7. Console client and explorer.

For every task record the feature, your selected snippet, its actual author, the help requested and received, your own explanation and relevant commit hashes. Include a contribution table distinguishing student work from Codex work. This checklist deliberately supplies no student explanations or selected snippets.

## Real screenshots to capture

Run `npm run demo` for an isolated actual scenario, then use the printed chain and wallet paths in two VS Code terminals. Use `npm start -- --chain <path> --wallet <path>` for each client. A second empty wallet can inspect and verify but cannot sign the selected validator's blocks.

- Three accounts, with available and locked balances.
- At least three transfers and the blocks containing them, opened in the explorer.
- Both clients open on the same chain file.
- Successful full verification in the second client.
- One detected attack using an actual file under the demo's `attacks` directory.
- The actual 100-block experiment produced by `npm run experiment`, including expected stake and observed block shares.

Screenshots must be actual unedited captures of the running program. The JSON and text evidence under `data/` can be inspected but does not replace the required screenshots.

## Final PDF

Once the student's draft, both contribution statements, actual screenshots, public branch and final hashes exist, format that material and export it to PDF. Confirm all attribution remains and the first and last contribution statements match. Submit the PDF and repository link through the LMS; the source folder or a zip does not replace the report.
