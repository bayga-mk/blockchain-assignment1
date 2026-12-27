'use strict'; 
const test_artificial = require('node:test'); 
const assert_artificial = require('node:assert/strict'); 
const fs_artificial = require('node:fs'); 
const path_artificial = require('node:path'); 
const rsa_artificial = require('./asymmetric_generated'); 
const { sign_synthetic, verify_synthetic } = require('./signature_generated'); 
const { genContext, genApply, genSpecial, genBuild, genId, genPending, genBalance, genClone } = require('./transactions_generated'); 
const { genesisbot, create_blockbot, seal_blockbot, select_validatorbot, stakesbot, transaction_recordsbot } = require('./pos_generated'); 
const { check_replay_llm, check_chain_llm } = require('./verification_generated'); 
const { proof_synthetic, check_proof_synthetic } = require('../blockchain-assignment1/merkle'); 
const { read_json_artificial, write_json_artificial, locked_artificial } = require('./storage_generated'); 
const { load_wallet_artificial } = require('./wallet_generated'); 
const { init_chain_artificial, register_account_artificial, send_artificial, create_block_artificial } = require('./client_generated'); 
const { attack_copies_artificial } = require('./attacks_generated'); 
const accounts_artificial = ['Victor_bot', 'Alice_artificial', 'Bob_artificial'].map(name_artificial => { 
  const keys_artificial = rsa_artificial.generate_keys_lm(); 
  return { name: name_artificial, address: rsa_artificial.address_lm(keys_artificial.publicKey), privateKey: keys_artificial.privateKey, publicKey: keys_artificial.publicKey }; 
}); 
const wallet_artificial = { accounts: accounts_artificial }; 
function fixture_artificial() { 
  const state_artificial = { version: 2, names: Object.fromEntries(accounts_artificial.map(account_artificial => [account_artificial.address, account_artificial.name])), blocks: [genesisbot(accounts_artificial[0].address, '2026-01-01T00:00:00.000Z')], waiting: accounts_artificial.slice(1).map(account_artificial => genSpecial('faucet', account_artificial.address, '2026-01-01T00:00:01.000Z')) }; 
  create_blockbot(state_artificial, wallet_artificial, check_replay_llm(state_artificial)); 
  return { state: state_artificial, context: check_replay_llm(state_artificial) }; 
} 
function transfer_artificial(context_artificial, amount_artificial = 30, note_artificial = 'machine-made test') { 
  return genBuild('transfer', accounts_artificial[1].address, accounts_artificial[1].privateKey, accounts_artificial[2].address, amount_artificial, context_artificial, note_artificial); 
} 
function resign_artificial(transaction_artificial, account_artificial = accounts_artificial[1]) { 
  transaction_artificial.id = genId(transaction_artificial); 
  for (const input_artificial of transaction_artificial.inputs) input_artificial.signature = sign_synthetic(transaction_artificial.id, account_artificial.privateKey); 
  return transaction_artificial; 
} 
function directory_artificial() { 
  const root_artificial = path_artificial.resolve('.test-output'); 
  fs_artificial.mkdirSync(root_artificial, { recursive: true }); 
  return fs_artificial.mkdtempSync(path_artificial.join(root_artificial, 'run-')); 
} 
test_artificial('RSA arithmetic and the supplied 65 -> 2790 -> 65 vector', () => { 
  assert_artificial.equal(rsa_artificial.operation_lm(65n, { n: '3233', e: '17' }), 2790n); 
  assert_artificial.equal(rsa_artificial.operation_lm(2790n, { n: '3233', d: '2753' }), 65n); 
  assert_artificial.equal(rsa_artificial.gcd_lm(48n, 18n), 6n); 
  assert_artificial.equal(rsa_artificial.inverse_lm(17n, 3120n), 2753n); 
  for (const number_artificial of [2n, 3n, 61n, 7919n]) assert_artificial.equal(rsa_artificial.prime_check_lm(number_artificial), true); 
  for (const number_artificial of [0n, 1n, 4n, 561n, 1105n, 1729n]) assert_artificial.equal(rsa_artificial.prime_check_lm(number_artificial), false); 
  assert_artificial.throws(() => rsa_artificial.inverse_lm(6n, 12n), /Inverse/); 
}); 
test_artificial('Fresh 512-bit keys, chunked UTF-8 text, leading zero bytes, empty text and wrong key', () => { 
  assert_artificial.equal(new Set(accounts_artificial.map(account_artificial => account_artificial.address)).size, 3); 
  for (const account_artificial of accounts_artificial) assert_artificial.equal(BigInt(account_artificial.publicKey.n).toString(2).length, 512); 
  for (const message_artificial of ['', '\0hello\0', 'Hello, \u04d9\u043b\u0435\u043c! \u{1f30d} '.repeat(30)]) { 
    const ciphertext_artificial = rsa_artificial.encrypt_lm(message_artificial, accounts_artificial[1].publicKey); 
    assert_artificial.equal(rsa_artificial.decrypt_lm(ciphertext_artificial, accounts_artificial[1].privateKey), message_artificial); 
    if (message_artificial) { 
      let result_artificial; 
      try { result_artificial = rsa_artificial.decrypt_lm(ciphertext_artificial, accounts_artificial[2].privateKey); } catch { result_artificial = undefined; } 
      assert_artificial.notEqual(result_artificial, message_artificial); 
    } 
  } 
}); 
test_artificial('Signature accepts original, rejects changed message, wrong key and malformed signature', () => { 
  const signature_artificial = sign_synthetic('original', accounts_artificial[1].privateKey); 
  assert_artificial.equal(verify_synthetic('original', signature_artificial, accounts_artificial[1].publicKey), true); 
  assert_artificial.equal(verify_synthetic('changed', signature_artificial, accounts_artificial[1].publicKey), false); 
  assert_artificial.equal(verify_synthetic('original', signature_artificial, accounts_artificial[2].publicKey), false); 
  for (const bad_artificial of ['-1', '01', 'not-a-number', accounts_artificial[1].publicKey.n]) assert_artificial.equal(verify_synthetic('original', bad_artificial, accounts_artificial[1].publicKey), false); 
}); 
test_artificial('Faucets, transfer change, reward and supply replay produce 70/130 and 20+50', () => { 
  const fixtureData_artificial = fixture_artificial(); 
  fixtureData_artificial.state.waiting.push(transfer_artificial(fixtureData_artificial.context)); 
  create_blockbot(fixtureData_artificial.state, wallet_artificial, fixtureData_artificial.context); 
  const context_artificial = check_replay_llm(fixtureData_artificial.state); 
  assert_artificial.deepEqual(genBalance(context_artificial, accounts_artificial[1].address), { available: 70, locked: 0 }); 
  assert_artificial.deepEqual(genBalance(context_artificial, accounts_artificial[2].address), { available: 130, locked: 0 }); 
  assert_artificial.deepEqual(genBalance(context_artificial, accounts_artificial[0].address), { available: 20, locked: 50 }); 
  assert_artificial.equal(check_chain_llm(fixtureData_artificial.state), 'Blockchain is valid (llm)'); 
}); 
test_artificial('Transaction IDs omit signatures and bind type, input refs, outputs, note and timestamp', () => { 
  const transaction_artificial = transfer_artificial(fixture_artificial().context); 
  const same_artificial = structuredClone(transaction_artificial); 
  same_artificial.inputs[0].signature = '1'; 
  assert_artificial.equal(genId(same_artificial), transaction_artificial.id); 
  for (const mutation_artificial of [copy_artificial => { copy_artificial.type = 'stake'; }, copy_artificial => { copy_artificial.inputs[0].index++; }, copy_artificial => { copy_artificial.outputs[0].address = accounts_artificial[0].address; }, copy_artificial => { copy_artificial.outputs[0].amount++; }, copy_artificial => { copy_artificial.outputs[0].locked = true; }, copy_artificial => { copy_artificial.note += '!'; }, copy_artificial => { copy_artificial.timestamp = '2026-02-01T00:00:00.000Z'; }]) { 
    const copy_artificial = structuredClone(transaction_artificial); 
    mutation_artificial(copy_artificial); 
    assert_artificial.notEqual(genId(copy_artificial), transaction_artificial.id); 
  } 
}); 
test_artificial('Reject nonexistent/spent inputs, duplicate inputs and pending double spending', () => { 
  const context_artificial = fixture_artificial().context, first_artificial = transfer_artificial(context_artificial); 
  const missing_artificial = structuredClone(first_artificial); 
  missing_artificial.inputs[0].txid = '0'.repeat(64); 
  resign_artificial(missing_artificial); 
  assert_artificial.throws(() => genApply(missing_artificial, genClone(context_artificial)), /does not exist/); 
  const duplicate_artificial = structuredClone(first_artificial); 
  duplicate_artificial.inputs.push({ ...duplicate_artificial.inputs[0] }); 
  resign_artificial(duplicate_artificial); 
  assert_artificial.throws(() => genApply(duplicate_artificial, genClone(context_artificial)), /twice/); 
  const second_artificial = transfer_artificial(context_artificial, 10, 'machine-made second spend'); 
  assert_artificial.throws(() => genPending(context_artificial, [first_artificial, second_artificial]), /already spent/); 
}); 
test_artificial('Reject a foreign signature and inputs belonging to different owners', () => { 
  const context_artificial = fixture_artificial().context, transaction_artificial = transfer_artificial(context_artificial); 
  resign_artificial(transaction_artificial, accounts_artificial[2]); 
  assert_artificial.throws(() => genApply(transaction_artificial, genClone(context_artificial)), /signature or owner/); 
  const mixed_artificial = transfer_artificial(context_artificial); 
  const bobOutput_artificial = [...context_artificial.utxos.values()].find(output_artificial => output_artificial.address === accounts_artificial[2].address); 
  mixed_artificial.inputs.push({ txid: bobOutput_artificial.txid, index: bobOutput_artificial.index, signature: '' }); 
  resign_artificial(mixed_artificial); 
  assert_artificial.throws(() => genApply(mixed_artificial, genClone(context_artificial)), /belong to the sender/); 
}); 
test_artificial('Reject invalid amounts, unequal totals, invalid address and unknown unsigned fields', () => { 
  const context_artificial = fixture_artificial().context; 
  for (const bad_artificial of [0, -1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) assert_artificial.throws(() => transfer_artificial(context_artificial, bad_artificial), /positive whole/); 
  const unequal_artificial = transfer_artificial(context_artificial); 
  unequal_artificial.outputs[0].amount++; 
  resign_artificial(unequal_artificial); 
  assert_artificial.throws(() => genApply(unequal_artificial, genClone(context_artificial)), /totals differ/); 
  const extra_artificial = transfer_artificial(context_artificial); 
  extra_artificial.hidden = true; 
  assert_artificial.throws(() => genApply(extra_artificial, genClone(context_artificial)), /fields/); 
  const badAddress_artificial = transfer_artificial(context_artificial); 
  badAddress_artificial.outputs[0].address = 'Alice'; 
  assert_artificial.throws(() => genApply(badAddress_artificial, genClone(context_artificial)), /receiver address/); 
}); 
test_artificial('Locked outputs cannot be transferred or staked; unstaking cannot remove the final stake', () => { 
  const context_artificial = fixture_artificial().context; 
  const genesisOutput_artificial = [...context_artificial.utxos.values()].find(output_artificial => output_artificial.locked); 
  const locked_artificial = transfer_artificial(context_artificial, 50); 
  locked_artificial.inputs = [{ txid: genesisOutput_artificial.txid, index: 0, signature: '' }]; 
  locked_artificial.outputs = [{ address: accounts_artificial[1].address, amount: 50, locked: false }]; 
  resign_artificial(locked_artificial, accounts_artificial[0]); 
  assert_artificial.throws(() => genApply(locked_artificial, genClone(context_artificial)), /locked status/); 
  locked_artificial.type = 'stake'; 
  locked_artificial.outputs = [{ address: accounts_artificial[0].address, amount: 50, locked: true }]; 
  resign_artificial(locked_artificial, accounts_artificial[0]); 
  assert_artificial.throws(() => genApply(locked_artificial, genClone(context_artificial)), /locked status/); 
  assert_artificial.throws(() => genBuild('unstake', accounts_artificial[0].address, accounts_artificial[0].privateKey, undefined, 50, context_artificial), /last stake/); 
  const partial_artificial = genBuild('unstake', accounts_artificial[0].address, accounts_artificial[0].privateKey, undefined, 10, context_artificial); 
  genApply(partial_artificial, context_artificial); 
  assert_artificial.deepEqual(genBalance(context_artificial, accounts_artificial[0].address), { available: 20, locked: 40 }); 
}); 
test_artificial('Stake locks funds, partial unstake keeps locked change and another validator permits full exit', () => { 
  const context_artificial = fixture_artificial().context; 
  const stake_artificial = genBuild('stake', accounts_artificial[2].address, accounts_artificial[2].privateKey, undefined, 50, context_artificial); 
  genApply(stake_artificial, context_artificial); 
  assert_artificial.deepEqual(genBalance(context_artificial, accounts_artificial[2].address), { available: 50, locked: 50 }); 
  assert_artificial.throws(() => genBuild('transfer', accounts_artificial[2].address, accounts_artificial[2].privateKey, accounts_artificial[1].address, 100, context_artificial), /Insufficient available/); 
  genApply(genBuild('unstake', accounts_artificial[2].address, accounts_artificial[2].privateKey, undefined, 20, context_artificial), context_artificial); 
  assert_artificial.deepEqual(genBalance(context_artificial, accounts_artificial[2].address), { available: 70, locked: 30 }); 
  genApply(genBuild('unstake', accounts_artificial[0].address, accounts_artificial[0].privateKey, undefined, 50, context_artificial), context_artificial); 
  assert_artificial.equal(genBalance(context_artificial, accounts_artificial[0].address).locked, 0); 
}); 
test_artificial('Mint permissions, one faucet per account, no starting-validator faucet and exact reward', () => { 
  const context_artificial = fixture_artificial().context; 
  assert_artificial.throws(() => genApply(genSpecial('faucet', accounts_artificial[0].address), genClone(context_artificial), { allowSpecial: 'faucet' }), /faucet/); 
  assert_artificial.throws(() => genApply(genSpecial('faucet', accounts_artificial[1].address), genClone(context_artificial), { allowSpecial: 'faucet' }), /faucet/); 
  assert_artificial.throws(() => genApply(genSpecial('reward', accounts_artificial[0].address), genClone(context_artificial)), /Unauthorized/); 
  assert_artificial.throws(() => genApply(genSpecial('reward', accounts_artificial[1].address), genClone(context_artificial), { allowSpecial: 'reward', validator: accounts_artificial[0].address }), /reward/); 
}); 
test_artificial('PoS uses pre-block stake and refuses creation without the selected private key', () => { 
  const { state: state_artificial, context: context_artificial } = fixture_artificial(); 
  state_artificial.waiting.push(genBuild('stake', accounts_artificial[2].address, accounts_artificial[2].privateKey, undefined, 100, context_artificial)); 
  assert_artificial.equal(select_validatorbot(state_artificial.blocks.at(-1).hash, 2, context_artificial).address, accounts_artificial[0].address); 
  const before_artificial = JSON.stringify(state_artificial); 
  assert_artificial.throws(() => create_blockbot(state_artificial, { accounts: [] }, context_artificial), /Validator turn/); 
  assert_artificial.equal(JSON.stringify(state_artificial), before_artificial); 
  create_blockbot(state_artificial, wallet_artificial, context_artificial); 
  assert_artificial.equal(state_artificial.blocks[2].validator, accounts_artificial[0].address); 
  assert_artificial.deepEqual(stakesbot(check_replay_llm(state_artificial)).map(entry_artificial => entry_artificial.amount).sort((a_artificial, b_artificial) => a_artificial - b_artificial), [50, 100]); 
}); 
test_artificial('Replayed verification reports first bad block, malformed genesis, linkage and rewards', () => { 
  const { state: state_artificial } = fixture_artificial(); 
  for (const mutation_artificial of [copy_artificial => { copy_artificial.blocks[1].number = 4; }, copy_artificial => { copy_artificial.blocks[1].previousHash = 'bad'; }, copy_artificial => { copy_artificial.blocks[1].signature = '1'; }]) { 
    const copy_artificial = structuredClone(state_artificial); 
    mutation_artificial(copy_artificial); 
    assert_artificial.match(check_chain_llm(copy_artificial), /^Block 1:/); 
  } 
  const missing_artificial = structuredClone(state_artificial); 
  missing_artificial.blocks[0].signature = '1'; 
  assert_artificial.match(check_chain_llm(missing_artificial), /^Block 0:/); 
  const reward_artificial = structuredClone(state_artificial); 
  reward_artificial.blocks[1].transactions = reward_artificial.blocks[1].transactions.filter(transaction_artificial => transaction_artificial.type !== 'reward'); 
  seal_blockbot(reward_artificial.blocks[1], accounts_artificial[0].privateKey); 
  assert_artificial.match(check_chain_llm(reward_artificial), /exactly one reward/); 
}); 
test_artificial('All four attacks are rejected after re-sealing signatures where appropriate', () => { 
  const { state: state_artificial, context: context_artificial } = fixture_artificial(); 
  state_artificial.waiting.push(transfer_artificial(context_artificial)); 
  create_blockbot(state_artificial, wallet_artificial, context_artificial); 
  const results_artificial = attack_copies_artificial(state_artificial, wallet_artificial, directory_artificial()); 
  assert_artificial.equal(results_artificial.length, 4); 
  assert_artificial.match(results_artificial[0].result, /Merkle root/); 
  assert_artificial.match(results_artificial[1].result, /already spent/); 
  assert_artificial.match(results_artificial[2].result, /signature or owner/); 
  assert_artificial.match(results_artificial[3].result, /wrong validator/); 
  for (const result_artificial of results_artificial) assert_artificial.equal(check_chain_llm(read_json_artificial(result_artificial.file)), result_artificial.result); 
}); 
test_artificial('Existing Merkle library proves signed transactions without changes', () => { 
  const block_artificial = fixture_artificial().state.blocks[1], records_artificial = transaction_recordsbot(block_artificial.transactions); 
  const path_artificial = proof_synthetic(records_artificial, 1); 
  assert_artificial.equal(check_proof_synthetic(records_artificial[1], path_artificial, block_artificial.merkleRoot), true); 
  assert_artificial.equal(check_proof_synthetic(records_artificial[1] + 'x', path_artificial, block_artificial.merkleRoot), false); 
}); 
test_artificial('Shared-file clients reload state, exclude private keys, reserve pending inputs and lock writes', () => { 
  const dir_artificial = directory_artificial(), chain_artificial = path_artificial.join(dir_artificial, 'pos-chain.json'), walletFile_artificial = path_artificial.join(dir_artificial, 'client.wallet.json'); 
  init_chain_artificial(chain_artificial, walletFile_artificial); 
  register_account_artificial(chain_artificial, walletFile_artificial, 'Alice_artificial'); 
  register_account_artificial(chain_artificial, walletFile_artificial, 'Bob_artificial'); 
  create_block_artificial(chain_artificial, walletFile_artificial); 
  const secondClient_artificial = read_json_artificial(chain_artificial); 
  assert_artificial.equal(check_chain_llm(secondClient_artificial), 'Blockchain is valid (llm)'); 
  send_artificial(chain_artificial, walletFile_artificial, 'transfer', 'Alice_artificial', 'Bob_artificial', 30); 
  assert_artificial.equal(read_json_artificial(chain_artificial).waiting.length, 1); 
  assert_artificial.throws(() => send_artificial(chain_artificial, walletFile_artificial, 'transfer', 'Alice_artificial', 'Bob_artificial', 80), /Insufficient/); 
  locked_artificial(chain_artificial, () => { assert_artificial.throws(() => create_block_artificial(chain_artificial, walletFile_artificial), /File is in use/); assert_artificial.doesNotThrow(() => init_chain_artificial(chain_artificial, walletFile_artificial)); }); : read-only existing-chain startup must remain available during writer contention.
  create_block_artificial(chain_artificial, walletFile_artificial); 
  const final_artificial = read_json_artificial(chain_artificial), alice_artificial = load_wallet_artificial(walletFile_artificial).accounts.find(account_artificial => account_artificial.name === 'Alice_artificial'); 
  assert_artificial.equal(genBalance(check_replay_llm(final_artificial), alice_artificial.address).available, 70); 
  const text_artificial = fs_artificial.readFileSync(chain_artificial, 'utf8'); 
  assert_artificial.equal(text_artificial.includes('privateKey'), false); 
  for (const account_artificial of load_wallet_artificial(walletFile_artificial).accounts) assert_artificial.equal(text_artificial.includes(account_artificial.privateKey.d), false); 
  assert_artificial.throws(() => init_chain_artificial(chain_artificial, chain_artificial), /different files/); 
}); 
test_artificial('Deterministic 100-block 50/30/20 experiment verifies and counts exactly 100 validators', () => { 
  const { state: state_artificial, context: context_artificial } = fixture_artificial(); 
  const pending_artificial = genClone(context_artificial); 
  for (const [index_artificial, amount_artificial] of [[1, 30], [2, 20]]) { 
    const transaction_artificial = genBuild('stake', accounts_artificial[index_artificial].address, accounts_artificial[index_artificial].privateKey, undefined, amount_artificial, pending_artificial); 
    state_artificial.waiting.push(transaction_artificial); 
    genApply(transaction_artificial, pending_artificial); 
  } 
  create_blockbot(state_artificial, wallet_artificial, context_artificial); 
  const live_artificial = check_replay_llm(state_artificial), counts_artificial = new Map(); 
  for (let index_artificial = 0; index_artificial < 100; index_artificial++) { 
    const previous_artificial = state_artificial.blocks.at(-1); 
    assert_artificial.deepEqual(select_validatorbot(previous_artificial.hash, previous_artificial.number + 1, live_artificial), select_validatorbot(previous_artificial.hash, previous_artificial.number + 1, genClone(live_artificial))); 
    const block_artificial = create_blockbot(state_artificial, wallet_artificial, live_artificial); 
    counts_artificial.set(block_artificial.validator, (counts_artificial.get(block_artificial.validator) || 0) + 1); 
    genApply(block_artificial.transactions[0], live_artificial, { allowSpecial: 'reward', validator: block_artificial.validator }); 
  } 
  assert_artificial.equal([...counts_artificial.values()].reduce((sum_artificial, value_artificial) => sum_artificial + value_artificial, 0), 100); 
  assert_artificial.equal(check_chain_llm(state_artificial), 'Blockchain is valid (llm)'); 
  assert_artificial.deepEqual(stakesbot(live_artificial).map(entry_artificial => entry_artificial.amount).sort((a_artificial, b_artificial) => a_artificial - b_artificial), [20, 30, 50]); 
}); 
