// [AI] Codex generated this entire application service module. // [AI] Codex
'use strict'; // [AI] Codex
const fs_artificial = require('node:fs'); // [AI] Codex
const path_artificial = require('node:path'); // [AI] Codex
const { read_json_artificial, write_json_artificial, locked_artificial } = require('./storage_generated'); // [AI] Codex
const { create_account_artificial, load_wallet_artificial, find_account_artificial } = require('./wallet_generated'); // [AI] Codex
const { genesisbot, create_blockbot } = require('./pos_generated'); // [AI] Codex
const { check_replay_llm } = require('./verification_generated'); // [AI] Codex
const { genSpecial, genApply, genPending, genBuild } = require('./transactions_generated'); // [AI] Codex
function separate_files_artificial(chain_artificial, wallet_artificial) { // [AI] Codex
  if (path_artificial.resolve(chain_artificial).toLowerCase() === path_artificial.resolve(wallet_artificial).toLowerCase()) throw Error('Wallet and chain must be different files'); // [AI] Codex
} // [AI] Codex
function init_chain_artificial(chain_artificial, wallet_artificial) { // [AI] Codex
  separate_files_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  if (fs_artificial.existsSync(chain_artificial)) { const existing_artificial = read_json_artificial(chain_artificial); check_replay_llm(existing_artificial); return existing_artificial; } // [AI] Codex: existing-chain startup is read-only and does not need the writer lock.
  return locked_artificial(chain_artificial, () => { // [AI] Codex
    if (fs_artificial.existsSync(chain_artificial)) { // [AI] Codex
      const existing_artificial = read_json_artificial(chain_artificial); // [AI] Codex
      check_replay_llm(existing_artificial); // [AI] Codex
      return existing_artificial; // [AI] Codex
    } // [AI] Codex
    const walletData_artificial = load_wallet_artificial(wallet_artificial); // [AI] Codex
    const existingValidator_artificial = walletData_artificial.accounts.find(account_artificial => account_artificial.name === 'Victor_bot'); // [AI] Codex
    const validator_artificial = existingValidator_artificial || create_account_artificial(wallet_artificial, 'Victor_bot'); // [AI] Codex
    const state_artificial = { version: 2, names: { [validator_artificial.address]: validator_artificial.name }, blocks: [genesisbot(validator_artificial.address)], waiting: [] }; // [AI] Codex
    check_replay_llm(state_artificial); // [AI] Codex
    write_json_artificial(chain_artificial, state_artificial); // [AI] Codex
    return state_artificial; // [AI] Codex
  }); // [AI] Codex
} // [AI] Codex
function update_chain_artificial(chain_artificial, action_artificial) { // [AI] Codex
  return locked_artificial(chain_artificial, () => { // [AI] Codex
    const state_artificial = read_json_artificial(chain_artificial), context_artificial = check_replay_llm(state_artificial); // [AI] Codex
    genPending(context_artificial, state_artificial.waiting); // [AI] Codex
    const result_artificial = action_artificial(state_artificial, context_artificial); // [AI] Codex
    const after_artificial = check_replay_llm(state_artificial); // [AI] Codex
    genPending(after_artificial, state_artificial.waiting); // [AI] Codex
    write_json_artificial(chain_artificial, state_artificial); // [AI] Codex
    return result_artificial; // [AI] Codex
  }); // [AI] Codex
} // [AI] Codex
function register_account_artificial(chain_artificial, wallet_artificial, name_artificial) { // [AI] Codex
  separate_files_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  return update_chain_artificial(chain_artificial, (state_artificial, context_artificial) => { // [AI] Codex
    if (Object.values(state_artificial.names).includes(name_artificial)) throw Error('Readable name already registered'); // [AI] Codex
    const walletData_artificial = load_wallet_artificial(wallet_artificial); // [AI] Codex
    const matches_artificial = walletData_artificial.accounts.filter(account_artificial => account_artificial.name === name_artificial); // [AI] Codex
    const account_artificial = matches_artificial[0] || create_account_artificial(wallet_artificial, name_artificial); // [AI] Codex
    const transaction_artificial = genSpecial('faucet', account_artificial.address); // [AI] Codex
    genApply(transaction_artificial, genPending(context_artificial, state_artificial.waiting), { allowSpecial: 'faucet' }); // [AI] Codex
    state_artificial.names[account_artificial.address] = account_artificial.name; // [AI] Codex
    state_artificial.waiting.push(transaction_artificial); // [AI] Codex
    return account_artificial; // [AI] Codex
  }); // [AI] Codex
} // [AI] Codex
function resolve_address_artificial(state_artificial, reference_artificial) { // [AI] Codex
  if (Object.hasOwn(state_artificial.names, reference_artificial)) return reference_artificial; // [AI] Codex
  const matches_artificial = Object.entries(state_artificial.names).filter(([, name_artificial]) => name_artificial === reference_artificial); // [AI] Codex
  if (matches_artificial.length !== 1) throw Error('Receiver must be a registered name or full registered public-key address'); // [AI] Codex
  return matches_artificial[0][0]; // [AI] Codex
} // [AI] Codex
function send_artificial(chain_artificial, wallet_artificial, type_artificial, sender_artificial, receiver_artificial, amount_artificial, note_artificial = 'machine-made transfer') { // [AI] Codex
  separate_files_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  return update_chain_artificial(chain_artificial, (state_artificial, context_artificial) => { // [AI] Codex
    const account_artificial = find_account_artificial(load_wallet_artificial(wallet_artificial), sender_artificial); // [AI] Codex
    const receiverAddress_artificial = type_artificial === 'transfer' ? resolve_address_artificial(state_artificial, receiver_artificial) : account_artificial.address; // [AI] Codex
    const pending_artificial = genPending(context_artificial, state_artificial.waiting); // [AI] Codex
    const transaction_artificial = genBuild(type_artificial, account_artificial.address, account_artificial.privateKey, receiverAddress_artificial, amount_artificial, pending_artificial, note_artificial); // [AI] Codex
    state_artificial.waiting.push(transaction_artificial); // [AI] Codex
    return transaction_artificial; // [AI] Codex
  }); // [AI] Codex
} // [AI] Codex
function create_block_artificial(chain_artificial, wallet_artificial) { // [AI] Codex
  separate_files_artificial(chain_artificial, wallet_artificial); // [AI] Codex
  return update_chain_artificial(chain_artificial, (state_artificial, context_artificial) => create_blockbot(state_artificial, load_wallet_artificial(wallet_artificial), context_artificial)); // [AI] Codex
} // [AI] Codex
module.exports = { init_chain_artificial, update_chain_artificial, register_account_artificial, resolve_address_artificial, send_artificial, create_block_artificial }; // [AI] Codex
