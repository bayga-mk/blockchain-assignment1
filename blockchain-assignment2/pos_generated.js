// [AI] Codex generated every line; exceeds Task 5's AI limit and is reference work only. // bot
'use strict'; // bot
const { sha256_borrowed } = require('../blockchain-assignment1/hash'); // bot
const { merkle_root_synthetic } = require('../blockchain-assignment1/merkle'); // bot
const { genSum, genSpecial, genPending } = require('./transactions_generated'); // bot
const { sign_synthetic } = require('./signature_generated'); // bot
function transaction_recordsbot(transactions_bot) { return transactions_bot.map(transaction_bot => JSON.stringify(transaction_bot)); } // bot
function block_headerbot(block_bot) { // bot
  return JSON.stringify([block_bot.number, block_bot.time, block_bot.previousHash, block_bot.merkleRoot, block_bot.validator]); // bot
} // bot
function block_hashbot(block_bot) { return sha256_borrowed(block_headerbot(block_bot)); } // bot
function stakesbot(context_bot) { // bot
  const amounts_bot = new Map(); // bot
  for (const output_bot of context_bot.utxos.values()) { // bot
    if (output_bot.locked) amounts_bot.set(output_bot.address, genSum([amounts_bot.get(output_bot.address) || 0, output_bot.amount])); // bot
  } // bot
  return [...amounts_bot.keys()].sort().map(address_bot => ({ address: address_bot, amount: amounts_bot.get(address_bot) })); // bot
} // bot
function select_validatorbot(previousHash_bot, number_bot, context_bot) { // bot
  const entries_bot = stakesbot(context_bot), total_bot = genSum(entries_bot.map(entry_bot => entry_bot.amount)); // bot
  if (total_bot <= 0) throw Error('No locked coins available for a validator'); // bot
  const seed_bot = BigInt('0x' + sha256_borrowed(previousHash_bot + String(number_bot))); // bot
  const ticket_bot = Number(seed_bot % BigInt(total_bot)); // bot
  let cumulative_bot = 0; // bot
  for (const entry_bot of entries_bot) { // bot
    cumulative_bot += entry_bot.amount; // bot
    if (cumulative_bot > ticket_bot) return { ...entry_bot, ticket: ticket_bot, total: total_bot }; // bot
  } // bot
  throw Error('Validator selection failed'); // bot
} // bot
function seal_blockbot(block_bot, privateKey_bot) { // bot
  block_bot.merkleRoot = merkle_root_synthetic(transaction_recordsbot(block_bot.transactions)); // bot
  block_bot.hash = block_hashbot(block_bot); // bot
  block_bot.signature = privateKey_bot ? sign_synthetic(block_bot.hash, privateKey_bot) : ''; // bot
  return block_bot; // bot
} // bot
function genesisbot(address_bot, time_bot = new Date().toISOString()) { // bot
  const block_bot = { number: 0, time: time_bot, previousHash: '', merkleRoot: '', validator: '', hash: '', signature: '', transactions: [genSpecial('genesis', address_bot, time_bot)] }; // bot
  return seal_blockbot(block_bot); // bot
} // bot
function create_blockbot(state_bot, wallet_bot, context_bot) { // bot
  const previous_bot = state_bot.blocks.at(-1), number_bot = previous_bot.number + 1; // bot
  const selected_bot = select_validatorbot(previous_bot.hash, number_bot, context_bot); // bot
  const account_bot = wallet_bot.accounts.find(account_bot => account_bot.address === selected_bot.address); // bot
  if (!account_bot) throw Error('Validator turn: ' + (state_bot.names[selected_bot.address] || selected_bot.address) + '. Open the wallet holding this validator key.'); // bot
  genPending(context_bot, state_bot.waiting); // bot
  const time_bot = new Date(Math.max(Date.now(), Date.parse(previous_bot.time) + 1)).toISOString(); // bot
  const block_bot = { number: number_bot, time: time_bot, previousHash: previous_bot.hash, merkleRoot: '', validator: selected_bot.address, hash: '', signature: '', transactions: [genSpecial('reward', selected_bot.address, time_bot), ...state_bot.waiting] }; // bot
  seal_blockbot(block_bot, account_bot.privateKey); // bot
  state_bot.blocks.push(block_bot); // bot
  state_bot.waiting = []; // bot
  return block_bot; // bot
} // bot
module.exports = { transaction_recordsbot, block_headerbot, block_hashbot, stakesbot, select_validatorbot, seal_blockbot, genesisbot, create_blockbot }; // bot
