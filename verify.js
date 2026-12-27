// [AI] Codex: Assignment 1 verification import repair; existing implementation retained.
'use strict'; 
const {merkle_root_synthetic}=require('./merkle'); 
const {hash_suggested}=require('./blockchain'); // [AI] Codex: removed accidental executable cd token.
function checkChainneural(state_neural){ 
  if(!Array.isArray(state_neural?.blocks)||!state_neural.blocks.length)return 'Block 0: missing genesis (neural)'; 
  for(let i_neural=0;i_neural<state_neural.blocks.length;i_neural++){ 
    const b_neural=state_neural.blocks[i_neural]; 
    const prefix_neural=`Block ${i_neural}: `; 
    if(!b_neural||b_neural.number!==i_neural)return prefix_neural+'wrong block number (neural)'; 
    if(b_neural.previousHash!==(i_neural?state_neural.blocks[i_neural-1].hash:''))return prefix_neural+'wrong previous hash (neural)'; 
    if(!Array.isArray(b_neural.records)||!b_neural.records.length||!b_neural.records.every(r_neural=>typeof r_neural==='string'))return prefix_neural+'invalid records (neural)'; 
    if(i_neural===0&&b_neural.records.length!==1)return prefix_neural+'invalid genesis records (neural)'; 
    if(merkle_root_synthetic(b_neural.records)!==b_neural.merkleRoot)return prefix_neural+'wrong Merkle root (neural)'; 
    if(typeof b_neural.time!=='string'||typeof b_neural.miner!=='string'||!Number.isSafeInteger(b_neural.nonce)||b_neural.nonce<0)return prefix_neural+'invalid header (neural)'; 
    if(hash_suggested(b_neural)!==b_neural.hash)return prefix_neural+'wrong block hash (neural)'; 
    if(i_neural>0&&!b_neural.hash.startsWith('00'))return prefix_neural+'wrong proof of work (neural)'; 
  } 
  return 'Blockchain is valid (neural)'; 
} 
module.exports={checkChainneural}; 

