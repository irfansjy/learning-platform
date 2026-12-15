## Back-of-the-envelope estimates

Before designing for scale, estimate it. Suppose the learning platform has 1 million registered students, 10% active daily, each making about 50 requests per day:

- 100,000 daily users × 50 = 5 million requests/day
- 5,000,000 / 86,400 s ≈ **60 requests per second** on average
- Peak is often 5 to 10 times average: plan for **~500 requests per second**

A single well-written server with a good database handles that. Estimating stops you from building complex distributed systems you do not need.

Useful numbers to remember:

| Operation                                        | Rough latency |
| ------------------------------------------------ | ------------- |
| Memory read                                      | ~100 ns       |
| SSD random read                                  | ~100 µs       |
| Database query on an indexed table (same region) | ~1 to 5 ms    |
| Network round trip within a region               | ~1 ms         |
| Round trip across continents                     | ~150 ms       |
| LLM API call                                     | ~0.5 to 30 s  |

## Vertical vs horizontal scaling

- **Vertical**: a bigger machine. Simple, no code changes, but has limits and a single point of failure.
- **Horizontal**: more machines behind a **load balancer**. Nearly unlimited, but requires **stateless** application servers: no sessions or files stored in local memory or disk.

Application servers are easy to scale horizontally. **The database is usually the bottleneck**, which is why caching, read replicas and careful queries matter so much.

## Availability

Availability is the fraction of time the system works: 99.9% ("three nines") allows about 8.8 hours of downtime per year; 99.99% allows about 53 minutes. Each extra nine costs a lot more.

Improve it by removing **single points of failure**: multiple app instances, across multiple availability zones, a database with automatic failover, health checks, and graceful degradation (if recommendations fail, still show the course page).

## Latency

Users feel latency more than throughput. Reduce it by:

- Doing less work per request (indexes, avoiding N+1 queries).
- Caching close to the user (CDNs).
- Doing work in parallel instead of sequentially.
- Moving slow work to background jobs.
- Streaming partial results (as LLM chat interfaces do).

## Exercises

1. Estimate requests per second, storage per year and bandwidth for a video lesson platform with 50,000 daily users who each watch 30 minutes.
2. Identify the single points of failure in your deployed course API, and propose a fix for each.
3. Load test your API with a tool such as k6 or autocannon, find the bottleneck, and improve it.
