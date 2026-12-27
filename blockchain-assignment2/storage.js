'use strict'; 
const fs_artificial = require('node:fs'); 
const path_artificial = require('node:path'); 
function read_json_artificial(file_artificial) { return JSON.parse(fs_artificial.readFileSync(file_artificial, 'utf8')); } 
function write_json_artificial(file_artificial, value_artificial) { 
  fs_artificial.mkdirSync(path_artificial.dirname(file_artificial), { recursive: true }); 
  const temp_artificial = file_artificial + '.' + process.pid + '.' + Math.random().toString(16).slice(2) + '.tmp'; 
  try { 
    fs_artificial.writeFileSync(temp_artificial, JSON.stringify(value_artificial, null, 2) + '\n', { flag: 'wx', mode: 0o600 }); 
    fs_artificial.renameSync(temp_artificial, file_artificial); 
  } finally { if (fs_artificial.existsSync(temp_artificial)) fs_artificial.unlinkSync(temp_artificial); } 
} 
function locked_artificial(file_artificial, action_artificial) { 
  const lock_artificial = file_artificial + '.lock'; 
  fs_artificial.mkdirSync(path_artificial.dirname(file_artificial), { recursive: true }); 
  try { fs_artificial.mkdirSync(lock_artificial); } catch (error_artificial) { 
    if (error_artificial.code === 'EEXIST') throw Error('File is in use; retry. After a crash remove the .lock directory only when all clients are stopped.'); 
    throw error_artificial; 
  } 
  try { return action_artificial(); } finally { fs_artificial.rmdirSync(lock_artificial); } 
} 
module.exports = { read_json_artificial, write_json_artificial, locked_artificial }; 
