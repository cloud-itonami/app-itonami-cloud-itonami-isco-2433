import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateAdvisory {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeSince: {
      displayName: 'ActiveSince';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    advisorId: {
      displayName: 'AdvisorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    specialtyCode: {
      displayName: 'SpecialtyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Invokes the advisor actor to evaluate product suitability and produce recommendations for the current operation.
   */
  export interface Params {
    readonly activeSince: ActionParam.PrimitiveType<'timestamp'>;

    readonly advisorId: ActionParam.PrimitiveType<'string'>;

    readonly certificationLevel: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly specialtyCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the advisor actor to evaluate product suitability and produce recommendations for the current operation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateAdvisory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateAdvisory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the advisor actor to evaluate product suitability and produce recommendations for the current operation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} activeSince
 * @param {ActionParam.PrimitiveType<"string">} advisorId
 * @param {ActionParam.PrimitiveType<"integer">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAvailable]
 * @param {ActionParam.PrimitiveType<"string">} specialtyCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAdvisory extends ActionDefinition<generateAdvisory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAdvisory';
    description: 'Invokes the advisor actor to evaluate product suitability and produce recommendations for the current operation.';
    displayName: 'Generate Advisory';
    modifiedEntities: {
      SalesAdvisor: {
        created: true;
        modified: false;
      };
    };
    parameters: generateAdvisory.ParamsDefinition;
    rid: 'ri.action.generate-advisory';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-advisory';

    signatures: generateAdvisory.Signatures;
  };
  apiName: 'generateAdvisory';
  type: 'action';
  unsanitizedApiName: 'generate-advisory';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateAdvisory: generateAdvisory = {
  apiName: 'generateAdvisory',
  type: 'action',
  unsanitizedApiName: 'generate-advisory',
  osdkMetadata: $osdkMetadata,
};
