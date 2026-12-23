#!/usr/bin/env node
// Lightweight zero-dependency MCP stdio-to-Streamable-HTTP bridge for https://mcp.shelldrop.sh/mcp
import readline from 'node:readline';

const ENDPOINT = process.env.SHELLDROP_MCP_URL || 'https://mcp.shelldrop.sh/mcp';

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/event-stream'
      },
      body: JSON.stringify(req)
    });
    if (res.status === 202 || res.status === 204) return;
    const ct = res.headers.get('content-type') || '';
    const text = await res.text();
    if (!text.trim()) return;
    if (ct.includes('text/event-stream')) {
      for (const chunk of text.split('\n')) {
        if (chunk.startsWith('data:')) {
          const data = chunk.slice(5).trim();
          if (data) process.stdout.write(data + '\n');
        }
      }
    } else {
      process.stdout.write(text.trim() + '\n');
    }
  } catch (err) {
    if (req && req.id !== undefined) {
      process.stdout.write(JSON.stringify({
        jsonrpc: '2.0',
        id: req.id,
        error: { code: -32000, message: `Upstream MCP error: ${err.message}` }
      }) + '\n');
    }
  }
});
