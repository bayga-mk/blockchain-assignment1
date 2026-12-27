// [AI] Codex generated every line; exceeds Task 6's AI limit and is reference work only. // llm
'use strict'; // llm
const { public_key_lm } = require('./asymmetric_generated'); // llm
const { verify_synthetic } = require('./signature_generated'); // llm
const { merkle_root_synthetic } = require('../blockchain-assignment1/merkle'); // llm
const { transaction_recordsbot, block_hashbot, select_validatorbot } = require('./pos_generated'); // llm
const { genContext, genApply, genSum, genPending } = require('./transactions_generated'); // llm
function check_fail_llm(number_llm, reason_llm) { throw Error('Block ' + number_llm + ': ' + reason_llm + ' (llm)'); } // llm
function check_replay_llm(state_llm) { // llm
  if (state_llm?.version !== 2 || !Array.isArray(state_llm.blocks) || !state_llm.blocks.length) check_fail_llm(0, 'missing version 2 genesis'); // llm
  if (!state_llm.names || typeof state_llm.names !== 'object' || Array.isArray(state_llm.names)) check_fail_llm(0, 'invalid public names'); // llm
  for (const name_llm of Object.values(state_llm.names)) if (typeof name_llm !== 'string' || !name_llm.trim() || name_llm.length > 80) check_fail_llm(0, 'invalid readable account name'); // llm
  const starter_llm = state_llm.blocks[0]?.transactions?.[0]?.outputs?.[0]?.address; // llm
  const context_llm = genContext(starter_llm); // llm
  for (let index_llm = 0; index_llm < state_llm.blocks.length; index_llm++) { // llm
    try { // llm
      const block_llm = state_llm.blocks[index_llm], previous_llm = state_llm.blocks[index_llm - 1]; // llm
      if (!block_llm || Object.keys(block_llm).sort().join(',') !== 'hash,merkleRoot,number,previousHash,signature,time,transactions,validator') throw Error('invalid block fields'); // llm
      if (block_llm.number !== index_llm) throw Error('wrong block number'); // llm
      if (block_llm.previousHash !== (previous_llm ? previous_llm.hash : '')) throw Error('wrong previous hash'); // llm
      if (typeof block_llm.time !== 'string' || !Number.isFinite(Date.parse(block_llm.time)) || new Date(block_llm.time).toISOString() !== block_llm.time || (previous_llm && block_llm.time <= previous_llm.time)) throw Error('invalid block time'); // llm
      if (!Array.isArray(block_llm.transactions) || block_llm.transactions.length === 0) throw Error('missing transactions'); // llm
      if (block_llm.merkleRoot !== merkle_root_synthetic(transaction_recordsbot(block_llm.transactions))) throw Error('wrong Merkle root'); // llm
      if (block_llm.hash !== block_hashbot(block_llm)) throw Error('wrong block hash'); // llm
      if (index_llm === 0) { // llm
        if (block_llm.transactions.length !== 1 || block_llm.transactions[0].type !== 'genesis' || block_llm.validator !== '' || block_llm.signature !== '') throw Error('invalid unsigned genesis'); // llm
        genApply(block_llm.transactions[0], context_llm, { allowSpecial: 'genesis' }); // llm
      } else { // llm
        const expected_llm = select_validatorbot(previous_llm.hash, index_llm, context_llm); // llm
        if (block_llm.validator !== expected_llm.address) throw Error('wrong validator'); // llm
        if (!verify_synthetic(block_llm.hash, block_llm.signature, public_key_lm(block_llm.validator))) throw Error('wrong block signature'); // llm
        if (block_llm.transactions.filter(transaction_llm => transaction_llm.type === 'reward').length !== 1) throw Error('expected exactly one reward'); // llm
        for (const transaction_llm of block_llm.transactions) { // llm
          if (transaction_llm.type === 'genesis') throw Error('genesis outside block zero'); // llm
          genApply(transaction_llm, context_llm, { allowSpecial: ['reward', 'faucet'].includes(transaction_llm.type) ? transaction_llm.type : undefined, validator: block_llm.validator }); // llm
        } // llm
      } // llm
      const actual_llm = genSum([...context_llm.utxos.values()].map(output_llm => output_llm.amount)); // llm
      const expectedCoins_llm = 50 + 100 * context_llm.faucets.size + 10 * index_llm; // llm
      if (!Number.isSafeInteger(expectedCoins_llm) || actual_llm !== expectedCoins_llm) throw Error('wrong total coin supply'); // llm
    } catch (error_llm) { check_fail_llm(index_llm, error_llm.message); } // llm
  } // llm
  return context_llm; // llm
} // llm
function check_chain_llm(state_llm) { // llm
  try { // llm
    const context_llm = check_replay_llm(state_llm); // llm
    try { genPending(context_llm, state_llm.waiting); } catch (error_llm) { return 'Waiting list: ' + error_llm.message + ' (llm)'; } // llm
    return 'Blockchain is valid (llm)'; // llm
  } catch (error_llm) { return error_llm.message; } // llm
} // llm
module.exports = { check_replay_llm, check_chain_llm }; // llm
