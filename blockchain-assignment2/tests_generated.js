// [AI] Codex generated all Assignment 2 tests; no student authorship is claimed. // [AI] Codex
'use strict'; // [AI] Codex
const test_artificial = require('node:test'); // [AI] Codex
const assert_artificial = require('node:assert/strict'); // [AI] Codex
const fs_artificial = require('node:fs'); // [AI] Codex
const path_artificial = require('node:path'); // [AI] Codex
const rsa_artificial = require('./asymmetric_generated'); // [AI] Codex
const { sign_synthetic, verify_synthetic } = require('./signature_generated'); // [AI] Codex
const { genContext, genApply, genSpecial, genBuild, genId, genPending, genBalance, genClone } = require('./transactions_generated'); // [AI] Codex
const { genesisbot, create_blockbot, seal_blockbot, select_validatorbot, stakesbot, transaction_recordsbot } = require('./pos_generated'); // [AI] Codex
const { check_replay_llm, check_chain_llm } = require('./verification_generated'); // [AI] Codex
const { proof_synthetic, check_proof_synthetic } = require('../blockchain-assignment1/merkle'); // [AI] Codex
const { read_json_artificial, write_json_artificial, locked_artificial } = require('./storage_generated'); // [AI] Codex
const { load_wallet_artificial } = require('./wallet_generated'); // [AI] Codex
const { init_chain_artificial, register_account_artificial, send_artificial, create_block_artificial } = require('./client_generated'); // [AI] Codex
const { attack_copies_artificial } = require('./attacks_generated'); // [AI] Codex
const accounts_artificial = ['Victor_bot', 'Alice_artificial', 'Bob_artificial'].map(name_artificial => { // [AI] Codex
  const keys_artificial = rsa_artificial.generate_keys_lm(); // [AI] Codex
  return { name: name_artificial, address: rsa_artificial.address_lm(keys_artificial.publicKey), privateKey: keys_artificial.privateKey, publicKey: keys_artificial.publicKey }; // [AI] Codex
}); // [AI] Codex
const wallet_artificial = { accounts: accounts_artificial }; // [AI] Codex
function fixture_artificial() { // [AI] Codex
  const state_artificial = { version: 2, names: Object.fromEntries(accounts_artificial.map(account_artificial => [account_artificial.address, account_artificial.name])), blocks: [genesisbot(accounts_artificial[0].address, '2026-01-01T00:00:00.000Z')], waiting: accounts_artificial.slice(1).map(account_artificial => genSpecial('faucet', account_artificial.address, '2026-01-01T00:00:01.000Z')) }; // [AI] Codex
  create_blockbot(state_artificial, wallet_artificial, check_replay_llm(state_artificial)); // [AI] Codex
  return { state: state_artificial, context: check_replay_llm(state_artificial) }; // [AI] Codex
} // [AI] Codex
function transfer_artificial(context_artificial, amount_artificial = 30, note_artificial = 'machine-made test') { // [AI] Codex
  return genBuild('transfer', accounts_artificial[1].address, accounts_artificial[1].privateKey, accounts_artificial[2].address, amount_artificial, context_artificial, note_artificial); // [AI] Codex
} // [AI] Codex
function resign_artificial(transaction_artificial, account_artificial = accounts_artificial[1]) { // [AI] Codex
  transaction_artificial.id = genId(transaction_artificial); // [AI] Codex
  for (const input_artificial of transaction_artificial.inputs) input_artificial.signature = sign_synthetic(transaction_artificial.id, account_artificial.privateKey); // [AI] Codex
  return transaction_artificial; // [AI] Codex
} // [AI] Codex
function directory_artificial() { // [AI] Codex
  const root_artificial = path_artificial.resolve('.test-output'); // [AI] Codex
  fs_artificial.mkdirSync(root_artificial, { recursive: true }); // [AI] Codex
  return fs_artificial.mkdtempSync(path_artificial.join(root_artificial, 'run-')); // [AI] Codex
} // [AI] Codex
test_artificial('RSA arithmetic and the supplied 65 -> 2790 -> 65 vector', () => { // [AI] Codex
  assert_artificial.equal(rsa_artificial.operation_lm(65n, { n: '3233', e: '17' }), 2790n); // [AI] Codex
  assert_artificial.equal(rsa_artificial.operation_lm(2790n, { n: '3233', d: '2753' }), 65n); // [AI] Codex
  assert_artificial.equal(rsa_artificial.gcd_lm(48n, 18n), 6n); // [AI] Codex
  assert_artificial.equal(rsa_artificial.inverse_lm(17n, 3120n), 2753n); // [AI] Codex
  for (const number_artificial of [2n, 3n, 61n, 7919n]) assert_artificial.equal(rsa_artificial.prime_check_lm(number_artificial), true); // [AI] Codex
  for (const number_artificial of [0n, 1n, 4n, 561n, 1105n, 1729n]) assert_artificial.equal(rsa_artificial.prime_check_lm(number_artificial), false); // [AI] Codex
  assert_artificial.throws(() => rsa_artificial.inverse_lm(6n, 12n), /Inverse/); // [AI] Codex
}); // [AI] Codex
test_artificial('Fresh 512-bit keys, chunked UTF-8 text, leading zero bytes, empty text and wrong key', () => { // [AI] Codex
  assert_artificial.equal(new Set(accounts_artificial.map(account_artificial => account_artificial.address)).size, 3); // [AI] Codex
  for (const account_artificial of accounts_artificial) assert_artificial.equal(BigInt(account_artificial.publicKey.n).toString(2).length, 512); // [AI] Codex
  for (const message_artificial of ['', '\0hello\0', 'Hello, \u04d9\u043b\u0435\u043c! \u{1f30d} '.repeat(30)]) { // [AI] Codex
    const ciphertext_artificial = rsa_artificial.encrypt_lm(message_artificial, accounts_artificial[1].publicKey); // [AI] Codex
    assert_artificial.equal(rsa_artificial.decrypt_lm(ciphertext_artificial, accounts_artificial[1].privateKey), message_artificial); // [AI] Codex
    if (message_artificial) { // [AI] Codex
      let result_artificial; // [AI] Codex
      try { result_artificial = rsa_artificial.decrypt_lm(ciphertext_artificial, accounts_artificial[2].privateKey); } catch { result_artificial = undefined; } // [AI] Codex
      assert_artificial.notEqual(result_artificial, message_artificial); // [AI] Codex
    } // [AI] Codex
  } // [AI] Codex
}); // [AI] Codex
test_artificial('Signature accepts original, rejects changed message, wrong key and malformed signature', () => { // [AI] Codex
  const signature_artificial = sign_synthetic('original', accounts_artificial[1].privateKey); // [AI] Codex
  assert_artificial.equal(verify_synthetic('original', signature_artificial, accounts_artificial[1].publicKey), true); // [AI] Codex
  assert_artificial.equal(verify_synthetic('changed', signature_artificial, accounts_artificial[1].publicKey), false); // [AI] Codex
  assert_artificial.equal(verify_synthetic('original', signature_artificial, accounts_artificial[2].publicKey), false); // [AI] Codex
  for (const bad_artificial of ['-1', '01', 'not-a-number', accounts_artificial[1].publicKey.n]) assert_artificial.equal(verify_synthetic('original', bad_artificial, accounts_artificial[1].publicKey), false); // [AI] Codex
}); // [AI] Codex
test_artificial('Faucets, transfer change, reward and supply replay produce 70/130 and 20+50', () => { // [AI] Codex
  const fixtureData_artificial = fixture_artificial(); // [AI] Codex
  fixtureData_artificial.state.waiting.push(transfer_artificial(fixtureData_artificial.context)); // [AI] Codex
  create_blockbot(fixtureData_artificial.state, wallet_artificial, fixtureData_artificial.context); // [AI] Codex
  const context_artificial = check_replay_llm(fixtureData_artificial.state); // [AI] Codex
  assert_artificial.deepEqual(genBalance(context_artificial, accounts_artificial[1].address), { available: 70, locked: 0 }); // [AI] Codex
  assert_artificial.deepEqual(genBalance(context_artificial, accounts_artificial[2].address), { available: 130, locked: 0 }); // [AI] Codex
  assert_artificial.deepEqual(genBalance(context_artificial, accounts_artificial[0].address), { available: 20, locked: 50 }); // [AI] Codex
  assert_artificial.equal(check_chain_llm(fixtureData_artificial.state), 'Blockchain is valid (llm)'); // [AI] Codex
}); // [AI] Codex
test_artificial('Transaction IDs omit signatures and bind type, input refs, outputs, note and timestamp', () => { // [AI] Codex
  const transaction_artificial = transfer_artificial(fixture_artificial().context); // [AI] Codex
  const same_artificial = structuredClone(transaction_artificial); // [AI] Codex
  same_artificial.inputs[0].signature = '1'; // [AI] Codex
  assert_artificial.equal(genId(same_artificial), transaction_artificial.id); // [AI] Codex
  for (const mutation_artificial of [copy_artificial => { copy_artificial.type = 'stake'; }, copy_artificial => { copy_artificial.inputs[0].index++; }, copy_artificial => { copy_artificial.outputs[0].address = accounts_artificial[0].address; }, copy_artificial => { copy_artificial.outputs[0].amount++; }, copy_artificial => { copy_artificial.outputs[0].locked = true; }, copy_artificial => { copy_artificial.note += '!'; }, copy_artificial => { copy_artificial.timestamp = '2026-02-01T00:00:00.000Z'; }]) { // [AI] Codex
    const copy_artificial = structuredClone(transaction_artificial); // [AI] Codex
    mutation_artificial(copy_artificial); // [AI] Codex
    assert_artificial.notEqual(genId(copy_artificial), transaction_artificial.id); // [AI] Codex
  } // [AI] Codex
}); // [AI] Codex
test_artificial('Reject nonexistent/spent inputs, duplicate inputs and pending double spending', () => { // [AI] Codex
  const context_artificial = fixture_artificial().context, first_artificial = transfer_artificial(context_artificial); // [AI] Codex
  const missing_artificial = structuredClone(first_artificial); // [AI] Codex
  missing_artificial.inputs[0].txid = '0'.repeat(64); // [AI] Codex
  resign_artificial(missing_artificial); // [AI] Codex
  assert_artificial.throws(() => genApply(missing_artificial, genClone(context_artificial)), /does not exist/); // [AI] Codex
  const duplicate_artificial = structuredClone(first_artificial); // [AI] Codex
  duplicate_artificial.inputs.push({ ...duplicate_artificial.inputs[0] }); // [AI] Codex
  resign_artificial(duplicate_artificial); // [AI] Codex
  assert_artificial.throws(() => genApply(duplicate_artificial, genClone(context_artificial)), /twice/); // [AI] Codex
  const second_artificial = transfer_artificial(context_artificial, 10, 'machine-made second spend'); // [AI] Codex
  assert_artificial.throws(() => genPending(context_artificial, [first_artificial, second_artificial]), /already spent/); // [AI] Codex
}); // [AI] Codex
test_artificial('Reject a foreign signature and inputs belonging to different owners', () => { // [AI] Codex
  const context_artificial = fixture_artificial().context, transaction_artificial = transfer_artificial(context_artificial); // [AI] Codex
  resign_artificial(transaction_artificial, accounts_artificial[2]); // [AI] Codex
  assert_artificial.throws(() => genApply(transaction_artificial, genClone(context_artificial)), /signature or owner/); // [AI] Codex
  const mixed_artificial = transfer_artificial(context_artificial); // [AI] Codex
  const bobOutput_artificial = [...context_artificial.utxos.values()].find(output_artificial => output_artificial.address === accounts_artificial[2].address); // [AI] Codex
  mixed_artificial.inputs.push({ txid: bobOutput_artificial.txid, index: bobOutput_artificial.index, signature: '' }); // [AI] Codex
  resign_artificial(mixed_artificial); // [AI] Codex
  assert_artificial.throws(() => genApply(mixed_artificial, genClone(context_artificial)), /belong to the sender/); // [AI] Codex
}); // [AI] Codex
test_artificial('Reject invalid amounts, unequal totals, invalid address and unknown unsigned fields', () => { // [AI] Codex
  const context_artificial = fixture_artificial().context; // [AI] Codex
  for (const bad_artificial of [0, -1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) assert_artificial.throws(() => transfer_artificial(context_artificial, bad_artificial), /positive whole/); // [AI] Codex
  const unequal_artificial = transfer_artificial(context_artificial); // [AI] Codex
  unequal_artificial.outputs[0].amount++; // [AI] Codex
  resign_artificial(unequal_artificial); // [AI] Codex
  assert_artificial.throws(() => genApply(unequal_artificial, genClone(context_artificial)), /totals differ/); // [AI] Codex
  const extra_artificial = transfer_artificial(context_artificial); // [AI] Codex
  extra_artificial.hidden = true; // [AI] Codex
  assert_artificial.throws(() => genApply(extra_artificial, genClone(context_artificial)), /fields/); // [AI] Codex
  const badAddress_artificial = transfer_artificial(context_artificial); // [AI] Codex
  badAddress_artificial.outputs[0].address = 'Alice'; // [AI] Codex
  assert_artificial.throws(() => genApply(badAddress_artificial, genClone(context_artificial)), /receiver address/); // [AI] Codex
}); // [AI] Codex
test_artificial('Locked outputs cannot be transferred or staked; unstaking cannot remove the final stake', () => { // [AI] Codex
  const context_artificial = fixture_artificial().context; // [AI] Codex
  const genesisOutput_artificial = [...context_artificial.utxos.values()].find(output_artificial => output_artificial.locked); // [AI] Codex
  const locked_artificial = transfer_artificial(context_artificial, 50); // [AI] Codex
  locked_artificial.inputs = [{ txid: genesisOutput_artificial.txid, index: 0, signature: '' }]; // [AI] Codex
  locked_artificial.outputs = [{ address: accounts_artificial[1].address, amount: 50, locked: false }]; // [AI] Codex
  resign_artificial(locked_artificial, accounts_artificial[0]); // [AI] Codex
  assert_artificial.throws(() => genApply(locked_artificial, genClone(context_artificial)), /locked status/); // [AI] Codex
  locked_artificial.type = 'stake'; // [AI] Codex
  locked_artificial.outputs = [{ address: accounts_artificial[0].address, amount: 50, locked: true }]; // [AI] Codex
  resign_artificial(locked_artificial, accounts_artificial[0]); // [AI] Codex
  assert_artificial.throws(() => genApply(locked_artificial, genClone(context_artificial)), /locked status/); // [AI] Codex
  assert_artificial.throws(() => genBuild('unstake', accounts_artificial[0].address, accounts_artificial[0].privateKey, undefined, 50, context_artificial), /last stake/); // [AI] Codex
  const partial_artificial = genBuild('unstake', accounts_artificial[0].address, accounts_artificial[0].privateKey, undefined, 10, context_artificial); // [AI] Codex
  genApply(partial_artificial, context_artificial); // [AI] Codex
  assert_artificial.deepEqual(genBalance(context_artificial, accounts_artificial[0].address), { available: 20, locked: 40 }); // [AI] Codex
}); // [AI] Codex
test_artificial('Stake locks funds, partial unstake keeps locked change and another validator permits full exit', () => { // [AI] Codex
  const context_artificial = fixture_artificial().context; // [AI] Codex
  const stake_artificial = genBuild('stake', accounts_artificial[2].address, accounts_artificial[2].privateKey, undefined, 50, context_artificial); // [AI] Codex
  genApply(stake_artificial, context_artificial); // [AI] Codex
  assert_artificial.deepEqual(genBalance(context_artificial, accounts_artificial[2].address), { available: 50, locked: 50 }); // [AI] Codex
  assert_artificial.throws(() => genBuild('transfer', accounts_artificial[2].address, accounts_artificial[2].privateKey, accounts_artificial[1].address, 100, context_artificial), /Insufficient available/); // [AI] Codex
  genApply(genBuild('unstake', accounts_artificial[2].address, accounts_artificial[2].privateKey, undefined, 20, context_artificial), context_artificial); // [AI] Codex
  assert_artificial.deepEqual(genBalance(context_artificial, accounts_artificial[2].address), { available: 70, locked: 30 }); // [AI] Codex
  genApply(genBuild('unstake', accounts_artificial[0].address, accounts_artificial[0].privateKey, undefined, 50, context_artificial), context_artificial); // [AI] Codex
  assert_artificial.equal(genBalance(context_artificial, accounts_artificial[0].address).locked, 0); // [AI] Codex
}); // [AI] Codex
test_artificial('Mint permissions, one faucet per account, no starting-validator faucet and exact reward', () => { // [AI] Codex
  const context_artificial = fixture_artificial().context; // [AI] Codex
  assert_artificial.throws(() => genApply(genSpecial('faucet', accounts_artificial[0].address), genClone(context_artificial), { allowSpecial: 'faucet' }), /faucet/); // [AI] Codex
  assert_artificial.throws(() => genApply(genSpecial('faucet', accounts_artificial[1].address), genClone(context_artificial), { allowSpecial: 'faucet' }), /faucet/); // [AI] Codex
  assert_artificial.throws(() => genApply(genSpecial('reward', accounts_artificial[0].address), genClone(context_artificial)), /Unauthorized/); // [AI] Codex
  assert_artificial.throws(() => genApply(genSpecial('reward', accounts_artificial[1].address), genClone(context_artificial), { allowSpecial: 'reward', validator: accounts_artificial[0].address }), /reward/); // [AI] Codex
}); // [AI] Codex
test_artificial('PoS uses pre-block stake and refuses creation without the selected private key', () => { // [AI] Codex
  const { state: state_artificial, context: context_artificial } = fixture_artificial(); // [AI] Codex
  state_artificial.waiting.push(genBuild('stake', accounts_artificial[2].address, accounts_artificial[2].privateKey, undefined, 100, context_artificial)); // [AI] Codex
  assert_artificial.equal(select_validatorbot(state_artificial.blocks.at(-1).hash, 2, context_artificial).address, accounts_artificial[0].address); // [AI] Codex
  const before_artificial = JSON.stringify(state_artificial); // [AI] Codex
  assert_artificial.throws(() => create_blockbot(state_artificial, { accounts: [] }, context_artificial), /Validator turn/); // [AI] Codex
  assert_artificial.equal(JSON.stringify(state_artificial), before_artificial); // [AI] Codex
  create_blockbot(state_artificial, wallet_artificial, context_artificial); // [AI] Codex
  assert_artificial.equal(state_artificial.blocks[2].validator, accounts_artificial[0].address); // [AI] Codex
  assert_artificial.deepEqual(stakesbot(check_replay_llm(state_artificial)).map(entry_artificial => entry_artificial.amount).sort((a_artificial, b_artificial) => a_artificial - b_artificial), [50, 100]); // [AI] Codex
}); // [AI] Codex
test_artificial('Replayed verification reports first bad block, malformed genesis, linkage and rewards', () => { // [AI] Codex
  const { state: state_artificial } = fixture_artificial(); // [AI] Codex
  for (const mutation_artificial of [copy_artificial => { copy_artificial.blocks[1].number = 4; }, copy_artificial => { copy_artificial.blocks[1].previousHash = 'bad'; }, copy_artificial => { copy_artificial.blocks[1].signature = '1'; }]) { // [AI] Codex
    const copy_artificial = structuredClone(state_artificial); // [AI] Codex
    mutation_artificial(copy_artificial); // [AI] Codex
    assert_artificial.match(check_chain_llm(copy_artificial), /^Block 1:/); // [AI] Codex
  } // [AI] Codex
  const missing_artificial = structuredClone(state_artificial); // [AI] Codex
  missing_artificial.blocks[0].signature = '1'; // [AI] Codex
  assert_artificial.match(check_chain_llm(missing_artificial), /^Block 0:/); // [AI] Codex
  const reward_artificial = structuredClone(state_artificial); // [AI] Codex
  reward_artificial.blocks[1].transactions = reward_artificial.blocks[1].transactions.filter(transaction_artificial => transaction_artificial.type !== 'reward'); // [AI] Codex
  seal_blockbot(reward_artificial.blocks[1], accounts_artificial[0].privateKey); // [AI] Codex
  assert_artificial.match(check_chain_llm(reward_artificial), /exactly one reward/); // [AI] Codex
}); // [AI] Codex
test_artificial('All four attacks are rejected after re-sealing signatures where appropriate', () => { // [AI] Codex
  const { state: state_artificial, context: context_artificial } = fixture_artificial(); // [AI] Codex
  state_artificial.waiting.push(transfer_artificial(context_artificial)); // [AI] Codex
  create_blockbot(state_artificial, wallet_artificial, context_artificial); // [AI] Codex
  const results_artificial = attack_copies_artificial(state_artificial, wallet_artificial, directory_artificial()); // [AI] Codex
  assert_artificial.equal(results_artificial.length, 4); // [AI] Codex
  assert_artificial.match(results_artificial[0].result, /Merkle root/); // [AI] Codex
  assert_artificial.match(results_artificial[1].result, /already spent/); // [AI] Codex
  assert_artificial.match(results_artificial[2].result, /signature or owner/); // [AI] Codex
  assert_artificial.match(results_artificial[3].result, /wrong validator/); // [AI] Codex
  for (const result_artificial of results_artificial) assert_artificial.equal(check_chain_llm(read_json_artificial(result_artificial.file)), result_artificial.result); // [AI] Codex
}); // [AI] Codex
test_artificial('Existing Merkle library proves signed transactions without changes', () => { // [AI] Codex
  const block_artificial = fixture_artificial().state.blocks[1], records_artificial = transaction_recordsbot(block_artificial.transactions); // [AI] Codex
  const path_artificial = proof_synthetic(records_artificial, 1); // [AI] Codex
  assert_artificial.equal(check_proof_synthetic(records_artificial[1], path_artificial, block_artificial.merkleRoot), true); // [AI] Codex
  assert_artificial.equal(check_proof_synthetic(records_artificial[1] + 'x', path_artificial, block_artificial.merkleRoot), false); // [AI] Codex
}); // [AI] Codex
test_artificial('Shared-file clients reload state, exclude private keys, reserve pending inputs and lock writes', () => { // [AI] Codex
  const dir_artificial = directory_artificial(), chain_artificial = path_artificial.join(dir_artificial, 'pos-chain.json'), walletFile_artificial = path_artificial.join(dir_artificial, 'client.wallet.json'); // [AI] Codex
  init_chain_artificial(chain_artificial, walletFile_artificial); // [AI] Codex
  register_account_artificial(chain_artificial, walletFile_artificial, 'Alice_artificial'); // [AI] Codex
  register_account_artificial(chain_artificial, walletFile_artificial, 'Bob_artificial'); // [AI] Codex
  create_block_artificial(chain_artificial, walletFile_artificial); // [AI] Codex
  const secondClient_artificial = read_json_artificial(chain_artificial); // [AI] Codex
  assert_artificial.equal(check_chain_llm(secondClient_artificial), 'Blockchain is valid (llm)'); // [AI] Codex
  send_artificial(chain_artificial, walletFile_artificial, 'transfer', 'Alice_artificial', 'Bob_artificial', 30); // [AI] Codex
  assert_artificial.equal(read_json_artificial(chain_artificial).waiting.length, 1); // [AI] Codex
  assert_artificial.throws(() => send_artificial(chain_artificial, walletFile_artificial, 'transfer', 'Alice_artificial', 'Bob_artificial', 80), /Insufficient/); // [AI] Codex
  locked_artificial(chain_artificial, () => { assert_artificial.throws(() => create_block_artificial(chain_artificial, walletFile_artificial), /File is in use/); assert_artificial.doesNotThrow(() => init_chain_artificial(chain_artificial, walletFile_artificial)); }); // [AI] Codex: read-only existing-chain startup must remain available during writer contention.
  create_block_artificial(chain_artificial, walletFile_artificial); // [AI] Codex
  const final_artificial = read_json_artificial(chain_artificial), alice_artificial = load_wallet_artificial(walletFile_artificial).accounts.find(account_artificial => account_artificial.name === 'Alice_artificial'); // [AI] Codex
  assert_artificial.equal(genBalance(check_replay_llm(final_artificial), alice_artificial.address).available, 70); // [AI] Codex
  const text_artificial = fs_artificial.readFileSync(chain_artificial, 'utf8'); // [AI] Codex
  assert_artificial.equal(text_artificial.includes('privateKey'), false); // [AI] Codex
  for (const account_artificial of load_wallet_artificial(walletFile_artificial).accounts) assert_artificial.equal(text_artificial.includes(account_artificial.privateKey.d), false); // [AI] Codex
  assert_artificial.throws(() => init_chain_artificial(chain_artificial, chain_artificial), /different files/); // [AI] Codex
}); // [AI] Codex
test_artificial('Deterministic 100-block 50/30/20 experiment verifies and counts exactly 100 validators', () => { // [AI] Codex
  const { state: state_artificial, context: context_artificial } = fixture_artificial(); // [AI] Codex
  const pending_artificial = genClone(context_artificial); // [AI] Codex
  for (const [index_artificial, amount_artificial] of [[1, 30], [2, 20]]) { // [AI] Codex
    const transaction_artificial = genBuild('stake', accounts_artificial[index_artificial].address, accounts_artificial[index_artificial].privateKey, undefined, amount_artificial, pending_artificial); // [AI] Codex
    state_artificial.waiting.push(transaction_artificial); // [AI] Codex
    genApply(transaction_artificial, pending_artificial); // [AI] Codex
  } // [AI] Codex
  create_blockbot(state_artificial, wallet_artificial, context_artificial); // [AI] Codex
  const live_artificial = check_replay_llm(state_artificial), counts_artificial = new Map(); // [AI] Codex
  for (let index_artificial = 0; index_artificial < 100; index_artificial++) { // [AI] Codex
    const previous_artificial = state_artificial.blocks.at(-1); // [AI] Codex
    assert_artificial.deepEqual(select_validatorbot(previous_artificial.hash, previous_artificial.number + 1, live_artificial), select_validatorbot(previous_artificial.hash, previous_artificial.number + 1, genClone(live_artificial))); // [AI] Codex
    const block_artificial = create_blockbot(state_artificial, wallet_artificial, live_artificial); // [AI] Codex
    counts_artificial.set(block_artificial.validator, (counts_artificial.get(block_artificial.validator) || 0) + 1); // [AI] Codex
    genApply(block_artificial.transactions[0], live_artificial, { allowSpecial: 'reward', validator: block_artificial.validator }); // [AI] Codex
  } // [AI] Codex
  assert_artificial.equal([...counts_artificial.values()].reduce((sum_artificial, value_artificial) => sum_artificial + value_artificial, 0), 100); // [AI] Codex
  assert_artificial.equal(check_chain_llm(state_artificial), 'Blockchain is valid (llm)'); // [AI] Codex
  assert_artificial.deepEqual(stakesbot(live_artificial).map(entry_artificial => entry_artificial.amount).sort((a_artificial, b_artificial) => a_artificial - b_artificial), [20, 30, 50]); // [AI] Codex
}); // [AI] Codex
