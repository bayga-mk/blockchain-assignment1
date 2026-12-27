'use strict'; 
const { sha256_borrowed } = require('../blockchain-assignment1/hash'); 
const { merkle_root_synthetic } = require('../blockchain-assignment1/merkle'); 
const { genSum, genSpecial, genPending } = require('./transactions_generated'); 
const { sign_synthetic } = require('./signature_generated'); 
function transaction_recordsbot(transactions_bot) { return transactions_bot.map(transaction_bot => JSON.stringify(transaction_bot)); } 
function block_headerbot(block_bot) { 
  return JSON.stringify([block_bot.number, block_bot.time, block_bot.previousHash, block_bot.merkleRoot, block_bot.validator]); 
} 
function block_hashbot(block_bot) { return sha256_borrowed(block_headerbot(block_bot)); } 
function stakesbot(context_bot) { 
  const amounts_bot = new Map(); 
  for (const output_bot of context_bot.utxos.values()) { 
    if (output_bot.locked) amounts_bot.set(output_bot.address, genSum([amounts_bot.get(output_bot.address) || 0, output_bot.amount])); 
  } 
  return [...amounts_bot.keys()].sort().map(address_bot => ({ address: address_bot, amount: amounts_bot.get(address_bot) })); 
} 
function select_validatorbot(previousHash_bot, number_bot, context_bot) { 
  const entries_bot = stakesbot(context_bot), total_bot = genSum(entries_bot.map(entry_bot => entry_bot.amount)); 
  if (total_bot <= 0) throw Error('No locked coins available for a validator'); 
  const seed_bot = BigInt('0x' + sha256_borrowed(previousHash_bot + String(number_bot))); 
  const ticket_bot = Number(seed_bot % BigInt(total_bot)); 
  let cumulative_bot = 0; 
  for (const entry_bot of entries_bot) { 
    cumulative_bot += entry_bot.amount; 
    if (cumulative_bot > ticket_bot) return { ...entry_bot, ticket: ticket_bot, total: total_bot }; 
  } 
  throw Error('Validator selection failed'); 
} 
function seal_blockbot(block_bot, privateKey_bot) { 
  block_bot.merkleRoot = merkle_root_synthetic(transaction_recordsbot(block_bot.transactions)); 
  block_bot.hash = block_hashbot(block_bot); 
  block_bot.signature = privateKey_bot ? sign_synthetic(block_bot.hash, privateKey_bot) : ''; 
  return block_bot; 
} 
function genesisbot(address_bot, time_bot = new Date().toISOString()) { 
  const block_bot = { number: 0, time: time_bot, previousHash: '', merkleRoot: '', validator: '', hash: '', signature: '', transactions: [genSpecial('genesis', address_bot, time_bot)] }; 
  return seal_blockbot(block_bot); 
} 
function create_blockbot(state_bot, wallet_bot, context_bot) { 
  const previous_bot = state_bot.blocks.at(-1), number_bot = previous_bot.number + 1; 
  const selected_bot = select_validatorbot(previous_bot.hash, number_bot, context_bot); 
  const account_bot = wallet_bot.accounts.find(account_bot => account_bot.address === selected_bot.address); 
  if (!account_bot) throw Error('Validator turn: ' + (state_bot.names[selected_bot.address] || selected_bot.address) + '. Open the wallet holding this validator key.'); 
  genPending(context_bot, state_bot.waiting); 
  const time_bot = new Date(Math.max(Date.now(), Date.parse(previous_bot.time) + 1)).toISOString(); 
  const block_bot = { number: number_bot, time: time_bot, previousHash: previous_bot.hash, merkleRoot: '', validator: selected_bot.address, hash: '', signature: '', transactions: [genSpecial('reward', selected_bot.address, time_bot), ...state_bot.waiting] }; 
  seal_blockbot(block_bot, account_bot.privateKey); 
  state_bot.blocks.push(block_bot); 
  state_bot.waiting = []; 
  return block_bot; 
} 
module.exports = { transaction_recordsbot, block_headerbot, block_hashbot, stakesbot, select_validatorbot, seal_blockbot, genesisbot, create_blockbot }; 
