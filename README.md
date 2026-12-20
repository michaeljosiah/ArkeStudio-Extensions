# Arke Studio Extensions

Five first-party packs for [Arke Studio](https://github.com/michaeljosiah/ArkeStudio) from [michaeljosiah](https://github.com/michaeljosiah). The packs use the `arke-official` namespace. You can build them locally while [catalogue registration](https://github.com/michaeljosiah/ArkeStudio/issues/3789) is pending.

| Guide | Source | Try it |
| --- | --- | --- |
| [Fantasy Toolkit](guides/fantasy.md) | [`arke-official.fantasy`](packs/arke-official.fantasy/) | Check that a spell has a price |
| [The Forgotten Ford](guides/ford.md) | [`arke-official.ford`](packs/arke-official.ford/) | Make two linked sheets |
| [Mythology](guides/mythology.md) | [`arke-official.mythology`](packs/arke-official.mythology/) | Create a deity and a magic system |
| [Summer Fireflies](guides/fireflies.md) | [`arke-official.fireflies`](packs/arke-official.fireflies/) | Add lights to a shot |
| [Continuity Inspector](guides/inspector.md) | [`arke-official.inspector`](packs/arke-official.inspector/) | Find repeated phrases |

## Try a local build

Open a disposable world on Windows x64. In **Settings → Extensions → Install from file…**, choose one `.arke-extension` file. Check its ID, version and contents before confirming. Enable the pack and follow the guide above.

Start with The Forgotten Ford. It works offline. The Fantasy Toolkit uses the assistant you choose when you send a prompt. Check your provider and costs before sending.

## Build from source

Use Node.js 22.12 or later and npm. The locked dependencies use the included SDK 0.1.0 archive for extension API 1.

```sh
npm ci --ignore-scripts
npm run build -- out1
npm run build -- out2
git diff --no-index out1 out2
```

Use two new output folders. Expect five individual archives and an `inventory.json` in each, with no differences. The build validates each source folder, packs it and inspects the archive. Compare each file’s size and SHA-256 with the inventory before testing.

## Support and release

For pack problems, [open an issue](https://github.com/michaeljosiah/ArkeStudio-Extensions/issues). Include the pack ID, version, Studio version and steps to reproduce. Leave out world files, account details and credentials. Follow [Studio’s private reporting instructions](https://github.com/michaeljosiah/ArkeStudio/blob/main/CONTRIBUTING.md#reporting-a-security-issue) for security concerns.

Before release, verify namespace ownership and repository support, record desktop tests and rebuild twice from the tagged commit. Check the direct release assets against the inventory. Any change to published bytes requires a new version. Use the [publisher handbook](https://github.com/michaeljosiah/ArkeStudio/blob/main/docs/extensions/publishing.md) for independent review, updates and withdrawals.

## Attribution

Adapted from [Studio’s examples](https://github.com/michaeljosiah/ArkeStudio/tree/9da242fb9b827ee89224e31c0a314437932c2bc6/docs/extensions). The [SDK source](https://github.com/michaeljosiah/ArkeStudio/tree/9da242fb9b827ee89224e31c0a314437932c2bc6/packages/extension-sdk) and these packs use [AGPL-3.0-only](LICENSE).
