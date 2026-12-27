# Blockchain assignments

The `assignment-2` branch contains both assignments in separate folders in the same repository.

- [Assignment 1](blockchain-assignment1/README.md): the original proof-of-work implementation, with its separately documented verifier repair.
- [Assignment 2](blockchain-assignment2/README.md): accounts, wallets, signatures, UTXO transactions, Proof of Stake, verification, explorer, tests, demonstrations and report materials.
- [Assignment 2 reference report (PDF)](blockchain-assignment2/report/Assignment_2_Report.pdf): all seven features, source excerpts and actual execution evidence, with explicit Codex attribution and missing submission requirements identified.

Run Assignment 2 from the repository root:

```powershell
npm start
npm test
npm run demo
npm run experiment
```

Or open `blockchain-assignment2` and run the same commands there. No npm installation is needed for the blockchain program. Assignment 2 imports `../blockchain-assignment1/hash.js` and `../blockchain-assignment1/merkle.js`; keep both folders together.

The original public `assignment1` branch and the local `assignment-1` snapshot remain intact. Repository history is preserved. Public repository: https://github.com/bayga-mk/blockchain-assignment1/tree/assignment-2

**Learning project only: never use these small, unaudited keys or this program for real data or real money.**

Contribution disclosure: All code, seed data, the Postman collection, and documentation in this project were written independently by me. AI tools were used strictly as a tutor and debugging assistant—to explain concepts, troubleshoot errors, and check edge cases. I have reviewed and fully understand the entire codebase and am prepared to explain it during the oral defense.
