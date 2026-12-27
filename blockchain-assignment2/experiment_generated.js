// [AI] Codex generated this 100-block experiment; results come from real execution. // [AI] Codex
'use strict'; // [AI] Codex
const path_artificial = require('node:path'); // [AI] Codex
const { init_chain_artificial, register_account_artificial, send_artificial, create_block_artificial } = require('./client_generated'); // [AI] Codex
const { read_json_artificial, write_json_artificial } = require('./storage_generated'); // [AI] Codex
const { load_wallet_artificial } = require('./wallet_generated'); // [AI] Codex
const { create_blockbot, stakesbot } = require('./pos_generated'); // [AI] Codex
const { genApply } = require('./transactions_generated'); // [AI] Codex
const { check_replay_llm, check_chain_llm } = require('./verification_generated'); // [AI] Codex
const { va_message } = require('./views_generated'); // [AI] Codex
function experiment_artificial(count_artificial = 100, directory_artificial = path_artificial.resolve('data', 'experiment-' + Date.now())) { // [AI] Codex
  if (!Number.isInteger(count_artificial) || count_artificial < 100 || count_artificial > 10000) throw Error('Experiment needs 100-10000 measured blocks'); // [AI] Codex
  const chain_artificial = path_artificial.join(directory_artificial, 'pos-chain.json'), wallet_artificial = path_artificial.join(directory_artificial, 'experiment.wallet.json'); // [AI] Codex
  init_chain_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  register_account_artificial(chain_artificial, wallet_artificial, 'Alice_artificial'); // [AI] Codex
  register_account_artificial(chain_artificial, wallet_artificial, 'Bob_artificial'); // [AI] Codex
  create_block_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  send_artificial(chain_artificial, wallet_artificial, 'stake', 'Alice_artificial', undefined, 30); // [AI] Codex
  send_artificial(chain_artificial, wallet_artificial, 'stake', 'Bob_artificial', undefined, 20); // [AI] Codex
  create_block_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  const state_artificial = read_json_artificial(chain_artificial), walletData_artificial = load_wallet_artificial(wallet_artificial), context_artificial = check_replay_llm(state_artificial); // [AI] Codex
  const stakes_artificial = stakesbot(context_artificial), counts_artificial = new Map(stakes_artificial.map(entry_artificial => [entry_artificial.address, 0])); // [AI] Codex
  for (let index_artificial = 0; index_artificial < count_artificial; index_artificial++) { // [AI] Codex
    const block_artificial = create_blockbot(state_artificial, walletData_artificial, context_artificial); // [AI] Codex
    counts_artificial.set(block_artificial.validator, counts_artificial.get(block_artificial.validator) + 1); // [AI] Codex
    for (const transaction_artificial of block_artificial.transactions) genApply(transaction_artificial, context_artificial, { allowSpecial: transaction_artificial.type, validator: block_artificial.validator }); // [AI] Codex
  } // [AI] Codex
  const verification_artificial = check_chain_llm(state_artificial); // [AI] Codex
  if (verification_artificial !== 'Blockchain is valid (llm)') throw Error(verification_artificial); // [AI] Codex
  const results_artificial = stakes_artificial.map(entry_artificial => ({ name: state_artificial.names[entry_artificial.address], address: entry_artificial.address, stake: entry_artificial.amount, expectedPercent: entry_artificial.amount, blocks: counts_artificial.get(entry_artificial.address), actualPercent: counts_artificial.get(entry_artificial.address) * 100 / count_artificial })); // [AI] Codex
  write_json_artificial(chain_artificial, state_artificial); // [AI] Codex
  write_json_artificial(path_artificial.join(directory_artificial, 'results.json'), { measuredBlocks: count_artificial, firstMeasuredBlock: 3, lastMeasuredBlock: count_artificial + 2, verification: verification_artificial, results: results_artificial }); // [AI] Codex
  va_message('Measured blocks: ' + count_artificial + ' (setup blocks 1-2 excluded)\n' + results_artificial.map(result_artificial => result_artificial.name + ': stake ' + result_artificial.expectedPercent + '%; blocks ' + result_artificial.blocks + '; actual ' + result_artificial.actualPercent.toFixed(1) + '%').join('\n') + '\n' + verification_artificial + '\nResults: ' + directory_artificial); // [AI] Codex
  return { chain: chain_artificial, results: results_artificial, count: count_artificial }; // [AI] Codex
} // [AI] Codex
if (require.main === module) { try { experiment_artificial(Number(process.argv[2] || 100)); } catch (error_artificial) { va_message(error_artificial.message); process.exitCode = 1; } } // [AI] Codex
module.exports = { experiment_artificial }; // [AI] Codex
