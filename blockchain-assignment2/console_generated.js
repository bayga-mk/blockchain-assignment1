// [AI] Codex generated this entire console controller; views are in views_generated.js. // [AI] Codex
'use strict'; // [AI] Codex
const path_artificial = require('node:path'); // [AI] Codex
const readline_artificial = require('node:readline/promises'); // [AI] Codex
const { read_json_artificial } = require('./storage_generated'); // [AI] Codex
const { init_chain_artificial, register_account_artificial, send_artificial, create_block_artificial, resolve_address_artificial } = require('./client_generated'); // [AI] Codex
const { check_chain_llm } = require('./verification_generated'); // [AI] Codex
const { avalanche_borrowed } = require('../blockchain-assignment1/hash'); // [AI] Codex
const views_artificial = require('./views_generated'); // [AI] Codex
function options_artificial(args_artificial) { // [AI] Codex
  let chain_artificial = 'data/pos-chain.json', wallet_artificial = '.wallets/validator.wallet.json'; // [AI] Codex
  const command_artificial = []; // [AI] Codex
  for (let index_artificial = 0; index_artificial < args_artificial.length; index_artificial++) { // [AI] Codex
    const arg_artificial = args_artificial[index_artificial]; // [AI] Codex
    if (arg_artificial === '--chain' || arg_artificial === '--wallet') { // [AI] Codex
      const value_artificial = args_artificial[++index_artificial]; // [AI] Codex
      if (!value_artificial || value_artificial.startsWith('--')) throw Error('Missing path for ' + arg_artificial); // [AI] Codex
      if (arg_artificial === '--chain') chain_artificial = value_artificial; // [AI] Codex
      else wallet_artificial = value_artificial; // [AI] Codex
    } else command_artificial.push(arg_artificial); // [AI] Codex
  } // [AI] Codex
  return { chain: path_artificial.resolve(chain_artificial), wallet: path_artificial.resolve(wallet_artificial), command: command_artificial }; // [AI] Codex
} // [AI] Codex
function run_command_artificial(options_artificial, command_artificial, args_artificial) { // [AI] Codex
  const chain_artificial = options_artificial.chain, wallet_artificial = options_artificial.wallet; // [AI] Codex
  if (command_artificial === 'init') views_artificial.va_message('Chain ready. Starting validator: Victor_bot.'); // [AI] Codex
  else if (command_artificial === 'create-account') { // [AI] Codex
    const account_artificial = register_account_artificial(chain_artificial, wallet_artificial, args_artificial[0]); // [AI] Codex
    views_artificial.va_message('Account: ' + account_artificial.name + '\nAddress: ' + account_artificial.address + '\nFaucet waiting for confirmation. Private key saved only in wallet.'); // [AI] Codex
  } else if (['send', 'stake', 'unstake'].includes(command_artificial)) { // [AI] Codex
    const transfer_artificial = command_artificial === 'send'; // [AI] Codex
    const amount_artificial = Number(args_artificial[transfer_artificial ? 2 : 1]); // [AI] Codex
    const note_artificial = args_artificial[transfer_artificial ? 3 : 2] || 'machine-made ' + command_artificial; // [AI] Codex
    const transaction_artificial = send_artificial(chain_artificial, wallet_artificial, transfer_artificial ? 'transfer' : command_artificial, args_artificial[0], transfer_artificial ? args_artificial[1] : undefined, amount_artificial, note_artificial); // [AI] Codex
    views_artificial.va_message('Transaction waiting: ' + transaction_artificial.id); // [AI] Codex
  } else if (command_artificial === 'create-block') { // [AI] Codex
    const block_artificial = create_block_artificial(chain_artificial, wallet_artificial); // [AI] Codex
    views_artificial.va_blocks(read_json_artificial(chain_artificial), block_artificial.number); // [AI] Codex
  } else { // [AI] Codex
    const state_artificial = read_json_artificial(chain_artificial); // [AI] Codex
    if (command_artificial === 'accounts') views_artificial.va_accounts(state_artificial); // [AI] Codex
    else if (command_artificial === 'verify') { const result_artificial = check_chain_llm(state_artificial); views_artificial.va_message(result_artificial); if (options_artificial.command.length && result_artificial !== 'Blockchain is valid (llm)') process.exitCode = 1; } // [AI] Codex
    else if (command_artificial === 'blocks') views_artificial.va_blocks(state_artificial, args_artificial[0] === undefined ? undefined : Number(args_artificial[0])); // [AI] Codex
    else if (command_artificial === 'transaction') views_artificial.va_search(state_artificial, args_artificial[0]); // [AI] Codex
    else if (command_artificial === 'history') views_artificial.va_history(state_artificial, resolve_address_artificial(state_artificial, args_artificial[0])); // [AI] Codex
    else if (command_artificial === 'waiting') views_artificial.va_waiting(state_artificial); // [AI] Codex
    else if (command_artificial === 'proof') views_artificial.va_proof(state_artificial, Number(args_artificial[0]), Number(args_artificial[1])); // [AI] Codex
    else if (command_artificial === 'avalanche') views_artificial.va_message('abc -> abd: ' + avalanche_borrowed('abc', 'abd') + ' / 256 bits changed'); // [AI] Codex
    else throw Error('Unknown command. Use init, create-account, accounts, send, stake, unstake, create-block, verify, blocks, transaction, history, waiting, proof or avalanche.'); // [AI] Codex
  } // [AI] Codex
} // [AI] Codex
async function main_artificial() { // [AI] Codex
  const config_artificial = options_artificial(process.argv.slice(2)); // [AI] Codex
  if (config_artificial.command[0] !== 'verify') init_chain_artificial(config_artificial.chain, config_artificial.wallet); // [AI] Codex
  if (config_artificial.command.length) { run_command_artificial(config_artificial, config_artificial.command[0], config_artificial.command.slice(1)); return; } // [AI] Codex
  const rl_artificial = readline_artificial.createInterface({ input: process.stdin, output: process.stdout }); // [AI] Codex
  try { // [AI] Codex
    while (true) { // [AI] Codex
      views_artificial.va_menu(config_artificial.chain, config_artificial.wallet); // [AI] Codex
      const choice_artificial = (await rl_artificial.question('Choice: ')).trim(); // [AI] Codex
      if (choice_artificial === '0') break; // [AI] Codex
      try { // [AI] Codex
        const commands_artificial = { '1': 'create-account', '2': 'accounts', '3': 'send', '4': 'stake', '5': 'unstake', '6': 'create-block', '7': 'verify', '8': 'blocks', '9': 'transaction', '10': 'history', '11': 'waiting', '12': 'proof', '13': 'avalanche' }; // [AI] Codex
        const command_artificial = commands_artificial[choice_artificial]; // [AI] Codex
        if (!command_artificial) throw Error('Unknown menu choice'); // [AI] Codex
        const args_artificial = []; // [AI] Codex
        if (command_artificial === 'create-account') args_artificial.push((await rl_artificial.question('Account name: ')).trim()); // [AI] Codex
        if (['send', 'stake', 'unstake'].includes(command_artificial)) { // [AI] Codex
          args_artificial.push((await rl_artificial.question('Sender account in this wallet: ')).trim()); // [AI] Codex
          if (command_artificial === 'send') args_artificial.push((await rl_artificial.question('Receiver name or full address: ')).trim()); // [AI] Codex
          args_artificial.push((await rl_artificial.question('Whole coin amount: ')).trim()); // [AI] Codex
          args_artificial.push((await rl_artificial.question('Note (Enter for machine-made sample note): ')).trim()); // [AI] Codex
        } // [AI] Codex
        if (command_artificial === 'blocks') { const number_artificial = (await rl_artificial.question('Block number (Enter for all): ')).trim(); if (number_artificial) args_artificial.push(number_artificial); } // [AI] Codex
        if (command_artificial === 'transaction') args_artificial.push((await rl_artificial.question('Full transaction ID: ')).trim()); // [AI] Codex
        if (command_artificial === 'history') args_artificial.push((await rl_artificial.question('Account name or full address: ')).trim()); // [AI] Codex
        if (command_artificial === 'proof') { args_artificial.push((await rl_artificial.question('Block number: ')).trim()); args_artificial.push((await rl_artificial.question('Transaction index (0-based): ')).trim()); } // [AI] Codex
        run_command_artificial(config_artificial, command_artificial, args_artificial); // [AI] Codex
      } catch (error_artificial) { views_artificial.va_message('Rejected: ' + error_artificial.message); } // [AI] Codex
    } // [AI] Codex
  } finally { rl_artificial.close(); } // [AI] Codex
} // [AI] Codex
if (require.main === module) main_artificial().catch(error_artificial => { views_artificial.va_message('Error: ' + error_artificial.message); process.exitCode = 1; }); // [AI] Codex
module.exports = { options_artificial, run_command_artificial }; // [AI] Codex
