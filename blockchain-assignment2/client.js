'use strict'; 
const fs_artificial = require('node:fs'); 
const path_artificial = require('node:path'); 
const { read_json_artificial, write_json_artificial, locked_artificial } = require('./storage_generated'); 
const { create_account_artificial, load_wallet_artificial, find_account_artificial } = require('./wallet_generated'); 
const { genesisbot, create_blockbot } = require('./pos_generated'); 
const { check_replay_llm } = require('./verification_generated'); 
const { genSpecial, genApply, genPending, genBuild } = require('./transactions_generated'); 
function separate_files_artificial(chain_artificial, wallet_artificial) { 
  if (path_artificial.resolve(chain_artificial).toLowerCase() === path_artificial.resolve(wallet_artificial).toLowerCase()) throw Error('Wallet and chain must be different files'); 
} 
function init_chain_artificial(chain_artificial, wallet_artificial) { 
  separate_files_artificial(chain_artificial, wallet_artificial); 
  if (fs_artificial.existsSync(chain_artificial)) { const existing_artificial = read_json_artificial(chain_artificial); check_replay_llm(existing_artificial); return existing_artificial; } : existing-chain startup is read-only and does not need the writer lock.
  return locked_artificial(chain_artificial, () => { 
    if (fs_artificial.existsSync(chain_artificial)) { 
      const existing_artificial = read_json_artificial(chain_artificial); 
      check_replay_llm(existing_artificial); 
      return existing_artificial; 
    } 
    const walletData_artificial = load_wallet_artificial(wallet_artificial); 
    const existingValidator_artificial = walletData_artificial.accounts.find(account_artificial => account_artificial.name === 'Victor_bot'); 
    const validator_artificial = existingValidator_artificial || create_account_artificial(wallet_artificial, 'Victor_bot'); 
    const state_artificial = { version: 2, names: { [validator_artificial.address]: validator_artificial.name }, blocks: [genesisbot(validator_artificial.address)], waiting: [] }; 
    check_replay_llm(state_artificial); 
    write_json_artificial(chain_artificial, state_artificial); 
    return state_artificial; 
  }); 
} 
function update_chain_artificial(chain_artificial, action_artificial) { 
  return locked_artificial(chain_artificial, () => { 
    const state_artificial = read_json_artificial(chain_artificial), context_artificial = check_replay_llm(state_artificial); 
    genPending(context_artificial, state_artificial.waiting); 
    const result_artificial = action_artificial(state_artificial, context_artificial); 
    const after_artificial = check_replay_llm(state_artificial); 
    genPending(after_artificial, state_artificial.waiting); 
    write_json_artificial(chain_artificial, state_artificial); 
    return result_artificial; 
  }); 
} 
function register_account_artificial(chain_artificial, wallet_artificial, name_artificial) { 
  separate_files_artificial(chain_artificial, wallet_artificial); 
  return update_chain_artificial(chain_artificial, (state_artificial, context_artificial) => { 
    if (Object.values(state_artificial.names).includes(name_artificial)) throw Error('Readable name already registered'); 
    const walletData_artificial = load_wallet_artificial(wallet_artificial); 
    const matches_artificial = walletData_artificial.accounts.filter(account_artificial => account_artificial.name === name_artificial); 
    const account_artificial = matches_artificial[0] || create_account_artificial(wallet_artificial, name_artificial); 
    const transaction_artificial = genSpecial('faucet', account_artificial.address); 
    genApply(transaction_artificial, genPending(context_artificial, state_artificial.waiting), { allowSpecial: 'faucet' }); 
    state_artificial.names[account_artificial.address] = account_artificial.name; 
    state_artificial.waiting.push(transaction_artificial); 
    return account_artificial; 
  }); 
} 
function resolve_address_artificial(state_artificial, reference_artificial) { 
  if (Object.hasOwn(state_artificial.names, reference_artificial)) return reference_artificial; 
  const matches_artificial = Object.entries(state_artificial.names).filter(([, name_artificial]) => name_artificial === reference_artificial); 
  if (matches_artificial.length !== 1) throw Error('Receiver must be a registered name or full registered public-key address'); 
  return matches_artificial[0][0]; 
} 
function send_artificial(chain_artificial, wallet_artificial, type_artificial, sender_artificial, receiver_artificial, amount_artificial, note_artificial = 'machine-made transfer') { 
  separate_files_artificial(chain_artificial, wallet_artificial); 
  return update_chain_artificial(chain_artificial, (state_artificial, context_artificial) => { 
    const account_artificial = find_account_artificial(load_wallet_artificial(wallet_artificial), sender_artificial); 
    const receiverAddress_artificial = type_artificial === 'transfer' ? resolve_address_artificial(state_artificial, receiver_artificial) : account_artificial.address; 
    const pending_artificial = genPending(context_artificial, state_artificial.waiting); 
    const transaction_artificial = genBuild(type_artificial, account_artificial.address, account_artificial.privateKey, receiverAddress_artificial, amount_artificial, pending_artificial, note_artificial); 
    state_artificial.waiting.push(transaction_artificial); 
    return transaction_artificial; 
  }); 
} 
function create_block_artificial(chain_artificial, wallet_artificial) { 
  separate_files_artificial(chain_artificial, wallet_artificial); 
  return update_chain_artificial(chain_artificial, (state_artificial, context_artificial) => create_blockbot(state_artificial, load_wallet_artificial(wallet_artificial), context_artificial)); 
} 
module.exports = { init_chain_artificial, update_chain_artificial, register_account_artificial, resolve_address_artificial, send_artificial, create_block_artificial }; 
