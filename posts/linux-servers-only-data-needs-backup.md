---
title: Building Linux servers where only the data needs backing up
subtitle: How I run three hosts on Fedora CoreOS and Podman Quadlets, so any of them can be rebuilt from a git repo, one key and its volumes.
timestamp: 1797724800000
wip: true
---

This post will be a full write-up of [infra-template](https://github.com/ebrahim37/infra-template),
the repo that defines every server I run. The idea: a machine's configuration lives in git, so the only
thing worth backing up is its data. To rebuild a host from scratch I need three things: the repo,
one [age](https://github.com/FiloSottile/age) key, and the host's `volumes/` directory.

## The hosts

- **vps1:** a public VPS running my Headscale tailnet, DNS-level ad blocking with Blocky, Caddy
  behind single sign-on (TinyAuth and Pocket ID), ntfy, Vaultwarden, analytics, and the maps server
  for my [smartwatch](/posts/esp32-smartwatch).
- **homelab:** a headless PC at home that runs media services like Navidrome and is the backup
  target for my devices.
- **offsite:** a Raspberry Pi 4 booting Fedora CoreOS from a USB SSD, which replicates the homelab's
  backups.

## What the post will cover

- **Provisioning:** Butane configs rendered with Copier into Ignition files, and custom ISOs that
  install a host with no keyboard or display attached. The build refuses to embed private secrets,
  so the Ignition files can stay public.
- **Services as Podman Quadlets:** rootful and rootless containers managed by systemd, rendered from
  Jinja templates and synced into place without breaking bind mounts on running containers.
- **Secrets:** a single `secrets.yaml` encrypted with SOPS and age, with values grouped by host and
  shared across hosts.
- **Networking:** every host on a self-hosted Headscale tailnet, with exit nodes and subnet routes.
- **Day-to-day operations:** an admin container on each host with a persistent, shared tmux
  environment, Waypipe for remote GUI apps, Beszel monitoring, and ntfy alerts when a container stays
  down for 10 minutes.
- **The restore path:** what happens when a disk dies, and how long it takes to get back.

The developer-machine side of my setup is in its own post:
[NixOS development VMs on Windows and macOS](/posts/nixos-dev-vms).
