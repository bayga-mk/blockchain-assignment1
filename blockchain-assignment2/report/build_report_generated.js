// [AI] Codex generated this report builder and all technical explanations. It does not invent student work or screenshots. // [AI] Codex
'use strict'; // [AI] Codex
const fs_artificial = require('node:fs'); // [AI] Codex
const path_artificial = require('node:path'); // [AI] Codex
const child_artificial = require('node:child_process'); // [AI] Codex
let PDFDocument_artificial; // [AI] Codex
try { PDFDocument_artificial = require('pdfkit'); } catch { try { PDFDocument_artificial = require('node:module').createRequire(path_artificial.resolve(__dirname, '../../.report-tools/package.json'))('pdfkit'); } catch { throw Error('Install optional report tools with npm install --prefix report, then rerun npm run report'); } } // [AI] Codex
const root_artificial = path_artificial.resolve(__dirname, '..'), repo_artificial = path_artificial.resolve(root_artificial, '..'); // [AI] Codex
const evidence_artificial = JSON.parse(fs_artificial.readFileSync(path_artificial.join(__dirname, 'evidence/summary.json'), 'utf8')); // [AI] Codex
const testText_artificial = fs_artificial.readFileSync(path_artificial.join(__dirname, 'evidence/tests.txt'), 'utf8'); // [AI] Codex
const testCount_artificial = [...testText_artificial.matchAll(/tests (\d+)/g)].reduce((sum_artificial, match_artificial) => sum_artificial + Number(match_artificial[1]), 0); // [AI] Codex
const git_artificial = args_artificial => child_artificial.execFileSync('git', args_artificial, { cwd: repo_artificial, encoding: 'utf8', windowsHide: true }).trim(); // [AI] Codex
const commit_artificial = process.env.REPORT_COMMIT || git_artificial(['rev-parse', 'HEAD']); // [AI] Codex
const log_artificial = git_artificial(['log', '--format=%h %an | %s', '-16']); // [AI] Codex
const outputDirectory_artificial = path_artificial.join(root_artificial, 'output/pdf'); // [AI] Codex
fs_artificial.mkdirSync(outputDirectory_artificial, { recursive: true }); // [AI] Codex
const output_artificial = path_artificial.join(outputDirectory_artificial, 'Assignment_2_Report.pdf'); // [AI] Codex
const doc_artificial = new PDFDocument_artificial({ size: 'A4', margins: { top: 48, left: 48, right: 48, bottom: 48 }, bufferPages: true, info: { Title: 'Assignment 2 - AI-attributed implementation report', Author: 'Codex', Subject: 'Accounts, signatures, UTXO and Proof of Stake; actual execution evidence' } }); // [AI] Codex
const stream_artificial = fs_artificial.createWriteStream(output_artificial); // [AI] Codex
doc_artificial.pipe(stream_artificial); // [AI] Codex
const statement_artificial = 'I did not do this assignment myself. It was done by Codex.'; // [AI] Codex
function text_artificial(value_artificial, options_artificial = {}) { doc_artificial.font('Times-Roman').fontSize(11).fillColor('#18202a').text(value_artificial, { lineGap: 3, ...options_artificial }).moveDown(0.6); } // [AI] Codex
function heading_artificial(value_artificial) { doc_artificial.font('Times-Bold').fontSize(17).fillColor('#15334f').text(value_artificial).moveDown(0.65); } // [AI] Codex
function small_artificial(value_artificial) { text_artificial(value_artificial, { lineGap: 2 }); } // [AI] Codex
function page_artificial(title_artificial) { doc_artificial.addPage(); heading_artificial(title_artificial); } // [AI] Codex
function code_artificial(value_artificial) { doc_artificial.font('Courier').fontSize(8.2).fillColor('#111827').text(value_artificial, { lineGap: 1.6, width: doc_artificial.page.width - 96 }).moveDown(1); } // [AI] Codex
function table_artificial(headers_artificial, rows_artificial, widths_artificial) { // [AI] Codex
  const startX_artificial = 48; // [AI] Codex
  const all_artificial = [headers_artificial, ...rows_artificial]; // [AI] Codex
  all_artificial.forEach((row_artificial, index_artificial) => { // [AI] Codex
    doc_artificial.font(index_artificial === 0 ? 'Times-Bold' : 'Times-Roman').fontSize(10); // [AI] Codex
    const heights_artificial = row_artificial.map((cell_artificial, column_artificial) => doc_artificial.heightOfString(String(cell_artificial), { width: widths_artificial[column_artificial] - 12 })); // [AI] Codex
    const height_artificial = Math.max(...heights_artificial) + 14; // [AI] Codex
    if (doc_artificial.y + height_artificial > doc_artificial.page.height - 60) doc_artificial.addPage(); // [AI] Codex
    const y_artificial = doc_artificial.y; // [AI] Codex
    let x_artificial = startX_artificial; // [AI] Codex
    row_artificial.forEach((cell_artificial, column_artificial) => { // [AI] Codex
      doc_artificial.rect(x_artificial, y_artificial, widths_artificial[column_artificial], height_artificial).fillAndStroke(index_artificial === 0 ? '#e8edf2' : '#ffffff', '#cfd6dd'); // [AI] Codex
      doc_artificial.fillColor('#18202a').text(String(cell_artificial), x_artificial + 6, y_artificial + 7, { width: widths_artificial[column_artificial] - 12, lineGap: 1 }); // [AI] Codex
      x_artificial += widths_artificial[column_artificial]; // [AI] Codex
    }); // [AI] Codex
    doc_artificial.x = startX_artificial; // [AI] Codex
    doc_artificial.y = y_artificial + height_artificial; // [AI] Codex
  }); // [AI] Codex
  doc_artificial.moveDown(); // [AI] Codex
} // [AI] Codex
function excerpt_artificial(file_artificial, needle_artificial, count_artificial) { // [AI] Codex
  const lines_artificial = fs_artificial.readFileSync(path_artificial.join(root_artificial, file_artificial), 'utf8').split(/\r?\n/); // [AI] Codex
  const first_artificial = lines_artificial.findIndex(line_artificial => line_artificial.includes(needle_artificial)); // [AI] Codex
  if (first_artificial < 0) throw Error('Snippet not found: ' + needle_artificial); // [AI] Codex
  text_artificial('Source: blockchain-assignment2/' + file_artificial + ', lines ' + (first_artificial + 1) + '-' + Math.min(lines_artificial.length, first_artificial + count_artificial) + '. Selected by Codex; written by Codex.'); // [AI] Codex
  code_artificial(lines_artificial.slice(first_artificial, first_artificial + count_artificial).map((line_artificial, index_artificial) => String(first_artificial + index_artificial + 1).padStart(3) + '  ' + line_artificial).join('\n')); // [AI] Codex
} // [AI] Codex
text_artificial(statement_artificial); // [AI] Codex
doc_artificial.font('Times-Bold').fontSize(25).fillColor('#15334f').text('Blockchain Technologies 1\nAssignment 2').moveDown(0.6); // [AI] Codex
heading_artificial('Accounts, signatures, UTXO and Proof of Stake'); // [AI] Codex
text_artificial('AI-attributed reference implementation report. All code, selected excerpts and technical notes in this report were prepared by Codex. No independent student implementation, personally selected snippets or student-authored explanations were supplied. These technical notes do not replace the student draft required by section 3.2.'); // [AI] Codex
text_artificial('Repository: https://github.com/bayga-mk/blockchain-assignment1\nBranch: assignment-2\nAssignment 1 commit: ac194baac40491a711ce8ffe8ca059bf517b1eac\nImplementation snapshot: ' + commit_artificial); // [AI] Codex
text_artificial('Executed evidence: ' + evidence_artificial.generatedAt + '\nPrepared: ' + new Date().toISOString().slice(0, 10) + '\nAssistant author: Codex'); // [AI] Codex
text_artificial('Learning project only. The keys are small, randomness is not secure, wallet keys are plaintext and the code is unaudited. Never use it for real data or real money.'); // [AI] Codex
table_artificial(['Task', 'Student work supplied', 'Tool contribution'], [['1. Asymmetric encryption', 'None', 'All implementation: Codex'], ['2. Signature', 'None', 'All implementation: Codex'], ['3. Wallets', 'None', 'All implementation: Codex'], ['4. Transactions / UTXO', 'None', 'All implementation: Codex'], ['5. Proof of Stake', 'None', 'All implementation: Codex'], ['6. Verification', 'None', 'All implementation: Codex'], ['7. Console / explorer', 'None', 'All implementation: Codex']], [152, 145, 202]); // [AI] Codex
text_artificial('Assessment limit: this implementation exceeds the assignment\'s permitted AI shares. Task 1 and Task 2 were model-written, and Tasks 4-7 exceed their allowed tool contributions. Its operation must not be presented as proof of independent student authorship.'); // [AI] Codex
page_artificial('Task 1. Asymmetric encryption'); // [AI] Codex
text_artificial('Feature: educational RSA with a 512-bit modulus, manual modular exponentiation, Euclidean arithmetic, Miller-Rabin probable-prime tests and UTF-8 chunk encryption.'); // [AI] Codex
excerpt_artificial('asymmetric_generated.js', 'function generate_keys_lm()', 8); // [AI] Codex
text_artificial('Technical note by Codex: Key generation chooses two distinct 256-bit probable primes and computes the modulus and private exponent. Each candidate is checked by the module\'s own Miller-Rabin procedure, and all modular arithmetic is implemented with permitted BigInt operations. Encryption splits UTF-8 bytes into values smaller than the modulus and keeps each block\'s byte length so decryption preserves leading zeros. This is a teaching implementation with unpadded RSA and Math.random, not a secure encryption product.'); // [AI] Codex
text_artificial('Use of tools: the user asked Codex to complete the assignment; Codex supplied the mathematics, key generation, encryption, decryption and tests. Functions use the _lm suffix and lines retain "from model". No student credit is claimed for this task.'); // [AI] Codex
table_artificial(['Actual check', 'Observed result'], [['Supplied example', '65 encrypts to ' + evidence_artificial.cryptography.vectorEncrypted + '; decrypts to ' + evidence_artificial.cryptography.vectorDecrypted], ['Generated modulus', evidence_artificial.cryptography.modulusBits + ' bits'], ['Chunked UTF-8 round trip', String(evidence_artificial.cryptography.textRoundTrip)], ['Wrong key', 'Does not recover the nonempty tested plaintext; covered in tests']], [225, 274]); // [AI] Codex
page_artificial('Task 2. Digital signature'); // [AI] Codex
excerpt_artificial('signature_generated.js', 'function sign_synthetic', 10); // [AI] Codex
text_artificial('Technical note by Codex: The signature module imports SHA-256 from Assignment 1 and the RSA operation from Task 1. Signing hashes the supplied message and applies the private-key operation, while verification applies the public-key operation and compares the recovered value with the digest. The 256-bit digest fits inside this implementation\'s 512-bit modulus, so no hash reduction is required. Transaction inputs sign the transaction ID, and validators sign the block hash string, binding their respective content through those digests.'); // [AI] Codex
text_artificial('Use of tools: Codex supplied the complete short functions and tests. Names and comments use "synthetic". The statements here are assistant-authored notes, not student-authored explanations.'); // [AI] Codex
table_artificial(['Case', 'Observed verification'], [['Original message, correct public key', String(evidence_artificial.cryptography.validSignature)], ['Changed message', String(evidence_artificial.cryptography.changedMessage)], ['Wrong public key', String(evidence_artificial.cryptography.wrongPublicKey)]], [320, 179]); // [AI] Codex
page_artificial('Task 3. Accounts and wallets'); // [AI] Codex
excerpt_artificial('wallet_generated.js', 'function create_account_artificial', 12); // [AI] Codex
text_artificial('Technical note by Codex: A wallet stores several named accounts, each with a full public-key address and a local private key. Wallet loading checks that the key pair can sign and verify a fixed consistency message. Account registration queues a 100-coin faucet transaction, which is counted only after confirmation, and the starting validator receives no faucet. Available and locked balances are computed from the replayed UTXO set rather than stored balance fields.'); // [AI] Codex
text_artificial('Use of tools: Codex supplied the wallet and sample names Alice_artificial and Bob_artificial; the required starting-validator name is Victor_bot. Private wallets are ignored by Git and were not exported with the report evidence. The following table shows final demo balances after subsequent rewards and transfers, not only the initial 70/130 milestone.'); // [AI] Codex
table_artificial(['Account', 'Available coins', 'Locked coins'], evidence_artificial.accounts.map(account_artificial => [account_artificial.name, account_artificial.available, account_artificial.locked]), [239, 130, 130]); // [AI] Codex
page_artificial('Task 4. Transactions and UTXO'); // [AI] Codex
excerpt_artificial('transactions_generated.js', 'const genRef = genInput.txid', 14); // [AI] Codex
text_artificial('Technical note by Codex: Each transaction ID hashes a fixed-order payload that excludes signatures and includes type, input references, outputs, note and timestamp. Inputs reference earlier outputs, and signature checks use the owner public key recorded in those outputs. Validation rejects missing or spent inputs, repeated references, mixed owners, bad signatures, nonpositive or fractional amounts, unequal totals and invalid lock transitions. Waiting transactions are replayed in order on a copy of confirmed UTXOs so their inputs are reserved and an earlier waiting output can be consumed once.'); // [AI] Codex
text_artificial('Use of tools: Codex supplied all rules and transaction construction, exceeding this task\'s AI share. Names begin with gen and lines retain "generated". No transaction validation code is claimed as student work.'); // [AI] Codex
text_artificial('Scenario checks passed: a 100-coin Alice input sends 30 to Bob and returns 70 change; the confirmed balances are Alice 70 and Bob 130. An attempted 500-coin transfer is rejected. After Bob locks 50 coins, his attempted 130-coin transfer is rejected because locked coins are unavailable. Partial unstaking retains locked change, and removing the last locked coins is rejected.'); // [AI] Codex
page_artificial('Task 5. Proof of Stake'); // [AI] Codex
excerpt_artificial('pos_generated.js', 'function select_validatorbot', 12); // [AI] Codex
text_artificial('Technical note by Codex: Stakes aggregate all locked outputs by public-key address before the proposed block\'s transactions. Addresses are sorted using the default string order, and SHA-256 of the previous hash followed by the decimal block number supplies a reproducible ticket modulo total locked coins. The first running stake total greater than the ticket selects the validator, whose wallet signs the header hash. The block contains one 10-coin unlocked reward, and a client without the selected key reports whose turn it is.'); // [AI] Codex
text_artificial('Use of tools: Codex supplied the full implementation; bot names and comments remain. This exceeds the task\'s permitted AI contribution.'); // [AI] Codex
text_artificial('Actual experiment: 100 measured blocks after setup blocks 1-2, with unchanged stakes 50/30/20. Rewards remain unlocked. Shares may differ from their stake percentages in a finite sample; no count was replaced or selected to force agreement.'); // [AI] Codex
table_artificial(['Validator', 'Stake share', 'Blocks', 'Observed share'], evidence_artificial.experiment.results.map(result_artificial => [result_artificial.name, result_artificial.expectedPercent + '%', result_artificial.blocks, result_artificial.actualPercent.toFixed(1) + '%']), [199, 100, 90, 110]); // [AI] Codex
page_artificial('Task 6. Full verification'); // [AI] Codex
excerpt_artificial('verification_generated.js', 'const expected_llm = select_validatorbot', 15); // [AI] Codex
text_artificial('Technical note by Codex: Verification starts with an empty UTXO set and applies every transaction in block order. It checks block structure, numbering, previous hashes, Merkle roots, header hashes, transaction ownership and signatures, lock rules and double spending. Each later validator is recomputed from the pre-block stake and its block signature is verified, while faucet and reward allocation rules are enforced. The supply check includes locked outputs and requires 50 plus 100 per confirmed faucet account plus 10 per non-genesis block, with the first error reported by block number.'); // [AI] Codex
text_artificial('Use of tools: Codex supplied all replay checks and diagnostics; check..._llm names and llm comments remain. This exceeds the task\'s permitted AI share.'); // [AI] Codex
table_artificial(['Attack copy', 'Actual first error'], evidence_artificial.attacks.map(attack_artificial => [attack_artificial.attack, attack_artificial.result]), [150, 349]); // [AI] Codex
page_artificial('Task 7. Console client and explorer'); // [AI] Codex
excerpt_artificial('views_generated.js', 'function va_accounts', 13); // [AI] Codex
text_artificial('Technical note by Codex: The console preserves the Assignment 1 interaction style and adds account creation, transfers, stake, unstake and block creation. The explorer shows block headers, validator addresses, signatures and full transaction inputs and outputs, and transaction search distinguishes waiting from confirmed status. Account history shows relevant transactions and confirmed available and locked balances, with a separate pending projection in the accounts screen. Every assistant-generated screen ends with View: virtual assistant, and the display functions use the va_ prefix.'); // [AI] Codex
text_artificial('Use of tools: Codex supplied all views and the console controller, exceeding this task\'s AI share. Both interactive and command modes use the same service and verification modules.'); // [AI] Codex
text_artificial('Actual demo transfers and explorer block numbers:'); // [AI] Codex
for (const transfer_artificial of evidence_artificial.transfers) { text_artificial('Block ' + transfer_artificial.block + ': ' + transfer_artificial.note); code_artificial(transfer_artificial.id); } // [AI] Codex
page_artificial('Execution evidence and two-client check'); // [AI] Codex
text_artificial('The evidence collector ran the real program, not a simulated result. Public chain copies, attack copies, test output and two independent interactive client logs are stored under blockchain-assignment2/report/evidence. Two separate processes opened the same chain, selected Verify and exited successfully.'); // [AI] Codex
table_artificial(['Client', 'Process ID', 'Verified', 'Exit code'], evidence_artificial.clients.map(client_artificial => [client_artificial.name, client_artificial.pid, String(client_artificial.verified), client_artificial.exitCode]), [209, 100, 100, 90]); // [AI] Codex
text_artificial('Test result: ' + testCount_artificial + ' tests passed across the existing Assignment 1 suite and the new Assignment 2 suite. The tests include the RSA vector, UTF-8 encryption, signatures, UTXO rejection rules, staking transitions, replay, all four attack copies, existing Merkle proofs, shared-file operations and the 100-block experiment.'); // [AI] Codex
text_artificial('Evidence format limitation: these are actual text logs and JSON outputs, not screenshots. No genuine GUI screenshots were captured. The assignment specifically requests screenshots of two clients, accounts, transactions, explorer blocks, one attack and the experiment; those remain to be taken from the running console. This report does not substitute generated or drawn images for that requirement.'); // [AI] Codex
code_artificial(evidence_artificial.attacks.map(attack_artificial => attack_artificial.attack + '\n  ' + attack_artificial.result).join('\n\n')); // [AI] Codex
text_artificial('Both exported normal chains pass full verification. The four attack copies fail for the listed reasons. Private key fields are rejected by the exporter and no wallet is included in the public evidence.'); // [AI] Codex
page_artificial('Reproduction, repository and limits'); // [AI] Codex
text_artificial('Run from the repository root, or enter blockchain-assignment2 first. The application requires Node.js 18 or newer and no package installation. The optional PDF builder uses separate report-only dependencies.'); // [AI] Codex
code_artificial('npm start\nnpm test\nnpm run demo\nnpm run experiment\nnpm run evidence\n\n# From blockchain-assignment2, optional report tools:\nnpm install --prefix report\nnpm run report'); // [AI] Codex
text_artificial('Keep both assignment folders together: Assignment 2 imports ../blockchain-assignment1/hash and ../blockchain-assignment1/merkle. A new chain is stored separately from the old proof-of-work chain. The starting validator has 50 locked coins, while subsequent accounts receive a confirmed faucet of 100.'); // [AI] Codex
text_artificial('The extracted project originally lacked Git metadata. A local baseline snapshot was created, then the original public Assignment 1 history was fetched; the tracked trees were identical and an explicit merge connected both histories without rewriting them. The initial local snapshot used the preconfigured Git identity, while later implementation commits explicitly identify Codex. Branch assignment1 and the local assignment-1 snapshot are preserved.'); // [AI] Codex
text_artificial('Known limitations: single-machine shared JSON, no real network or production consensus, unauthenticated educational faucet registration, plaintext wallets, insecure randomness, small unpadded RSA keys and JavaScript safe-integer coin limits. Exclusive per-file write locks and atomic replacements protect ordinary client writes; stale lock directories require manual removal only after all clients stop.'); // [AI] Codex
text_artificial('Required student material remains absent: independently written implementation, student-authored task explanations, personally chosen snippets and real screenshots. This report is a transparent technical record by Codex and must not be relabeled as independent work.'); // [AI] Codex
page_artificial('Commit record and final contribution statement'); // [AI] Codex
text_artificial('Repository: https://github.com/bayga-mk/blockchain-assignment1\nBranch: assignment-2\nOriginal Assignment 1 final commit: ac194baac40491a711ce8ffe8ca059bf517b1eac\nImplementation snapshot documented here: ' + commit_artificial); // [AI] Codex
text_artificial('Recent commit record (full history and author details remain available in Git):'); // [AI] Codex
code_artificial(log_artificial); // [AI] Codex
text_artificial('Contribution repeated from the first page:'); // [AI] Codex
text_artificial(statement_artificial); // [AI] Codex
text_artificial('All Assignment 2 source, tests, demonstrations, excerpt selections and explanations in this reference were created by Codex. The student must preserve the required attribution, provide any later independent contributions truthfully and attend the required defense. No grade or academic acceptance is claimed by this report.'); // [AI] Codex
const range_artificial = doc_artificial.bufferedPageRange(); // [AI] Codex
for (let index_artificial = range_artificial.start; index_artificial < range_artificial.start + range_artificial.count; index_artificial++) { // [AI] Codex
  doc_artificial.switchToPage(index_artificial); // [AI] Codex
  const bottom_artificial = doc_artificial.page.margins.bottom; // [AI] Codex
  doc_artificial.page.margins.bottom = 0; // [AI] Codex
  doc_artificial.font('Times-Roman').fontSize(8).fillColor('#56616d').text('Assignment 2 | Codex reference | Page ' + (index_artificial + 1) + ' of ' + range_artificial.count, 48, doc_artificial.page.height - 30, { lineBreak: false }); // [AI] Codex
  doc_artificial.page.margins.bottom = bottom_artificial; // [AI] Codex
} // [AI] Codex
doc_artificial.end(); // [AI] Codex
stream_artificial.on('finish', () => console.log('Report created: ' + output_artificial)); // [AI] Codex
stream_artificial.on('error', error_artificial => { console.error(error_artificial.message); process.exitCode = 1; }); // [AI] Codex
