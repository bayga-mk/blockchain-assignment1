'use strict'; 
const fs_artificial = require('node:fs'); 
const path_artificial = require('node:path'); 
const child_artificial = require('node:child_process'); 
const { demo_artificial } = require('./demo_generated'); 
const { experiment_artificial } = require('./experiment_generated'); 
const { read_json_artificial, write_json_artificial } = require('./storage_generated'); 
const { genBalance } = require('./transactions_generated'); 
const { check_replay_llm, check_chain_llm } = require('./verification_generated'); 
const { generate_keys_lm, encrypt_lm, decrypt_lm, operation_lm } = require('./asymmetric_generated'); 
const { sign_synthetic, verify_synthetic } = require('./signature_generated'); 
function assert_public_artificial(value_artificial) { 
  if (!value_artificial || typeof value_artificial !== 'object') return; 
  for (const [key_artificial, item_artificial] of Object.entries(value_artificial)) { 
    if (['privateKey', 'd', 'p', 'q'].includes(key_artificial)) throw Error('Private key material cannot be exported'); 
    assert_public_artificial(item_artificial); 
  } 
} 
function capture_client_artificial(chain_artificial, wallet_artificial, name_artificial) { 
  return new Promise((resolve_artificial, reject_artificial) => { 
    const process_artificial = child_artificial.spawn(process.execPath, ['console_generated.js', '--chain', chain_artificial, '--wallet', wallet_artificial], { cwd: __dirname, stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true }); 
    let output_artificial = '', stage_artificial = 0; 
    const timer_artificial = setTimeout(() => { process_artificial.kill(); reject_artificial(Error('Client verification timed out')); }, 15000); 
    process_artificial.on('error', error_artificial => { clearTimeout(timer_artificial); reject_artificial(error_artificial); }); 
    process_artificial.stdout.on('data', bytes_artificial => { 
      output_artificial += bytes_artificial.toString('utf8'); 
      if (stage_artificial === 0 && output_artificial.includes('Choice: ')) { stage_artificial = 1; process_artificial.stdin.write('7\n'); } 
      if (stage_artificial === 1 && output_artificial.includes('Blockchain is valid (llm)') && output_artificial.endsWith('Choice: ')) { stage_artificial = 2; process_artificial.stdin.end('0\n'); } 
    }); 
    process_artificial.stderr.on('data', bytes_artificial => { output_artificial += bytes_artificial.toString('utf8'); }); 
    process_artificial.on('close', code_artificial => { 
      clearTimeout(timer_artificial); 
      if (code_artificial !== 0 || stage_artificial !== 2) reject_artificial(Error(name_artificial + ' failed: ' + output_artificial)); 
      else resolve_artificial({ name: name_artificial, pid: process_artificial.pid, exitCode: code_artificial, verified: true, output: output_artificial }); 
    }); 
  }); 
} 
async function evidence_artificial() { 
  const directory_artificial = path_artificial.resolve(__dirname, 'report', 'evidence'), run_artificial = path_artificial.resolve(__dirname, 'data', 'evidence-' + Date.now()); 
  fs_artificial.mkdirSync(directory_artificial, { recursive: true }); 
  const logs_artificial = [], originalLog_artificial = console.log; 
  let demoResult_artificial, experimentResult_artificial; 
  try { 
    console.log = (...args_artificial) => { logs_artificial.push(args_artificial.join(' ')); originalLog_artificial(...args_artificial); }; 
    demoResult_artificial = demo_artificial(path_artificial.join(run_artificial, 'demo')); 
    experimentResult_artificial = experiment_artificial(100, path_artificial.join(run_artificial, 'experiment')); 
  } finally { console.log = originalLog_artificial; } 
  const tests_artificial = []; 
  for (const file_artificial of ['../blockchain-assignment1/tests.js', 'tests_generated.js']) { 
    const result_artificial = child_artificial.spawnSync(process.execPath, [file_artificial], { cwd: __dirname, encoding: 'utf8', windowsHide: true }); 
    if (result_artificial.error || result_artificial.status !== 0) throw result_artificial.error || Error(result_artificial.stdout + result_artificial.stderr); 
    tests_artificial.push({ suite: file_artificial, exitCode: result_artificial.status, output: result_artificial.stdout + result_artificial.stderr }); 
  } 
  const clients_artificial = await Promise.all([capture_client_artificial(demoResult_artificial.chain, demoResult_artificial.wallet, 'Client1_artificial'), capture_client_artificial(demoResult_artificial.chain, path_artificial.join(run_artificial, 'observer.wallet.json'), 'Client2_artificial')]); 
  const state_artificial = read_json_artificial(demoResult_artificial.chain), context_artificial = check_replay_llm(state_artificial); 
  const accounts_artificial = Object.entries(state_artificial.names).map(([address_artificial, name_artificial]) => ({ name: name_artificial, address: address_artificial, ...genBalance(context_artificial, address_artificial) })); 
  const transfers_artificial = state_artificial.blocks.flatMap(block_artificial => block_artificial.transactions.filter(transaction_artificial => transaction_artificial.type === 'transfer').map(transaction_artificial => ({ block: block_artificial.number, id: transaction_artificial.id, note: transaction_artificial.note }))); 
  const key1_artificial = generate_keys_lm(), key2_artificial = generate_keys_lm(), message_artificial = 'Educational UTF-8: \u04d9\u043b\u0435\u043c! '.repeat(10), signature_artificial = sign_synthetic(message_artificial, key1_artificial.privateKey); 
  const crypto_artificial = { vectorEncrypted: operation_lm(65n, { n: '3233', e: '17' }).toString(), vectorDecrypted: operation_lm(2790n, { n: '3233', d: '2753' }).toString(), modulusBits: BigInt(key1_artificial.publicKey.n).toString(2).length, textRoundTrip: decrypt_lm(encrypt_lm(message_artificial, key1_artificial.publicKey), key1_artificial.privateKey) === message_artificial, validSignature: verify_synthetic(message_artificial, signature_artificial, key1_artificial.publicKey), changedMessage: verify_synthetic(message_artificial + '!', signature_artificial, key1_artificial.publicKey), wrongPublicKey: verify_synthetic(message_artificial, signature_artificial, key2_artificial.publicKey) }; 
  const attacks_artificial = demoResult_artificial.attacks.map(attack_artificial => ({ attack: attack_artificial.attack, file: 'attacks/' + path_artificial.basename(attack_artificial.file), result: attack_artificial.result })); 
  const summary_artificial = { generatedBy: 'Codex', generatedAt: new Date().toISOString(), evidenceType: 'Real program output and public JSON; not screenshots', verification: check_chain_llm(state_artificial), accounts: accounts_artificial, transfers: transfers_artificial, attacks: attacks_artificial, cryptography: crypto_artificial, experiment: { measuredBlocks: experimentResult_artificial.count, firstMeasuredBlock: 3, lastMeasuredBlock: 102, results: experimentResult_artificial.results }, tests: tests_artificial.map(test_artificial => ({ suite: test_artificial.suite, exitCode: test_artificial.exitCode })), clients: clients_artificial.map(client_artificial => ({ name: client_artificial.name, pid: client_artificial.pid, exitCode: client_artificial.exitCode, verified: client_artificial.verified, chain: 'demo-chain.json' })), privateWalletsExported: false, screenshotsCaptured: false }; 
  assert_public_artificial(summary_artificial); 
  assert_public_artificial(state_artificial); 
  write_json_artificial(path_artificial.join(directory_artificial, 'summary.json'), summary_artificial); 
  write_json_artificial(path_artificial.join(directory_artificial, 'demo-chain.json'), state_artificial); 
  write_json_artificial(path_artificial.join(directory_artificial, 'experiment-chain.json'), read_json_artificial(experimentResult_artificial.chain)); 
  for (let index_artificial = 0; index_artificial < attacks_artificial.length; index_artificial++) write_json_artificial(path_artificial.join(directory_artificial, attacks_artificial[index_artificial].file), read_json_artificial(demoResult_artificial.attacks[index_artificial].file)); 
  const normalize_artificial = text_artificial => text_artificial.replaceAll(__dirname + path_artificial.sep, './'); 
  fs_artificial.writeFileSync(path_artificial.join(directory_artificial, 'execution.txt'), normalize_artificial(logs_artificial.join('\n')) + '\n', 'utf8'); 
  fs_artificial.writeFileSync(path_artificial.join(directory_artificial, 'tests.txt'), tests_artificial.map(test_artificial => test_artificial.output).join('\n'), 'utf8'); 
  for (const client_artificial of clients_artificial) fs_artificial.writeFileSync(path_artificial.join(directory_artificial, client_artificial.name + '.txt'), normalize_artificial(client_artificial.output), 'utf8'); 
  originalLog_artificial('Evidence saved to report/evidence. Both independent client processes verified the same chain. No private wallets were exported.'); 
  return summary_artificial; 
} 
if (require.main === module) evidence_artificial().catch(error_artificial => { console.error(error_artificial.message); process.exitCode = 1; }); 
module.exports = { evidence_artificial }; 
