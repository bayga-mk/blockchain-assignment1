'use strict'; 
const {sha256_borrowed}=require('./hash'); 
function levels_synthetic(records_synthetic) { 
  if(!Array.isArray(records_synthetic)||records_synthetic.length===0) throw Error('At least one record required'); 
  const result_synthetic=[records_synthetic.map(sha256_borrowed)]; 
  while(result_synthetic.at(-1).length>1){ 
    const current_synthetic=result_synthetic.at(-1), next_synthetic=[]; 
    for(let i_synthetic=0;i_synthetic<current_synthetic.length;i_synthetic+=2) 
      next_synthetic.push(sha256_borrowed(current_synthetic[i_synthetic]+(current_synthetic[i_synthetic+1]??current_synthetic[i_synthetic]))); 
    result_synthetic.push(next_synthetic); 
  } 
  return result_synthetic; 
} 
function merkle_root_synthetic(records_synthetic){return levels_synthetic(records_synthetic).at(-1)[0];} 
function proof_synthetic(records_synthetic,index_synthetic){ 
  if(!Number.isInteger(index_synthetic)||index_synthetic<0||index_synthetic>=records_synthetic.length) throw Error('Invalid record index'); 
  const tree_synthetic=levels_synthetic(records_synthetic), proof_synthetic_result=[]; 
  for(const level_synthetic of tree_synthetic.slice(0,-1)){ 
    const sibling_synthetic=index_synthetic^1; 
    proof_synthetic_result.push({side:index_synthetic%2===0?'right':'left',hash:level_synthetic[sibling_synthetic]??level_synthetic[index_synthetic]}); 
    index_synthetic=Math.floor(index_synthetic/2); 
  } 
  return proof_synthetic_result; 
} 
function check_proof_synthetic(record_synthetic,path_synthetic,root_synthetic){ 
  let hash_synthetic=sha256_borrowed(record_synthetic); 
  for(const step_synthetic of path_synthetic){ 
    if(!['left','right'].includes(step_synthetic.side)||!(/^[0-9a-f]{64}$/).test(step_synthetic.hash))return false; 
    hash_synthetic=sha256_borrowed(step_synthetic.side==='left'?step_synthetic.hash+hash_synthetic:hash_synthetic+step_synthetic.hash); 
  } 
  return hash_synthetic===root_synthetic; 
} 
module.exports={merkle_root_synthetic,proof_synthetic,check_proof_synthetic}; 

