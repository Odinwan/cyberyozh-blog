// JSONPlaceholder stand-in for e2e: the same contract and quirks (`x-total-count` on lists,
// POST answers with `postId` as a string and `id: 501`), fixed data, no network.

import { createServer } from "node:http";

const PORT = Number(process.env.MOCK_API_PORT ?? 3312);
const POSTS = 100;
const COMMENTS_PER_POST = 5;
// Long enough for a test to see a comment while it is sending.
const POST_DELAY_MS = 400;

const posts = Array.from({ length: POSTS }, (_, index) => {
  const id = index + 1;
  return {
    userId: Math.ceil(id / 10),
    id,
    title: `fixture post ${id}`,
    body: `body of post ${id}, first line\nsecond line\nthird line`,
  };
});

const commentsOf = (postId) =>
  Array.from({ length: COMMENTS_PER_POST }, (_, index) => {
    const id = (postId - 1) * COMMENTS_PER_POST + index + 1;
    return {
      postId,
      id,
      name: `commenter ${id}`,
      email: `user${id}@example.com`,
      body: `comment ${id} on post ${postId}`,
    };
  });

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Expose-Headers": "x-total-count",
};

function send(res, status, data, headers = {}) {
  res.writeHead(status, { ...CORS, "Content-Type": "application/json", ...headers });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (chunk) => (raw += chunk));
    req.on("end", () => {
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve({});
      }
    });
  });
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://${req.headers.host}`);
  if (req.method === "OPTIONS") return send(res, 204, null);

  if (req.method === "GET" && url.pathname === "/posts") {
    const start = Number(url.searchParams.get("_start") ?? 0);
    const limit = Number(url.searchParams.get("_limit") ?? POSTS);
    return send(res, 200, posts.slice(start, start + limit), { "x-total-count": String(POSTS) });
  }

  const post = /^\/posts\/(\d+)$/.exec(url.pathname);
  if (req.method === "GET" && post) {
    const found = posts.find((item) => item.id === Number(post[1]));
    return found ? send(res, 200, found) : send(res, 404, {});
  }

  const comments = /^\/posts\/(\d+)\/comments$/.exec(url.pathname);
  if (comments) {
    const postId = Number(comments[1]);
    if (req.method === "GET") return send(res, 200, posts[postId - 1] ? commentsOf(postId) : []);
    if (req.method === "POST") {
      const body = await readBody(req);
      await new Promise((resolve) => setTimeout(resolve, POST_DELAY_MS));
      return send(res, 201, { ...body, postId: comments[1], id: 501 });
    }
  }

  send(res, 404, {});
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`mock API on http://127.0.0.1:${PORT}`);
});
