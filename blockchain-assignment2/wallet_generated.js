// [AI] Codex generated this entire wallet module. Private keys are local plaintext learning data. // artificial
'use strict'; // artificial
const fs_artificial = require('node:fs'); // artificial
const { generate_keys_lm, address_lm, public_key_lm } = require('./asymmetric_generated'); // artificial
const { sign_synthetic, verify_synthetic } = require('./signature_generated'); // artificial
const { read_json_artificial, write_json_artificial, locked_artificial } = require('./storage_generated'); // artificial
function load_wallet_artificial(file_artificial) { // artificial
  const wallet_artificial = fs_artificial.existsSync(file_artificial) ? read_json_artificial(file_artificial) : { accounts: [] }; // artificial
  if (!Array.isArray(wallet_artificial.accounts)) throw Error('Invalid wallet file'); // artificial
  const seen_artificial = new Set(); // artificial
  for (const account_artificial of wallet_artificial.accounts) { // artificial
    if (typeof account_artificial.name !== 'string' || !account_artificial.name.trim() || seen_artificial.has(account_artificial.address)) throw Error('Invalid or duplicate wallet account'); // artificial
    seen_artificial.add(account_artificial.address); // artificial
    const public_artificial = public_key_lm(account_artificial.address); // artificial
    if (!verify_synthetic('wallet key consistency', sign_synthetic('wallet key consistency', account_artificial.privateKey), public_artificial)) throw Error('Wallet key pair does not match'); // artificial
  } // artificial
  return wallet_artificial; // artificial
} // artificial
function create_account_artificial(file_artificial, name_artificial) { // artificial
  if (typeof name_artificial !== 'string' || !name_artificial.trim() || name_artificial.length > 80) throw Error('Account name must contain 1-80 characters'); // artificial
  return locked_artificial(file_artificial, () => { // artificial
    const wallet_artificial = load_wallet_artificial(file_artificial); // artificial
    if (wallet_artificial.accounts.some(account_artificial => account_artificial.name === name_artificial)) throw Error('Account name already exists in this wallet'); // artificial
    const keys_artificial = generate_keys_lm(); // artificial
    const account_artificial = { name: name_artificial, address: address_lm(keys_artificial.publicKey), privateKey: keys_artificial.privateKey }; // artificial
    wallet_artificial.accounts.push(account_artificial); // artificial
    write_json_artificial(file_artificial, wallet_artificial); // artificial
    return account_artificial; // artificial
  }); // artificial
} // artificial
function find_account_artificial(wallet_artificial, reference_artificial) { // artificial
  const matches_artificial = wallet_artificial.accounts.filter(account_artificial => account_artificial.name === reference_artificial || account_artificial.address === reference_artificial); // artificial
  if (matches_artificial.length !== 1) throw Error('Account not found or name ambiguous in this wallet'); // artificial
  return matches_artificial[0]; // artificial
} // artificial
module.exports = { load_wallet_artificial, create_account_artificial, find_account_artificial }; // artificial
