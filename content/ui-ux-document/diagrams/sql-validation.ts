export const sqlValidationDiagram = `sequenceDiagram
  actor User
  participant API as Assistant API
  participant RAG
  participant Model
  participant Validator as SQL Validator
  participant Execution as Execution Layer
  User->>API: Analytical request
  API->>RAG: Retrieve approved context
  RAG-->>API: Schema + glossary + joins
  API->>Model: Generate SQL
  Model-->>API: Proposed SQL
  API->>Validator: Parse and validate
  alt Valid and safe SELECT
    Validator-->>API: Validated SQL
    API->>Execution: Execute approved query
    Execution-->>API: Bounded result + metadata
    API-->>User: Preview / result
  else Invalid SQL
    Validator-->>API: Validation errors
    API->>Model: Correct SQL (maximum 2 attempts)
    Model-->>API: Corrected SQL
  else Unsafe SQL
    Validator-->>API: Blocked by policy
    API-->>User: Explain block; do not execute
  end`;
