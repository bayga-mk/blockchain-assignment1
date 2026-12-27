'use strict'; 
const path_artificial = require('node:path'); 
const { init_chain_artificial, register_account_artificial, send_artificial, create_block_artificial } = require('./client_generated'); 
const { read_json_artificial, write_json_artificial } = require('./storage_generated'); 
const { load_wallet_artificial } = require('./wallet_generated'); 
const { create_blockbot, stakesbot } = require('./pos_generated'); 
const { genApply } = require('./transactions_generated'); 
const { check_replay_llm, check_chain_llm } = require('./verification_generated'); 
const { va_message } = require('./views_generated'); 
function experiment_artificial(count_artificial = 100, directory_artificial = path_artificial.resolve('data', 'experiment-' + Date.now())) { 
  if (!Number.isInteger(count_artificial) || count_artificial < 100 || count_artificial > 10000) throw Error('Experiment needs 100-10000 measured blocks'); 
  const chain_artificial = path_artificial.join(directory_artificial, 'pos-chain.json'), wallet_artificial = path_artificial.join(directory_artificial, 'experiment.wallet.json'); 
  init_chain_artificial(chain_artificial, wallet_artificial); 
  register_account_artificial(chain_artificial, wallet_artificial, 'Alice_artificial'); 
  register_account_artificial(chain_artificial, wallet_artificial, 'Bob_artificial'); 
  create_block_artificial(chain_artificial, wallet_artificial); 
  send_artificial(chain_artificial, wallet_artificial, 'stake', 'Alice_artificial', undefined, 30); 
  send_artificial(chain_artificial, wallet_artificial, 'stake', 'Bob_artificial', undefined, 20); 
  create_block_artificial(chain_artificial, wallet_artificial); 
  const state_artificial = read_json_artificial(chain_artificial), walletData_artificial = load_wallet_artificial(wallet_artificial), context_artificial = check_replay_llm(state_artificial); 
  const stakes_artificial = stakesbot(context_artificial), counts_artificial = new Map(stakes_artificial.map(entry_artificial => [entry_artificial.address, 0])); 
  for (let index_artificial = 0; index_artificial < count_artificial; index_artificial++) { 
    const block_artificial = create_blockbot(state_artificial, walletData_artificial, context_artificial); 
    counts_artificial.set(block_artificial.validator, counts_artificial.get(block_artificial.validator) + 1); 
    for (const transaction_artificial of block_artificial.transactions) genApply(transaction_artificial, context_artificial, { allowSpecial: transaction_artificial.type, validator: block_artificial.validator }); 
  } 
  const verification_artificial = check_chain_llm(state_artificial); 
  if (verification_artificial !== 'Blockchain is valid (llm)') throw Error(verification_artificial); 
  const results_artificial = stakes_artificial.map(entry_artificial => ({ name: state_artificial.names[entry_artificial.address], address: entry_artificial.address, stake: entry_artificial.amount, expectedPercent: entry_artificial.amount, blocks: counts_artificial.get(entry_artificial.address), actualPercent: counts_artificial.get(entry_artificial.address) * 100 / count_artificial })); 
  write_json_artificial(chain_artificial, state_artificial); 
  write_json_artificial(path_artificial.join(directory_artificial, 'results.json'), { measuredBlocks: count_artificial, firstMeasuredBlock: 3, lastMeasuredBlock: count_artificial + 2, verification: verification_artificial, results: results_artificial }); 
  va_message('Measured blocks: ' + count_artificial + ' (setup blocks 1-2 excluded)\n' + results_artificial.map(result_artificial => result_artificial.name + ': stake ' + result_artificial.expectedPercent + '%; blocks ' + result_artificial.blocks + '; actual ' + result_artificial.actualPercent.toFixed(1) + '%').join('\n') + '\n' + verification_artificial + '\nResults: ' + directory_artificial); 
  return { chain: chain_artificial, results: results_artificial, count: count_artificial }; 
} 
if (require.main === module) { try { experiment_artificial(Number(process.argv[2] || 100)); } catch (error_artificial) { va_message(error_artificial.message); process.exitCode = 1; } } 
module.exports = { experiment_artificial }; 
