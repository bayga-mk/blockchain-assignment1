// [AI] Codex generated every line; exceeds Task 4's AI limit and is reference work only. // generated
'use strict'; // generated
const { sha256_borrowed } = require('../blockchain-assignment1/hash'); // generated
const { public_key_lm } = require('./asymmetric_generated'); // generated
const { sign_synthetic, verify_synthetic } = require('./signature_generated'); // generated
function genFail(genReason) { throw Error(genReason + ' (generated)'); } // generated
function genKeys(genValue, genExpected) { // generated
  return genValue && typeof genValue === 'object' && !Array.isArray(genValue) && Object.keys(genValue).sort().join(',') === [...genExpected].sort().join(','); // generated
} // generated
function genPayload(genTx) { // generated
  return JSON.stringify([genTx.type, genTx.inputs.map(genInput => [genInput.txid, genInput.index]), genTx.outputs.map(genOutput => [genOutput.address, genOutput.amount, genOutput.locked]), genTx.note, genTx.timestamp]); // generated
} // generated
function genId(genTx) { return sha256_borrowed(genPayload(genTx)); } // generated
function genContext(genStarter) { return { utxos: new Map(), ids: new Set(), faucets: new Set(), starter: genStarter }; } // generated
function genClone(genState) { // generated
  return { utxos: new Map(genState.utxos), ids: new Set(genState.ids), faucets: new Set(genState.faucets), starter: genState.starter }; // generated
} // generated
function genSum(genAmounts) { // generated
  let genTotal = 0; // generated
  for (const genAmount of genAmounts) { // generated
    genTotal += genAmount; // generated
    if (!Number.isSafeInteger(genTotal)) genFail('Coin total exceeds safe integer range'); // generated
  } // generated
  return genTotal; // generated
} // generated
function genApply(genTx, genState, genOptions = {}) { // generated
  if (!genKeys(genTx, ['id', 'type', 'inputs', 'outputs', 'note', 'timestamp'])) genFail('Invalid transaction fields'); // generated
  if (!['genesis', 'faucet', 'reward', 'transfer', 'stake', 'unstake'].includes(genTx.type)) genFail('Unknown transaction type'); // generated
  if (!Array.isArray(genTx.inputs) || !Array.isArray(genTx.outputs) || !genTx.outputs.length) genFail('Invalid inputs or outputs'); // generated
  if (typeof genTx.note !== 'string' || genTx.note.length > 500 || typeof genTx.timestamp !== 'string' || !Number.isFinite(Date.parse(genTx.timestamp)) || new Date(genTx.timestamp).toISOString() !== genTx.timestamp) genFail('Invalid note or timestamp'); // generated
  for (const genInput of genTx.inputs) { // generated
    if (!genKeys(genInput, ['txid', 'index', 'signature']) || !/^[0-9a-f]{64}$/.test(genInput.txid) || !Number.isSafeInteger(genInput.index) || genInput.index < 0 || typeof genInput.signature !== 'string') genFail('Invalid input reference'); // generated
  } // generated
  for (const genOutput of genTx.outputs) { // generated
    if (!genKeys(genOutput, ['address', 'amount', 'locked']) || !Number.isSafeInteger(genOutput.amount) || genOutput.amount <= 0 || typeof genOutput.locked !== 'boolean') genFail('Amounts must be positive whole safe integers; outputs need a lock flag'); // generated
    try { public_key_lm(genOutput.address); } catch { genFail('Invalid receiver address'); } // generated
  } // generated
  if (genTx.id !== genId(genTx)) genFail('Wrong transaction id'); // generated
  if (genState.ids.has(genTx.id)) genFail('Duplicate transaction id'); // generated
  const genOutputTotal = genSum(genTx.outputs.map(genOutput => genOutput.amount)); // generated
  const genSpecial = ['genesis', 'faucet', 'reward'].includes(genTx.type); // generated
  const genConsumed = [], genSeen = new Set(); // generated
  if (genSpecial) { // generated
    if (genOptions.allowSpecial !== genTx.type || genTx.inputs.length !== 0 || genTx.outputs.length !== 1) genFail('Unauthorized special transaction'); // generated
    const genOutput = genTx.outputs[0]; // generated
    if (genTx.type === 'genesis' && (genState.ids.size !== 0 || genOutput.amount !== 50 || !genOutput.locked || genOutput.address !== genState.starter)) genFail('Invalid genesis allocation'); // generated
    if (genTx.type === 'faucet' && (genOutput.amount !== 100 || genOutput.locked || genOutput.address === genState.starter || genState.faucets.has(genOutput.address))) genFail('Duplicate or invalid faucet'); // generated
    if (genTx.type === 'reward' && (genOutput.amount !== 10 || genOutput.locked || genOutput.address !== genOptions.validator)) genFail('Invalid validator reward'); // generated
  } else { // generated
    if (!genTx.inputs.length) genFail('Transaction needs inputs'); // generated
    let genOwner; // generated
    for (const genInput of genTx.inputs) { // generated
      const genRef = genInput.txid + ':' + genInput.index; // generated
      if (genSeen.has(genRef)) genFail('Output used twice in one transaction'); // generated
      genSeen.add(genRef); // generated
      const genPrevious = genState.utxos.get(genRef); // generated
      if (!genPrevious) genFail('Input does not exist or is already spent'); // generated
      if (genOwner === undefined) genOwner = genPrevious.address; // generated
      if (genPrevious.address !== genOwner) genFail('Input does not belong to the sender'); // generated
      if (genTx.type === 'unstake' ? !genPrevious.locked : genPrevious.locked) genFail('Wrong locked status for ' + genTx.type); // generated
      if (!verify_synthetic(genTx.id, genInput.signature, public_key_lm(genPrevious.address))) genFail('Wrong transaction signature or owner'); // generated
      genConsumed.push([genRef, genPrevious]); // generated
    } // generated
    if (genSum(genConsumed.map(([, genOutput]) => genOutput.amount)) !== genOutputTotal) genFail('Input and output totals differ'); // generated
    if (genTx.type === 'transfer' && genTx.outputs.some(genOutput => genOutput.locked)) genFail('Transfer cannot create locked outputs'); // generated
    if (genTx.type === 'stake' && (!genTx.outputs.some(genOutput => genOutput.locked) || genTx.outputs.some(genOutput => genOutput.address !== genOwner))) genFail('Stake must lock coins for its owner'); // generated
    if (genTx.type === 'unstake') { // generated
      if (genTx.outputs.some(genOutput => genOutput.address !== genOwner) || !genTx.outputs.some(genOutput => !genOutput.locked)) genFail('Unstake must release coins to its owner'); // generated
      const genLockedBefore = genSum([...genState.utxos.values()].filter(genOutput => genOutput.locked).map(genOutput => genOutput.amount)); // generated
      const genLockedAfter = genLockedBefore - genOutputTotal + genSum(genTx.outputs.filter(genOutput => genOutput.locked).map(genOutput => genOutput.amount)); // generated
      if (genLockedAfter <= 0) genFail('Cannot unlock the last stake in the system'); // generated
    } // generated
  } // generated
  for (const [genRef] of genConsumed) genState.utxos.delete(genRef); // generated
  genTx.outputs.forEach((genOutput, genIndex) => genState.utxos.set(genTx.id + ':' + genIndex, { ...genOutput, txid: genTx.id, index: genIndex })); // generated
  genState.ids.add(genTx.id); // generated
  if (genTx.type === 'faucet') genState.faucets.add(genTx.outputs[0].address); // generated
  return genState; // generated
} // generated
function genSpecial(genType, genAddress, genTimestamp = new Date().toISOString()) { // generated
  const genAmount = { genesis: 50, faucet: 100, reward: 10 }[genType]; // generated
  if (!genAmount) genFail('Not a special transaction type'); // generated
  const genTx = { type: genType, inputs: [], outputs: [{ address: genAddress, amount: genAmount, locked: genType === 'genesis' }], note: 'machine-made ' + genType, timestamp: genTimestamp }; // generated
  genTx.id = genId(genTx); // generated
  return genTx; // generated
} // generated
function genBuild(genType, genAddress, genPrivateKey, genReceiver, genAmount, genState, genNote = 'machine-made transfer', genTimestamp = new Date().toISOString()) { // generated
  if (!['transfer', 'stake', 'unstake'].includes(genType)) genFail('Only transfer, stake or unstake can be requested'); // generated
  if (!Number.isSafeInteger(genAmount) || genAmount <= 0) genFail('Amount must be a positive whole safe integer'); // generated
  const genAvailable = [...genState.utxos.values()].filter(genOutput => genOutput.address === genAddress && genOutput.locked === (genType === 'unstake')).sort((genA, genB) => genA.txid.localeCompare(genB.txid) || genA.index - genB.index); // generated
  const genSelected = []; // generated
  let genTotal = 0; // generated
  for (const genOutput of genAvailable) { // generated
    genSelected.push(genOutput); // generated
    genTotal = genSum([genTotal, genOutput.amount]); // generated
    if (genTotal >= genAmount) break; // generated
  } // generated
  if (genTotal < genAmount) genFail('Insufficient ' + (genType === 'unstake' ? 'locked' : 'available') + ' coins'); // generated
  const genOutputs = [{ address: genType === 'transfer' ? genReceiver : genAddress, amount: genAmount, locked: genType === 'stake' }]; // generated
  if (genTotal > genAmount) genOutputs.push({ address: genAddress, amount: genTotal - genAmount, locked: genType === 'unstake' }); // generated
  const genTx = { type: genType, inputs: genSelected.map(genOutput => ({ txid: genOutput.txid, index: genOutput.index, signature: '' })), outputs: genOutputs, note: genNote, timestamp: genTimestamp }; // generated
  genTx.id = genId(genTx); // generated
  for (const genInput of genTx.inputs) genInput.signature = sign_synthetic(genTx.id, genPrivateKey); // generated
  genApply(genTx, genClone(genState)); // generated
  return genTx; // generated
} // generated
function genPending(genConfirmed, genWaiting) { // generated
  const genState = genClone(genConfirmed); // generated
  if (!Array.isArray(genWaiting)) genFail('Waiting list must be an array'); // generated
  for (const genTx of genWaiting) genApply(genTx, genState, { allowSpecial: genTx.type === 'faucet' ? 'faucet' : undefined }); // generated
  return genState; // generated
} // generated
function genBalance(genState, genAddress) { // generated
  const genOutputs = [...genState.utxos.values()].filter(genOutput => genOutput.address === genAddress); // generated
  return { available: genSum(genOutputs.filter(genOutput => !genOutput.locked).map(genOutput => genOutput.amount)), locked: genSum(genOutputs.filter(genOutput => genOutput.locked).map(genOutput => genOutput.amount)) }; // generated
} // generated
module.exports = { genPayload, genId, genContext, genClone, genSum, genApply, genSpecial, genBuild, genPending, genBalance }; // generated
