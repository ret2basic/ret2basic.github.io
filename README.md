# ret2basic.eth — Multi-VM Web3 Security Research

Personal research ledger and audit archive for **ret2basic.eth** ([ret2basic.me](https://ret2basic.me)).

## Overview

- **Ecosystems**: EVM (Ethereum, Arbitrum, Optimism, Base), Move (Aptos, Sui, Initia), Solana, CosmWasm, Rust (`revm` / `Reth`), ZK circuits (Circom), TON (FunC), Canton (Daml)
- **Bug Bounties**: Confirmed reports tracked in [`_data/immunefi.yml`](_data/immunefi.yml)
- **Audit Archive**: Component-level engagement records, severities, and public reports tracked in [`_data/audits.yml`](_data/audits.yml)

Both the homepage and [`/audits.html`](https://ret2basic.me/audits.html) compute totals at build time from `_data/audits.yml` and `_data/immunefi.yml`. Archive filters sync directly to URL query parameters (e.g. `?platform=Move`, `?public=1`, `?q=Uniswap+v4`) for shareable views.

## Stack

Static HTML/CSS generated with Jekyll on GitHub Pages, self-hosted variable fonts, zero third-party scripts or trackers.

## License

© ret2basic.eth. All rights reserved.
