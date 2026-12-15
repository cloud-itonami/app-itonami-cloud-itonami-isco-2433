import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorId: {
      displayName: 'AdvisorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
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
    isCommitted: {
      displayName: 'IsCommitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalValue: {
      displayName: 'TotalValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Finalizes the operation by transitioning to the commit phase when the decision outcome is ok.
   */
  export interface Params {
    readonly advisorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCommitted: ActionParam.PrimitiveType<'boolean'>;

    readonly openedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly totalValue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes the operation by transitioning to the commit phase when the decision outcome is ok.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes the operation by transitioning to the commit phase when the decision outcome is ok.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [advisorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCommitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedAt]
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"double">} totalValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitOperation extends ActionDefinition<commitOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitOperation';
    description: 'Finalizes the operation by transitioning to the commit phase when the decision outcome is ok.';
    displayName: 'Commit Operation';
    modifiedEntities: {
      SalesOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: commitOperation.ParamsDefinition;
    rid: 'ri.action.commit-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-operation';

    signatures: commitOperation.Signatures;
  };
  apiName: 'commitOperation';
  type: 'action';
  unsanitizedApiName: 'commit-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitOperation: commitOperation = {
  apiName: 'commitOperation',
  type: 'action',
  unsanitizedApiName: 'commit-operation',
  osdkMetadata: $osdkMetadata,
};
