// [AI] Codex generated this actual-execution evidence collector; it creates no screenshots. // [AI] Codex
'use strict'; // [AI] Codex
const fs_artificial = require('node:fs'); // [AI] Codex
const path_artificial = require('node:path'); // [AI] Codex
const child_artificial = require('node:child_process'); // [AI] Codex
const { demo_artificial } = require('./demo_generated'); // [AI] Codex
const { experiment_artificial } = require('./experiment_generated'); // [AI] Codex
const { read_json_artificial, write_json_artificial } = require('./storage_generated'); // [AI] Codex
const { genBalance } = require('./transactions_generated'); // [AI] Codex
const { check_replay_llm, check_chain_llm } = require('./verification_generated'); // [AI] Codex
const { generate_keys_lm, encrypt_lm, decrypt_lm, operation_lm } = require('./asymmetric_generated'); // [AI] Codex
const { sign_synthetic, verify_synthetic } = require('./signature_generated'); // [AI] Codex
function assert_public_artificial(value_artificial) { // [AI] Codex
  if (!value_artificial || typeof value_artificial !== 'object') return; // [AI] Codex
  for (const [key_artificial, item_artificial] of Object.entries(value_artificial)) { // [AI] Codex
    if (['privateKey', 'd', 'p', 'q'].includes(key_artificial)) throw Error('Private key material cannot be exported'); // [AI] Codex
    assert_public_artificial(item_artificial); // [AI] Codex
  } // [AI] Codex
} // [AI] Codex
function capture_client_artificial(chain_artificial, wallet_artificial, name_artificial) { // [AI] Codex
  return new Promise((resolve_artificial, reject_artificial) => { // [AI] Codex
    const process_artificial = child_artificial.spawn(process.execPath, ['console_generated.js', '--chain', chain_artificial, '--wallet', wallet_artificial], { cwd: __dirname, stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true }); // [AI] Codex
    let output_artificial = '', stage_artificial = 0; // [AI] Codex
    const timer_artificial = setTimeout(() => { process_artificial.kill(); reject_artificial(Error('Client verification timed out')); }, 15000); // [AI] Codex
    process_artificial.on('error', error_artificial => { clearTimeout(timer_artificial); reject_artificial(error_artificial); }); // [AI] Codex
    process_artificial.stdout.on('data', bytes_artificial => { // [AI] Codex
      output_artificial += bytes_artificial.toString('utf8'); // [AI] Codex
      if (stage_artificial === 0 && output_artificial.includes('Choice: ')) { stage_artificial = 1; process_artificial.stdin.write('7\n'); } // [AI] Codex
      if (stage_artificial === 1 && output_artificial.includes('Blockchain is valid (llm)') && output_artificial.endsWith('Choice: ')) { stage_artificial = 2; process_artificial.stdin.end('0\n'); } // [AI] Codex
    }); // [AI] Codex
    process_artificial.stderr.on('data', bytes_artificial => { output_artificial += bytes_artificial.toString('utf8'); }); // [AI] Codex
    process_artificial.on('close', code_artificial => { // [AI] Codex
      clearTimeout(timer_artificial); // [AI] Codex
      if (code_artificial !== 0 || stage_artificial !== 2) reject_artificial(Error(name_artificial + ' failed: ' + output_artificial)); // [AI] Codex
      else resolve_artificial({ name: name_artificial, pid: process_artificial.pid, exitCode: code_artificial, verified: true, output: output_artificial }); // [AI] Codex
    }); // [AI] Codex
  }); // [AI] Codex
} // [AI] Codex
async function evidence_artificial() { // [AI] Codex
  const directory_artificial = path_artificial.resolve(__dirname, 'report', 'evidence'), run_artificial = path_artificial.resolve(__dirname, 'data', 'evidence-' + Date.now()); // [AI] Codex
  fs_artificial.mkdirSync(directory_artificial, { recursive: true }); // [AI] Codex
  const logs_artificial = [], originalLog_artificial = console.log; // [AI] Codex
  let demoResult_artificial, experimentResult_artificial; // [AI] Codex
  try { // [AI] Codex
    console.log = (...args_artificial) => { logs_artificial.push(args_artificial.join(' ')); originalLog_artificial(...args_artificial); }; // [AI] Codex
    demoResult_artificial = demo_artificial(path_artificial.join(run_artificial, 'demo')); // [AI] Codex
    experimentResult_artificial = experiment_artificial(100, path_artificial.join(run_artificial, 'experiment')); // [AI] Codex
  } finally { console.log = originalLog_artificial; } // [AI] Codex
  const tests_artificial = []; // [AI] Codex
  for (const file_artificial of ['../blockchain-assignment1/tests.js', 'tests_generated.js']) { // [AI] Codex
    const result_artificial = child_artificial.spawnSync(process.execPath, [file_artificial], { cwd: __dirname, encoding: 'utf8', windowsHide: true }); // [AI] Codex
    if (result_artificial.error || result_artificial.status !== 0) throw result_artificial.error || Error(result_artificial.stdout + result_artificial.stderr); // [AI] Codex
    tests_artificial.push({ suite: file_artificial, exitCode: result_artificial.status, output: result_artificial.stdout + result_artificial.stderr }); // [AI] Codex
  } // [AI] Codex
  const clients_artificial = await Promise.all([capture_client_artificial(demoResult_artificial.chain, demoResult_artificial.wallet, 'Client1_artificial'), capture_client_artificial(demoResult_artificial.chain, path_artificial.join(run_artificial, 'observer.wallet.json'), 'Client2_artificial')]); // [AI] Codex
  const state_artificial = read_json_artificial(demoResult_artificial.chain), context_artificial = check_replay_llm(state_artificial); // [AI] Codex
  const accounts_artificial = Object.entries(state_artificial.names).map(([address_artificial, name_artificial]) => ({ name: name_artificial, address: address_artificial, ...genBalance(context_artificial, address_artificial) })); // [AI] Codex
  const transfers_artificial = state_artificial.blocks.flatMap(block_artificial => block_artificial.transactions.filter(transaction_artificial => transaction_artificial.type === 'transfer').map(transaction_artificial => ({ block: block_artificial.number, id: transaction_artificial.id, note: transaction_artificial.note }))); // [AI] Codex
  const key1_artificial = generate_keys_lm(), key2_artificial = generate_keys_lm(), message_artificial = 'Educational UTF-8: \u04d9\u043b\u0435\u043c! '.repeat(10), signature_artificial = sign_synthetic(message_artificial, key1_artificial.privateKey); // [AI] Codex
  const crypto_artificial = { vectorEncrypted: operation_lm(65n, { n: '3233', e: '17' }).toString(), vectorDecrypted: operation_lm(2790n, { n: '3233', d: '2753' }).toString(), modulusBits: BigInt(key1_artificial.publicKey.n).toString(2).length, textRoundTrip: decrypt_lm(encrypt_lm(message_artificial, key1_artificial.publicKey), key1_artificial.privateKey) === message_artificial, validSignature: verify_synthetic(message_artificial, signature_artificial, key1_artificial.publicKey), changedMessage: verify_synthetic(message_artificial + '!', signature_artificial, key1_artificial.publicKey), wrongPublicKey: verify_synthetic(message_artificial, signature_artificial, key2_artificial.publicKey) }; // [AI] Codex
  const attacks_artificial = demoResult_artificial.attacks.map(attack_artificial => ({ attack: attack_artificial.attack, file: 'attacks/' + path_artificial.basename(attack_artificial.file), result: attack_artificial.result })); // [AI] Codex
  const summary_artificial = { generatedBy: 'Codex', generatedAt: new Date().toISOString(), evidenceType: 'Real program output and public JSON; not screenshots', verification: check_chain_llm(state_artificial), accounts: accounts_artificial, transfers: transfers_artificial, attacks: attacks_artificial, cryptography: crypto_artificial, experiment: { measuredBlocks: experimentResult_artificial.count, firstMeasuredBlock: 3, lastMeasuredBlock: 102, results: experimentResult_artificial.results }, tests: tests_artificial.map(test_artificial => ({ suite: test_artificial.suite, exitCode: test_artificial.exitCode })), clients: clients_artificial.map(client_artificial => ({ name: client_artificial.name, pid: client_artificial.pid, exitCode: client_artificial.exitCode, verified: client_artificial.verified, chain: 'demo-chain.json' })), privateWalletsExported: false, screenshotsCaptured: false }; // [AI] Codex
  assert_public_artificial(summary_artificial); // [AI] Codex
  assert_public_artificial(state_artificial); // [AI] Codex
  write_json_artificial(path_artificial.join(directory_artificial, 'summary.json'), summary_artificial); // [AI] Codex
  write_json_artificial(path_artificial.join(directory_artificial, 'demo-chain.json'), state_artificial); // [AI] Codex
  write_json_artificial(path_artificial.join(directory_artificial, 'experiment-chain.json'), read_json_artificial(experimentResult_artificial.chain)); // [AI] Codex
  for (let index_artificial = 0; index_artificial < attacks_artificial.length; index_artificial++) write_json_artificial(path_artificial.join(directory_artificial, attacks_artificial[index_artificial].file), read_json_artificial(demoResult_artificial.attacks[index_artificial].file)); // [AI] Codex
  const normalize_artificial = text_artificial => text_artificial.replaceAll(__dirname + path_artificial.sep, './'); // [AI] Codex
  fs_artificial.writeFileSync(path_artificial.join(directory_artificial, 'execution.txt'), normalize_artificial(logs_artificial.join('\n')) + '\n', 'utf8'); // [AI] Codex
  fs_artificial.writeFileSync(path_artificial.join(directory_artificial, 'tests.txt'), tests_artificial.map(test_artificial => test_artificial.output).join('\n'), 'utf8'); // [AI] Codex
  for (const client_artificial of clients_artificial) fs_artificial.writeFileSync(path_artificial.join(directory_artificial, client_artificial.name + '.txt'), normalize_artificial(client_artificial.output), 'utf8'); // [AI] Codex
  originalLog_artificial('Evidence saved to report/evidence. Both independent client processes verified the same chain. No private wallets were exported.'); // [AI] Codex
  return summary_artificial; // [AI] Codex
} // [AI] Codex
if (require.main === module) evidence_artificial().catch(error_artificial => { console.error(error_artificial.message); process.exitCode = 1; }); // [AI] Codex
module.exports = { evidence_artificial }; // [AI] Codex
