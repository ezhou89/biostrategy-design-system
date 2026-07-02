**Button** — the primary action control; use for any clickable action in decks, dashboards, or interactive prototypes.

```jsx
<Button variant="primary" tone="accent" size="md">Review thesis</Button>
<Button variant="secondary" iconLeft={<Icon name="arrow-right" />}>Next</Button>
<Button variant="ghost" tone="stop">Decline</Button>
```

- **variant**: `primary` (filled accent), `secondary` (hairline outline), `ghost` (text-only), `quiet` (soft accent tint).
- **tone**: `accent` follows the active `[data-theme]`; `neutral`, `go`, `stop` for decisions.
- **size**: `sm` / `md` / `lg`.
