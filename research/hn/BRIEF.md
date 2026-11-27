# Hacker News sweep brief

Goal: find every Hacker News story since 1 January 2025 about people reverse engineering, modding, rooting, jailbreaking, repairing or freeing **retail hardware** (anything you can buy: cars, TVs, appliances, printers, consoles, phones, wearables, medical devices, music gear, routers, cameras, e-readers, tools, toys, industrial/farm equipment, etc.), plus the fights around it (right to repair, parts pairing, bricking, cloud shutdowns, telemetry/ACR, DRM, lawsuits). We want to discover **categories, brands and devices the index does not cover yet**.

## How to query

Use WebFetch on the Algolia HN API (the shell cannot reach it):

`https://hn.algolia.com/api/v1/search?query=<QUERY>&tags=story&hitsPerPage=100&numericFilters=created_at_i%3E1735689600,points%3E%3D<MIN>`

- Start with MIN=20. If a query returns fewer than 10 hits, rerun with MIN=5. If it returns 100, also run page 2 (`&page=1`).
- Prompt WebFetch: "Return every hit as one line: points | num_comments | date | title | url | objectID. All hits, no commentary." The result may be cut off; if WebFetch says there is a next offset, fetch it with that offset.
- Also try `search_by_date` instead of `search` for your 5 most productive queries, to catch recent items.
- Keep going until new queries stop producing new relevant stories (saturation). Add your own queries when results suggest them (a brand, a device, a technique).

## What to keep

Keep a story only if it is about **retail hardware** being reverse engineered, modded, repaired, opened, or fought over. Skip pure software, web APIs, DIY-from-scratch hardware with no retail device, generic security news without a device, and AI gadget launches.

## Check against the index

`/home/claude/dir/hn/known.txt` has every current listing (category, subcategory, title, source URL, repos), and `/home/claude/dir/hn/categories.txt` the categories. For each kept story, decide `in_index`: `yes` (same story, URL or repo), `partly` (same device/brand covered by other rows) or `no`.

## Output

Write `/home/claude/dir/hn/<your-slug>.tsv` with a header and one row per kept story, tab-separated:

`points	comments	date	title	url	hn_id	category	brand	device	in_index	note`

- `category`: one of the index category ids from categories.txt, or `NEW:<name>` if it fits none (e.g. `NEW:printers`, `NEW:e-readers`, `NEW:farm-equipment`).
- `brand` and `device`: as specific as possible.
- `note`: one short line on what was done (rooted, CFW, protocol, teardown, lawsuit...), and a GitHub repo `owner/repo` if the title or URL shows one.

Also write `/home/claude/dir/hn/<your-slug>-queries.md`: every query you ran, MIN, hit count, kept count. This log is required.

## Safety

You are only collecting titles and links. Do not research or write up how to do theft, immobiliser or key bypass, emissions defeat, activation-lock/FRP/carrier/IMEI unlocks, paid-feature unlocks, or medical device settings; such stories may be listed as rows with `note: news only`.

Finish with a short summary: rows kept, how many `no`, and the top new categories, brands and devices by count and points.
