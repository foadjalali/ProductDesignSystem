export const directDatabaseDiagram = `sequenceDiagram
  actor User
  participant DM as DataMind Suite
  participant RAG
  participant Model
  participant Validator as SQL Validator
  participant Gateway as Data Access Gateway
  participant DB as Read-only Database
  participant Insight as Insight Generator
  participant Audit
  User->>DM: Direct insight request
  DM->>RAG: Retrieve approved direct-DB context
  RAG-->>DM: Ranked context
  DM->>Model: Generate SQL
  Model-->>DM: Proposed SELECT
  DM->>Validator: Validate policies and SQL
  Validator-->>DM: Validated request
  DM->>Gateway: Execute approved request
  Gateway->>DB: Read-only query
  DB-->>Gateway: Bounded result
  Gateway-->>DM: Result + metadata
  DM->>Insight: Generate grounded insight
  Insight-->>DM: Facts + interpretation
  DM->>Audit: Record execution
  DM-->>User: Result + insight`;
