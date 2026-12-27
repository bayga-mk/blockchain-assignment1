// [AI] Codex generated every view; exceeds Task 7's AI limit and is reference work only. // assistant
'use strict'; // assistant
const { genBalance, genPending } = require('./transactions_generated'); // assistant
const { check_replay_llm } = require('./verification_generated'); // assistant
const { select_validatorbot, transaction_recordsbot } = require('./pos_generated'); // assistant
const { proof_synthetic, check_proof_synthetic } = require('../blockchain-assignment1/merkle'); // assistant
function va_label(state_va, address_va) { return (state_va.names[address_va] || 'Unknown_artificial') + ' (' + address_va.slice(2, 14) + '...)'; } // assistant
function va_screen(action_va) { // assistant
  try { action_va(); } catch (error_va) { console.log('Rejected: ' + error_va.message); } // assistant
  console.log('View: virtual assistant'); // assistant
} // assistant
function va_message(message_va) { va_screen(() => console.log(message_va)); } // assistant
function va_menu(chain_va, wallet_va) { // assistant
  va_screen(() => { // assistant
    console.log('\nAssignment 2: Accounts, UTXO and Proof of Stake'); // assistant
    console.log('Chain: ' + chain_va + '\nWallet: ' + wallet_va); // assistant
    console.log('1. Create account\n2. Accounts and balances\n3. Send coins\n4. Stake\n5. Unstake\n6. Create block\n7. Verify\n8. Explore blocks\n9. Find transaction by ID\n10. Account history\n11. Waiting transactions\n12. Merkle proof\n13. Avalanche effect\n0. Exit'); // assistant
  }); // assistant
} // assistant
function va_accounts(state_va) { // assistant
  va_screen(() => { // assistant
    const confirmed_va = check_replay_llm(state_va), pending_va = genPending(confirmed_va, state_va.waiting); // assistant
    console.log('Confirmed balances; pending projection includes waiting transactions.'); // assistant
    for (const [address_va] of Object.entries(state_va.names)) { // assistant
      const balance_va = genBalance(confirmed_va, address_va), projected_va = genBalance(pending_va, address_va); // assistant
      console.log(va_label(state_va, address_va) + ' | Available: ' + balance_va.available + ' | Locked: ' + balance_va.locked + ' | Pending projection: ' + projected_va.available + ' available, ' + projected_va.locked + ' locked'); // assistant
      console.log('Public-key address: ' + address_va); // assistant
    } // assistant
    const next_va = select_validatorbot(state_va.blocks.at(-1).hash, state_va.blocks.length, confirmed_va); // assistant
    console.log('Next validator: ' + va_label(state_va, next_va.address) + ' | ticket: ' + next_va.ticket + '/' + next_va.total); // assistant
  }); // assistant
} // assistant
function va_transaction(state_va, transaction_va, status_va, blockNumber_va) { // assistant
  console.log('Transaction ' + transaction_va.id + ' | ' + transaction_va.type + ' | ' + status_va + (blockNumber_va === undefined ? '' : ' | Block ' + blockNumber_va)); // assistant
  console.log('Time: ' + transaction_va.timestamp + ' | Note: ' + transaction_va.note); // assistant
  for (const input_va of transaction_va.inputs) console.log('Input: ' + input_va.txid + ':' + input_va.index + '\nSignature: ' + input_va.signature); // assistant
  transaction_va.outputs.forEach((output_va, index_va) => console.log('Output ' + index_va + ': ' + va_label(state_va, output_va.address) + ' | ' + output_va.amount + (output_va.locked ? ' locked' : ' available') + '\nAddress: ' + output_va.address)); // assistant
} // assistant
function va_blocks(state_va, number_va) { // assistant
  va_screen(() => { // assistant
    const blocks_va = number_va === undefined ? state_va.blocks : state_va.blocks.filter(block_va => block_va.number === number_va); // assistant
    if (!blocks_va.length) throw Error('Block not found'); // assistant
    for (const block_va of blocks_va) { // assistant
      console.log('\nBlock ' + block_va.number + '\nTime: ' + block_va.time + '\nHash: ' + block_va.hash + '\nPrevious hash: ' + block_va.previousHash + '\nMerkle root: ' + block_va.merkleRoot); // assistant
      console.log('Validator: ' + (block_va.number === 0 ? 'unsigned genesis' : va_label(state_va, block_va.validator)) + '\nValidator address: ' + block_va.validator + '\nSignature: ' + block_va.signature); // assistant
      for (const transaction_va of block_va.transactions) va_transaction(state_va, transaction_va, 'confirmed', block_va.number); // assistant
    } // assistant
  }); // assistant
} // assistant
function va_search(state_va, id_va) { // assistant
  va_screen(() => { // assistant
    for (const block_va of state_va.blocks) { // assistant
      const transaction_va = block_va.transactions.find(transaction_va => transaction_va.id === id_va); // assistant
      if (transaction_va) { va_transaction(state_va, transaction_va, 'confirmed', block_va.number); return; } // assistant
    } // assistant
    const transaction_va = state_va.waiting.find(transaction_va => transaction_va.id === id_va); // assistant
    if (!transaction_va) throw Error('Transaction not found'); // assistant
    va_transaction(state_va, transaction_va, 'waiting'); // assistant
  }); // assistant
} // assistant
function va_waiting(state_va) { // assistant
  va_screen(() => { // assistant
    if (!state_va.waiting.length) console.log('No waiting transactions.'); // assistant
    for (const transaction_va of state_va.waiting) va_transaction(state_va, transaction_va, 'waiting'); // assistant
  }); // assistant
} // assistant
function va_history(state_va, address_va) { // assistant
  va_screen(() => { // assistant
    const context_va = check_replay_llm(state_va), balance_va = genBalance(context_va, address_va), outputs_va = new Map(); // assistant
    console.log('Account: ' + va_label(state_va, address_va) + '\nAvailable: ' + balance_va.available + '\nLocked: ' + balance_va.locked); // assistant
    const entries_va = state_va.blocks.flatMap(block_va => block_va.transactions.map(transaction_va => ({ transaction: transaction_va, block: block_va.number, status: 'confirmed' }))).concat(state_va.waiting.map(transaction_va => ({ transaction: transaction_va, status: 'waiting' }))); // assistant
    for (const entry_va of entries_va) { // assistant
      const transaction_va = entry_va.transaction; // assistant
      const spent_va = transaction_va.inputs.reduce((sum_va, input_va) => sum_va + (outputs_va.get(input_va.txid + ':' + input_va.index)?.address === address_va ? outputs_va.get(input_va.txid + ':' + input_va.index).amount : 0), 0); // assistant
      const received_va = transaction_va.outputs.filter(output_va => output_va.address === address_va).reduce((sum_va, output_va) => sum_va + output_va.amount, 0); // assistant
      if (spent_va || received_va) { // assistant
        console.log((entry_va.block === undefined ? 'Waiting' : 'Block ' + entry_va.block) + ' | ' + transaction_va.type + ' | Net amount: ' + (received_va - spent_va) + ' | ' + transaction_va.id); // assistant
        va_transaction(state_va, transaction_va, entry_va.status, entry_va.block); // assistant
      } // assistant
      transaction_va.outputs.forEach((output_va, index_va) => outputs_va.set(transaction_va.id + ':' + index_va, output_va)); // assistant
    } // assistant
  }); // assistant
} // assistant
function va_proof(state_va, number_va, index_va) { // assistant
  va_screen(() => { // assistant
    const block_va = state_va.blocks[number_va]; // assistant
    if (!block_va) throw Error('Block not found'); // assistant
    const records_va = transaction_recordsbot(block_va.transactions), path_va = proof_synthetic(records_va, index_va); // assistant
    console.log(JSON.stringify(path_va, null, 2)); // assistant
    console.log('Proof valid: ' + check_proof_synthetic(records_va[index_va], path_va, block_va.merkleRoot)); // assistant
  }); // assistant
} // assistant
module.exports = { va_message, va_menu, va_accounts, va_blocks, va_search, va_waiting, va_history, va_proof }; // assistant
