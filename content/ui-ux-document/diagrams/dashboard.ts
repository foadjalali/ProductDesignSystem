export const dashboardFlowDiagram = `flowchart TD
  A[User request] --> B[Detect dashboard intent]
  B --> C[Propose dashboard structure]
  C --> D[Generate cards / questions]
  D --> E[Validate SQL per card]
  E --> F[Preview dashboard]
  F --> G{User / admin confirmation}
  G -->|Edit| C
  G -->|Confirm| H[Create dashboard in Metabase]
  H --> I[Write audit event]
  I --> J[Success + dashboard link]`;

export const dashboardStateDiagram = `stateDiagram-v2
  [*] --> Proposed
  Proposed --> Reviewing
  Reviewing --> AwaitingConfirmation
  AwaitingConfirmation --> Reviewing: Request changes
  AwaitingConfirmation --> Creating: Confirm
  Creating --> Created
  Creating --> Failed
  Failed --> Reviewing: Retry
  Created --> [*]`;
