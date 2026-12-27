'use strict'; 
const path_artificial = require('node:path'); 
const { write_json_artificial } = require('./storage_generated'); 
const { seal_blockbot } = require('./pos_generated'); 
const { genId } = require('./transactions_generated'); 
const { sign_synthetic } = require('./signature_generated'); 
const { check_chain_llm } = require('./verification_generated'); 
function attack_copies_artificial(state_artificial, wallet_artificial, directory_artificial) { 
  const number_artificial = state_artificial.blocks.findLastIndex(block_artificial => block_artificial.transactions.some(transaction_artificial => transaction_artificial.type === 'transfer')); 
  if (number_artificial < 1) throw Error('Attack demo requires a confirmed transfer'); 
  const base_artificial = structuredClone(state_artificial); 
  base_artificial.blocks = base_artificial.blocks.slice(0, number_artificial + 1); 
  base_artificial.waiting = []; 
  const results_artificial = []; 
  for (const kind_artificial of ['changed-amount', 'double-spend', 'forged-signature', 'wrong-validator']) { 
    const copy_artificial = structuredClone(base_artificial), block_artificial = copy_artificial.blocks.at(-1); 
    const transfer_artificial = block_artificial.transactions.find(transaction_artificial => transaction_artificial.type === 'transfer'); 
    const validator_artificial = wallet_artificial.accounts.find(account_artificial => account_artificial.address === block_artificial.validator); 
    if (!validator_artificial) throw Error('Attack demo needs the original validator wallet key'); 
    if (kind_artificial === 'changed-amount') transfer_artificial.outputs[0].amount++; 
    if (kind_artificial === 'double-spend') { 
      const duplicate_artificial = structuredClone(transfer_artificial); 
      duplicate_artificial.note = 'machine-made double spend'; 
      duplicate_artificial.id = genId(duplicate_artificial); 
      const input_artificial = duplicate_artificial.inputs[0]; 
      const source_artificial = copy_artificial.blocks.flatMap(block_artificial => block_artificial.transactions).find(transaction_artificial => transaction_artificial.id === input_artificial.txid); 
      const owner_artificial = wallet_artificial.accounts.find(account_artificial => account_artificial.address === source_artificial.outputs[input_artificial.index].address); 
      if (!owner_artificial) throw Error('Attack demo needs the transfer sender wallet key'); 
      for (const item_artificial of duplicate_artificial.inputs) item_artificial.signature = sign_synthetic(duplicate_artificial.id, owner_artificial.privateKey); 
      block_artificial.transactions.push(duplicate_artificial); 
    } 
    if (kind_artificial === 'forged-signature') transfer_artificial.inputs[0].signature = '1'; 
    if (kind_artificial === 'wrong-validator') { 
      const wrong_artificial = wallet_artificial.accounts.find(account_artificial => account_artificial.address !== block_artificial.validator); 
      block_artificial.validator = wrong_artificial.address; 
      seal_blockbot(block_artificial, wrong_artificial.privateKey); 
    } else if (kind_artificial !== 'changed-amount') seal_blockbot(block_artificial, validator_artificial.privateKey); 
    const file_artificial = path_artificial.join(directory_artificial, kind_artificial + '.json'); 
    write_json_artificial(file_artificial, copy_artificial); 
    const result_artificial = check_chain_llm(copy_artificial); 
    if (result_artificial === 'Blockchain is valid (llm)') throw Error('Attack was not detected: ' + kind_artificial); 
    results_artificial.push({ attack: kind_artificial, file: file_artificial, result: result_artificial }); 
  } 
  return results_artificial; 
} 
module.exports = { attack_copies_artificial }; 
