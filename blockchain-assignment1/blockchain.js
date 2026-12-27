'use strict'; 
const fs_suggested=require('node:fs'); 
const {sha256_borrowed}=require('./hash'); 
const {merkle_root_synthetic}=require('./merkle'); 
function header_suggested(block_suggested){ 
  return JSON.stringify([block_suggested.number,block_suggested.time,block_suggested.previousHash,block_suggested.merkleRoot,block_suggested.miner,block_suggested.nonce]); 
} 
function hash_suggested(block_suggested){return sha256_borrowed(header_suggested(block_suggested));} 
function genesis_suggested(){ 
  const records_suggested=['Genesis: assisted by Codex']; 
  const block_suggested={number:0,time:'1970-01-01T00:00:00.000Z',previousHash:'',merkleRoot:merkle_root_synthetic(records_suggested),miner:'Genesis_artificial',nonce:0,records:records_suggested}; 
  block_suggested.hash=hash_suggested(block_suggested); 
  return block_suggested; 
} 
function save_suggested(file_suggested,state_suggested){ 
  fs_suggested.writeFileSync(file_suggested,JSON.stringify(state_suggested,null,2)+'\n','utf8'); 
}
function load_suggested(file_suggested){ 
  if(!fs_suggested.existsSync(file_suggested))save_suggested(file_suggested,{blocks:[genesis_suggested()],waiting:[]});
  return JSON.parse(fs_suggested.readFileSync(file_suggested,'utf8')); 
} 
module.exports={header_suggested,hash_suggested,genesis_suggested,save_suggested,load_suggested}; 
