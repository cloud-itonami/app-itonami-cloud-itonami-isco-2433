import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeGovernanceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleType: {
      displayName: 'RuleType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Runs subset containment and conditional membership validation against active compliance rules.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ruleId: ActionParam.PrimitiveType<'string'>;

    readonly ruleType: ActionParam.PrimitiveType<'string'>;

    readonly severity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs subset containment and conditional membership validation against active compliance rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeGovernanceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeGovernanceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs subset containment and conditional membership validation against active compliance rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} ruleId
 * @param {ActionParam.PrimitiveType<"string">} ruleType
 * @param {ActionParam.PrimitiveType<"integer">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeGovernanceCheck extends ActionDefinition<executeGovernanceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeGovernanceCheck';
    description: 'Runs subset containment and conditional membership validation against active compliance rules.';
    displayName: 'Execute Governance Check';
    modifiedEntities: {
      ComplianceRule: {
        created: true;
        modified: false;
      };
    };
    parameters: executeGovernanceCheck.ParamsDefinition;
    rid: 'ri.action.execute-governance-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-governance-check';

    signatures: executeGovernanceCheck.Signatures;
  };
  apiName: 'executeGovernanceCheck';
  type: 'action';
  unsanitizedApiName: 'execute-governance-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeGovernanceCheck: executeGovernanceCheck = {
  apiName: 'executeGovernanceCheck',
  type: 'action',
  unsanitizedApiName: 'execute-governance-check',
  osdkMetadata: $osdkMetadata,
};
