'use strict'; 
const fs_artificial = require('node:fs'); 
const { generate_keys_lm, address_lm, public_key_lm } = require('./asymmetric_generated'); 
const { sign_synthetic, verify_synthetic } = require('./signature_generated'); 
const { read_json_artificial, write_json_artificial, locked_artificial } = require('./storage_generated'); 
function load_wallet_artificial(file_artificial) { 
  const wallet_artificial = fs_artificial.existsSync(file_artificial) ? read_json_artificial(file_artificial) : { accounts: [] }; 
  if (!Array.isArray(wallet_artificial.accounts)) throw Error('Invalid wallet file'); 
  const seen_artificial = new Set(); 
  for (const account_artificial of wallet_artificial.accounts) { 
    if (typeof account_artificial.name !== 'string' || !account_artificial.name.trim() || seen_artificial.has(account_artificial.address)) throw Error('Invalid or duplicate wallet account'); 
    seen_artificial.add(account_artificial.address); 
    const public_artificial = public_key_lm(account_artificial.address); 
    if (!verify_synthetic('wallet key consistency', sign_synthetic('wallet key consistency', account_artificial.privateKey), public_artificial)) throw Error('Wallet key pair does not match'); 
  } 
  return wallet_artificial; 
} 
function create_account_artificial(file_artificial, name_artificial) { 
  if (typeof name_artificial !== 'string' || !name_artificial.trim() || name_artificial.length > 80) throw Error('Account name must contain 1-80 characters'); 
  return locked_artificial(file_artificial, () => { 
    const wallet_artificial = load_wallet_artificial(file_artificial); 
    if (wallet_artificial.accounts.some(account_artificial => account_artificial.name === name_artificial)) throw Error('Account name already exists in this wallet'); 
    const keys_artificial = generate_keys_lm(); 
    const account_artificial = { name: name_artificial, address: address_lm(keys_artificial.publicKey), privateKey: keys_artificial.privateKey }; 
    wallet_artificial.accounts.push(account_artificial); 
    write_json_artificial(file_artificial, wallet_artificial); 
    return account_artificial; 
  }); 
} 
function find_account_artificial(wallet_artificial, reference_artificial) { 
  const matches_artificial = wallet_artificial.accounts.filter(account_artificial => account_artificial.name === reference_artificial || account_artificial.address === reference_artificial); 
  if (matches_artificial.length !== 1) throw Error('Account not found or name ambiguous in this wallet'); 
  return matches_artificial[0]; 
} 
module.exports = { load_wallet_artificial, create_account_artificial, find_account_artificial }; 
