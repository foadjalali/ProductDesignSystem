export const metabaseDiagram = `sequenceDiagram
  actor User
  participant DM as DataMind Suite
  participant RAG
  participant Model
  participant Validator as SQL Validator
  participant MB as Metabase Connector
  participant Audit
  User->>DM: Request question or dashboard
  DM->>RAG: Retrieve context
  RAG-->>DM: Ranked context
  DM->>Model: Generate plan and SQL
  Model-->>DM: Proposed artifacts
  DM->>Validator: Validate each query
  Validator-->>DM: Validated request
  DM-->>User: Preview and confirmation
  User->>DM: Confirm creation
  DM->>MB: Create object
  MB-->>DM: Object ID and URL
  DM->>Audit: Record prompt, SQL and object IDs
  DM-->>User: Result link`;
