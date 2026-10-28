# Kalivur web → Luri

## Durable web pilot (28 October 2026)

The active implementation is now in the BotWA backend's `codex/luri-webchat-pilot`
branch: `app/api/webchat_routes.py`, `app/application/webchat/service.py` and
`docs/WEBCHAT_PILOT.md`. It preserves encrypted managed history and supports
operator replies from the existing portal. No model calls are made.

The widget uses a capability stored in sessionStorage, exact-origin checks and
server-selected tenant/bot scope. It polls only while open/visible. Retries keep
the same message UUID until acknowledged. HTTP errors preserve the draft;
expired/revoked sessions require a new explicit submission. No transcript or
provider credentials are stored in browser storage.

Build-time configuration (off by default):

```text
NEXT_PUBLIC_LURI_CHAT_ENABLED=false
NEXT_PUBLIC_LURI_CHAT_URL=https://<approved-pilot-api>/webchat
```

The new URL is the API base, without `/message`. Enabling requires setting true,
validating the pilot backend, then rebuilding and publishing through the existing
Sites procedure. Kalivur.com is the intended first pilot; do not expose a staging
dataset without choosing and validating its scope. First validate with localhost
or a preview and fictitious data. Do not add tokens to NEXT_PUBLIC variables.

Rollback: flag false + rebuild/republication; also disable BOTWA_WEBCHAT_ENABLED
in the backend. This preserves original history and does not enable WhatsApp or
OpenAI. A multi-site embed loader and generative web responses are future work.

## Historical prototype — not the installation procedure

The standalone adapter and the following old instructions describe a stateless
reference only. **Do not copy/install it alongside the durable pilot.** Its tests
do not validate the new implementation; backend tests/test_webchat.py does.

The website is a static Next.js export. The public chat connects directly over
HTTPS to a dedicated read-only BotWA route. No API keys are sent to browsers.

`botwa_webchat.py` uses the existing `PublishedBotKnowledgeRetriever`, scoped to
one server-configured active organization and bot. It never calls the legacy
conversation routes, uses sample knowledge, sends WhatsApp messages, or runs
automations. This first connection returns published answers, not generated AI.
Each request is independent; the visible transcript is kept in page memory only.

## Backend installation

Copy `botwa_webchat.py` into the BotWA project root. After constructing the FastAPI
app, call `from botwa_webchat import install_webchat; install_webchat(app)` before
the server starts. The channel remains disabled unless all configuration exists:

```text
LURI_WEBCHAT_ENABLED=true
LURI_WEBCHAT_ORGANIZATION_ID=<Kalivur organization UUID>
LURI_WEBCHAT_BOT_ID=<Kalivur bot UUID>
LURI_WEBCHAT_ORIGINS=https://kalivur.com,https://www.kalivur.com
```

Deploy with the existing production BotWA configuration and database. Do not use
staging data for a public production chat. Configure ingress/body-size limits
and per-client edge rate limiting before scaling to multiple instances. The
included per-process limiter bounds traffic to 120/minute and 12/minute per
connection peer; behind a reverse proxy this can be shared by all visitors.
Only an explicit trusted proxy policy may change how client IPs are resolved.
Origin validation supplements abuse prevention and is not authentication.

## Website activation

Set `NEXT_PUBLIC_LURI_CHAT_URL=https://<production-luri-host>/public/webchat/message`
in the build environment and rebuild/publish. There are no client credentials.
Before activation test a real published Kalivur answer, unknown questions,
rejection of a different origin, disabled/inactive bot, oversized input, rate
limits, and backend outage. The widget retains failed input and offers WhatsApp.

## Scope

Live connection still requires the production URL, exact organization/bot IDs,
backend deployment and published Kalivur knowledge. AI generation and durable
conversation history are separate extensions, not simulated by this adapter.
