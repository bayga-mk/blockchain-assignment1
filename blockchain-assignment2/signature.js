'use strict'; 
const { sha256_borrowed } = require('../blockchain-assignment1/hash'); 
const { operation_lm } = require('./asymmetric_generated'); 
function sign_synthetic(message_synthetic, privateKey_synthetic) { 
  return operation_lm(BigInt('0x' + sha256_borrowed(message_synthetic)), privateKey_synthetic).toString(); 
} 
function verify_synthetic(message_synthetic, signature_synthetic, publicKey_synthetic) { 
  try { 
    if (typeof signature_synthetic !== 'string' || !/^(0|[1-9][0-9]{0,616})$/.test(signature_synthetic)) return false; 
    return operation_lm(signature_synthetic, publicKey_synthetic) === BigInt('0x' + sha256_borrowed(message_synthetic)); 
  } catch { return false; } 
} 
module.exports = { sign_synthetic, verify_synthetic }; 
