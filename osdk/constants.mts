export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2433" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-243-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.technicalmedicalsalespractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2433" as const;
export const ONTOLOGY_DISPLAY_NAME = "Technical Medical Sales Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2433 (Technical and Medical Sales Professionals) covering the intake-advise-govern-decide-commit pipeline with subset containment and conditional membership invariants." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/technical-medical-sales-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SalesAdvisor": "advisorId",
  "GovernanceDecision": "decisionId",
  "ProductCatalogEntry": "productId",
  "SalesOperation": "operationId",
  "AuditLedgerEntry": "ledgerEntryId",
  "ComplianceRule": "ruleId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-intake": {
    "objectType": "SalesOperation",
    "primaryKey": "operationId"
  },
  "generate-advisory": {
    "objectType": "SalesAdvisor",
    "primaryKey": "advisorId"
  },
  "execute-governance-check": {
    "objectType": "ComplianceRule",
    "primaryKey": "ruleId"
  },
  "record-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "commit-operation": {
    "objectType": "SalesOperation",
    "primaryKey": "operationId"
  },
  "append-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
