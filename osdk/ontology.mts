import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2433 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSalesAdvisor = defineObject({
  apiName: "SalesAdvisor",
  displayName: "Technical Medical Sales Advisor",
  pluralDisplayName: "Technical Medical Sales Advisors",
  description: "The cognitive actor responsible for evaluating product suitability and generating advisory recommendations within the intake-to-advise pipeline stage.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    specialtyCode: str(),
    certificationLevel: int(),
    activeSince: ts(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision Record",
  pluralDisplayName: "Governance Decision Records",
  description: "Immutable record of a governor decision within the decide stage, capturing approval, escalation, or hold outcomes.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    outcome: str(),
    escalateFlag: bool(),
    hardInvariantViolation: bool(),
    decidedAt: ts(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductCatalogEntry = defineObject({
  apiName: "ProductCatalogEntry",
  displayName: "Product Catalog Entry",
  pluralDisplayName: "Product Catalog Entrys",
  description: "A medical or technical product entry subject to subset containment checks during the advise stage.",
  primaryKeyPropertyApiName: "productId",
  titlePropertyApiName: "productId",
  implementsInterfaces: interfaceMapping,
  properties: {
    productId: str(),
    categoryCode: str(),
    unitPrice: dbl(),
    isPrescriptionRequired: bool(),
    lastReviewedAt: ts(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesOperation = defineObject({
  apiName: "SalesOperation",
  displayName: "Sales Operation",
  pluralDisplayName: "Sales Operations",
  description: "A single sales operation tracked through the full langgraph StateGraph pipeline from intake to commit or hold.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    currentPhase: str(),
    totalValue: dbl(),
    isCommitted: bool(),
    openedAt: ts(),
    advisorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable append-only ledger entry recording state transitions and governance actions for compliance traceability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    isVerified: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRule = defineObject({
  apiName: "ComplianceRule",
  displayName: "Compliance Rule",
  pluralDisplayName: "Compliance Rules",
  description: "A governance rule encoding subset containment or conditional membership constraints checked during the govern stage.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleType: str(),
    severity: int(),
    isActive: bool(),
    lastModifiedAt: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAdvisorHandlesOperation = defineLink({
  apiName: "advisorHandlesOperation",
  one: {
    object: objSalesAdvisor,
    metadata: {
      apiName: "handledOperations",
      displayName: "handledOperations",
      pluralDisplayName: "handledOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesOperation,
    metadata: {
      apiName: "handlingAdvisor",
      displayName: "handlingAdvisor",
      pluralDisplayName: "handlingAdvisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "advisorId",
});

export const linkOperationTriggersDecision = defineLink({
  apiName: "operationTriggersDecision",
  one: {
    object: objSalesOperation,
    metadata: {
      apiName: "triggeredDecisions",
      displayName: "triggeredDecisions",
      pluralDisplayName: "triggeredDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "triggeringOperation",
      displayName: "triggeringOperation",
      pluralDisplayName: "triggeringOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkOperationReferencesProduct = defineLink({
  apiName: "operationReferencesProduct",
  one: {
    object: objSalesOperation,
    metadata: {
      apiName: "referencedProducts",
      displayName: "referencedProducts",
      pluralDisplayName: "referencedProducts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductCatalogEntry,
    metadata: {
      apiName: "referencingOperations",
      displayName: "referencingOperations",
      pluralDisplayName: "referencingOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkDecisionValidatedByRule = defineLink({
  apiName: "decisionValidatedByRule",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "validatedRules",
      displayName: "validatedRules",
      pluralDisplayName: "validatedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRule,
    metadata: {
      apiName: "validatingDecisions",
      displayName: "validatingDecisions",
      pluralDisplayName: "validatingDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkOperationRecordedInLedger = defineLink({
  apiName: "operationRecordedInLedger",
  one: {
    object: objSalesOperation,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedOperations",
      displayName: "recordedOperations",
      pluralDisplayName: "recordedOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const actionInitiateIntake = defineCreateObjectAction({
  objectType: objSalesOperation,
  apiName: "initiate-intake",
  displayName: "Initiate Intake",
  description: "Opens a new sales operation and transitions it into the intake phase of the StateGraph pipeline.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    currentPhase: reqStr(),
    totalValue: reqDbl(),
    isCommitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisory = defineCreateObjectAction({
  objectType: objSalesAdvisor,
  apiName: "generate-advisory",
  displayName: "Generate Advisory",
  description: "Invokes the advisor actor to evaluate product suitability and produce recommendations for the current operation.",
  status: "active",
  parameterConfiguration: {
    advisorId: reqStr(),
    specialtyCode: reqStr(),
    certificationLevel: reqInt(),
    activeSince: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteGovernanceCheck = defineCreateObjectAction({
  objectType: objComplianceRule,
  apiName: "execute-governance-check",
  displayName: "Execute Governance Check",
  description: "Runs subset containment and conditional membership validation against active compliance rules.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleType: reqStr(),
    severity: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "record-decision",
  displayName: "Record Decision",
  description: "Persists the governance outcome (commit, request-approval, or hold) into the decision record.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    escalateFlag: reqBool(),
    hardInvariantViolation: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitOperation = defineCreateObjectAction({
  objectType: objSalesOperation,
  apiName: "commit-operation",
  displayName: "Commit Operation",
  description: "Finalizes the operation by transitioning to the commit phase when the decision outcome is ok.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    currentPhase: reqStr(),
    totalValue: reqDbl(),
    isCommitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Appends an immutable audit record to the ledger for any state transition or governance action.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
