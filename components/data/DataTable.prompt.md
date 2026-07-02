**DataTable** — clean comparison table for competitive sets, asset landscapes, scenarios. Mark numeric columns `mono` for tabular alignment.

```jsx
<DataTable
  columns={[
    { key: "asset", label: "Asset" },
    { key: "phase", label: "Phase" },
    { key: "pts", label: "Est. patients", align: "right", mono: true },
  ]}
  rows={rows}
  emphasizeCol="asset"
/>
```
