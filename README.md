# Lodestone Report Engine 0.1.13

This source snapshot contains the report engine and its PDF reader. It contains
no application shell, hosting configuration, authentication system, saved data,
original reports or original repository history.

The engine parses report data locally. Public tests use authored numbered Test
records. They establish the tested contracts; they do not establish coverage of
every report layout.

## Verify

Use Node 22.13 or later and npm 10:

```sh
npm ci --ignore-scripts
npm run verify
```

The gate checks source privacy, engine boundaries, snapshot scope and source
pins; builds both workspaces; discovers every public `run-*.mjs` test; and checks
the package against the unchanged recovery artifact. No registry authentication
is needed to install these workspaces and their public dependencies. No publish
or deployment workflow is included.

## Provenance and package identity

The source was exported from immutable engine tag `report-engine-v0.1.13`,
commit `68c9e8a1b7e3c952be5cb62e75c618e2b7424f9b`, in the original private
repository. `PROVENANCE.json` and `SOURCE-MANIFEST.json` identify the export.
The original repository and tag are unchanged. This snapshot starts a new Git
history; original private ancestors are excluded. Its repository is
`andinyx42069/lodestone-report-engine` and its snapshot tag is
`report-engine-v0.1.13`. A clean root gives the snapshot different Git identities
from the original tag. The external release record identifies the actual public
commit and annotated tag objects.

The unchanged recovery file is
`releases/report-engine/andinyx42069-report-engine-0.1.13.tgz`:

- 111,528 bytes
- SHA256 `01ba0902b1f6fcc7234db126ec57befdb741d80ad11f1ddf0c44d4a0b56f812d`
- 55 package members

Package metadata is preserved, including the original repository URL and legacy
private-test script entries. Those private corpus commands are not supplied or
run by this snapshot. The supported command is the root verification gate.
The registry copy of 0.1.13 has not been published. This snapshot does not adopt
or deploy a package in any application.

## License status

The accepted upstream tag has no engine license declaration. This snapshot does
not infer a license grant from another application or add a replacement license.
See [the license-status record](docs/LICENSE-STATUS.md). Dependency licenses
remain with their upstream packages.
