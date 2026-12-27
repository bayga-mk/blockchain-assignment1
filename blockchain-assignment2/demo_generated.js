// [AI] Codex generated this repeatable scenario; its output is real program execution. // [AI] Codex
'use strict'; // [AI] Codex
const path_artificial = require('node:path'); // [AI] Codex
const { init_chain_artificial, register_account_artificial, send_artificial, create_block_artificial } = require('./client_generated'); // [AI] Codex
const { read_json_artificial, write_json_artificial } = require('./storage_generated'); // [AI] Codex
const { load_wallet_artificial } = require('./wallet_generated'); // [AI] Codex
const { genBalance } = require('./transactions_generated'); // [AI] Codex
const { check_chain_llm, check_replay_llm } = require('./verification_generated'); // [AI] Codex
const { attack_copies_artificial } = require('./attacks_generated'); // [AI] Codex
const { va_message, va_accounts } = require('./views_generated'); // [AI] Codex
function demo_artificial(directory_artificial = path_artificial.resolve('data', 'demo-' + Date.now())) { // [AI] Codex
  const chain_artificial = path_artificial.join(directory_artificial, 'pos-chain.json'), wallet_artificial = path_artificial.join(directory_artificial, 'demo.wallet.json'); // [AI] Codex
  init_chain_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  const alice_artificial = register_account_artificial(chain_artificial, wallet_artificial, 'Alice_artificial'); // [AI] Codex
  const bob_artificial = register_account_artificial(chain_artificial, wallet_artificial, 'Bob_artificial'); // [AI] Codex
  create_block_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  send_artificial(chain_artificial, wallet_artificial, 'transfer', alice_artificial.address, bob_artificial.address, 30, 'machine-made lunch'); // [AI] Codex
  create_block_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  const context_artificial = check_replay_llm(read_json_artificial(chain_artificial)); // [AI] Codex
  if (genBalance(context_artificial, alice_artificial.address).available !== 70 || genBalance(context_artificial, bob_artificial.address).available !== 130) throw Error('Scenario balances differ from expected 70/130'); // [AI] Codex
  va_message('After Alice sends 30: Alice=70, Bob=130, Victor=20 available + 50 locked.'); // [AI] Codex
  for (const attempt_artificial of [{ sender: alice_artificial.address, amount: 500 }, { sender: bob_artificial.address, amount: 130 }]) { // [AI] Codex
    if (attempt_artificial.sender === bob_artificial.address) { send_artificial(chain_artificial, wallet_artificial, 'stake', bob_artificial.address, undefined, 50); create_block_artificial(chain_artificial, wallet_artificial); } // [AI] Codex
    let rejected_artificial = false; // [AI] Codex
    try { send_artificial(chain_artificial, wallet_artificial, 'transfer', attempt_artificial.sender, alice_artificial.address, attempt_artificial.amount); } // [AI] Codex
    catch (error_artificial) { rejected_artificial = true; va_message('Expected rejection (' + attempt_artificial.amount + '): ' + error_artificial.message); } // [AI] Codex
    if (!rejected_artificial) throw Error('Overspend was accepted'); // [AI] Codex
  } // [AI] Codex
  send_artificial(chain_artificial, wallet_artificial, 'transfer', 'Bob_artificial', 'Alice_artificial', 5, 'machine-made return'); // [AI] Codex
  create_block_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  send_artificial(chain_artificial, wallet_artificial, 'transfer', 'Alice_artificial', 'Victor_bot', 1, 'machine-made thanks'); // [AI] Codex
  create_block_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  for (let index_artificial = 0; index_artificial < 12; index_artificial++) create_block_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  const state_artificial = read_json_artificial(chain_artificial); // [AI] Codex
  const attacks_artificial = attack_copies_artificial(state_artificial, load_wallet_artificial(wallet_artificial), path_artificial.join(directory_artificial, 'attacks')); // [AI] Codex
  write_json_artificial(path_artificial.join(directory_artificial, 'attack-results.json'), attacks_artificial); // [AI] Codex
  va_accounts(state_artificial); // [AI] Codex
  va_message(check_chain_llm(state_artificial) + '\n' + attacks_artificial.map(item_artificial => item_artificial.attack + ': ' + item_artificial.result).join('\n')); // [AI] Codex
  va_message('Demo files: ' + directory_artificial + '\nTwo clients can use:\nnode console_generated.js --chain "' + chain_artificial + '" --wallet "' + wallet_artificial + '"'); // [AI] Codex
  return { chain: chain_artificial, wallet: wallet_artificial, attacks: attacks_artificial }; // [AI] Codex
} // [AI] Codex
if (require.main === module) { try { demo_artificial(); } catch (error_artificial) { va_message(error_artificial.message); process.exitCode = 1; } } // [AI] Codex
module.exports = { demo_artificial }; // [AI] Codex
