'use strict'; 
const readline_auto=require('node:readline/promises'); 
const path_auto=require('node:path'); 
const {load_suggested,save_suggested}=require('./blockchain'); 
const {genMine}=require('./mining'); 
const {checkChainneural}=require('./verify'); 
const {proof_synthetic,check_proof_synthetic}=require('./merkle'); 
const {avalanche_borrowed}=require('./hash'); 
function autoShowBlock(block_auto){ 
  console.log(`Block ${block_auto.number} | records: ${block_auto.records.length} | miner: ${block_auto.miner}`); 
  console.log(`Time: ${block_auto.time}\nPrevious hash: ${block_auto.previousHash}\nMerkle root: ${block_auto.merkleRoot}\nNonce: ${block_auto.nonce}\nHash: ${block_auto.hash}`); 
  block_auto.records.forEach((record_auto,index_auto)=>console.log(`  [${index_auto}] ${record_auto}`)); 
} 
async function autoMain(){ 
  const file_auto=path_auto.resolve(process.argv[3]||'chain.json'); 
  const rl_auto=readline_auto.createInterface({input:process.stdin,output:process.stdout}); 
  const miner_auto=(process.argv[2]||await rl_auto.question('Miner name: ')).trim(); 
  if(!miner_auto){rl_auto.close();throw Error('Miner name is required');} 
  try{ 
    while(true){ 
      const preview_auto=load_suggested(file_auto); 
      console.log(`\n=== My Blockchain ===\nMiner: ${miner_auto} | author: Codex | interface: automatic\nfile: ${file_auto} | blocks: ${preview_auto.blocks.length}\n1. Add a record\n2. Show waiting records\n3. Mine\n4. Verify\n5. Show blocks and block details\n6. Check a record with a Merkle proof\n7. Show avalanche effect\n0. Exit`); 
      const command_auto=(await rl_auto.question('Choice: ')).trim(); 
      if(command_auto==='0')break; 
      try{ 
        let state_auto=load_suggested(file_auto); 
        if(command_auto==='1'){ 
          const record_auto=(await rl_auto.question('Record: ')).trim(); 
          if(!record_auto)throw Error('Empty record'); 
          state_auto=load_suggested(file_auto); 
          state_auto.waiting.push(record_auto);save_suggested(file_auto,state_auto); 
          console.log('Record added.'); 
        }else if(command_auto==='2'){ 
          console.log(state_auto.waiting.length?state_auto.waiting.join('\n'):'No waiting records.'); 
        }else if(command_auto==='3'){ 
          if(checkChainneural(state_auto)!=='Blockchain is valid (neural)')throw Error('Cannot mine on invalid chain'); 
          const block_auto=genMine(state_auto,miner_auto); 
          save_suggested(file_auto,state_auto);autoShowBlock(block_auto); 
        }else if(command_auto==='4'){ 
          console.log(checkChainneural(state_auto)); 
        }else if(command_auto==='5'){ 
          state_auto.blocks.forEach(autoShowBlock); 
        }else if(command_auto==='6'){ 
          const number_auto=Number(await rl_auto.question('Block number: ')); 
          const index_auto=Number(await rl_auto.question('Record index (0-based): ')); 
          state_auto=load_suggested(file_auto);const block_auto=state_auto.blocks[number_auto]; 
          if(!block_auto)throw Error('Block not found'); 
          const proof_auto=proof_synthetic(block_auto.records,index_auto); 
          console.log(JSON.stringify(proof_auto,null,2)); 
          console.log('Proof valid: '+check_proof_synthetic(block_auto.records[index_auto],proof_auto,block_auto.merkleRoot)); 
        }else if(command_auto==='7'){ 
          console.log('abc -> abd: '+avalanche_borrowed('abc','abd')+' / 256 bits changed'); 
        }else console.log('Unknown command.'); 
      }catch(error_auto){console.log('Error: '+error_auto.message);} 
    } 
  }finally{rl_auto.close();} 
} 
autoMain().catch(error_auto=>{console.error(error_auto.message);process.exitCode=1;}); 

