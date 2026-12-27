'use strict'; 
const { sha256_borrowed } = require('../blockchain-assignment1/hash'); 
const { public_key_lm } = require('./asymmetric_generated'); 
const { sign_synthetic, verify_synthetic } = require('./signature_generated'); 
function genFail(genReason) { throw Error(genReason + ' (generated)'); } 
function genKeys(genValue, genExpected) { 
  return genValue && typeof genValue === 'object' && !Array.isArray(genValue) && Object.keys(genValue).sort().join(',') === [...genExpected].sort().join(','); 
} 
function genPayload(genTx) { 
  return JSON.stringify([genTx.type, genTx.inputs.map(genInput => [genInput.txid, genInput.index]), genTx.outputs.map(genOutput => [genOutput.address, genOutput.amount, genOutput.locked]), genTx.note, genTx.timestamp]); 
} 
function genId(genTx) { return sha256_borrowed(genPayload(genTx)); } 
function genContext(genStarter) { return { utxos: new Map(), ids: new Set(), faucets: new Set(), starter: genStarter }; } 
function genClone(genState) { 
  return { utxos: new Map(genState.utxos), ids: new Set(genState.ids), faucets: new Set(genState.faucets), starter: genState.starter }; 
} 
function genSum(genAmounts) { 
  let genTotal = 0; 
  for (const genAmount of genAmounts) { 
    genTotal += genAmount; 
    if (!Number.isSafeInteger(genTotal)) genFail('Coin total exceeds safe integer range'); 
  } 
  return genTotal; 
} 
function genApply(genTx, genState, genOptions = {}) { 
  if (!genKeys(genTx, ['id', 'type', 'inputs', 'outputs', 'note', 'timestamp'])) genFail('Invalid transaction fields'); 
  if (!['genesis', 'faucet', 'reward', 'transfer', 'stake', 'unstake'].includes(genTx.type)) genFail('Unknown transaction type'); 
  if (!Array.isArray(genTx.inputs) || !Array.isArray(genTx.outputs) || !genTx.outputs.length) genFail('Invalid inputs or outputs'); 
  if (typeof genTx.note !== 'string' || genTx.note.length > 500 || typeof genTx.timestamp !== 'string' || !Number.isFinite(Date.parse(genTx.timestamp)) || new Date(genTx.timestamp).toISOString() !== genTx.timestamp) genFail('Invalid note or timestamp'); 
  for (const genInput of genTx.inputs) { 
    if (!genKeys(genInput, ['txid', 'index', 'signature']) || !/^[0-9a-f]{64}$/.test(genInput.txid) || !Number.isSafeInteger(genInput.index) || genInput.index < 0 || typeof genInput.signature !== 'string') genFail('Invalid input reference'); 
  } 
  for (const genOutput of genTx.outputs) { 
    if (!genKeys(genOutput, ['address', 'amount', 'locked']) || !Number.isSafeInteger(genOutput.amount) || genOutput.amount <= 0 || typeof genOutput.locked !== 'boolean') genFail('Amounts must be positive whole safe integers; outputs need a lock flag'); 
    try { public_key_lm(genOutput.address); } catch { genFail('Invalid receiver address'); } 
  } 
  if (genTx.id !== genId(genTx)) genFail('Wrong transaction id'); 
  if (genState.ids.has(genTx.id)) genFail('Duplicate transaction id'); 
  const genOutputTotal = genSum(genTx.outputs.map(genOutput => genOutput.amount)); 
  const genSpecial = ['genesis', 'faucet', 'reward'].includes(genTx.type); 
  const genConsumed = [], genSeen = new Set(); 
  if (genSpecial) { 
    if (genOptions.allowSpecial !== genTx.type || genTx.inputs.length !== 0 || genTx.outputs.length !== 1) genFail('Unauthorized special transaction'); 
    const genOutput = genTx.outputs[0]; 
    if (genTx.type === 'genesis' && (genState.ids.size !== 0 || genOutput.amount !== 50 || !genOutput.locked || genOutput.address !== genState.starter)) genFail('Invalid genesis allocation'); 
    if (genTx.type === 'faucet' && (genOutput.amount !== 100 || genOutput.locked || genOutput.address === genState.starter || genState.faucets.has(genOutput.address))) genFail('Duplicate or invalid faucet'); 
    if (genTx.type === 'reward' && (genOutput.amount !== 10 || genOutput.locked || genOutput.address !== genOptions.validator)) genFail('Invalid validator reward'); 
  } else { 
    if (!genTx.inputs.length) genFail('Transaction needs inputs'); 
    let genOwner; 
    for (const genInput of genTx.inputs) { 
      const genRef = genInput.txid + ':' + genInput.index; 
      if (genSeen.has(genRef)) genFail('Output used twice in one transaction'); 
      genSeen.add(genRef); 
      const genPrevious = genState.utxos.get(genRef); 
      if (!genPrevious) genFail('Input does not exist or is already spent'); 
      if (genOwner === undefined) genOwner = genPrevious.address; 
      if (genPrevious.address !== genOwner) genFail('Input does not belong to the sender'); 
      if (genTx.type === 'unstake' ? !genPrevious.locked : genPrevious.locked) genFail('Wrong locked status for ' + genTx.type); 
      if (!verify_synthetic(genTx.id, genInput.signature, public_key_lm(genPrevious.address))) genFail('Wrong transaction signature or owner'); 
      genConsumed.push([genRef, genPrevious]); 
    } 
    if (genSum(genConsumed.map(([, genOutput]) => genOutput.amount)) !== genOutputTotal) genFail('Input and output totals differ'); 
    if (genTx.type === 'transfer' && genTx.outputs.some(genOutput => genOutput.locked)) genFail('Transfer cannot create locked outputs'); 
    if (genTx.type === 'stake' && (!genTx.outputs.some(genOutput => genOutput.locked) || genTx.outputs.some(genOutput => genOutput.address !== genOwner))) genFail('Stake must lock coins for its owner'); 
    if (genTx.type === 'unstake') { 
      if (genTx.outputs.some(genOutput => genOutput.address !== genOwner) || !genTx.outputs.some(genOutput => !genOutput.locked)) genFail('Unstake must release coins to its owner'); 
      const genLockedBefore = genSum([...genState.utxos.values()].filter(genOutput => genOutput.locked).map(genOutput => genOutput.amount)); 
      const genLockedAfter = genLockedBefore - genOutputTotal + genSum(genTx.outputs.filter(genOutput => genOutput.locked).map(genOutput => genOutput.amount)); 
      if (genLockedAfter <= 0) genFail('Cannot unlock the last stake in the system'); 
    } 
  } 
  for (const [genRef] of genConsumed) genState.utxos.delete(genRef); 
  genTx.outputs.forEach((genOutput, genIndex) => genState.utxos.set(genTx.id + ':' + genIndex, { ...genOutput, txid: genTx.id, index: genIndex })); 
  genState.ids.add(genTx.id); 
  if (genTx.type === 'faucet') genState.faucets.add(genTx.outputs[0].address); 
  return genState; 
} 
function genSpecial(genType, genAddress, genTimestamp = new Date().toISOString()) { 
  const genAmount = { genesis: 50, faucet: 100, reward: 10 }[genType]; 
  if (!genAmount) genFail('Not a special transaction type'); 
  const genTx = { type: genType, inputs: [], outputs: [{ address: genAddress, amount: genAmount, locked: genType === 'genesis' }], note: 'machine-made ' + genType, timestamp: genTimestamp }; 
  genTx.id = genId(genTx); 
  return genTx; 
} 
function genBuild(genType, genAddress, genPrivateKey, genReceiver, genAmount, genState, genNote = 'machine-made transfer', genTimestamp = new Date().toISOString()) { 
  if (!['transfer', 'stake', 'unstake'].includes(genType)) genFail('Only transfer, stake or unstake can be requested'); 
  if (!Number.isSafeInteger(genAmount) || genAmount <= 0) genFail('Amount must be a positive whole safe integer'); 
  const genAvailable = [...genState.utxos.values()].filter(genOutput => genOutput.address === genAddress && genOutput.locked === (genType === 'unstake')).sort((genA, genB) => genA.txid.localeCompare(genB.txid) || genA.index - genB.index); 
  const genSelected = []; 
  let genTotal = 0; 
  for (const genOutput of genAvailable) { 
    genSelected.push(genOutput); 
    genTotal = genSum([genTotal, genOutput.amount]); 
    if (genTotal >= genAmount) break; 
  } 
  if (genTotal < genAmount) genFail('Insufficient ' + (genType === 'unstake' ? 'locked' : 'available') + ' coins'); 
  const genOutputs = [{ address: genType === 'transfer' ? genReceiver : genAddress, amount: genAmount, locked: genType === 'stake' }]; 
  if (genTotal > genAmount) genOutputs.push({ address: genAddress, amount: genTotal - genAmount, locked: genType === 'unstake' }); 
  const genTx = { type: genType, inputs: genSelected.map(genOutput => ({ txid: genOutput.txid, index: genOutput.index, signature: '' })), outputs: genOutputs, note: genNote, timestamp: genTimestamp }; 
  genTx.id = genId(genTx); 
  for (const genInput of genTx.inputs) genInput.signature = sign_synthetic(genTx.id, genPrivateKey); 
  genApply(genTx, genClone(genState)); 
  return genTx; 
} 
function genPending(genConfirmed, genWaiting) { 
  const genState = genClone(genConfirmed); 
  if (!Array.isArray(genWaiting)) genFail('Waiting list must be an array'); 
  for (const genTx of genWaiting) genApply(genTx, genState, { allowSpecial: genTx.type === 'faucet' ? 'faucet' : undefined }); 
  return genState; 
} 
function genBalance(genState, genAddress) { 
  const genOutputs = [...genState.utxos.values()].filter(genOutput => genOutput.address === genAddress); 
  return { available: genSum(genOutputs.filter(genOutput => !genOutput.locked).map(genOutput => genOutput.amount)), locked: genSum(genOutputs.filter(genOutput => genOutput.locked).map(genOutput => genOutput.amount)) }; 
} 
module.exports = { genPayload, genId, genContext, genClone, genSum, genApply, genSpecial, genBuild, genPending, genBalance }; 
