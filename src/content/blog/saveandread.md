---
title: "SaveAndRead: Search Everything You Already Saved"
description: "A Chrome extension that does semantic search over your saved YouTube videos and LinkedIn posts, with the model running locally in your browser."
pubDate: 2026-12-23
tags: ["AI", "Semantic Search", "Chrome Extension", "MCP"]
---

## 💡 The idea

I scroll a lot on LinkedIn because I'm looking for a job, and on YouTube because, well, I just end up scrolling. Most of the time, when I see something good and valuable, I just save it, because either I'm lazy or I don't have the time 😅.

Over time, those saves turned into a digital graveyard 🪦, an unsearchable mess. Then a few weeks later I'm researching a topic, and I *know* I saved the perfect video for it. So I start scrolling through my saves, page after page, trying to remember what the title was. Eventually I give up and search the internet from scratch, even though the answer was sitting in my saves the whole time 🤦‍♂️.

That's when I started wondering: what if I could make my saves searchable?

So I built SaveAndRead 🔍. It's a Chrome extension that does semantic search over your saved YouTube videos and LinkedIn posts.

Search runs completely on your computer, and it's free 🔒

<!-- VIDEO: demo goes here -->
_🎥 Demo video coming soon._

<a class="chrome-card" href="https://chromewebstore.google.com/detail/mgpnlckhaekclpbkeecdjfpgoneepndd" style="position:relative; display:flex; flex-wrap:wrap; align-items:center; gap:1rem; padding:1rem 1.15rem; margin:1.75rem 0; border:1px solid var(--border); border-radius:12px; background:var(--bg); box-shadow:0 3px 0 var(--border), 0 12px 24px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.08); color:var(--text); font-family:var(--font-sans); text-decoration:none;"><span style="flex:none; width:44px; height:44px; background:url('data:image/png;base64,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') center/contain no-repeat;"></span><span style="flex:1 1 200px; min-width:0; line-height:1.4;"><span style="display:block; font-weight:600; font-size:1.05rem;">SaveAndRead</span><span style="display:block; font-size:0.85rem; color:var(--text-secondary);">Search semantically on anything you save. Works with YouTube and LinkedIn today.</span></span><span style="flex:none; padding:0.5rem 0.95rem; border-radius:8px; background:var(--text); color:var(--bg); font-weight:500; font-size:0.88rem;">Add to Chrome →</span><span class="card-glow" aria-hidden="true"></span></a>

<style>
@property --glow-angle { syntax: "<angle>"; inherits: true; initial-value: 0deg; }
.chrome-card::before, .chrome-card .card-glow::before { content: ""; position: absolute; inset: -1px; padding: 1px; border-radius: 13px; background: conic-gradient(from var(--glow-angle), transparent 0 60%, #3b82f6 85%, #93c5fd 95%, transparent 100%); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
.chrome-card::before, .chrome-card .card-glow { opacity: 0; pointer-events: none; }
.chrome-card .card-glow { position: absolute; inset: 0; filter: blur(5px); }
.chrome-card .card-glow::before { padding: 3px; }
.chrome-card.seen { animation: card-spin 2.6s ease-in-out; }
.chrome-card.seen::before, .chrome-card.seen .card-glow { animation: card-fade 2.6s ease-in-out; }
@keyframes card-spin { to { --glow-angle: 360deg; } }
@keyframes card-fade { 0%, 100% { opacity: 0; } 15%, 75% { opacity: 0.55; } }
@media (prefers-reduced-motion: reduce) { .chrome-card.seen, .chrome-card.seen::before, .chrome-card.seen .card-glow { animation: none; } }
</style>

## 📥 Collecting the saves

For YouTube, I collected every video in my playlists by auto-scrolling the playlist page. A title alone says a little, but not enough for embedding search, so I then enriched each video with its description from the YouTube Data API.

```js
{
  source: "youtube",
  title: "Day 12: RAG Explained",
  channel: "Some Channel",
  url: "https://www.youtube.com/watch?v=abc123",
  playlists: ["AI"],
  description: "In this video we build a RAG pipeline...", // from the API
  tags: ["rag", "llm"]                                     // from the API
}
```

<p style="margin-top: -1.25rem; font-size: 0.8em; line-height: 1.5; color: var(--text-muted);">One saved YouTube video as JSON. The embedding is made from it later.</p>

LinkedIn was trickier. Automating it can get your account restricted, and I kind of need mine 😅. So I went with the safer option: scroll assist. You scroll your Saved posts page yourself, and the extension reads each post as it loads.

```js
{
  source: "linkedin",
  author: "Jane Doe",
  text: "5 things I learned from system design interviews...",
  published: "2026-12-15",
  url: "https://www.linkedin.com/feed/update/..."
}
```

<p style="margin-top: -1.25rem; font-size: 0.8em; line-height: 1.5; color: var(--text-muted);">One saved LinkedIn post, in the same format.</p>

## 🧠 Turning saves into embeddings

### Chunking

YouTube was easy. The text is short, so I made one video one chunk: its title, channel and the first 300 characters of its description.

LinkedIn was harder though. The model reads at most 512 tokens at a time, and a post can be 3,000 characters:

```text
1 English word ≈ 4.7 letters + 1 space = 5.7 chars
1 English word ≈ 1.3 tokens (long words get split)

3,000 chars / 5.7  ≈ 525 words
525 words × 1.3    ≈ 680 tokens   ❌ over 512
```

The model's context is 512 tokens, so if we feed it a post of 3,000 characters in length, it only reads about the first 2,200 and skips the rest. So I took 1,000 characters as the sweet spot. Anything above that is split at its paragraph breaks, and each piece gets its own embedding:

```text
"Jane Doe" + AI and careers              → vector 1
"Jane Doe" + her job switch story        → vector 2
"Jane Doe" + tools: LangSmith, Pinecone  → vector 3
```

The model has no idea these three belong together. It only turns text into numbers. So I store them under the post's ID, and when any of them matches, that ID leads back to the full post:

```js
"youtube:abc123" → [vector]
"linkedin:7400…" → [vector 1, vector 2, vector 3]
```

### The model

For the model, I used multilingual-e5-small, since my saves can be in multiple languages. It's only 118 MB though, so it runs right inside Chrome, and it turns each chunk into a vector of 384 numbers. Curious how it's done? [See the math 🧮](#the-math)

### Where the embeddings live

At first, I kept everything in chrome.storage.local, the storage Chrome gives every extension. But it only offers 10 MB. Each vector is 384 numbers, and stored as text that's about 8 KB per save:

```text
10 MB / 8 KB per save  ≈ 1,200 saves   ❌ full
```

I had more saves than that. So I moved the heavy part, the vectors, into IndexedDB, a bigger database built into the browser. It keeps them as raw numbers, about 1.5 KB each. The light part, like titles and links, stayed in chrome.storage.local.

<p style="border-left: 3px solid var(--cyan); background: rgba(6, 182, 212, 0.08); padding: 0.75rem 1.25rem; border-radius: 0 8px 8px 0;"><strong style="color: var(--cyan);">Note:</strong> IndexedDB isn’t a vector database like Pinecone, which finds the similar vectors for you. It only stores them, so the extension does the comparing itself. For a few thousand saves, that takes milliseconds.</p>

## 📐 Searching

It starts with your query. The same e5 model turns it into 384 numbers, and it's compared with every saved vector, already loaded from IndexedDB into RAM when the search page opened. That comparing is just a simple dot multiplication:

```text
💾 IndexedDB → ⚡ RAM → 🎯 dot ← 🧠 model ← ⌨️ query
                          ↓
                       📊 sort by score
                          ↓
                       ✅ closest to 1 on top
```

Looks simple, but trust me, the math inside the model isn't 😵‍💫. It's fun though 😄. The short version: it splits your query into small pieces, runs them through 12 layers, and averages them into one list of 384 numbers.

<details style="margin-bottom: 2em">
<summary><strong>🧮 Show me the math 🥶</strong></summary>

<span id="the-math" style="display: block; scroll-margin-top: 9rem;"></span>

Say you search **learn AI agents**. "query:" is added by default, so the input becomes <code style="color: #4ade80; background: none; border: none; padding: 0; white-space: nowrap;">&#123; query: learn AI agents &#125;</code>.

**1. Split into tokens.** The tokenizer cuts the text into pieces called tokens. Every text also gets 2 tokens by default: `<s>` at the start and `</s>` at the end. (Note: the split depends on the tokenizer and the vocabulary it was trained on.)

<pre class="astro-code one-dark-pro" style="background-color:#282c34;color:#abb2bf; overflow-x: auto; white-space: pre-wrap; word-wrap: break-word;" tabindex="0" data-language="text"><code>"query: learn AI agents"

<span style="color:var(--cyan)"> 1      2    3    4     5        6      7       8</span>
&lt;s&gt; | ▁que | ry | : | ▁learn | ▁AI | ▁agents | &lt;/s&gt;

<span style="color:var(--cyan)">= 8 tokens</span></code></pre>

**2. Each token gets an ID, then 384 numbers.** The ID comes from the tokenizer's file, `tokenizer.json`. It lists about 250,000 tokens, and the ID is just the token's position in that list. The 384 numbers come from the model file. Nobody typed them in, the model learned them during training:

```text
token     ID      384 numbers
▁learn    30698   [  0.02, -0.04,  0.10, … ]
▁AI       38730   [  0.03, -0.08, -0.01, … ]
▁agents   97957   [ -0.04,  0.14, -0.05, … ]

Now every token is represented as a vector.
```

**3. Padding and the mask.** The model's input has two main parts: `input_ids` and `attention_mask`. When several texts go in together as a batch, they all need the same number of tokens. So we fill the shorter ones with a padding token, `<pad>` (ID 1). In the mask, 1 means a real token, and 0 means padding, so the model ignores it.

<pre class="astro-code one-dark-pro" style="background-color:#282c34;color:#abb2bf; overflow-x: auto; white-space: pre-wrap; word-wrap: break-word;" tabindex="0" data-language="text"><code>"query: learn AI agents"
input_ids       0 41 1294 12 30698 38730 97957 2
attention_mask  1 1  1    1  1     1     1     1

"query: hi"
input_ids       0 41 1294 12 1274  2     <span style="color:var(--cyan)">1     1</span>
attention_mask  1 1  1    1  1     1     <span style="color:var(--cyan)">0     0</span></code></pre>

**4. The matrix goes through 12 layers.** Stack the 8 rows and you get an 8 × 384 matrix, sitting in RAM:

<pre class="astro-code one-dark-pro" style="background-color:#282c34;color:#abb2bf; overflow-x: auto; white-space: pre-wrap; word-wrap: break-word; line-height: 2.1;" tabindex="0" data-language="text"><code style="line-height: inherit"><span style="color:var(--cyan)">Before layer 1
               1     2     3  …    384</span>
&lt;s&gt;      [ -0.03  0.00 -0.02  …   0.01 ]
▁que     [ -0.08 -0.01 -0.01  …  -0.01 ]
ry       [ -0.07  0.01  0.04  …  -0.03 ]
:        [  0.00  0.00  0.01  …  -0.03 ]
▁learn   [  0.02 -0.04  0.10  …  -0.11 ]
▁AI      [  0.03 -0.08 -0.01  …  -0.05 ]
▁agents  [ <span style="color: #4ade80">-0.04</span>  0.14 -0.05  …  -0.07 ]
&lt;/s&gt;     [  0.00  0.03 -0.01  …   0.01 ]</code></pre>

Now think about how you read the word "agents". On its own, it could be travel agents or secret agents. You only know which once you see "AI" next to it. A layer does the same thing: each token looks at the others and decides how much each one helps. This is called attention, and a neural network built on it is a transformer.

<pre class="astro-code one-dark-pro" style="background-color:#282c34;color:#abb2bf; overflow-x: auto; white-space: pre-wrap; word-wrap: break-word;" tabindex="0" data-language="text"><code>▁agents looks at

layer          1    12
▁learn       17%   11%
▁AI           8%   16%  <span style="color: #4ade80">↑ doubles attention</span>
itself       15%   10%  <span style="color: #f87171">↓ less attention on itself</span>
▁que, ry, :  20%    7%
&lt;s&gt;          23%   28%  <span style="color: #facc15"># highest</span>
&lt;/s&gt;         17%   28%  <span style="color: #facc15"># highest</span>

<span style="color: #facc15">But wait, 56% goes to &lt;s&gt; and &lt;/s&gt;? 🤔 That's leftover attention. It has to add up to 100%, so when there's no other word worth looking at, the model parks the rest there.</span></code></pre>

Then it blends the tokens' numbers in those amounts. Here's column 1 of ▁agents in layer 1, simplified:

<pre class="astro-code one-dark-pro" style="background-color:#282c34;color:#abb2bf; overflow-x: auto; white-space: pre-wrap; word-wrap: break-word;" tabindex="0" data-language="text"><code>             layer 1    column 1
▁learn         17%   ×    0.02   =   0.0034
▁AI             8%   ×    0.03   =   0.0024
itself         15%   ×   <span style="color: #4ade80">-0.04</span>   =  -0.0060
the rest       60%               =  -0.0151
                                    ───────
new ▁agents                         -0.0153</code></pre>

So ▁agents moved from <span style="color: #4ade80">-0.04</span> to about -0.015, closer to the other tokens. Every token does this for all 384 of its numbers, and that's the main part of one layer. The next layer works out new percentages and does it again, 12 times in total. The matrix is still 8 × 384, but now each row knows about the other tokens:

<pre class="astro-code one-dark-pro" style="background-color:#282c34;color:#abb2bf; overflow-x: auto; white-space: pre-wrap; word-wrap: break-word; line-height: 2.1;" tabindex="0" data-language="text"><code style="line-height: inherit"><span style="color:var(--cyan)">Coming out of layer 12
               1     2     3  …    384</span>
&lt;s&gt;      [  0.18  0.04 -0.26  …   0.16 ]
▁que     [  0.17 -0.08 -0.44  …   0.33 ]
ry       [  0.19 -0.06 -0.43  …   0.33 ]
:        [  0.14 -0.05 -0.41  …   0.32 ]
▁learn   [  0.23  0.08 -0.29  …   0.35 ]
▁AI      [  0.26  0.06 -0.27  …   0.26 ]
▁agents  [  0.10  0.02 -0.36  …   0.29 ]
&lt;/s&gt;     [  0.18  0.04 -0.26  …   0.16 ]</code></pre>

**5. Average, then normalize.** The 8 rows are averaged into one, then divided by the vector's length, so the new length is 1.

```text
column 1: (0.18 + 0.17 + … + 0.18) / 8 = 0.181

8×384  → average   → [0.181, 0.008, -0.339, …]
       ÷ 4.55      → [0.040, 0.002, -0.075, …]
```

That last line is the embedding: 1 × 384. The whole trip:

```text
8×384 → layer 1 → 8×384 → layer 2 → … → layer 12
                                          ↓
embedding 1×384 ← normalize ← average ← 8×384
```

</details>

Back to the comparing. A dot product multiplies the two lists number by number and adds it all up, giving a score between -1 and 1. Whoever gets closest to 1 goes to the top. Here it is with 10 posts:

```text
query · each post            sorted

query · post 1  = 0.78       post 7   0.89  ↑
query · post 2  = 0.81       post 4   0.86  │
query · post 3  = 0.74       post 9   0.83  │
query · post 4  = 0.86       post 2   0.81  │
query · post 5  = 0.76       post 6   0.79  │
query · post 6  = 0.79       post 1   0.78  │
query · post 7  = 0.89       post 5   0.76  │
query · post 8  = 0.72       post 10  0.75  │
query · post 9  = 0.83       post 3   0.74  │
query · post 10 = 0.75       post 8   0.72  │
```

A LinkedIn post with several vectors takes its best score, not the average:

```text
v1 0.81   v2 0.79   v3 0.89   →   post score = 0.89
```

## 🧪 Would a reranker help?

e5 was fast and did a pretty good job on both LinkedIn and YouTube. But it reads your search and each save separately, so some saves that are similar but not useful land near the top.

So I tried a second model, a reranker. It takes e5's top 50 and sorts them again, reading your search and each save together (this is called cross-encoding). I used ms-marco-MiniLM, since it's trained for that, and it's only 23 MB.

Then I tested both on 75 searches, using an LLM as the judge, and compared their recall@10, meaning how many of all the good saves made it into the top 10:

| Higher recall@10 | Searches |
|---|---|
| e5 + reranker | **27** |
| e5 | 5 |
| Same | 43 |

More on this in the next post: [When should we use reranking?](/blog/when-to-use-reranking/)

## 🤖 Letting Claude read the results (MCP)

Sorting the results is one thing, but I also want AI to read them and answer. So I'm connecting SaveAndRead to Claude through MCP (Model Context Protocol). You ask Claude something, the search still runs on your computer, and Claude reads the top results and answers with links. It also stays free, since your own Claude plan covers the AI. I can't afford to pay for AI calls for every user 😅.

[Connecting SaveAndRead to Claude with MCP](/blog/saveandread-mcp/)

<a class="chrome-card" href="https://chromewebstore.google.com/detail/mgpnlckhaekclpbkeecdjfpgoneepndd" style="position:relative; display:flex; flex-wrap:wrap; align-items:center; gap:0.8rem; padding:0.75rem 0.9rem; margin:2rem 0; border:1px solid var(--border); border-radius:12px; background:var(--bg); box-shadow:0 3px 0 var(--border), 0 12px 24px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.08); color:var(--text); font-family:var(--font-sans); text-decoration:none;"><span style="flex:none; width:36px; height:36px; background:url('data:image/png;base64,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') center/contain no-repeat;"></span><span style="flex:1 1 150px; min-width:0; line-height:1.4;"><span style="display:block; font-weight:600; font-size:0.95rem;">SaveAndRead</span><span style="display:block; font-size:0.78rem; color:var(--text-secondary);">Search everything you already saved.</span></span><span style="flex:none; padding:0.42rem 0.8rem; border-radius:8px; background:var(--text); color:var(--bg); font-weight:500; font-size:0.8rem;">Add to Chrome →</span><span class="card-glow" aria-hidden="true"></span></a>

<script>
(() => {
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.intersectionRatio > 0.98) e.target.classList.add("seen");
      else if (!e.isIntersecting) e.target.classList.remove("seen");
    }
  }, { threshold: [0, 0.99], rootMargin: "0px 0px -15% 0px" });
  document.querySelectorAll(".chrome-card").forEach((card) => seen.observe(card));
})();
</script>
