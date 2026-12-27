'use strict'; 
const {merkle_root_synthetic}=require('./merkle'); 
const {hash_suggested}=require('./blockchain'); 
function genMine(genState,genMiner){ 
  const genRecords=[`reward (generated) -> ${genMiner}: 50`,...genState.waiting]; 
  const genPrevious=genState.blocks.at(-1); 
  const genBlock={number:genPrevious.number+1,time:new Date().toISOString(),previousHash:genPrevious.hash,merkleRoot:merkle_root_synthetic(genRecords),miner:genMiner,nonce:0,records:genRecords}; 
  while(true){ 
    genBlock.hash=hash_suggested(genBlock); 
    if(genBlock.hash.startsWith('00'))break; 
    genBlock.nonce++; 
  } 
  genState.blocks.push(genBlock); 
  genState.waiting=[]; 
  return genBlock; 
} 
module.exports={genMine}; 

