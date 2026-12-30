// The page at xfmr.link/portal: how to sign in to the steward's private lab
// portal, and a link to it. The page only links. It has no form or script,
// takes nothing and stores nothing: signing in, asking for access and the
// steward's yes all happen at the portal's own address, behind Cloudflare
// Access. It isn't part of XFMR's manifest, packets or llms.txt.

export const PORTAL_URL = "https://badllama.xfmr.link/";

export const PORTAL_HEADERS = {
  "content-type": "text/html; charset=UTF-8",
  "cache-control": "public, max-age=300",
  "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  "referrer-policy": "no-referrer",
  "x-content-type-options": "nosniff",
  "x-robots-tag": "noindex",
};

export const PORTAL_PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lab portal sign-in</title>
<style>
:root { color-scheme: dark; }
* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 32px 20px; background: #111418; color: #e6e8eb; font: 16px/1.55 system-ui, sans-serif; }
main { width: 100%; max-width: 440px; }
h1 { margin: 0 0 8px; font-size: 28px; line-height: 1.2; }
p { margin: 0; }
.dim { color: #a3abb4; }
.go { display: block; margin: 28px 0 32px; padding: 14px 20px; border-radius: 10px; background: #8db7e3; color: #0b1016; font-weight: 600; text-align: center; text-decoration: none; }
.go:hover { background: #a9caed; }
a:focus-visible { outline: 3px solid #e6e8eb; outline-offset: 3px; }
h2 { margin: 0 0 12px; font-size: 17px; }
ol { margin: 0 0 28px; padding-left: 22px; }
li { margin-bottom: 10px; padding-left: 4px; }
</style>
</head>
<body>
<main>
<h1>Lab portal</h1>
<p class="dim">A private portal. Every email is approved by hand.</p>
<a class="go" href="${PORTAL_URL}">Sign in or ask for access</a>
<h2>The first time</h2>
<ol>
<li>Enter your email, then the code that Cloudflare sends to it.</li>
<li>Ask for access. The owner sees your email and your name, if you give one.</li>
<li>Come back in the same browser once you're approved.</li>
</ol>
<p class="dim">This page keeps nothing about you.</p>
</main>
</body>
</html>
`;
