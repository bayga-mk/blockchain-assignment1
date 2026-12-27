// [AI] Codex generated this entire local JSON storage module. // [AI] Codex
'use strict'; // [AI] Codex
const fs_artificial = require('node:fs'); // [AI] Codex
const path_artificial = require('node:path'); // [AI] Codex
function read_json_artificial(file_artificial) { return JSON.parse(fs_artificial.readFileSync(file_artificial, 'utf8')); } // [AI] Codex
function write_json_artificial(file_artificial, value_artificial) { // [AI] Codex
  fs_artificial.mkdirSync(path_artificial.dirname(file_artificial), { recursive: true }); // [AI] Codex
  const temp_artificial = file_artificial + '.' + process.pid + '.' + Math.random().toString(16).slice(2) + '.tmp'; // [AI] Codex
  try { // [AI] Codex
    fs_artificial.writeFileSync(temp_artificial, JSON.stringify(value_artificial, null, 2) + '\n', { flag: 'wx', mode: 0o600 }); // [AI] Codex
    fs_artificial.renameSync(temp_artificial, file_artificial); // [AI] Codex
  } finally { if (fs_artificial.existsSync(temp_artificial)) fs_artificial.unlinkSync(temp_artificial); } // [AI] Codex
} // [AI] Codex
function locked_artificial(file_artificial, action_artificial) { // [AI] Codex
  const lock_artificial = file_artificial + '.lock'; // [AI] Codex
  fs_artificial.mkdirSync(path_artificial.dirname(file_artificial), { recursive: true }); // [AI] Codex
  try { fs_artificial.mkdirSync(lock_artificial); } catch (error_artificial) { // [AI] Codex
    if (error_artificial.code === 'EEXIST') throw Error('File is in use; retry. After a crash remove the .lock directory only when all clients are stopped.'); // [AI] Codex
    throw error_artificial; // [AI] Codex
  } // [AI] Codex
  try { return action_artificial(); } finally { fs_artificial.rmdirSync(lock_artificial); } // [AI] Codex
} // [AI] Codex
module.exports = { read_json_artificial, write_json_artificial, locked_artificial }; // [AI] Codex
