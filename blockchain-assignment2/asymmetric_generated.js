// [AI] Codex generated this entire educational RSA module; Task 1 earns no student-authorship credit. // from model
'use strict'; // from model
function power_lm(base_lm, exponent_lm, modulus_lm) { // from model
  if (modulus_lm <= 1n || exponent_lm < 0n) throw Error('Invalid modular operation'); // from model
  let result_lm = 1n; // from model
  base_lm %= modulus_lm; // from model
  while (exponent_lm > 0n) { // from model
    if (exponent_lm & 1n) result_lm = result_lm * base_lm % modulus_lm; // from model
    base_lm = base_lm * base_lm % modulus_lm; // from model
    exponent_lm >>= 1n; // from model
  } // from model
  return result_lm; // from model
} // from model
function gcd_lm(a_lm, b_lm) { // from model
  while (b_lm !== 0n) [a_lm, b_lm] = [b_lm, a_lm % b_lm]; // from model
  return a_lm; // from model
} // from model
function inverse_lm(value_lm, modulus_lm) { // from model
  let [oldR_lm, r_lm, oldT_lm, t_lm] = [modulus_lm, value_lm, 0n, 1n]; // from model
  while (r_lm !== 0n) { // from model
    const quotient_lm = oldR_lm / r_lm; // from model
    [oldR_lm, r_lm] = [r_lm, oldR_lm - quotient_lm * r_lm]; // from model
    [oldT_lm, t_lm] = [t_lm, oldT_lm - quotient_lm * t_lm]; // from model
  } // from model
  if (oldR_lm !== 1n) throw Error('Inverse does not exist'); // from model
  return (oldT_lm % modulus_lm + modulus_lm) % modulus_lm; // from model
} // from model
function random_bits_lm(bits_lm) { // from model
  let value_lm = 0n; // from model
  for (let offset_lm = 0; offset_lm < bits_lm; offset_lm += 32) value_lm = (value_lm << 32n) | BigInt(Math.floor(Math.random() * 4294967296)); // from model
  return value_lm & ((1n << BigInt(bits_lm)) - 1n); // from model
} // from model
function prime_check_lm(candidate_lm, rounds_lm = 24) { // from model
  if (candidate_lm < 2n) return false; // from model
  for (const small_lm of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) { // from model
    if (candidate_lm === small_lm) return true; // from model
    if (candidate_lm % small_lm === 0n) return false; // from model
  } // from model
  let odd_lm = candidate_lm - 1n, shifts_lm = 0; // from model
  while ((odd_lm & 1n) === 0n) { odd_lm >>= 1n; shifts_lm++; } // from model
  for (let round_lm = 0; round_lm < rounds_lm; round_lm++) { // from model
    const base_lm = 2n + random_bits_lm(candidate_lm.toString(2).length) % (candidate_lm - 3n); // from model
    let witness_lm = power_lm(base_lm, odd_lm, candidate_lm); // from model
    if (witness_lm === 1n || witness_lm === candidate_lm - 1n) continue; // from model
    let passed_lm = false; // from model
    for (let step_lm = 1; step_lm < shifts_lm; step_lm++) { // from model
      witness_lm = witness_lm * witness_lm % candidate_lm; // from model
      if (witness_lm === candidate_lm - 1n) { passed_lm = true; break; } // from model
    } // from model
    if (!passed_lm) return false; // from model
  } // from model
  return true; // from model
} // from model
function generate_prime_lm(bits_lm) { // from model
  while (true) { // from model
    const candidate_lm = random_bits_lm(bits_lm) | (3n << BigInt(bits_lm - 2)) | 1n; // from model
    if (gcd_lm(candidate_lm - 1n, 65537n) === 1n && prime_check_lm(candidate_lm)) return candidate_lm; // from model
  } // from model
} // from model
function generate_keys_lm() { // from model
  const p_lm = generate_prime_lm(256); // from model
  let q_lm; // from model
  do { q_lm = generate_prime_lm(256); } while (q_lm === p_lm); // from model
  const n_lm = (p_lm * q_lm).toString(), e_lm = '65537'; // from model
  const d_lm = inverse_lm(65537n, (p_lm - 1n) * (q_lm - 1n)).toString(); // from model
  return { publicKey: { n: n_lm, e: e_lm }, privateKey: { n: n_lm, d: d_lm } }; // from model
} // from model
function operation_lm(number_lm, key_lm) { // from model
  const modulus_lm = BigInt(key_lm.n), exponent_lm = BigInt(key_lm.d ?? key_lm.e); // from model
  const value_lm = BigInt(number_lm); // from model
  if (value_lm < 0n || value_lm >= modulus_lm) throw Error('Message or signature outside modulus'); // from model
  return power_lm(value_lm, exponent_lm, modulus_lm); // from model
} // from model
function encrypt_lm(message_lm, publicKey_lm) { // from model
  if (typeof message_lm !== 'string') throw Error('Message must be text'); // from model
  const bytes_lm = Buffer.from(message_lm, 'utf8'), chunkSize_lm = Math.floor((BigInt(publicKey_lm.n).toString(2).length - 1) / 8); // from model
  if (chunkSize_lm < 1) throw Error('Modulus too small for text'); // from model
  const blocks_lm = []; // from model
  for (let offset_lm = 0; offset_lm < bytes_lm.length; offset_lm += chunkSize_lm) { // from model
    const part_lm = bytes_lm.subarray(offset_lm, offset_lm + chunkSize_lm); // from model
    blocks_lm.push({ value: operation_lm(BigInt('0x' + part_lm.toString('hex')), publicKey_lm).toString(), length: part_lm.length }); // from model
  } // from model
  return blocks_lm; // from model
} // from model
function decrypt_lm(ciphertext_lm, privateKey_lm) { // from model
  if (!Array.isArray(ciphertext_lm)) throw Error('Ciphertext must be an array'); // from model
  const parts_lm = [], limit_lm = Math.floor((BigInt(privateKey_lm.n).toString(2).length - 1) / 8); // from model
  for (const block_lm of ciphertext_lm) { // from model
    if (!Number.isInteger(block_lm.length) || block_lm.length < 1 || block_lm.length > limit_lm) throw Error('Invalid ciphertext length'); // from model
    const hex_lm = operation_lm(block_lm.value, privateKey_lm).toString(16).padStart(block_lm.length * 2, '0'); // from model
    if (hex_lm.length > block_lm.length * 2) throw Error('Wrong key or damaged ciphertext'); // from model
    parts_lm.push(Buffer.from(hex_lm, 'hex')); // from model
  } // from model
  return Buffer.concat(parts_lm).toString('utf8'); // from model
} // from model
function address_lm(publicKey_lm) { return JSON.stringify([publicKey_lm.n, publicKey_lm.e]); } // from model
function public_key_lm(addressText_lm) { // from model
  if (typeof addressText_lm !== 'string' || addressText_lm.length > 700) throw Error('Invalid public-key address'); // from model
  const pair_lm = JSON.parse(addressText_lm); // from model
  if (!Array.isArray(pair_lm) || pair_lm.length !== 2 || !/^[1-9][0-9]{153,616}$/.test(pair_lm[0]) || pair_lm[1] !== '65537') throw Error('Invalid public-key address'); // from model
  const n_lm = BigInt(pair_lm[0]); // from model
  if (n_lm < (1n << 511n) || n_lm >= (1n << 2048n) || n_lm % 2n === 0n) throw Error('Invalid public-key modulus'); // from model
  const key_lm = { n: pair_lm[0], e: pair_lm[1] }; // from model
  if (address_lm(key_lm) !== addressText_lm) throw Error('Noncanonical address'); // from model
  return key_lm; // from model
} // from model
module.exports = { power_lm, gcd_lm, inverse_lm, prime_check_lm, generate_keys_lm, operation_lm, encrypt_lm, decrypt_lm, address_lm, public_key_lm }; // from model
