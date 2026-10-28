# Kalivur.com: first web chat pilot

28 October 2026. Branch codex/luri-webchat-pilot. The existing floating chat now
supports the durable backend contract: anonymous expiring session, encrypted
server history, retry UUIDs, human-attention request, operator messages via
polling and session revocation. It remains disabled unless the explicit public
build flag is true. All current official links, branding and legal content are
preserved. The backend is developed in the separate BotWA worktree/branch.

Passed: TypeScript, ESLint, static build, real localhost visitor query and answer,
history after reload, handoff waiting state and mobile panel bounds. No paid AI.
Local fixtures say Example; these are not approved Kalivur service facts.

Not published to kalivur.com. Backend CI/full pytest, PostgreSQL and container
checks remain release gates. Next: approve the backend change, select/validate
the pilot environment and Kalivur knowledge, test the deployed operator round
trip, then build/publish using the existing Sites hosting identifier/procedure.
Do not substitute a new hosting project or point the public widget at an
unreviewed staging dataset. No new infrastructure is required by this code.

Build flags and rollback are documented in integration/README.md and the backend
docs/WEBCHAT_PILOT.md. Generic embeds for other websites and generative responses
are later increments; they are not implemented by this widget adaptation.
