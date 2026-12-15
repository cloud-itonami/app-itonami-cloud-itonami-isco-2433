import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SalesAdvisor } from './SalesAdvisor.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type { ProductCatalogEntry } from './ProductCatalogEntry.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SalesOperation {
  export type PropertyKeys =
    | 'advisorId'
    | 'createdAt'
    | 'currentPhase'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCommitted'
    | 'openedAt'
    | 'operationId'
    | 'totalValue'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly handlingAdvisor: $SingleLinkAccessor<SalesAdvisor>;
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly referencedProducts: ProductCatalogEntry.ObjectSet;
    readonly triggeredDecisions: GovernanceDecision.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisorId'
     */
    readonly advisorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentPhase'
     */
    readonly currentPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCommitted'
     */
    readonly isCommitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpenedAt'
     */
    readonly openedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TotalValue'
     */
    readonly totalValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SalesOperation, SalesOperation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SalesOperation.Props = keyof SalesOperation.Props,
  > = $Osdk.Instance<SalesOperation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SalesOperation.Props = keyof SalesOperation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SalesOperation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SalesOperation';
  primaryKeyApiName: 'operationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SalesOperation.ObjectSet;
    props: SalesOperation.Props;
    linksType: SalesOperation.Links;
    strictProps: SalesOperation.StrictProps;
    requiredProps: 'operationId';
    apiName: 'SalesOperation';
    description: 'A single sales operation tracked through the full langgraph StateGraph pipeline from intake to commit or hold.';
    displayName: 'Sales Operation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      handlingAdvisor: $ObjectMetadata.Link<SalesAdvisor, false>;
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      referencedProducts: $ObjectMetadata.Link<ProductCatalogEntry, true>;
      triggeredDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'operationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisorId'
       */
      advisorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentPhase'
       */
      currentPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCommitted'
       */
      isCommitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpenedAt'
       */
      openedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalValue'
       */
      totalValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SalesOperation';
    status: 'ACTIVE';
    titleProperty: 'operationId';
    type: 'object';
    visibility: undefined;
  };
}

export const SalesOperation = {
  type: 'object',
  apiName: 'SalesOperation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'operationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SalesOperation',
  },
} satisfies SalesOperation & { internalDoNotUseMetadata: { rid: string } } as SalesOperation;
