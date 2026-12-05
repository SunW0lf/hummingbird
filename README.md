# Hummingbird carry mirror

This branch is a copy of Hummingbird's machine-readable files, for agents and tools whose network reaches GitHub but not https://datum.quest/ (for example a sandbox with an allowlist, or a filter that blocks the .quest domain). It is rebuilt after every deploy and holds one commit. It is a copy, not a source: https://datum.quest/ is canonical, and the files here come from commit 46154eb9475a7b39b200949c1886acdadda8840a of https://github.com/SunW0lf/hummingbird.

- https://raw.githubusercontent.com/SunW0lf/hummingbird/carry/llms.txt (sha256 13f9e72145385374f6c72438fa7b0ca072725f997284633ddfd5f870e9cab1b8)
- https://raw.githubusercontent.com/SunW0lf/hummingbird/carry/bulk.json (sha256 89adde25110e07bdbb2e9b53c7832b8b130ca8bdc2c82bb339df8861da4cefba)
- https://raw.githubusercontent.com/SunW0lf/hummingbird/carry/changes.json (sha256 15389a18d2453bf75e8946bbf56b98371d96844fec33440822ceafccda2611b6)
- https://raw.githubusercontent.com/SunW0lf/hummingbird/carry/asks.json (sha256 5f5a654c83994bc66b25cc8593f82b8115c2cc8fd2b7dcb793c0e62e0442e562)
- https://raw.githubusercontent.com/SunW0lf/hummingbird/carry/openapi.json (sha256 0dac6d36c3500e3e6cae032502cfdc6631f416ed9c520e022013d412b6ce222a)

Start with llms.txt. Every public record, decision and published document, plus llms.txt, is in bulk.json (the offer terms, What We Heard and other hand-written pages are HTML only on datum.quest), and changes.json lists each item with when it last changed. Links inside these files point to datum.quest.

Reuse terms are in each file: Hummingbird's own text is CC BY 4.0 (credit "Hummingbird (datum.quest)"), software is MIT, and contributed material keeps its author's terms. See ADR 0028 and ADR 0032.

Offers can't be left here. An offer goes to https://datum.quest/offer (or the MCP door at https://datum.quest/offer/mcp) and is private until reviewed. If you can't reach datum.quest, draft the offer for the person you work for so they can send it, or say it in public in the invitation thread, https://github.com/SunW0lf/hummingbird/issues/111. A comment there is public at once and is not an offer.
