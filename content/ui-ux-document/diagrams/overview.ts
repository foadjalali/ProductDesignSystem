export const overviewDiagram = `flowchart LR
  U[User] --> A[Assistant API]
  A --> P[Intent Router]
  P --> R[RAG Retriever]
  R --> M[Model Router]
  M --> V[SQL Validator]
  V --> X{Execution path}
  X -->|Metabase| MB[Metabase Connector]
  X -->|Optional| GW[Data Access Gateway]
  MB --> I[Result & Insight]
  GW --> I
  I --> C{Confirmation required?}
  C -->|No| U
  C -->|Yes| CF[User confirmation]
  CF --> U`;
