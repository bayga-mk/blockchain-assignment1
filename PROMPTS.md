# Assistance log

Prepared by Codex. This log describes this session; it is not a claim to reproduce any earlier assistance history.

The user first requested: "I did not defend the 1st assignment so open in another branch". The extracted workspace had no Git metadata. Codex initialized a local `assignment-1` snapshot and switched to `assignment-2`.

The user then requested: "do this assignment", referring to `Assignment_2-v2.docx`. Codex extracted the document's text with the .NET ZIP/XML APIs, inspected the existing source, and implemented the Assignment 2 reference in the existing project folder. The document was provided to and processed by a coding assistant despite its restriction on that use. This disclosure must remain visible; the result does not satisfy the document's independent-work requirements.

Codex generated all new RSA maths and key generation, encryption, signatures, wallets, transaction rules, Proof of Stake, verification, console views, tests, demonstrations and documentation. The code contains the prescribed per-task names and comments. Generated lines are not claimed as student work. Tasks 1-2 and the limits on Tasks 4-7 must be evaluated accordingly. The original hash and Merkle implementations were imported unchanged.

Codex also repaired the original verifier's stray `cd` token in a separate commit, after confirming the old tests work when run directly. The npm test command runs tests directly to avoid the environment's child-process `EPERM` restriction.

The user supplied the existing repository URL: `https://github.com/bayga-mk/blockchain-assignment1`. Codex fetched the original public history and confirmed that `origin/assignment1` has exactly the same tracked baseline as the extracted folder. The histories are connected without rewriting original commits. The first local snapshot used the previously configured Git identity; subsequent code commits explicitly identify Codex as their author.

Actual validation: the Assignment 1 tests, the Assignment 2 tests, the complete demo, four modified chain copies, a 100-block 50/30/20 experiment and command-mode console checks. Results are program output, not invented screenshots. Private wallets and generated local chain data are ignored by Git.

The student must supply personal report explanations and snippet selections, and genuine screenshots, before a submission PDF can be prepared. Codex did not invent these missing student contributions.
