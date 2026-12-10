// Live AI for mock 5. Keeps the Claude key off the website.
//   cd mocks/agent && npm install && node server.mjs
// Then set <meta name="tk-agent" content="http://localhost:8787/ask"> in 5-ask.html.
import http from 'node:http';
import Anthropic from '@anthropic-ai/sdk';
import { systemPrompt } from './knowledge.mjs';

const client = new Anthropic(); // ANTHROPIC_API_KEY, or an `ant auth login` sign-in
const PORT = process.env.PORT || 8787;
const ORIGINS = (process.env.TK_ORIGINS || 'http://localhost:3000').split(',');
const PER_MINUTE = 10, MAX_CHARS = 500, MAX_TURNS = 12;
const hits = new Map(); // per visitor; use a shared store if this runs on several machines
setInterval(() => hits.clear(), 60_000).unref();

// Only plain alternating text turns get through, newest last
const clean = (list) => {
  if (!Array.isArray(list)) return null;
  const turns = list.slice(-MAX_TURNS).filter((m) => ['user', 'assistant'].includes(m?.role) && typeof m.content === 'string' && m.content.trim()).map((m) => ({ role: m.role, content: m.content.slice(0, m.role === 'user' ? MAX_CHARS : 2000) }));
  while (turns.length && turns[0].role !== 'user') turns.shift();
  return turns.at(-1)?.role === 'user' ? turns : null;
};

http.createServer(async (req, res) => {
  const origin = req.headers.origin;
  if (origin && !ORIGINS.includes(origin)) return res.writeHead(403).end();
  if (origin) res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Vary', 'Origin');
  if (req.method === 'OPTIONS') return res.writeHead(204, { 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'POST' }).end();
  if (req.method !== 'POST' || req.url !== '/ask') return res.writeHead(404).end();
  const ip = req.socket.remoteAddress, n = (hits.get(ip) || 0) + 1; hits.set(ip, n);
  if (n > PER_MINUTE) return res.writeHead(429).end();

  let messages;
  try {
    let body = '';
    for await (const c of req) { body += c; if (body.length > 40_000) return res.writeHead(413).end(); }
    messages = clean(JSON.parse(body).messages);
  } catch { /* handled below */ }
  if (!messages) return res.writeHead(400).end();

  try {
    const stream = client.beta.messages.stream({
      model: 'claude-opus-5-5',
      max_tokens: 2000, // short replies on a public page
      output_config: { effort: 'low' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: [{ type: 'text', text: systemPrompt, cache_control: { type: 'ephemeral' } }],
      messages,
    });
    res.on('close', () => stream.abort());
    for await (const e of stream) {
      if (e.type !== 'content_block_delta' || e.delta.type !== 'text_delta') continue;
      if (!res.headersSent) res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      res.write(e.delta.text);
    }
    if (!res.headersSent) res.writeHead(502); // declined or empty: the page uses its built-in answer
    res.end();
  } catch (err) {
    if (err instanceof Anthropic.APIUserAbortError) return;
    if (err instanceof Anthropic.AuthenticationError) console.error('Claude sign-in failed. Check ANTHROPIC_API_KEY.');
    else if (err instanceof Anthropic.RateLimitError) console.error('Claude rate limit reached.');
    else console.error(err.message);
    if (!res.headersSent) res.writeHead(502);
    res.end();
  }
}).listen(PORT, () => console.log(`Ah Kee is listening on http://localhost:${PORT}/ask`));
