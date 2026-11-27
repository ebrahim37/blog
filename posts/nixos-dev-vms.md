---
title: One NixOS setup for my Windows PC and my MacBook
subtitle: Declarative NixOS VMs on Windows and macOS, sharing one shell, editor, browser and tailnet with my servers.
timestamp: 1802649600000
wip: true
---

This post will be a write-up of [nixos-configs](https://github.com/ebrahim37/nixos-configs), the
Nix flake behind the Linux environment I actually work in. It runs as a VM on both of my machines: QEMU
with WHPX acceleration on a Windows 11 PC, and UTM on an M2 MacBook Air. Both get the same desktop,
tools and settings from one repo.

## What the post will cover

- **One flake, two architectures:** `x86_64` and `aarch64` hosts built from the same modules, installed
  from a minimal ISO with a single script, with secrets decrypted by SOPS and age.
- **Making a VM feel native:** GPU-accelerated QEMU on Windows, bridged networking through a TAP
  adapter, and a Niri desktop with keybindings that match on both machines.
- **A declarative browser:** a Firefox profile defined in Nix, including `user.js` and
  `userChrome.css`.
- **Shared with my servers:** scripts and dotfiles shared with
  [infra-template](/posts/linux-servers-only-data-needs-backup), and the same tmux setup, so
  sessions persist and are shared across every device I SSH from.
- **Remote everything:** Tailscale on my self-hosted Headscale tailnet, a keybinding to SSH or attach remote Neovim on
  any host, and Waypipe to run GUI programs on another machine as if they were local.
