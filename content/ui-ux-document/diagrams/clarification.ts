export const clarificationDiagram = `flowchart TD
  A[User: فروش استان تهران] --> B[Intent detection]
  B --> C{Ambiguous metric or dimension?}
  C -->|No| D[Continue to RAG]
  C -->|Yes| E[Generate targeted clarification]
  E --> F{Which province?}
  F -->|Billing| G[orders.billing_province]
  F -->|Shipping| H[orders.shipping_province]
  G --> I[Update request context]
  H --> I
  I --> D`;
