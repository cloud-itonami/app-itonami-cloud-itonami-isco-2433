import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SalesOperation } from './SalesOperation.js';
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

export namespace ProductCatalogEntry {
  export type PropertyKeys =
    | 'categoryCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPrescriptionRequired'
    | 'lastReviewedAt'
    | 'operationId'
    | 'productId'
    | 'unitPrice'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly referencingOperations: $SingleLinkAccessor<SalesOperation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CategoryCode'
     */
    readonly categoryCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsPrescriptionRequired'
     */
    readonly isPrescriptionRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastReviewedAt'
     */
    readonly lastReviewedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductId'
     */
    readonly productId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UnitPrice'
     */
    readonly unitPrice: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProductCatalogEntry, ProductCatalogEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductCatalogEntry.Props = keyof ProductCatalogEntry.Props,
  > = $Osdk.Instance<ProductCatalogEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductCatalogEntry.Props = keyof ProductCatalogEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductCatalogEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductCatalogEntry';
  primaryKeyApiName: 'productId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductCatalogEntry.ObjectSet;
    props: ProductCatalogEntry.Props;
    linksType: ProductCatalogEntry.Links;
    strictProps: ProductCatalogEntry.StrictProps;
    requiredProps: 'productId';
    apiName: 'ProductCatalogEntry';
    description: 'A medical or technical product entry subject to subset containment checks during the advise stage.';
    displayName: 'Product Catalog Entry';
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
      referencingOperations: $ObjectMetadata.Link<SalesOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'productId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CategoryCode'
       */
      categoryCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsPrescriptionRequired'
       */
      isPrescriptionRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastReviewedAt'
       */
      lastReviewedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductId'
       */
      productId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitPrice'
       */
      unitPrice: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ProductCatalogEntry';
    status: 'ACTIVE';
    titleProperty: 'productId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductCatalogEntry = {
  type: 'object',
  apiName: 'ProductCatalogEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'productId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductCatalogEntry',
  },
} satisfies ProductCatalogEntry & { internalDoNotUseMetadata: { rid: string } } as ProductCatalogEntry;
