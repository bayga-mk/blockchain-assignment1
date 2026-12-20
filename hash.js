'use strict'; 
const K_borrowed = [ 
  0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5, 
  0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174, 
  0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da, 
  0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967, 
  0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85, 
  0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070, 
  0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3, 
  0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2 
]; 
function rotate_borrowed(x_borrowed,n_borrowed) { 
  return (x_borrowed >>> n_borrowed) | (x_borrowed << (32-n_borrowed)); 
} 
function sha256_borrowed(input_borrowed) { 
  const bytes_borrowed = typeof input_borrowed === 'string' ? Buffer.from(input_borrowed,'utf8') : Buffer.from(input_borrowed); 
  const data_borrowed = [...bytes_borrowed,128]; 
  const bits_borrowed = BigInt(bytes_borrowed.length)*8n; 
  while (data_borrowed.length % 64 !== 56) data_borrowed.push(0); 
  for (let i_borrowed=7;i_borrowed>=0;i_borrowed--) data_borrowed.push(Number((bits_borrowed >> BigInt(i_borrowed*8)) & 255n)); 
  const H_borrowed = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]; 
  for (let offset_borrowed=0;offset_borrowed<data_borrowed.length;offset_borrowed+=64) { 
    const W_borrowed = new Array(64); 
    for(let i_borrowed=0;i_borrowed<16;i_borrowed++) { 
      const j_borrowed = offset_borrowed+i_borrowed*4; 
      W_borrowed[i_borrowed]=((data_borrowed[j_borrowed]<<24)|(data_borrowed[j_borrowed+1]<<16)|(data_borrowed[j_borrowed+2]<<8)|data_borrowed[j_borrowed+3])>>>0; 
    } 
    for(let i_borrowed=16;i_borrowed<64;i_borrowed++) { 
      const x_borrowed=W_borrowed[i_borrowed-15], y_borrowed=W_borrowed[i_borrowed-2]; 
      const s_borrowed=rotate_borrowed(x_borrowed,7)^rotate_borrowed(x_borrowed,18)^(x_borrowed>>>3); 
      const t_borrowed=rotate_borrowed(y_borrowed,17)^rotate_borrowed(y_borrowed,19)^(y_borrowed>>>10); 
      W_borrowed[i_borrowed]=(W_borrowed[i_borrowed-16]+s_borrowed+W_borrowed[i_borrowed-7]+t_borrowed)>>>0; 
    } 
    let [a_borrowed,b_borrowed,c_borrowed,d_borrowed,e_borrowed,f_borrowed,g_borrowed,h_borrowed]=H_borrowed; 
    for(let i_borrowed=0;i_borrowed<64;i_borrowed++) { 
      const s1_borrowed=rotate_borrowed(e_borrowed,6)^rotate_borrowed(e_borrowed,11)^rotate_borrowed(e_borrowed,25); 
      const ch_borrowed=(e_borrowed&f_borrowed)^(~e_borrowed&g_borrowed); 
      const t1_borrowed=(h_borrowed+s1_borrowed+ch_borrowed+K_borrowed[i_borrowed]+W_borrowed[i_borrowed])>>>0; 
      const s0_borrowed=rotate_borrowed(a_borrowed,2)^rotate_borrowed(a_borrowed,13)^rotate_borrowed(a_borrowed,22); 
      const maj_borrowed=(a_borrowed&b_borrowed)^(a_borrowed&c_borrowed)^(b_borrowed&c_borrowed); 
      const t2_borrowed=(s0_borrowed+maj_borrowed)>>>0; 
      h_borrowed=g_borrowed; g_borrowed=f_borrowed; f_borrowed=e_borrowed; 
      e_borrowed=(d_borrowed+t1_borrowed)>>>0; d_borrowed=c_borrowed; c_borrowed=b_borrowed; b_borrowed=a_borrowed; 
      a_borrowed=(t1_borrowed+t2_borrowed)>>>0; 
    } 
    const values_borrowed=[a_borrowed,b_borrowed,c_borrowed,d_borrowed,e_borrowed,f_borrowed,g_borrowed,h_borrowed]; 
    for(let i_borrowed=0;i_borrowed<8;i_borrowed++) H_borrowed[i_borrowed]=(H_borrowed[i_borrowed]+values_borrowed[i_borrowed])>>>0; 
  } 
  return H_borrowed.map(n_borrowed=>n_borrowed.toString(16).padStart(8,'0')).join(''); 
} 
function avalanche_borrowed(a_borrowed,b_borrowed) { 
  const x_borrowed=sha256_borrowed(a_borrowed), y_borrowed=sha256_borrowed(b_borrowed); 
  let count_borrowed=0; 
  for(let i_borrowed=0;i_borrowed<64;i_borrowed++) { 
    let n_borrowed=parseInt(x_borrowed[i_borrowed],16)^parseInt(y_borrowed[i_borrowed],16); 
    while(n_borrowed){count_borrowed+=n_borrowed&1;n_borrowed>>>=1;} 
  } 
  return count_borrowed; 
} 
module.exports={sha256_borrowed,avalanche_borrowed}; 

