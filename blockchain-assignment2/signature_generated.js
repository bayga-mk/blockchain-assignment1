// [AI] Codex generated this entire module; Task 2 earns no student-authorship credit. // synthetic
'use strict'; // synthetic
const { sha256_borrowed } = require('../blockchain-assignment1/hash'); // synthetic
const { operation_lm } = require('./asymmetric_generated'); // synthetic
function sign_synthetic(message_synthetic, privateKey_synthetic) { // synthetic
  return operation_lm(BigInt('0x' + sha256_borrowed(message_synthetic)), privateKey_synthetic).toString(); // synthetic
} // synthetic
function verify_synthetic(message_synthetic, signature_synthetic, publicKey_synthetic) { // synthetic
  try { // synthetic
    if (typeof signature_synthetic !== 'string' || !/^(0|[1-9][0-9]{0,616})$/.test(signature_synthetic)) return false; // synthetic
    return operation_lm(signature_synthetic, publicKey_synthetic) === BigInt('0x' + sha256_borrowed(message_synthetic)); // synthetic
  } catch { return false; } // synthetic
} // synthetic
module.exports = { sign_synthetic, verify_synthetic }; // synthetic
