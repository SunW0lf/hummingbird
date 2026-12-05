// The request-size cap must never refuse an offer that is inside the character
// limits, whatever script it is written in and however the client encodes it.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MAX_OFFER_CHARS,
  MAX_REFERENCE_CHARS,
  MAX_QUESTION_ID_CHARS,
  MAX_REQUEST_BYTES,
  normalizeOffer,
  readOfferRequest,
} from "../lib/offer-runtime.mjs";
import { onRequestPost as mcp, MAX_RPC_BYTES } from "../functions/offer/mcp.js";

// Worst case per character: a 4-byte UTF-8 character (here an emoji).
const offer = "\u{1F600}".repeat(MAX_OFFER_CHARS);
const referencePrefix = "https://example.com/";
const reference = referencePrefix + "\u{1F600}".repeat(MAX_REFERENCE_CHARS - referencePrefix.length);
const questionId = "q".repeat(MAX_QUESTION_ID_CHARS);

function post(type, body) {
  return new Request("https://datum.quest/offer", { method: "POST", headers: { "Content-Type": type }, body });
}

// JSON.stringify leaves non-ASCII as is; a client may escape every character.
function escapedJson(object) {
  const escape = (value) => [...value].map((ch) => {
    let out = "";
    for (let i = 0; i < ch.length; i += 1) out += "\\u" + ch.charCodeAt(i).toString(16).padStart(4, "0");
    return out;
  }).join("");
  return "{" + Object.entries(object).map(([k, v]) => `"${k}":"${escape(v)}"`).join(",") + "}";
}

async function readAndCheck(request) {
  const read = await readOfferRequest(request);
  assert.equal(read.ok, true, read.code);
  const normalized = normalizeOffer(read.params);
  assert.equal(normalized.ok, true, normalized.code);
  return normalized;
}

test("a full-length offer of 4-byte characters fits the cap as a URL-encoded form", async () => {
  const body = new URLSearchParams({ offer, reference, question_id: questionId }).toString();
  assert.ok(body.length > 16 * 1024, "this body would have been refused by the old 16 KiB cap");
  assert.ok(body.length <= MAX_REQUEST_BYTES);
  const normalized = await readAndCheck(post("application/x-www-form-urlencoded", body));
  assert.equal(Array.from(normalized.value.body).length, MAX_OFFER_CHARS);
  assert.ok(normalized.value.body === offer, "the offer arrives unchanged");
});

test("a full-length offer fits the cap as JSON, even with every character escaped", async () => {
  for (const body of [JSON.stringify({ offer, reference, question_id: questionId }), escapedJson({ offer, reference, question_id: questionId })]) {
    assert.ok(new TextEncoder().encode(body).byteLength <= MAX_REQUEST_BYTES);
    const normalized = await readAndCheck(post("application/json", body));
    assert.ok(normalized.value.body === offer, "the offer arrives unchanged");
  }
});

test("a body over the cap is still refused before it is parsed", async () => {
  const body = new URLSearchParams({ offer: "x".repeat(MAX_REQUEST_BYTES) }).toString();
  const read = await readOfferRequest(post("application/x-www-form-urlencoded", body));
  assert.equal(read.ok, false);
  assert.equal(read.status, 413);
  assert.equal(read.code, "request_too_large");
});

// Enough of OFFER_DB for one accepted offer: count queries find nothing, writes succeed.
function memoryDb() {
  const rows = [];
  const statement = (sql) => ({
    bind: (...args) => ({
      async run() {
        if (sql.includes("INSERT INTO experimental_offers")) rows.push({ body: args[1] });
        return { success: true, meta: { changes: 1 } };
      },
      async first() { return null; },
    }),
  });
  return {
    rows,
    prepare: statement,
    async batch(statements) {
      for (const s of statements) await s.run();
      return statements.map(() => ({ success: true, meta: { changes: 1 } }));
    },
  };
}

test("the MCP door takes a full-length offer of 4-byte characters, even with every character escaped", async () => {
  const args = escapedJson({ offer, reference, question_id: questionId });
  const text = `{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"make_offer","arguments":${args}}}`;
  assert.ok(text.length <= MAX_RPC_BYTES);
  const db = memoryDb();
  const request = new Request("https://datum.quest/offer/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: text,
  });
  const result = (await (await mcp({ request, env: { OFFER_DB: db } })).json()).result;
  assert.equal(result.structuredContent.accepted, true, result.structuredContent.code);
  assert.equal(db.rows.length, 1);
  assert.ok(db.rows[0].body === offer, "the offer is stored unchanged");
});
