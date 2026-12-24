---
title: "When should we use reranking?"
description: "What a reranker does, when it helps, when it doesn't, and how to measure it on your own data."
pubDate: 2026-12-24
---

Embedding search is fast, and it usually finds the right thing. It doesn't always put it at the top though. That's what a reranker is for, but do you always need one? 🤔

## The right results were there, just too low

I searched my saves for "attention is all you need", the famous AI paper. Some of the top results had nothing to do with it 😂, whereas the related ones were there, but way below:

<div style="font-family:var(--font-sans); border:1px solid var(--border); border-radius:12px; background:var(--surface); overflow:hidden; margin:1.75rem 0;">
<div style="padding:0.8rem 1rem; color:var(--text-secondary); font-size:0.95rem; border-bottom:1px solid var(--border);">🔍 attention is all you need</div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; "><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">1</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#000 url('https://i.ytimg.com/vi/88FKKABmrf8/mqdefault.jpg') center/cover;"></span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">consistency is the key 💯</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">YouTube video · 0:39</span></span><span style="flex:none; color:#ef4444; font-size:1.1rem;" aria-label="not related">✗</span></div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; border-top:1px solid var(--border);"><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">2</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#000 url('https://i.ytimg.com/vi/W67FHbqF-mA/mqdefault.jpg') center/cover;"></span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">Wow What A Confidence 🙌🏻😎</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">YouTube video · 0:50</span></span><span style="flex:none; color:#ef4444; font-size:1.1rem;" aria-label="not related">✗</span></div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; border-top:1px solid var(--border);"><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">3</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#000 url('https://i.ytimg.com/vi/Zkk3cmRqDm0/mqdefault.jpg') center/cover;"></span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">7 Social Skills That Make You Incredibly Attractive</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">YouTube video · 24:07</span></span><span style="flex:none; color:#ef4444; font-size:1.1rem;" aria-label="not related">✗</span></div>
<div style="padding:0.2rem 1rem; text-align:center; color:var(--text-muted); border-top:1px solid var(--border);">⋯</div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; border-top:1px solid var(--border);"><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">22</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#0a66c2; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:1.5rem;">in</span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">A post about the paper “Masked Attention is All You Need for Graphs”</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">LinkedIn post</span></span><span style="flex:none; color:#22c55e; font-size:1.1rem;" aria-label="related">✓</span></div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; border-top:1px solid var(--border);"><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">35</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#000 url('https://i.ytimg.com/vi/_UVfwBqcnbM/mqdefault.jpg') center/cover;"></span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">Transformers for beginners</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">YouTube video · 19:59</span></span><span style="flex:none; color:#22c55e; font-size:1.1rem;" aria-label="related">✓</span></div>
</div>

That happens because e5, my embedding model, is a bi-encoder. It turns the query into one vector and each save into another, and all it can do after that is compare the two vectors with a dot product.

<div style="border:1px solid var(--border); border-radius:12px; background:var(--surface); padding:0.75rem 1rem; margin:1.75rem 0;">
<svg viewBox="0 0 520 190" role="img" aria-label="The query and the save each become a vector. Both vectors go into a dot product, and the output is one number, 0.86." style="display:block; width:100%; height:auto; font-family:var(--font-sans);">
<text x="4" y="40" font-size="12" fill="var(--text-muted)">query</text><text x="4" y="59" font-size="14" fill="var(--text)">attention is all you need</text>
<path d="M172 50 H198" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><path d="M191 46 L198 50 L191 54" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><rect x="200" y="33" width="70" height="34" rx="8" fill="var(--bg)" stroke="var(--border-light)"/><text x="235" y="55" text-anchor="middle" font-size="14" fill="var(--text)">vector</text>
<path d="M270 50 C300 50 292 87 326 87" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><path d="M319 83 L326 87 L319 91" fill="none" stroke="var(--cyan)" stroke-width="1.5"/>
<text x="4" y="130" font-size="12" fill="var(--text-muted)">saved item</text><text x="4" y="149" font-size="14" fill="var(--text)">consistency is the key</text>
<path d="M172 140 H198" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><path d="M191 136 L198 140 L191 144" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><rect x="200" y="123" width="70" height="34" rx="8" fill="var(--bg)" stroke="var(--border-light)"/><text x="235" y="145" text-anchor="middle" font-size="14" fill="var(--text)">vector</text>
<path d="M270 140 C300 140 292 103 326 103" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><path d="M319 99 L326 103 L319 107" fill="none" stroke="var(--cyan)" stroke-width="1.5"/>
<rect x="328" y="73" width="106" height="44" rx="8" fill="var(--bg)" stroke="var(--border-light)"/><text x="381" y="100" text-anchor="middle" font-size="14" fill="var(--text)">dot product</text>
<path d="M434 95 H464" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><path d="M457 91 L464 95 L457 99" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><text x="472" y="101" font-size="18" font-weight="600" fill="var(--text)">0.86</text></svg>
</div>

While making a vector, the model does look at how the words relate, but only within that one text (this is called self-attention). The saves are even done in advance, before there's any query. So the words of a save never meet the words of the query.

## What a reranker does differently

A reranker is a cross-encoder. It takes the query and a save as one input, so every word of the query can look at every word of the save. Here it is with "Transformers for beginners", whose description mentions the paper:

<div style="border:1px solid var(--border); border-radius:12px; background:var(--surface); padding:0.75rem 1rem; margin:1.75rem 0;">
<svg viewBox="0 0 520 364" role="img" aria-label="Curved lines from the words of the save to the words of the query. The thickest lines join the same words: attention, is, all, you, need." style="display:block; width:100%; height:auto; font-family:var(--font-sans);">
<text x="154" y="24" text-anchor="end" font-size="13" fill="var(--text-muted)">saved item</text><text x="370" y="24" font-size="13" fill="var(--text-muted)">query</text>
<path d="M168 300 C262 300 262 232 356 232" fill="none" stroke="var(--cyan)" stroke-width="0.8" stroke-opacity="0.17"/>
<path d="M168 300 C262 300 262 198 356 198" fill="none" stroke="var(--cyan)" stroke-width="0.8" stroke-opacity="0.17"/>
<path d="M168 300 C262 300 262 164 356 164" fill="none" stroke="var(--cyan)" stroke-width="0.8" stroke-opacity="0.18"/>
<path d="M168 96 C262 96 262 198 356 198" fill="none" stroke="var(--cyan)" stroke-width="0.9" stroke-opacity="0.19"/>
<path d="M168 300 C262 300 262 266 356 266" fill="none" stroke="var(--cyan)" stroke-width="0.9" stroke-opacity="0.19"/>
<path d="M168 300 C262 300 262 130 356 130" fill="none" stroke="var(--cyan)" stroke-width="0.9" stroke-opacity="0.20"/>
<path d="M168 334 C262 334 262 198 356 198" fill="none" stroke="var(--cyan)" stroke-width="0.9" stroke-opacity="0.20"/>
<path d="M168 96 C262 96 262 164 356 164" fill="none" stroke="var(--cyan)" stroke-width="0.9" stroke-opacity="0.20"/>
<path d="M168 96 C262 96 262 232 356 232" fill="none" stroke="var(--cyan)" stroke-width="0.9" stroke-opacity="0.21"/>
<path d="M168 96 C262 96 262 266 356 266" fill="none" stroke="var(--cyan)" stroke-width="1.0" stroke-opacity="0.21"/>
<path d="M168 334 C262 334 262 164 356 164" fill="none" stroke="var(--cyan)" stroke-width="1.0" stroke-opacity="0.21"/>
<path d="M168 334 C262 334 262 266 356 266" fill="none" stroke="var(--cyan)" stroke-width="1.0" stroke-opacity="0.22"/>
<path d="M168 334 C262 334 262 232 356 232" fill="none" stroke="var(--cyan)" stroke-width="1.1" stroke-opacity="0.23"/>
<path d="M168 96 C262 96 262 130 356 130" fill="none" stroke="var(--cyan)" stroke-width="1.1" stroke-opacity="0.23"/>
<path d="M168 334 C262 334 262 130 356 130" fill="none" stroke="var(--cyan)" stroke-width="1.1" stroke-opacity="0.23"/>
<path d="M168 232 C262 232 262 164 356 164" fill="none" stroke="var(--cyan)" stroke-width="1.1" stroke-opacity="0.24"/>
<path d="M168 164 C262 164 262 232 356 232" fill="none" stroke="var(--cyan)" stroke-width="1.1" stroke-opacity="0.24"/>
<path d="M168 232 C262 232 262 198 356 198" fill="none" stroke="var(--cyan)" stroke-width="1.2" stroke-opacity="0.25"/>
<path d="M168 232 C262 232 262 266 356 266" fill="none" stroke="var(--cyan)" stroke-width="1.3" stroke-opacity="0.27"/>
<path d="M168 232 C262 232 262 130 356 130" fill="none" stroke="var(--cyan)" stroke-width="1.3" stroke-opacity="0.28"/>
<path d="M168 164 C262 164 262 198 356 198" fill="none" stroke="var(--cyan)" stroke-width="1.3" stroke-opacity="0.28"/>
<path d="M168 164 C262 164 262 266 356 266" fill="none" stroke="var(--cyan)" stroke-width="1.3" stroke-opacity="0.28"/>
<path d="M168 164 C262 164 262 130 356 130" fill="none" stroke="var(--cyan)" stroke-width="1.4" stroke-opacity="0.29"/>
<path d="M168 62 C262 62 262 164 356 164" fill="none" stroke="var(--cyan)" stroke-width="1.5" stroke-opacity="0.31"/>
<path d="M168 62 C262 62 262 198 356 198" fill="none" stroke="var(--cyan)" stroke-width="1.5" stroke-opacity="0.32"/>
<path d="M168 130 C262 130 262 198 356 198" fill="none" stroke="var(--cyan)" stroke-width="1.5" stroke-opacity="0.32"/>
<path d="M168 266 C262 266 262 164 356 164" fill="none" stroke="var(--cyan)" stroke-width="1.6" stroke-opacity="0.33"/>
<path d="M168 130 C262 130 262 164 356 164" fill="none" stroke="var(--cyan)" stroke-width="1.6" stroke-opacity="0.33"/>
<path d="M168 62 C262 62 262 266 356 266" fill="none" stroke="var(--cyan)" stroke-width="1.6" stroke-opacity="0.33"/>
<path d="M168 266 C262 266 262 198 356 198" fill="none" stroke="var(--cyan)" stroke-width="1.7" stroke-opacity="0.35"/>
<path d="M168 266 C262 266 262 232 356 232" fill="none" stroke="var(--cyan)" stroke-width="1.7" stroke-opacity="0.35"/>
<path d="M168 198 C262 198 262 232 356 232" fill="none" stroke="var(--cyan)" stroke-width="1.7" stroke-opacity="0.36"/>
<path d="M168 130 C262 130 262 232 356 232" fill="none" stroke="var(--cyan)" stroke-width="1.8" stroke-opacity="0.37"/>
<path d="M168 198 C262 198 262 130 356 130" fill="none" stroke="var(--cyan)" stroke-width="1.8" stroke-opacity="0.37"/>
<path d="M168 198 C262 198 262 164 356 164" fill="none" stroke="var(--cyan)" stroke-width="1.8" stroke-opacity="0.38"/>
<path d="M168 266 C262 266 262 130 356 130" fill="none" stroke="var(--cyan)" stroke-width="1.8" stroke-opacity="0.38"/>
<path d="M168 62 C262 62 262 130 356 130" fill="none" stroke="var(--cyan)" stroke-width="1.9" stroke-opacity="0.38"/>
<path d="M168 130 C262 130 262 266 356 266" fill="none" stroke="var(--cyan)" stroke-width="1.9" stroke-opacity="0.40"/>
<path d="M168 198 C262 198 262 266 356 266" fill="none" stroke="var(--cyan)" stroke-width="1.9" stroke-opacity="0.40"/>
<path d="M168 62 C262 62 262 232 356 232" fill="none" stroke="var(--cyan)" stroke-width="2.0" stroke-opacity="0.42"/>
<path d="M168 164 C262 164 262 164 356 164" fill="none" stroke="var(--cyan)" stroke-width="3.1" stroke-opacity="0.64"/>
<path d="M168 266 C262 266 262 266 356 266" fill="none" stroke="var(--cyan)" stroke-width="3.6" stroke-opacity="0.73"/>
<path d="M168 232 C262 232 262 232 356 232" fill="none" stroke="var(--cyan)" stroke-width="4.0" stroke-opacity="0.79"/>
<path d="M168 198 C262 198 262 198 356 198" fill="none" stroke="var(--cyan)" stroke-width="4.3" stroke-opacity="0.85"/>
<path d="M168 130 C262 130 262 130 356 130" fill="none" stroke="var(--cyan)" stroke-width="4.5" stroke-opacity="0.90"/>
<text x="154" y="67" text-anchor="end" font-size="16" fill="var(--text-muted)">Transformers</text>
<text x="154" y="101" text-anchor="end" font-size="16" fill="var(--text-muted)">paper</text>
<text x="154" y="135" text-anchor="end" font-size="16" fill="var(--text)">Attention</text>
<text x="154" y="169" text-anchor="end" font-size="16" fill="var(--text)">is</text>
<text x="154" y="203" text-anchor="end" font-size="16" fill="var(--text)">All</text>
<text x="154" y="237" text-anchor="end" font-size="16" fill="var(--text)">You</text>
<text x="154" y="271" text-anchor="end" font-size="16" fill="var(--text)">Need</text>
<text x="154" y="305" text-anchor="end" font-size="16" fill="var(--text-muted)">by</text>
<text x="154" y="339" text-anchor="end" font-size="16" fill="var(--text-muted)">Google</text>
<text x="370" y="135" font-size="16" fill="var(--text)">attention</text>
<text x="370" y="169" font-size="16" fill="var(--text)">is</text>
<text x="370" y="203" font-size="16" fill="var(--text)">all</text>
<text x="370" y="237" font-size="16" fill="var(--text)">you</text>
<text x="370" y="271" font-size="16" fill="var(--text)">need</text>
</svg>
</div>

<p style="margin-top: -1.25rem; font-size: 0.8em; line-height: 1.5; color: var(--text-muted);">A thicker line means more attention. These are MiniLM's real numbers, averaged over its 6 layers, for some of the words.</p>

Each word of the query found its match in the save, and at the end the model gives one score for the pair. This video got 3.9, while "consistency is the key" got -11.4.

The catch is speed. e5's vectors for the saves are ready before you search, but a reranker can't start until you type something, since the query is half of its input. I tried running it on all 2,567 saves, and one search took about 18 seconds on my Mac 😵‍💫. So we rerank only the top 50 from e5, which takes less than a second.

I used ms-marco-MiniLM, since it's small, only 23 MB. After it sorted those 50 again:

<div style="font-family:var(--font-sans); border:1px solid var(--border); border-radius:12px; background:var(--surface); overflow:hidden; margin:1.75rem 0;">
<div style="padding:0.8rem 1rem; color:var(--text-secondary); font-size:0.95rem; border-bottom:1px solid var(--border);">🔍 attention is all you need</div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; "><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">1</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#0a66c2; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:1.5rem;">in</span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">A post about the paper “Masked Attention is All You Need for Graphs”</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">LinkedIn post · <span style="color:#22c55e;">↑ was 22</span></span></span><span style="flex:none; color:#22c55e; font-size:1.1rem;" aria-label="related">✓</span></div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; border-top:1px solid var(--border);"><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">2</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#000 url('https://i.ytimg.com/vi/_UVfwBqcnbM/mqdefault.jpg') center/cover;"></span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">Transformers for beginners</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">YouTube video · 19:59 · <span style="color:#22c55e;">↑ was 35</span></span></span><span style="flex:none; color:#22c55e; font-size:1.1rem;" aria-label="related">✓</span></div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; border-top:1px solid var(--border);"><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">3</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#000 url('https://i.ytimg.com/vi/yj-wSRJwrrc/mqdefault.jpg') center/cover;"></span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">Pydantic is all you need: Jason Liu</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">YouTube video · 17:55 · <span style="color:#22c55e;">↑ was 41</span></span></span><span style="flex:none; color:#ef4444; font-size:1.1rem;" aria-label="not related">✗</span></div>
<div style="padding:0.2rem 1rem; text-align:center; color:var(--text-muted); border-top:1px solid var(--border);">⋯</div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; border-top:1px solid var(--border);"><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">37</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#000 url('https://i.ytimg.com/vi/88FKKABmrf8/mqdefault.jpg') center/cover;"></span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">consistency is the key 💯</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">YouTube video · 0:39 · <span style="color:#ef4444;">↓ was 1</span></span></span><span style="flex:none; color:#ef4444; font-size:1.1rem;" aria-label="not related">✗</span></div>
</div>

## Does it help on every query?

That might have worked for just that one search though 🤔. So to make sure the reranker helps across all kinds of queries, I tested it on many more.

### Step 1: Prepare the queries

First, I used an LLM to prepare the queries. I gave a Claude agent this prompt (short version):

```text
Pick 25 random LinkedIn posts and read them.
For each post, write two queries:
- topic:   what the post is mainly about
- detail:  one small thing inside it, like
           a tool, a repo or a link

Write them like someone who saved the post
weeks ago: 2 to 6 words, from vague memory,
without copying the post's words.

Next to each query, add a hint saying what
kind of save counts as good.
```

Here's what it wrote for one post:

<div style="border:1px solid var(--border); border-radius:12px; background:var(--surface); padding:0.75rem 1rem; margin:1.75rem 0;">
<svg viewBox="0 0 520 158" role="img" aria-label="A LinkedIn post about Karpathy's GPT-2 lecture goes to a writer agent, which writes two queries, one for the main topic and one for a small detail." style="display:block; width:100%; height:auto; font-family:var(--font-sans);">
<rect x="4" y="49" width="148" height="60" rx="8" fill="var(--bg)" stroke="var(--border-light)"/><text x="78" y="67.5" text-anchor="middle" font-size="11" fill="var(--text-muted)">LinkedIn post</text><text x="78" y="83.5" text-anchor="middle" font-size="12.5" fill="var(--text)">Karpathy's lecture on</text><text x="78" y="99.5" text-anchor="middle" font-size="12.5" fill="var(--text)">reproducing GPT-2</text>
<path d="M152 79 C171 79 171 79 190 79" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><path d="M183 75 L190 79 L183 83" fill="none" stroke="var(--cyan)" stroke-width="1.5"/>
<rect x="192" y="59" width="98" height="40" rx="8" fill="var(--bg)" stroke="var(--border-light)"/><text x="241" y="83.5" text-anchor="middle" font-size="12.5" fill="var(--text)">writer agent</text>
<path d="M290 74 C309 74 309 38 328 38" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><path d="M321 34 L328 38 L321 42" fill="none" stroke="var(--cyan)" stroke-width="1.5"/>
<path d="M290 84 C309 84 309 120 328 120" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><path d="M321 116 L328 120 L321 124" fill="none" stroke="var(--cyan)" stroke-width="1.5"/>
<rect x="330" y="8" width="186" height="60" rx="8" fill="var(--bg)" stroke="var(--border-light)"/><text x="423" y="26.5" text-anchor="middle" font-size="11" fill="var(--text-muted)">main topic</text><text x="423" y="42.5" text-anchor="middle" font-size="12.5" fill="var(--text)">rebuild small gpt model</text><text x="423" y="58.5" text-anchor="middle" font-size="12.5" fill="var(--text)">video lecture</text>
<rect x="330" y="90" width="186" height="60" rx="8" fill="var(--bg)" stroke="var(--border-light)"/><text x="423" y="108.5" text-anchor="middle" font-size="11" fill="var(--text-muted)">small detail</text><text x="423" y="124.5" text-anchor="middle" font-size="12.5" fill="var(--text)">repo with step by step</text><text x="423" y="140.5" text-anchor="middle" font-size="12.5" fill="var(--text)">commit history</text>
</svg>
</div>

It did the same for all 25 posts, so I had 50 queries.

### Step 2: e5 finds the top 50

Altogether I had 80 queries (50 from LinkedIn, 30 broad ones mostly from YouTube), and I passed them through e5 to get the top 50 saves for each.

### Step 3: Claude judges them blind

Then another Claude agent judged which of the 50 are good. It's not the one that wrote the LinkedIn queries, since that one already knows its own post and could favour it. This is what the judge sees:

<div style="border:1px solid var(--border); border-radius:12px; background:var(--surface); padding:0.75rem 1rem; margin:1.75rem 0;">
<svg viewBox="0 0 520 196" role="img" aria-label="Claude gets the query with its hint and the 50 saves shuffled, and marks each one good or not good. Which post the query came from and e5's order and scores are hidden from it." style="display:block; width:100%; height:auto; font-family:var(--font-sans);">
<rect x="4" y="10" width="160" height="38" rx="8" fill="var(--bg)" stroke="var(--border-light)"/><text x="84" y="33.5" text-anchor="middle" font-size="12.5" fill="var(--text)">query + hint</text>
<rect x="4" y="66" width="160" height="38" rx="8" fill="var(--bg)" stroke="var(--border-light)"/><text x="84" y="89.5" text-anchor="middle" font-size="12.5" fill="var(--text)">50 saves, shuffled</text>
<path d="M164 29 C191 29 191 52 218 52" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><path d="M211 48 L218 52 L211 56" fill="none" stroke="var(--cyan)" stroke-width="1.5"/>
<path d="M164 85 C191 85 191 62 218 62" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><path d="M211 58 L218 62 L211 66" fill="none" stroke="var(--cyan)" stroke-width="1.5"/>
<rect x="220" y="37" width="96" height="40" rx="8" fill="var(--bg)" stroke="var(--border-light)"/><text x="268" y="61.5" text-anchor="middle" font-size="12.5" fill="var(--text)">Claude</text>
<path d="M316 57 C343 57 343 57 370 57" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><path d="M363 53 L370 57 L363 61" fill="none" stroke="var(--cyan)" stroke-width="1.5"/>
<rect x="372" y="37" width="144" height="40" rx="8" fill="var(--bg)" stroke="var(--border-light)"/><text x="444" y="61.5" text-anchor="middle" font-size="12.5" fill="var(--text)">✓ good or ✗ not good</text>
<text x="4" y="138" font-size="11" fill="var(--text-muted)">hidden from Claude</text>
<rect x="4" y="148" width="190" height="36" rx="8" fill="none" stroke="var(--border-light)" stroke-dasharray="4 4"/><text x="99" y="170.5" text-anchor="middle" font-size="12.5" fill="var(--text-muted)">which post it came from</text>
<rect x="208" y="148" width="170" height="36" rx="8" fill="none" stroke="var(--border-light)" stroke-dasharray="4 4"/><text x="293" y="170.5" text-anchor="middle" font-size="12.5" fill="var(--text-muted)">e5's order and scores</text>
</svg>
</div>

Here's how it went for "rag retrieval stuff":

<div style="font-family:var(--font-sans); border:1px solid var(--border); border-radius:12px; background:var(--surface); overflow:hidden; margin:1.75rem 0;">
<div style="padding:0.8rem 1rem; color:var(--text-secondary); font-size:0.95rem; border-bottom:1px solid var(--border);">🔍 rag retrieval stuff</div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; "><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">1</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#000 url('https://i.ytimg.com/vi/CbAQUqnrDcA/mqdefault.jpg') center/cover;"></span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">What is Retrieval Augmented Generation (RAG)?</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">YouTube video · 0:36</span></span><span style="flex:none; color:#22c55e; font-size:0.85rem;">✓ good</span></div>
<div style="padding:0.2rem 1rem; text-align:center; color:var(--text-muted); border-top:1px solid var(--border);">⋯</div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; border-top:1px solid var(--border);"><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">7</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#0a66c2; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:1.5rem;">in</span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">A post on RAG vs. fine-tuning</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">LinkedIn post</span></span><span style="flex:none; color:#22c55e; font-size:0.85rem;">✓ good</span></div>
<div style="padding:0.2rem 1rem; text-align:center; color:var(--text-muted); border-top:1px solid var(--border);">⋯</div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; border-top:1px solid var(--border);"><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">20</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#000 url('https://i.ytimg.com/vi/88FKKABmrf8/mqdefault.jpg') center/cover;"></span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">consistency is the key 💯</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">YouTube video · 0:39</span></span><span style="flex:none; color:#ef4444; font-size:0.85rem;">✗ not good</span></div>
<div style="padding:0.2rem 1rem; text-align:center; color:var(--text-muted); border-top:1px solid var(--border);">⋯</div>
<div style="display:flex; align-items:center; gap:0.9rem; padding:0.7rem 1rem; border-top:1px solid var(--border);"><span style="flex:none; width:1.4rem; text-align:right; color:var(--text-muted); font-size:0.85rem;">43</span><span style="flex:none; width:96px; height:54px; border-radius:6px; background:#000 url('https://i.ytimg.com/vi/JEBDfGqrAUA/mqdefault.jpg') center/cover;"></span><span style="flex:1; min-width:0; line-height:1.35;"><span style="display:block; color:var(--text); font-size:0.95rem;">Vector Search RAG Tutorial</span><span style="display:block; color:var(--text-muted); font-size:0.8rem; margin-top:0.2rem;">YouTube video · 1:11:47</span></span><span style="flex:none; color:#22c55e; font-size:0.85rem;">✓ good</span></div>
</div>

For this query, 17 of the 50 were good.

But can we trust the judge? 🤔 To check, I marked the results of one query myself, without seeing Claude's marks, and then compared. We agreed about 95% of the time.

### Step 4: Run the reranker and compare

Now I ran the reranker on e5's top 50, and it sorted them again.

To compare the two, I used recall: out of all the good saves, how many made it into the batch? The batch matters because later I want to send these results to Claude through MCP, and I can only send 10 LinkedIn posts at a time. Here's one of the LinkedIn queries:

```text
query: rebuild small gpt model video lecture

e5's top 50                   50 saves
the judge found               5 good

in the first 10:
e5               2 of 5   =   40%
e5 + reranker    5 of 5   =  100%
```

With e5 alone, 3 of the 5 good posts would be missing from the first batch.

### Step 5: Do it for every query

I did the same for every query, and here's what I observed. Each column is one LinkedIn query with 3 or more good posts, and the closer a dot is to the ring, the better:

<div style="--surface:#0a0a0a; --border:#2a2a2a; --border-light:#3a3a3a; --text:#fff; --text-secondary:#ccc; --text-muted:#858585; --cyan:#22b8cf; border:1px solid var(--border); border-radius:12px; background:var(--surface); padding:1rem; font-family:var(--font-sans); width:min(720px, calc(100vw - 40px)); position:relative; left:50%; transform:translateX(-50%); margin:1.75rem 0; box-sizing:border-box;">
<div style="color:var(--text); font-weight:600; font-size:1.05rem; line-height:1.35;">How many of the good posts are in the top 10?</div>
<div style="display:flex; flex-wrap:wrap; gap:0.3rem 1.4rem; margin:0.5rem 0 0.8rem; font-size:0.85rem; color:var(--text-secondary);"><span><i style="display:inline-block; margin-right:0.5rem; box-sizing:border-box; display:inline-block; width:12px; height:12px; border-radius:50%; vertical-align:-1px; border:2px solid var(--text);"></i>all good posts</span><span><i style="display:inline-block; margin-right:0.5rem; box-sizing:border-box; display:inline-block; width:12px; height:12px; border-radius:50%; vertical-align:-1px; background:var(--text-muted);"></i>e5's top 10</span><span><i style="display:inline-block; margin-right:0.5rem; box-sizing:border-box; display:inline-block; width:12px; height:12px; border-radius:50%; vertical-align:-1px; background:var(--cyan);"></i>e5 + reranker's top 10</span></div>
<div style="overflow-x:auto;"><svg viewBox="0 0 688 268" role="img" aria-label="freshman resume that got internships: 7 good, e5 2, with reranker 1. github repos to learn ai agents: 6 good, e5 5, with reranker 5. rebuild small gpt model video lecture: 5 good, e5 2, with reranker 5. us ai engineer openings list: 4 good, e5 4, with reranker 4. low level design course: 4 good, e5 3, with reranker 3. remote ai job kaise milega: 3 good, e5 1, with reranker 3. reply under posts instead of applying: 3 good, e5 0, with reranker 2. sliding window dsa practice day: 3 good, e5 3, with reranker 3. sql revision pdf before interview: 3 good, e5 3, with reranker 3. internship hunt burnout mental health: 3 good, e5 1, with reranker 1. freshers ke liye company job links: 3 good, e5 1, with reranker 1." style="display:block; width:100%; min-width:620px; height:auto; font-family:var(--font-sans);">
<line x1="38" x2="688" y1="200" y2="200" stroke="var(--border)"/><text x="30" y="204" text-anchor="end" font-size="11" fill="var(--text-muted)">0</text><line x1="38" x2="688" y1="152.5" y2="152.5" stroke="var(--border)"/><text x="30" y="156.5" text-anchor="end" font-size="11" fill="var(--text-muted)">2</text><line x1="38" x2="688" y1="105" y2="105" stroke="var(--border)"/><text x="30" y="109" text-anchor="end" font-size="11" fill="var(--text-muted)">4</text><line x1="38" x2="688" y1="57.5" y2="57.5" stroke="var(--border)"/><text x="30" y="61.5" text-anchor="end" font-size="11" fill="var(--text-muted)">6</text><line x1="38" x2="688" y1="10" y2="10" stroke="var(--border)"/><text x="30" y="14" text-anchor="end" font-size="11" fill="var(--text-muted)">8</text>
<line x1="67.5" x2="67.5" y1="200" y2="33.75" stroke="var(--border-light)" stroke-width="1.5"/><circle cx="55" cy="152.5" r="5" fill="var(--text-muted)"/><circle cx="80" cy="176.25" r="5" fill="var(--cyan)"/><circle cx="67.5" cy="33.75" r="5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.7"/><text x="67.5" y="218" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">freshman</text><text x="67.5" y="230" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">resume that</text><text x="67.5" y="242" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">got</text><text x="67.5" y="254" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">internships</text>
<line x1="126.5" x2="126.5" y1="200" y2="57.5" stroke="var(--border-light)" stroke-width="1.5"/><circle cx="114" cy="81.25" r="5" fill="var(--text-muted)"/><circle cx="139" cy="81.25" r="5" fill="var(--cyan)"/><circle cx="126.5" cy="57.5" r="5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.7"/><text x="126.5" y="218" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">github</text><text x="126.5" y="230" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">repos to</text><text x="126.5" y="242" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">learn ai</text><text x="126.5" y="254" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">agents</text>
<line x1="185.5" x2="185.5" y1="200" y2="81.25" stroke="var(--border-light)" stroke-width="1.5"/><circle cx="173" cy="152.5" r="5" fill="var(--text-muted)"/><circle cx="198" cy="81.25" r="5" fill="var(--cyan)"/><circle cx="185.5" cy="81.25" r="5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.7"/><text x="185.5" y="218" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">rebuild</text><text x="185.5" y="230" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">small gpt</text><text x="185.5" y="242" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">model video</text><text x="185.5" y="254" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">lecture</text>
<line x1="244.5" x2="244.5" y1="200" y2="105" stroke="var(--border-light)" stroke-width="1.5"/><circle cx="232" cy="105" r="5" fill="var(--text-muted)"/><circle cx="257" cy="105" r="5" fill="var(--cyan)"/><circle cx="244.5" cy="105" r="5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.7"/><text x="244.5" y="218" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">us ai</text><text x="244.5" y="230" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">engineer</text><text x="244.5" y="242" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">openings</text><text x="244.5" y="254" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">list</text>
<line x1="303.5" x2="303.5" y1="200" y2="105" stroke="var(--border-light)" stroke-width="1.5"/><circle cx="291" cy="128.75" r="5" fill="var(--text-muted)"/><circle cx="316" cy="128.75" r="5" fill="var(--cyan)"/><circle cx="303.5" cy="105" r="5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.7"/><text x="303.5" y="218" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">low level</text><text x="303.5" y="230" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">design</text><text x="303.5" y="242" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">course</text>
<line x1="362.5" x2="362.5" y1="200" y2="128.75" stroke="var(--border-light)" stroke-width="1.5"/><circle cx="350" cy="176.25" r="5" fill="var(--text-muted)"/><circle cx="375" cy="128.75" r="5" fill="var(--cyan)"/><circle cx="362.5" cy="128.75" r="5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.7"/><text x="362.5" y="218" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">remote ai</text><text x="362.5" y="230" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">job kaise</text><text x="362.5" y="242" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">milega</text>
<line x1="421.5" x2="421.5" y1="200" y2="128.75" stroke="var(--border-light)" stroke-width="1.5"/><circle cx="409" cy="200" r="5" fill="var(--text-muted)"/><circle cx="434" cy="152.5" r="5" fill="var(--cyan)"/><circle cx="421.5" cy="128.75" r="5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.7"/><text x="421.5" y="218" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">reply under</text><text x="421.5" y="230" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">posts</text><text x="421.5" y="242" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">instead of</text><text x="421.5" y="254" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">applying</text>
<line x1="480.5" x2="480.5" y1="200" y2="128.75" stroke="var(--border-light)" stroke-width="1.5"/><circle cx="468" cy="128.75" r="5" fill="var(--text-muted)"/><circle cx="493" cy="128.75" r="5" fill="var(--cyan)"/><circle cx="480.5" cy="128.75" r="5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.7"/><text x="480.5" y="218" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">sliding</text><text x="480.5" y="230" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">window dsa</text><text x="480.5" y="242" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">practice</text><text x="480.5" y="254" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">day</text>
<line x1="539.5" x2="539.5" y1="200" y2="128.75" stroke="var(--border-light)" stroke-width="1.5"/><circle cx="527" cy="128.75" r="5" fill="var(--text-muted)"/><circle cx="552" cy="128.75" r="5" fill="var(--cyan)"/><circle cx="539.5" cy="128.75" r="5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.7"/><text x="539.5" y="218" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">sql</text><text x="539.5" y="230" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">revision</text><text x="539.5" y="242" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">pdf before</text><text x="539.5" y="254" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">interview</text>
<line x1="598.5" x2="598.5" y1="200" y2="128.75" stroke="var(--border-light)" stroke-width="1.5"/><circle cx="586" cy="176.25" r="5" fill="var(--text-muted)"/><circle cx="611" cy="176.25" r="5" fill="var(--cyan)"/><circle cx="598.5" cy="128.75" r="5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.7"/><text x="598.5" y="218" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">internship</text><text x="598.5" y="230" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">hunt</text><text x="598.5" y="242" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">burnout</text><text x="598.5" y="254" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">mental</text><text x="598.5" y="266" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">health</text>
<line x1="657.5" x2="657.5" y1="200" y2="128.75" stroke="var(--border-light)" stroke-width="1.5"/><circle cx="645" cy="176.25" r="5" fill="var(--text-muted)"/><circle cx="670" cy="176.25" r="5" fill="var(--cyan)"/><circle cx="657.5" cy="128.75" r="5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.7"/><text x="657.5" y="218" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">freshers ke</text><text x="657.5" y="230" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">liye</text><text x="657.5" y="242" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">company job</text><text x="657.5" y="254" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">links</text><text transform="translate(10 105) rotate(-90)" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Number of good posts</text>
</svg></div>
<div style="border-top:1px solid var(--border); margin-top:0.6rem; padding-top:0.8rem; color:var(--text-secondary); font-size:0.95rem;"><div style="color:var(--text);">Which had better recall in the top 10? (all 75 queries)</div><div style="display:flex; flex-wrap:wrap; gap:0.2rem 1.8rem; align-items:baseline;"><span><strong style="font-size:1.5rem; color:var(--text); margin-right:0.35rem;">27</strong>e5 + reranker</span><span><strong style="font-size:1.5rem; color:var(--text); margin-right:0.35rem;">5</strong>e5</span><span><strong style="font-size:1.5rem; color:var(--text); margin-right:0.35rem;">43</strong>same recall</span></div></div>
</div>

<p style="margin-top: -0.75rem; font-size: 0.85em; line-height: 1.6; color: var(--text-secondary);">Recall means: out of all the good saves, how many came in the top 10? Say Claude marked 6 saves as good for a query. If all 6 come inside the top 10, then recall is 100%. If only 3 come, it's 50%.</p>

So 27 times, the reranker gave us more relevant results inside the top 10, whereas only 5 times it fell behind. So it was a good decision to keep the reranker, given its size (23 MB).

### So why recall@10, and not recall@20?

This is the average over all 48 LinkedIn queries, for every batch size from 1 to 20:

<div style="--surface:#0a0a0a; --border:#2a2a2a; --border-light:#3a3a3a; --text:#fff; --text-secondary:#ccc; --text-muted:#858585; --cyan:#22b8cf; border:1px solid var(--border); border-radius:12px; background:var(--surface); padding:1rem; font-family:var(--font-sans); margin:1.75rem 0;">
<div style="color:var(--text); font-weight:600; font-size:1.05rem; line-height:1.35;">After 10 posts, the reranker's line is almost flat</div>
<div style="display:flex; flex-wrap:wrap; gap:0.3rem 1.4rem; margin:0.5rem 0 0.8rem; font-size:0.85rem; color:var(--text-secondary);"><span><i style="display:inline-block; margin-right:0.5rem; box-sizing:border-box; display:inline-block; width:18px; height:3px; border-radius:2px; vertical-align:middle; background:var(--cyan);"></i>e5 + reranker</span><span><i style="display:inline-block; margin-right:0.5rem; box-sizing:border-box; display:inline-block; width:18px; height:3px; border-radius:2px; vertical-align:middle; background:var(--text-muted);"></i>e5</span></div>
<svg viewBox="0 0 512 298" role="img" aria-label="Average recall over 48 LinkedIn queries. At 10 results e5 has 81 percent and e5 with the reranker 92. At 20, 91 and 95." style="display:block; width:100%; height:auto; font-family:var(--font-sans);">
<line x1="62" x2="502" y1="244" y2="244" stroke="var(--border)"/><text x="53" y="248" text-anchor="end" font-size="13" fill="var(--text-muted)">0%</text><line x1="62" x2="502" y1="186.5" y2="186.5" stroke="var(--border)"/><text x="53" y="190.5" text-anchor="end" font-size="13" fill="var(--text-muted)">25%</text><line x1="62" x2="502" y1="129" y2="129" stroke="var(--border)"/><text x="53" y="133" text-anchor="end" font-size="13" fill="var(--text-muted)">50%</text><line x1="62" x2="502" y1="71.5" y2="71.5" stroke="var(--border)"/><text x="53" y="75.5" text-anchor="end" font-size="13" fill="var(--text-muted)">75%</text><line x1="62" x2="502" y1="14" y2="14" stroke="var(--border)"/><text x="53" y="18" text-anchor="end" font-size="13" fill="var(--text-muted)">100%</text><text x="62" y="265" text-anchor="middle" font-size="13" fill="var(--text-muted)">1</text><text x="154.6315789473684" y="265" text-anchor="middle" font-size="13" fill="var(--text-muted)">5</text><text x="270.42105263157896" y="265" text-anchor="middle" font-size="13" fill="var(--text-muted)">10</text><text x="386.2105263157895" y="265" text-anchor="middle" font-size="13" fill="var(--text-muted)">15</text><text x="502" y="265" text-anchor="middle" font-size="13" fill="var(--text-muted)">20</text><text x="282" y="290" text-anchor="middle" font-size="13.5" fill="var(--text-secondary)">Number of results taken from the top</text><text transform="translate(12 129) rotate(-90)" text-anchor="middle" font-size="13.5" fill="var(--text-secondary)">Good posts found (recall)</text>
<path d="M62.0 128.0L85.2 98.4L108.3 86.9L131.5 86.1L154.6 77.7L177.8 65.7L200.9 65.0L224.1 61.8L247.3 60.6L270.4 58.2L293.6 50.4L316.7 50.4L339.9 50.4L363.1 50.4L386.2 45.6L409.4 43.3L432.5 42.6L455.7 42.6L478.8 38.7L502.0 34.6" fill="none" stroke="var(--text-muted)" stroke-width="2.2" stroke-linejoin="round"/><path d="M62.0 113.0L85.2 79.3L108.3 64.9L131.5 55.2L154.6 51.8L177.8 50.9L200.9 46.9L224.1 38.5L247.3 36.1L270.4 32.9L293.6 32.9L316.7 32.9L339.9 29.7L363.1 29.7L386.2 29.7L409.4 29.0L432.5 28.3L455.7 27.6L478.8 26.9L502.0 26.3" fill="none" stroke="var(--cyan)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="270.42105263157896" cy="32.88144841269843" r="4.5" fill="var(--cyan)"/><circle cx="270.42105263157896" cy="58.23164682539681" r="4.5" fill="var(--text-muted)"/><text x="270.42105263157896" y="23.881448412698433" text-anchor="middle" font-size="14" font-weight="600" fill="var(--text)">92%</text><text x="270.42105263157896" y="78.23164682539681" text-anchor="middle" font-size="14" font-weight="600" fill="var(--text)">81%</text><circle cx="502" cy="26.26438492063494" r="4.5" fill="var(--cyan)"/><circle cx="502" cy="34.56994047619044" r="4.5" fill="var(--text-muted)"/><text x="507" y="17.26438492063494" text-anchor="end" font-size="14" font-weight="600" fill="var(--text)">95%</text><text x="507" y="54.56994047619044" text-anchor="end" font-size="14" font-weight="600" fill="var(--text)">91%</text>
</svg>
</div>

As you can see, if we increase the window to the top 20 posts, only a few more good ones get added (92% to 95%).

This matters because later I want to use this for RAG, where we send these results through MCP to an LLM like Claude, so it can read them, filter them more properly, pick the best ones and write an answer. For one query, it would look like this:

<div style="max-width:520px; box-sizing:border-box; border:1px solid #2a2a2a; border-radius:12px; background:#0a0a0a; padding:0.9rem; margin:1.75rem auto;">
<svg viewBox="0 0 520 202" role="img" aria-label="One query, rebuild small gpt model video lecture. e5 finds 50 posts, the reranker sorts them, and the top 10 go to Claude through MCP. Claude reads all 10, keeps the 5 good ones and answers with Karpathy’s lecture." style="display:block; width:100%; height:auto; font-family:var(--font-sans);">
<rect x="4" y="4" width="148" height="50" rx="9" fill="#e5e5e5" fill-opacity="0.1" stroke="#e5e5e5" stroke-opacity="0.65"/><text x="78.0" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#e5e5e5">query</text><text x="78.0" y="42" text-anchor="middle" font-size="13" fill="#d4d4d4">rebuild small gpt…</text>
<rect x="186" y="4" width="148" height="50" rx="9" fill="#60a5fa" fill-opacity="0.1" stroke="#60a5fa" stroke-opacity="0.65"/><text x="260.0" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#60a5fa">e5</text><text x="260.0" y="42" text-anchor="middle" font-size="13" fill="#d4d4d4">finds 50 posts</text>
<rect x="368" y="4" width="148" height="50" rx="9" fill="#22d3ee" fill-opacity="0.1" stroke="#22d3ee" stroke-opacity="0.65"/><text x="442.0" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#22d3ee">reranker</text><text x="442.0" y="42" text-anchor="middle" font-size="13" fill="#d4d4d4">sorts the 50</text>
<path d="M156 29 L182 29" fill="none" stroke="#8a8a8a" stroke-width="1.5"/><path d="M176 25 L182 29 L176 33" fill="none" stroke="#8a8a8a" stroke-width="1.5"/>
<path d="M338 29 L364 29" fill="none" stroke="#8a8a8a" stroke-width="1.5"/><path d="M358 25 L364 29 L358 33" fill="none" stroke="#8a8a8a" stroke-width="1.5"/>
<path d="M442 58 L442 82" fill="none" stroke="#8a8a8a" stroke-width="1.5"/><path d="M438 76 L442 82 L446 76" fill="none" stroke="#8a8a8a" stroke-width="1.5"/>
<text x="4" y="80" font-size="12.5" fill="#a3a3a3">top 10, sent through MCP</text>
<rect x="4" y="88" width="44" height="28" rx="7" fill="#4ade80" fill-opacity="0.16"/><text x="26" y="107" text-anchor="middle" font-size="14" fill="#4ade80" fill-opacity="1">✓</text>
<rect x="56" y="88" width="44" height="28" rx="7" fill="#4ade80" fill-opacity="0.16"/><text x="78" y="107" text-anchor="middle" font-size="14" fill="#4ade80" fill-opacity="1">✓</text>
<rect x="108" y="88" width="44" height="28" rx="7" fill="#f87171" fill-opacity="0.07"/><text x="130" y="107" text-anchor="middle" font-size="14" fill="#f87171" fill-opacity="0.75">✗</text>
<rect x="160" y="88" width="44" height="28" rx="7" fill="#4ade80" fill-opacity="0.16"/><text x="182" y="107" text-anchor="middle" font-size="14" fill="#4ade80" fill-opacity="1">✓</text>
<rect x="212" y="88" width="44" height="28" rx="7" fill="#4ade80" fill-opacity="0.16"/><text x="234" y="107" text-anchor="middle" font-size="14" fill="#4ade80" fill-opacity="1">✓</text>
<rect x="264" y="88" width="44" height="28" rx="7" fill="#4ade80" fill-opacity="0.16"/><text x="286" y="107" text-anchor="middle" font-size="14" fill="#4ade80" fill-opacity="1">✓</text>
<rect x="316" y="88" width="44" height="28" rx="7" fill="#f87171" fill-opacity="0.07"/><text x="338" y="107" text-anchor="middle" font-size="14" fill="#f87171" fill-opacity="0.75">✗</text>
<rect x="368" y="88" width="44" height="28" rx="7" fill="#f87171" fill-opacity="0.07"/><text x="390" y="107" text-anchor="middle" font-size="14" fill="#f87171" fill-opacity="0.75">✗</text>
<rect x="420" y="88" width="44" height="28" rx="7" fill="#f87171" fill-opacity="0.07"/><text x="442" y="107" text-anchor="middle" font-size="14" fill="#f87171" fill-opacity="0.75">✗</text>
<rect x="472" y="88" width="44" height="28" rx="7" fill="#f87171" fill-opacity="0.07"/><text x="494" y="107" text-anchor="middle" font-size="14" fill="#f87171" fill-opacity="0.75">✗</text>
<path d="M78 120 L78 144" fill="none" stroke="#8a8a8a" stroke-width="1.5"/><path d="M74 138 L78 144 L82 138" fill="none" stroke="#8a8a8a" stroke-width="1.5"/>
<rect x="4" y="148" width="148" height="50" rx="9" fill="#f0956c" fill-opacity="0.1" stroke="#f0956c" stroke-opacity="0.65"/><text x="78.0" y="168" text-anchor="middle" font-size="13" font-weight="600" fill="#f0956c">Claude</text><text x="78.0" y="186" text-anchor="middle" font-size="13" fill="#d4d4d4">reads all 10</text>
<rect x="186" y="148" width="148" height="50" rx="9" fill="#4ade80" fill-opacity="0.1" stroke="#4ade80" stroke-opacity="0.65"/><text x="260.0" y="168" text-anchor="middle" font-size="13" font-weight="600" fill="#4ade80">keeps</text><text x="260.0" y="186" text-anchor="middle" font-size="13" fill="#d4d4d4">the 5 good ones</text>
<rect x="368" y="148" width="148" height="50" rx="9" fill="#e5e5e5" fill-opacity="0.1" stroke="#e5e5e5" stroke-opacity="0.65"/><text x="442.0" y="168" text-anchor="middle" font-size="13" font-weight="600" fill="#e5e5e5">answer</text><text x="442.0" y="186" text-anchor="middle" font-size="13" fill="#d4d4d4">Karpathy’s lecture</text>
<path d="M156 173 L182 173" fill="none" stroke="#8a8a8a" stroke-width="1.5"/><path d="M176 169 L182 173 L176 177" fill="none" stroke="#8a8a8a" stroke-width="1.5"/>
<path d="M338 173 L364 173" fill="none" stroke="#8a8a8a" stroke-width="1.5"/><path d="M358 169 L364 173 L358 177" fill="none" stroke="#8a8a8a" stroke-width="1.5"/>
</svg>
</div>

The intuition is: send more posts, and there's more chance of finding the relevant ones, right? 🤔 For videos, yes, we can easily send 20 or 30, since each one is just a title and a description. But LinkedIn posts are long, and 20 of them would take up a lot of the context 😵‍💫.

So we have to be careful about how many we send, and whatever we send should contain a good share of relevant results. For LinkedIn, going to 20 only gives us a handful extra. But on the broad queries, which are mostly YouTube, it takes recall from 52% to 76%. So we stuck with the top 10 for LinkedIn and the top 20 for YouTube, and the MCP client will be able to adjust it based on what the user asks for.

## So, when should we use reranking?

Use it when the good results are spread towards the lower places, and you can only send a few of them. On the queries where the reranker helped, only 37% of the good results were in e5's top 10, and the rest were spread all the way down to 50.

Skip it when your first search already puts them on top. Where it made no difference, 71% were already in the top 10.

This was a small test on my own saves though, with Claude as the judge, so try it on your own data too 🙌.
