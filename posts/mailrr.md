---
title: Mailrr, a self-hosted mail client in one Rust binary
subtitle: Replacing my five-container Roundcube stack with Rust, SQLite and a small React frontend.
timestamp: 1799971200000
wip: true
---

I read mail from a few accounts (personal Gmail, iCloud, and my university address forwarded into
them), and I send from several identities. For the past while I've done that through a self-hosted stack in my
[infra-template](https://github.com/ebrahim37/infra-template/tree/main/homelab/services/rootless/email)
repo: mbsync pulls each account into Dovecot, Postfix relays outgoing mail, Roundcube is the web UI,
and a small Python service watches for new mail and pushes notifications to my phone through
[ntfy](https://ntfy.sh/).

It works, but it's five containers to keep configured, Roundcube's UI feels its age, and the pieces
don't know about each other. Mailrr replaces all of it.

## What it does

- **One inbox for every account.** It syncs Gmail, iCloud and generic IMAP accounts directly, with
  combined Inbox and Sent views, folders, and saved views built from rules (for example, "mail
  forwarded from my Queen's address").
- **Send from any identity.** It supports multiple SMTP transports and `Name <address>` identities with
  signatures, a default, and Reply-To. Replies, reply-all and forwards carry their real attachments.
- **Notifications that do the triage.** New mail is pushed through ntfy, and Mailrr can mark a message
  read once its notification goes out. Dismissing the notification on any device is all the
  triage I need, so I never mark mail as read by hand.
- **A modern UI.** It has a three-pane desktop layout with resizable panes, a single-pane mobile layout,
  light and dark themes, a rich-text composer, and full-text search with filters kept in the URL.

## How it's built

The whole app is one Rust (Axum) process, one SQLite database and a static React frontend in one
rootless Podman container. There's no Dovecot, Postfix, Redis or Node.js at runtime.

- **Sync:** IMAP sync uses UID cursors and IDLE for push, handles UIDVALIDITY resets, uses CONDSTORE
  for incremental flag changes, and reconnects with backoff. Gmail messages are deduplicated across
  labels by their Gmail message ID.
- **Storage:** each message's original MIME is kept in SQLite (WAL mode), with an FTS5 index for search.
  Attachments and inline images are decoded from the original MIME on demand, so there's no second
  copy.
- **Safety:** HTML mail is sanitised on the server and shown in a sandboxed iframe with a strict CSP, and
  remote images are blocked by default. Notifications are claimed in the database before they're sent,
  so a crash or restart never sends the same one twice. If a send's outcome is uncertain, the message
  is never retried automatically. It's kept as a draft for me to check.
- **One source of truth for the API:** the Rust handlers and types generate an OpenAPI document, and a
  typed TypeScript client is generated from that. A watcher regenerates the client whenever the backend
  changes, so the frontend can't drift from the API.
- **Live updates:** new mail and sync status reach the UI over server-sent events. The inbox and
  settings pages are prerendered, so the shell loads instantly.

Mailrr deliberately has no login: it's single-user and lives behind my Tailscale network, which is the
access boundary.

## Status

The backend, UI and container are built, and the integration tests pass against fixture mail. Next, I'll
run it against my real accounts, live-test Gmail and iCloud quirks (IDLE behaviour, labels, Sent
folders), and then retire the Roundcube stack. The source will be published once it's running my
mail day to day.
