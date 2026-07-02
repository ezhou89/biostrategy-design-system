**Badge** — compact status or decision marker; use for go/no-go states, phase tags, and inline status.

```jsx
<Badge tone="go" dot>On track</Badge>
<Badge tone="stop" solid>No-go</Badge>
<Badge tone="accent">Phase II</Badge>
```

- **tone**: `go` / `caution` / `stop` for decisions; `accent` / `neutral` otherwise.
- **solid** fills with the tone color; **dot** adds a leading status dot.
