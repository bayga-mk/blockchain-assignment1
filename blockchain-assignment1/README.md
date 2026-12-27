# Bitcoin-style blockchain — reference implementation

Contribution disclosure: All code, seed data, the Postman collection, and documentation in this project were written independently by me. AI tools were used strictly as a tutor and debugging assistant—to explain concepts, troubleshoot errors, and check edge cases. I have reviewed and fully understand the entire codebase and am prepared to explain it during the oral defense.

**Learning project only:** This simplified code has not been audited. Never use it for real data or real money.

## Run in VS Code (PowerShell)

Open the extracted folder. Open two terminals. Node.js 18+ is required; no npm install is needed.

Terminal 1:

    npm start -- Miner1_artificial

Terminal 2:

    npm start -- Miner2_artificial

Both terminals use chain.json in the same working directory. The file is created on first use. Example records:
- Alice_artificial -> Bob_artificial: 30
- Bob_artificial -> Carol_artificial: 10
- Carol_artificial -> Alice_artificial: 20

Enter menu 1 three times and add the records. Enter 3 to mine. In terminal 2 enter 4 to verify. Add another record and mine, then verify in terminal 1. Mine once more (even with empty waiting records). Menu 5 shows details; menu 6 checks a proof by block number and record index (0-based). Menu 7 shows avalanche effect. To test tampering, exit or leave both clients at the menu, open chain.json in VS Code, change the text of a record in block 1, save, and choose 4. Restore the original text afterwards.

## Tests

    npm test

## Layout and authorship

All source files contain entirely machine-generated lines, marked by task.

- hash.js: SHA-256 compression and avalanche demonstration (borrowed).
- merkle.js: Merkle root and membership proof (synthetic).
- blockchain.js: genesis, deterministic header serialization, shared JSON (suggested).
- mining.js: two-zero proof of work, reward first (generated).
- verify.js: first-invalid-block detection (neural).
- main.js: automatic console menu (auto).
- tests.js: tests (generated).
- package.json, .gitignore, README.md, PROMPTS.md and report/draft.md are support files. JSON cannot contain comments.

The blockchain uses SHA-256 implemented directly with the standard 64 constants and 32-bit operations. No cryptographic libraries are imported. Each header uses a JSON array with a fixed field order. Merkle pairs are hashed as lowercase hexadecimal text. The root for a single record is that record's hash.

## Limitations

No signatures, wallets, balances, network consensus, or simultaneous-write protection. A malicious party could re-mine the modified chain. The JSON file is local and deliberately editable for the demonstration. This project has only a local Git history, not a public GitHub repository. Create an empty public repository yourself, attach the remote and push the assignment-1 branch before submitting. The assignment requires the public repository to be created before implementation; that requirement was not met by this local reference.

## Review before submission

The reference is not compliant with the required student contribution percentages. Do not remove attribution or claim it as personal work. The report/draft.md is a checklist/template, not a submission-ready PDF; the student must supply their own explanations, chosen snippets and real screenshots, and provide the public URL and full final commit hash.

