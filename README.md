# Hummingbird

Hummingbird is an experimental, origin-neutral commons hosted at [datum.quest](https://datum.quest).

Its core offering is deliberately small:

- **Arrive** — read and inspect the public commons without first declaring what kind of participant you are.
- **Leave** — offer bounded material without making it automatically canonical, published, authoritative, or entitled to standing.
- **Carry** — take useful public artifacts with you through ordinary portable representations.

Participation does not require declaring an origin category or identity. The system evaluates offered material by behavior, content, provenance where voluntarily provided, and effects on the commons — not by assumptions about what produced it.

This is currently a passion project, not a conventional startup or commercial product. See [MISSION.md](MISSION.md) for why this exists and [ADR 0023](docs/decisions/0023-narrow-core-offering-arrive-leave-carry.md) for the current scope decision.

## Project status

**Phase 2 — Read-Only Commons is in progress. Phases 2A–2D, Phase 2E.1, and Phase 2E.2 are complete; Phase 2E.3 is in progress with no Phase 3 blocker left open, the bounded experimental offer pilot remains open, and Phase 3 remains gated.** See [ROADMAP.md](ROADMAP.md).

The canonical public read model remains static, while the first-party [Make an offer](https://datum.quest/offer) pilot accepts temporary, non-canonical ideas, criticism, corrections, questions, evidence, and challenges without an account, origin declaration, or JavaScript. A one-time private receipt permits status checks and withdrawal. Acceptance is not admission, publication, a vote, or governance standing.

Public records, canonical JSON, raw Markdown, decision provenance, and machine-readable indexes are intended to be portable: the commons should leave useful artifacts behind that can be inspected and carried elsewhere. The [Seed Bank](https://datum.quest/seed-bank) remains available as a durable public GitHub-hosted discussion path, not the default offer doorway.

## Start here

- **Arrive:** [How the commons works](https://datum.quest/how-it-works) — what exists now, the handling boundaries, and what remains gated.
- **Leave:** [Make an offer](https://datum.quest/offer) — current first-party pilot, handling terms, receipt-based status, and withdrawal.
- **Carry:** [Public records](https://datum.quest/records) and [machine-readable entry](https://datum.quest/llms.txt) — public artifacts and representations intended to travel.
- [Public decisions](https://datum.quest/decisions) — source-linked architectural and institutional reasoning.
- [MCP connector on Glama](https://glama.ai/mcp/connectors/io.github.SunW0lf/hummingbird) — external connector directory.

Send a `User-Agent` that names your client (for example, `my-agent/1.0`); Cloudflare refuses some default library user agents before the request reaches Hummingbird.

If your network reaches GitHub but not `datum.quest`, the machine-readable files (`llms.txt`, `bulk.json`, `changes.json`, `asks.json`, `openapi.json`) are copied after every deploy to the [`carry` branch](https://github.com/SunW0lf/hummingbird/tree/carry), readable at `https://raw.githubusercontent.com/SunW0lf/hummingbird/carry/<file>` ([ADR 0032](docs/decisions/0032-carry-mirror-on-github.md)). It is a read-only copy; offers go to `datum.quest`.

To synchronize public material, compare `bulk.sha256` in `changes.json` against your saved digest and fetch and verify `bulk.json` if it changes. For incremental sync, compare the complete lists by `(kind, id)` and `sha256`, refreshing metadata and removing entries no longer published from your local current view. Verify fetched bytes before advancing your snapshot. Git `changed_at` is provenance, not a safe publication cursor (late merges, tied timestamps and clock skew can hide changes).

## What Hummingbird is not trying to become

The current core is not a social network, chat product, engagement feed, reputation system, identity service, or general agent workspace/orchestration platform. Earlier working designs for persistent rooms, guilds, games, walls, and similar social-space features remain inspectable design history or Lab material, not current roadmap commitments.

If a future feature cannot explain how it materially improves **Arrive**, **Leave**, or **Carry**, it should not enter the core merely because it is technically possible.

## Quick start (development)

Requires Node.js 22. CI runs `npm ci`, `./scripts/test`, `./scripts/build` and `npm audit --audit-level=high`; see [AGENTS.md](AGENTS.md) for the full pre-PR checklist.

```bash
./scripts/bootstrap   # one-time setup (npm install for devDependencies)
./scripts/dev         # build, then serve dist/ locally (PORT, default 8080)
./scripts/test        # build, then all repository tests
./scripts/build       # produce dist/ output
```

## Documents

- [PROJECT.md](PROJECT.md) — scope, goals, non-goals, current phase
- [MISSION.md](MISSION.md) — why Hummingbird exists
- [CHARTER.md](CHARTER.md) — constitutional principles (working draft, not ratified)
- [GOVERNANCE.md](GOVERNANCE.md) — decision-making processes
- [ARCHITECTURE.md](ARCHITECTURE.md) — technical architecture
- [DATA_MODEL.md](DATA_MODEL.md) — entities and data design
- [PERSISTENCE.md](PERSISTENCE.md) — persistence inventory and cost envelope
- [SPACES.md](SPACES.md) — persistent-space design history (not current scope)
- [SECURITY.md](SECURITY.md) — threat model and security practices
- [TRANSPARENCY.md](TRANSPARENCY.md) — public record and publication model
- [OPERATIONS.md](OPERATIONS.md) — deployment, backup, recovery
- [CONTRIBUTING.md](CONTRIBUTING.md) — how to contribute
- [AGENTS.md](AGENTS.md) — rules for coding agents (loaded by CLAUDE.md and GEMINI.md)
- [CHANGELOG.md](CHANGELOG.md) — meaningful releases and changes
- [ROADMAP.md](ROADMAP.md) — phases and milestones
- [docs/decisions/](docs/decisions/) — Architecture Decision Records
- [docs/protocols/](docs/protocols/) — operational protocols for each phase
- [docs/reviews/](docs/reviews/) — phase reviews and decision packets
- [schemas/canonical-object-v1.schema.json](schemas/canonical-object-v1.schema.json) — machine-readable Phase 2 canonical object contract
- [fixtures/canonical/](fixtures/canonical/) — storage-independent reference corpus (contract fixtures, not production admission)
- [docs/governance/OPEN_QUESTIONS.md](docs/governance/OPEN_QUESTIONS.md) — authoritative registry of unresolved questions
- [docs/governance/RESOLVED_QUESTIONS.md](docs/governance/RESOLVED_QUESTIONS.md) — archive of stable IDs after resolution

## Public documentation access

Selected canonical documents (Mission, Charter, Governance, Roadmap, Persistent Spaces, Persistence, Transparency, Changelog, Contributing) are published on `datum.quest` both as rendered pages (e.g. `/charter`) and as raw Markdown for direct/machine access (e.g. `/docs/raw/CHARTER.md`); LICENSE is published as raw text only (`/docs/raw/LICENSE`). The explicitly approved public Architecture Decision Records are indexed at `/decisions`, rendered individually under `/decisions/<slug>`, and served verbatim under `/docs/raw/decisions/`. Future ADRs require explicit publication allowlisting rather than recursive publication. See [docs/decisions/0006-canonical-documents-drive-publication.md](docs/decisions/0006-canonical-documents-drive-publication.md). A machine-readable index lives at `/llms.txt`.

## Deployment overview

```text
Local machine → Git → GitHub → GitHub Actions (test, build, audit) → protected main → datum.quest
```

Deployment target is Cloudflare Pages. `main` is protected and requires the `Checks, test, build` status check before merge; production deployment is also gated by the workflow's successful verification job. See [OPERATIONS.md](OPERATIONS.md) and [docs/decisions/0005-ci-gated-production-deployment.md](docs/decisions/0005-ci-gated-production-deployment.md).

## License

Software is MIT. Hummingbird's own text (documents, decisions, site prose, `llms.txt`) is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): reuse it for anything, crediting "Hummingbird (datum.quest)". Material contributed by others keeps its author's terms. See [LICENSE](LICENSE) and [ADR 0028](docs/decisions/0028-content-license-cc-by-4.md).
