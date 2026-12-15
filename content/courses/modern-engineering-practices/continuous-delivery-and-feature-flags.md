## Continuous delivery

**Continuous delivery** means every change that passes the pipeline is ready to release, and releasing is a routine, low-risk, push-button (or automatic) step. **Continuous deployment** goes further: every passing change goes to production automatically.

Why it matters: small, frequent releases mean each release contains little, so problems are rare, easy to find and quick to fix. Big quarterly releases bundle hundreds of changes and turn every release into an event.

```text
merge to main -> build once -> deploy to staging -> automated checks -> deploy to production -> monitor
```

Key practices (see [Deploying to the cloud](../devops-and-cloud/deploying-to-the-cloud)):

- **Build once, promote the same artifact** through environments.
- **Automate** the deploy; no hand-run steps.
- **Backward-compatible database migrations**, applied before the code that needs them.
- **Fast rollback** to the previous version.

## Separate deploy from release

A **deployment** puts code on servers. A **release** exposes a feature to users. **Feature flags** let you do them separately: code ships to production turned off, and you turn it on when ready, for whom you choose.

```ts
// a minimal flag check; real systems load flags from a service or config
type Flags = { newLessonPlayer: { enabled: boolean; rolloutPercent: number; allowList: string[] } }

function isEnabled(flags: Flags, userId: string): boolean {
  const f = flags.newLessonPlayer
  if (!f.enabled) return false
  if (f.allowList.includes(userId)) return true
  return stableHash(userId) % 100 < f.rolloutPercent   // same user always gets the same answer
}

export function LessonPage({ userId }: { userId: string }) {
  return isEnabled(flags, userId) ? <NewLessonPlayer /> : <LessonPlayer />
}
```

Uses:

- **Trunk-based development**: merge unfinished work hidden behind a flag.
- **Progressive rollout**: 1% of users, then 10%, 50%, 100%, watching metrics at each step.
- **Kill switch**: turn a misbehaving feature off in seconds, without a deploy.
- **Experiments**: A/B test two versions, including two prompts or models for an AI feature.

> **Warning:** Flags are technical debt. Give each one an owner and an expiry date, and delete the flag and the old code path once a feature is fully rolled out.

Hosted flag services and open source tools exist (OpenFeature is a vendor-neutral standard API), but a config file or database table is enough to start.

## Progressive delivery

- **Canary releases**: send a small share of traffic to the new version, compare error rates and latency with the old one, then continue or roll back, ideally automatically.
- **Blue-green deployments**: run the new version alongside the old and switch traffic at once, keeping the old one ready for instant rollback.

## Release safely, recover quickly

No process prevents every failure. Teams that deploy often optimize for **fast detection and recovery**: good monitoring, alerts on user-facing symptoms, one-command rollback, and blameless post-incident reviews.

## Checklist

- [ ] Deploys are automated and take minutes
- [ ] The same build artifact is promoted from staging to production
- [ ] Migrations are backward compatible
- [ ] Risky features ship behind flags with progressive rollout
- [ ] Every flag has an owner and a removal date
- [ ] Rollback is one command and has been practiced

## Exercises

1. Add a feature flag to your course platform that shows a new lesson layout to 10% of users, with an allow list for yourself.
2. Write a rollout plan for a risky change (for example switching the model behind your AI tutor): stages, metrics to watch, and rollback triggers.
3. Find the oldest feature flag in a project you work on and remove it.
