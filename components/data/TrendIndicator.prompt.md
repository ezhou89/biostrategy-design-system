**TrendIndicator** — small directional delta with tabular value. Direction is inferred from the sign of `value`.

```jsx
<TrendIndicator value={12} suffix="%" />          {/* ▲ green */}
<TrendIndicator value={-3.4} suffix="pp" />        {/* ▼ red */}
<TrendIndicator value={8} suffix="%" invertColor /> {/* up is bad → red */}
```
