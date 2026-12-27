'use strict'; 
const test_artificial=require('node:test'); 
const assert_artificial=require('node:assert/strict'); 
const fs_artificial=require('node:fs'); 
const os_artificial=require('node:os'); 
const path_artificial=require('node:path'); 
const {sha256_borrowed,avalanche_borrowed}=require('./hash'); 
const {merkle_root_synthetic,proof_synthetic,check_proof_synthetic}=require('./merkle'); 
const {load_suggested,save_suggested,hash_suggested}=require('./blockchain'); 
const {genMine}=require('./mining'); 
const {checkChainneural}=require('./verify'); 
test_artificial('SHA-256 published vectors',()=>{ 
  assert_artificial.equal(sha256_borrowed(''),'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'); 
  assert_artificial.equal(sha256_borrowed('abc'),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'); 
  assert_artificial.equal(sha256_borrowed('abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq'),'248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1'); 
  assert_artificial.equal(sha256_borrowed(Buffer.from('abc')),sha256_borrowed('abc')); 
}); 
test_artificial('Avalanche effect',()=>{ 
  const bits_artificial=avalanche_borrowed('abc','abd'); 
  assert_artificial.ok(bits_artificial>0&&bits_artificial<=256); 
  console.log('Avalanche: '+bits_artificial+' bits changed'); 
}); 
test_artificial('Merkle roots and proof, odd and single leaves',()=>{ 
  assert_artificial.equal(merkle_root_synthetic(['a','b']),'62af5c3cb8da3e4f25061e829ebeea5c7513c54949115b1acc225930a90154da'); 
  assert_artificial.equal(merkle_root_synthetic(['a','b','c']),'0bdf27bf7ec894ca7cadfe491ec1a3ece840f117989e8c5e9bd7086467bf6c38'); 
  assert_artificial.equal(merkle_root_synthetic(['a']),sha256_borrowed('a')); 
  const records_artificial=['a','b','c']; 
  for(let i_artificial=0;i_artificial<records_artificial.length;i_artificial++){ 
    const path_artificial=proof_synthetic(records_artificial,i_artificial); 
    assert_artificial.equal(check_proof_synthetic(records_artificial[i_artificial],path_artificial,merkle_root_synthetic(records_artificial)),true); 
    assert_artificial.equal(check_proof_synthetic('changed',path_artificial,merkle_root_synthetic(records_artificial)),false); 
  } 
}); 
test_artificial('Shared file, reward, mining, valid and tampered chain',()=>{ 
  const dir_artificial=fs_artificial.mkdtempSync(path_artificial.join(os_artificial.tmpdir(),'chain-test-')); 
  const file_artificial=path_artificial.join(dir_artificial,'chain.json'); 
  try{ 
    const first_artificial=load_suggested(file_artificial); 
    assert_artificial.equal(first_artificial.blocks.length,1); 
    first_artificial.waiting.push('Alice_artificial -> Bob_artificial: 30','Bob_artificial -> Carol_artificial: 10','Carol_artificial -> Alice_artificial: 20'); 
    save_suggested(file_artificial,first_artificial); 
    const second_artificial=load_suggested(file_artificial); 
    assert_artificial.equal(second_artificial.waiting.length,3); 
    const mined_artificial=genMine(second_artificial,'Miner1_artificial'); 
    assert_artificial.equal(mined_artificial.records.length,4); 
    assert_artificial.equal(mined_artificial.records[0],'reward (generated) -> Miner1_artificial: 50'); 
    assert_artificial.equal(mined_artificial.hash,hash_suggested(mined_artificial)); 
    assert_artificial.ok(mined_artificial.hash.startsWith('00')); 
    assert_artificial.equal(second_artificial.waiting.length,0); 
    save_suggested(file_artificial,second_artificial); 
    const reloaded_artificial=load_suggested(file_artificial); 
    assert_artificial.equal(checkChainneural(reloaded_artificial),'Blockchain is valid (neural)'); 
    assert_artificial.equal(genMine(reloaded_artificial,'Miner2_artificial').records.length,1); 
    genMine(reloaded_artificial,'Miner2_artificial'); 
    assert_artificial.equal(reloaded_artificial.blocks.length,4); 
    assert_artificial.equal(checkChainneural(reloaded_artificial),'Blockchain is valid (neural)'); 
    reloaded_artificial.blocks[1].records[1]='changed'; 
    assert_artificial.equal(checkChainneural(reloaded_artificial),'Block 1: wrong Merkle root (neural)'); 
  }finally{fs_artificial.unlinkSync(file_artificial);fs_artificial.rmdirSync(dir_artificial);} 
}); 
