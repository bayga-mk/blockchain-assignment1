// [AI] Codex generated these local tampering demonstrations for verification tests. // [AI] Codex
'use strict'; // [AI] Codex
const path_artificial = require('node:path'); // [AI] Codex
const { write_json_artificial } = require('./storage_generated'); // [AI] Codex
const { seal_blockbot } = require('./pos_generated'); // [AI] Codex
const { genId } = require('./transactions_generated'); // [AI] Codex
const { sign_synthetic } = require('./signature_generated'); // [AI] Codex
const { check_chain_llm } = require('./verification_generated'); // [AI] Codex
function attack_copies_artificial(state_artificial, wallet_artificial, directory_artificial) { // [AI] Codex
  const number_artificial = state_artificial.blocks.findLastIndex(block_artificial => block_artificial.transactions.some(transaction_artificial => transaction_artificial.type === 'transfer')); // [AI] Codex
  if (number_artificial < 1) throw Error('Attack demo requires a confirmed transfer'); // [AI] Codex
  const base_artificial = structuredClone(state_artificial); // [AI] Codex
  base_artificial.blocks = base_artificial.blocks.slice(0, number_artificial + 1); // [AI] Codex
  base_artificial.waiting = []; // [AI] Codex
  const results_artificial = []; // [AI] Codex
  for (const kind_artificial of ['changed-amount', 'double-spend', 'forged-signature', 'wrong-validator']) { // [AI] Codex
    const copy_artificial = structuredClone(base_artificial), block_artificial = copy_artificial.blocks.at(-1); // [AI] Codex
    const transfer_artificial = block_artificial.transactions.find(transaction_artificial => transaction_artificial.type === 'transfer'); // [AI] Codex
    const validator_artificial = wallet_artificial.accounts.find(account_artificial => account_artificial.address === block_artificial.validator); // [AI] Codex
    if (!validator_artificial) throw Error('Attack demo needs the original validator wallet key'); // [AI] Codex
    if (kind_artificial === 'changed-amount') transfer_artificial.outputs[0].amount++; // [AI] Codex
    if (kind_artificial === 'double-spend') { // [AI] Codex
      const duplicate_artificial = structuredClone(transfer_artificial); // [AI] Codex
      duplicate_artificial.note = 'machine-made double spend'; // [AI] Codex
      duplicate_artificial.id = genId(duplicate_artificial); // [AI] Codex
      const input_artificial = duplicate_artificial.inputs[0]; // [AI] Codex
      const source_artificial = copy_artificial.blocks.flatMap(block_artificial => block_artificial.transactions).find(transaction_artificial => transaction_artificial.id === input_artificial.txid); // [AI] Codex
      const owner_artificial = wallet_artificial.accounts.find(account_artificial => account_artificial.address === source_artificial.outputs[input_artificial.index].address); // [AI] Codex
      if (!owner_artificial) throw Error('Attack demo needs the transfer sender wallet key'); // [AI] Codex
      for (const item_artificial of duplicate_artificial.inputs) item_artificial.signature = sign_synthetic(duplicate_artificial.id, owner_artificial.privateKey); // [AI] Codex
      block_artificial.transactions.push(duplicate_artificial); // [AI] Codex
    } // [AI] Codex
    if (kind_artificial === 'forged-signature') transfer_artificial.inputs[0].signature = '1'; // [AI] Codex
    if (kind_artificial === 'wrong-validator') { // [AI] Codex
      const wrong_artificial = wallet_artificial.accounts.find(account_artificial => account_artificial.address !== block_artificial.validator); // [AI] Codex
      block_artificial.validator = wrong_artificial.address; // [AI] Codex
      seal_blockbot(block_artificial, wrong_artificial.privateKey); // [AI] Codex
    } else if (kind_artificial !== 'changed-amount') seal_blockbot(block_artificial, validator_artificial.privateKey); // [AI] Codex
    const file_artificial = path_artificial.join(directory_artificial, kind_artificial + '.json'); // [AI] Codex
    write_json_artificial(file_artificial, copy_artificial); // [AI] Codex
    const result_artificial = check_chain_llm(copy_artificial); // [AI] Codex
    if (result_artificial === 'Blockchain is valid (llm)') throw Error('Attack was not detected: ' + kind_artificial); // [AI] Codex
    results_artificial.push({ attack: kind_artificial, file: file_artificial, result: result_artificial }); // [AI] Codex
  } // [AI] Codex
  return results_artificial; // [AI] Codex
} // [AI] Codex
module.exports = { attack_copies_artificial }; // [AI] Codex
