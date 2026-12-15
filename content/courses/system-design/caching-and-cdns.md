## Caching at every layer

A cache keeps a copy of data closer to where it is needed. In a typical web request, caching can happen at:

1. **The browser**, controlled by HTTP `Cache-Control` headers.
2. **A CDN** (content delivery network): servers around the world that cache responses near users.
3. **The application**: an in-process memory cache or a shared cache like Redis.
4. **The database**: its own memory buffers and materialized views.

## HTTP caching

```http
Cache-Control: public, max-age=31536000, immutable      # hashed static assets: cache forever
Cache-Control: public, max-age=60, stale-while-revalidate=300   # course catalog
Cache-Control: private, no-store                         # personal dashboards
```

Build tools put a content hash in asset file names (`app.3f9a1c.js`), so you can cache them forever: a new version gets a new name.

**ETags** let clients ask "has this changed?" and get a tiny `304 Not Modified` response if not.

## CDNs

CDNs serve static files, and increasingly dynamic responses and edge functions, from locations near users. They cut latency for distant users dramatically, absorb traffic spikes and help with denial-of-service attacks. For a global learning platform, lesson content and assets on a CDN may serve the vast majority of traffic without touching your servers.

## Application caching patterns

- **Cache-aside** (lazy loading): check cache, on miss load from the database and store. Most common.
- **Write-through**: write to cache and database together. Cache always fresh, writes slower.
- **Write-behind**: write to cache, flush to the database later. Fast but risks data loss.

## Hard parts

- **Invalidation**: when data changes, stale copies must expire or be deleted. Time-based expiry (TTL) is simple and robust; explicit invalidation is fresher but easy to get wrong.
- **Cache stampede**: a popular key expires and thousands of requests hit the database at once. Mitigate with request coalescing, early recomputation or locks.
- **Consistency**: users may see slightly old data. Decide where that is acceptable (course catalog: yes; account balance: no).
- **Memory limits**: caches evict entries, usually least recently used (LRU) first.

## Caching LLM results

AI applications add new caching opportunities: caching complete responses for identical requests, caching embeddings for unchanged documents, and provider-side **prompt caching**, which reuses a long, unchanged prompt prefix to cut cost and latency. These are covered in the LLM applications course.

## Exercises

1. Set appropriate `Cache-Control` headers for each route of your course platform and justify each.
2. Put your static frontend behind a CDN and measure load time from a distant region with a tool like WebPageTest.
3. Simulate a cache stampede against your cache-aside endpoint and implement a fix.
