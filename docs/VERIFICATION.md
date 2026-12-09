# Verification boundary

`npm run verify` is the complete gate for this engine-only export. It checks
scope, privacy, engine boundaries and the source manifest, compiles both
workspaces, discovers all self-contained public test runners, and verifies the
recovery package and a fresh package build.

The engine and PDF-reader source is unchanged from the accepted upstream
commit. Wrapper tooling, this documentation, restricted-text hashes and the
minimal workspace lockfile are specific to the clean source export. The
original multi-workspace verification remains historical evidence; it is not
represented as this smaller repository's current test suite.

Only the selected workspaces and synthetic tests are included. Application UI,
hosting, login, deployment and private corpus tests are outside this snapshot.
PDF.js is pinned to 6.5.438. The root lockfile retains the exact public dependency
versions and integrity values selected by the accepted source commit.

The original package metadata remains unchanged to retain package identity.
Its legacy private-test entries intentionally have no corresponding corpus or
runner here. No private test is discovered or skipped by the public gate.
