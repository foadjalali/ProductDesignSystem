export const querySequenceDiagram = `sequenceDiagram
  actor User
  participant API as Assistant API
  participant RAG as Retrieval / RAG
  participant Model
  participant Validator as SQL Validator
  participant DB as Metabase / Database
  participant Insight as Insight Generator
  User->>API: Natural-language question
  activate API
  API->>RAG: Retrieve schema, glossary, metrics
  RAG-->>API: Ranked context
  API->>Model: Intent + compact context
  Model-->>API: Proposed SQL
  API->>Validator: Validate SQL
  activate Validator
  Validator-->>API: Validation result
  deactivate Validator
  alt SQL is valid
    API->>DB: Execute read-only query
    DB-->>API: Result + metadata
    API->>Insight: Generate grounded insight
    Insight-->>API: Insight + visualization
    API-->>User: Result + explanation
  else SQL is invalid
    API->>Model: Correction feedback (maximum 2 attempts)
    Model-->>API: Corrected SQL
  end
  deactivate API`;
