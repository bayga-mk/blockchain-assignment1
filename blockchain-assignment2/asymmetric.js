'use strict'; 
function power_lm(base_lm, exponent_lm, modulus_lm) { 
  if (modulus_lm <= 1n || exponent_lm < 0n) throw Error('Invalid modular operation'); 
  let result_lm = 1n; 
  base_lm %= modulus_lm; 
  while (exponent_lm > 0n) { 
    if (exponent_lm & 1n) result_lm = result_lm * base_lm % modulus_lm; 
    base_lm = base_lm * base_lm % modulus_lm; 
    exponent_lm >>= 1n; 
  } 
  return result_lm; 
} 
function gcd_lm(a_lm, b_lm) { 
  while (b_lm !== 0n) [a_lm, b_lm] = [b_lm, a_lm % b_lm]; 
  return a_lm; 
} 
function inverse_lm(value_lm, modulus_lm) { 
  let [oldR_lm, r_lm, oldT_lm, t_lm] = [modulus_lm, value_lm, 0n, 1n]; 
  while (r_lm !== 0n) { 
    const quotient_lm = oldR_lm / r_lm; 
    [oldR_lm, r_lm] = [r_lm, oldR_lm - quotient_lm * r_lm]; 
    [oldT_lm, t_lm] = [t_lm, oldT_lm - quotient_lm * t_lm]; 
  } 
  if (oldR_lm !== 1n) throw Error('Inverse does not exist'); 
  return (oldT_lm % modulus_lm + modulus_lm) % modulus_lm; 
} 
function random_bits_lm(bits_lm) { 
  let value_lm = 0n; 
  for (let offset_lm = 0; offset_lm < bits_lm; offset_lm += 32) value_lm = (value_lm << 32n) | BigInt(Math.floor(Math.random() * 4294967296)); 
  return value_lm & ((1n << BigInt(bits_lm)) - 1n); 
} 
function prime_check_lm(candidate_lm, rounds_lm = 24) { 
  if (candidate_lm < 2n) return false; 
  for (const small_lm of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) { 
    if (candidate_lm === small_lm) return true; 
    if (candidate_lm % small_lm === 0n) return false; 
  } 
  let odd_lm = candidate_lm - 1n, shifts_lm = 0; 
  while ((odd_lm & 1n) === 0n) { odd_lm >>= 1n; shifts_lm++; } 
  for (let round_lm = 0; round_lm < rounds_lm; round_lm++) { 
    const base_lm = 2n + random_bits_lm(candidate_lm.toString(2).length) % (candidate_lm - 3n); 
    let witness_lm = power_lm(base_lm, odd_lm, candidate_lm); 
    if (witness_lm === 1n || witness_lm === candidate_lm - 1n) continue; 
    let passed_lm = false; 
    for (let step_lm = 1; step_lm < shifts_lm; step_lm++) { 
      witness_lm = witness_lm * witness_lm % candidate_lm; 
      if (witness_lm === candidate_lm - 1n) { passed_lm = true; break; } 
    } 
    if (!passed_lm) return false; 
  } 
  return true; 
} 
function generate_prime_lm(bits_lm) { 
  while (true) { 
    const candidate_lm = random_bits_lm(bits_lm) | (3n << BigInt(bits_lm - 2)) | 1n; 
    if (gcd_lm(candidate_lm - 1n, 65537n) === 1n && prime_check_lm(candidate_lm)) return candidate_lm; 
  } 
} 
function generate_keys_lm() { 
  const p_lm = generate_prime_lm(256); 
  let q_lm; 
  do { q_lm = generate_prime_lm(256); } while (q_lm === p_lm); 
  const n_lm = (p_lm * q_lm).toString(), e_lm = '65537'; 
  const d_lm = inverse_lm(65537n, (p_lm - 1n) * (q_lm - 1n)).toString(); 
  return { publicKey: { n: n_lm, e: e_lm }, privateKey: { n: n_lm, d: d_lm } }; 
} 
function operation_lm(number_lm, key_lm) { 
  const modulus_lm = BigInt(key_lm.n), exponent_lm = BigInt(key_lm.d ?? key_lm.e); 
  const value_lm = BigInt(number_lm); 
  if (value_lm < 0n || value_lm >= modulus_lm) throw Error('Message or signature outside modulus'); 
  return power_lm(value_lm, exponent_lm, modulus_lm); 
} 
function encrypt_lm(message_lm, publicKey_lm) { 
  if (typeof message_lm !== 'string') throw Error('Message must be text'); 
  const bytes_lm = Buffer.from(message_lm, 'utf8'), chunkSize_lm = Math.floor((BigInt(publicKey_lm.n).toString(2).length - 1) / 8); 
  if (chunkSize_lm < 1) throw Error('Modulus too small for text'); 
  const blocks_lm = []; 
  for (let offset_lm = 0; offset_lm < bytes_lm.length; offset_lm += chunkSize_lm) { 
    const part_lm = bytes_lm.subarray(offset_lm, offset_lm + chunkSize_lm); 
    blocks_lm.push({ value: operation_lm(BigInt('0x' + part_lm.toString('hex')), publicKey_lm).toString(), length: part_lm.length }); 
  } 
  return blocks_lm; 
} 
function decrypt_lm(ciphertext_lm, privateKey_lm) { 
  if (!Array.isArray(ciphertext_lm)) throw Error('Ciphertext must be an array'); 
  const parts_lm = [], limit_lm = Math.floor((BigInt(privateKey_lm.n).toString(2).length - 1) / 8); 
  for (const block_lm of ciphertext_lm) { 
    if (!Number.isInteger(block_lm.length) || block_lm.length < 1 || block_lm.length > limit_lm) throw Error('Invalid ciphertext length'); 
    const hex_lm = operation_lm(block_lm.value, privateKey_lm).toString(16).padStart(block_lm.length * 2, '0'); 
    if (hex_lm.length > block_lm.length * 2) throw Error('Wrong key or damaged ciphertext'); 
    parts_lm.push(Buffer.from(hex_lm, 'hex')); 
  } 
  return Buffer.concat(parts_lm).toString('utf8'); 
} 
function address_lm(publicKey_lm) { return JSON.stringify([publicKey_lm.n, publicKey_lm.e]); } 
function public_key_lm(addressText_lm) { 
  if (typeof addressText_lm !== 'string' || addressText_lm.length > 700) throw Error('Invalid public-key address'); 
  const pair_lm = JSON.parse(addressText_lm); 
  if (!Array.isArray(pair_lm) || pair_lm.length !== 2 || !/^[1-9][0-9]{153,616}$/.test(pair_lm[0]) || pair_lm[1] !== '65537') throw Error('Invalid public-key address'); 
  const n_lm = BigInt(pair_lm[0]); 
  if (n_lm < (1n << 511n) || n_lm >= (1n << 2048n) || n_lm % 2n === 0n) throw Error('Invalid public-key modulus'); 
  const key_lm = { n: pair_lm[0], e: pair_lm[1] }; 
  if (address_lm(key_lm) !== addressText_lm) throw Error('Noncanonical address'); 
  return key_lm; 
} 
module.exports = { power_lm, gcd_lm, inverse_lm, prime_check_lm, generate_keys_lm, operation_lm, encrypt_lm, decrypt_lm, address_lm, public_key_lm }; 
