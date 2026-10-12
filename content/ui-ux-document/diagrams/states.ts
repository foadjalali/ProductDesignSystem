export const aiStateDiagram = `stateDiagram-v2
  [*] --> Idle
  Idle --> Understanding
  Understanding --> Retrieving
  Understanding --> ClarificationRequired: Ambiguous
  ClarificationRequired --> Understanding: User responds
  Retrieving --> Generating
  Generating --> Validating
  Validating --> Executing: Valid
  Validating --> Correcting: Invalid
  Validating --> Blocked: Unsafe
  Correcting --> Validating
  Executing --> GeneratingInsight
  GeneratingInsight --> Completed
  Executing --> PermissionDenied
  Executing --> NoData
  Executing --> Error
  Completed --> [*]
  Blocked --> [*]
  PermissionDenied --> [*]
  NoData --> [*]
  Error --> [*]`;
