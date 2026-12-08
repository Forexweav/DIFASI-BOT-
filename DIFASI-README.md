<div align="center">
<img src="assets/difasi-banner.gif" alt="╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖 animated banner" width="100%">

# ╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖

**Original-source WhatsApp multi-session bot · Your identity, original command modules**

![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=nodedotjs)
![Baileys](https://img.shields.io/badge/WhatsApp-Baileys-25D366?logo=whatsapp)
![License](https://img.shields.io/badge/License-MIT-D4AF37)
![Verification](https://img.shields.io/badge/Live_tests-pending-CA8A04)

[Repository](https://github.com/Forexweav/DIFASI-BOT-) · [Command reference](docs/COMMANDS.md) · [Source provenance](docs/ORIGIN.md)
</div>

---

## Status

This is a separate source copy derived from the actual package downloaded by the uploaded bot loader. **It is not a verified production deployment.** No WhatsApp account has been connected, and original session credentials are not included. Repository delivery status is reported separately from live WhatsApp verification. See `docs/VERIFICATION.md` for exact checks and blockers.

## Source capabilities

| Category | Existing source |
|---|---|
| Session management | Master session, multiple bot sessions, active socket management, token store |
| Pairing dashboard | Token checking, phone pairing, QR pairing, code/QR polling, session completion |
| Permissions | Owner, sudo and group checks; public/private/inbox/groups modes |
| Group controls | Existing administration, moderation, welcome and group-event modules |
| Messaging | Status tools, reactions, anti-delete/edit and existing automation modules |
| Media | Downloaders, stickers, audio/video transformations and conversion helpers |
| Other commands | Existing AI, games, economy, entertainment, education and text-effect modules |

All **767 original command files** are listed in [the reference](docs/COMMANDS.md). Their files are retained, not replaced with fake handlers. This table describes code presence, not live-tested behavior.

## Installation

Use a compatible always-running Node host, Replit deployment or Docker host. Lovable web hosting cannot run this bot unchanged. Node 20+, FFmpeg, Python 3, a compiler and native-library support are required by the original dependency tree.

```bash
npm install --legacy-peer-deps
cp .env.example .env
cp config.example.json config.json
# Fill your own values before starting.
node index.js
```

Do not run with the example owner number unchanged. Do not commit `.env`, `config.json`, tokens, databases or session folders. The original launcher also attempts dependency installation when Baileys is missing; install explicitly first.

### Docker

```bash
docker build -t difasi-bot .
docker run --env-file .env -p 3000:3000 \
  -v "$PWD/session:/app/session" \
  -v "$PWD/sessions:/app/sessions" \
  -v "$PWD/config.json:/app/config.json" \
  difasi-bot
```

Use durable storage for all operational data on your host. The supplied Docker template installs native build tools and FFmpeg. Deployment templates are retained, but no provider deployment has been tested.

## Dashboard check

![Original dashboard, locally checked before device pairing](docs/images/dashboard.png)

The screenshot is from the real copied dashboard. A WhatsApp device has not been paired.

## Owner configuration

The original configuration store reads `config.json`, based on `defaults.js`. Fresh operational state is created from `.state-templates` only when missing; existing state is never overwritten. Keep runtime state out of Git.

| Setting | Fill with |
|---|---|
| `botName` | Requested brand is already set |
| `ownerNumber` | Your WhatsApp number in the format expected by the original permission code |
| `sudoNumbers` | Your own authorized numbers; empty by default |
| `developer` | Your name |
| `repoUrl`, `repoName` | Your repository and brand are already set |

The original account/session logic remains responsible for linked device identity. Do not copy another person's session. No unsupported email/admin/group configuration keys have been invented; optional contact and group references are documented separately below.

## Connect your WhatsApp account

### Terminal phone-number linking

Set your own `PHONE_NUMBER` in `.env`, then follow the original terminal prompts. Use WhatsApp → **Linked Devices → Link a Device → Link with phone number** when a code is produced. Actual code production has not been tested.

### Session-ID import

Set your own `SESSION_ID`, retaining the original session format. Legacy session-ID prefixes are protocol values and intentionally were not rebranded. Never share or commit the value.

### Dashboard phone or QR linking

The original dashboard uses its token store. Use the original master-session token workflow, then open the dashboard on your host. The retained endpoints are `POST /check`, `POST /pair`, `POST /pair-qr`, `GET /code/:sessionId`, `GET /qr/:sessionId`, and `POST /finish`.

The dashboard forwards linking to the original service at **https://vanguardmdpair.onrender.com**. The ZIP does not contain that service's source. Its current availability, security and response compatibility remain unverified; entering credentials or a phone number there shares information with a third party. No invented pairing site is provided.

## Environment and provider setup

| Variable | Purpose |
|---|---|
| `SESSION_ID`, `PHONE_NUMBER` | Original device-linking inputs |
| `PORT` | Dashboard port; original source also accepts `SERVER_PORT` |
| `NODE_ENV` | Runtime environment |
| `TURSO_URL`, `TURSO_TOKEN` | Your libSQL/Turso connection; original embedded values were removed |
| `GEMINI_API_KEY` | Your Google Gemini key for the existing Gemini command |
| `TENOR_API_KEY` | Your key for the existing emoji-mix integration |
| `WOLVAREX_KEY` | Existing provider setting referenced by source |
| `NEWSLETTER_ID` | Your optional WhatsApp channel JID; no old-owner channel is supplied |
| `OWNER_JID`, `OWNER_GROUP_JID` | Optional replacements for hardcoded owner/group destinations |
| `PAIR_SITE_URL` | Existing setting used by some linking code; the dashboard retains its original service paths |

Blank provider values can prevent their features from starting. Existing external services are retained, not replaced with fabricated integrations. Obtain values from your own provider accounts, keep them in `.env` on your host, and never paste them into public issues or commit them.

## Contact and support

Owner contact, email, support groups and channel links are intentionally not invented. Configure your own references before publishing. Report issues in [your repository](https://github.com/Forexweav/DIFASI-BOT-/issues) after its setup has been confirmed.

## Troubleshooting

- **Native package errors:** install the OS prerequisites from `Dockerfile`; confirm your host supports native modules.
- **Provider authentication errors:** configure your own provider values; the original owner's embedded credentials are not shipped.
- **Pairing unavailable:** check the original third-party pairing service and your host's logs; do not assume a successful page load means a device is connected.
- **Missing command at runtime:** check the original launcher's module-load errors. Source inclusion is not proof that every dependency or provider is working.
- **Data reset:** old-owner authorizations, ignored chats, bans, sessions and economy state are intentionally not copied. Generic content dictionaries are retained after filtering.

## Responsible use and license

Use only with accounts and groups you are authorized to manage. Do not spam, harass, bypass permissions or violate WhatsApp's terms. Some source commands expose powerful owner actions, including terminal execution; review permissions before deployment.

This derivative retains the original MIT license and copyright notice in `LICENSE`. Public bot identity and operational owner information are distinct from required legal attribution.
