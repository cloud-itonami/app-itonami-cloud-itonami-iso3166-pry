import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshCultureCatalog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogVersion: {
      displayName: 'CatalogVersion';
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
    cultureCategory: {
      displayName: 'CultureCategory';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factKey: {
      displayName: 'FactKey';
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
    nameEn: {
      displayName: 'NameEn';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    nameEs: {
      displayName: 'NameEs';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provenanceNote: {
      displayName: 'ProvenanceNote';
      multiplicity: false;
      nullable: true;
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
   * Regenerate culture facts from the source-of-truth catalog (src/culture/facts.cljk) and update derived DataScript tx-data.
   */
  export interface Params {
    readonly catalogVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cultureCategory: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factKey: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nameEn?: ActionParam.PrimitiveType<'string'> | null;

    readonly nameEs: ActionParam.PrimitiveType<'string'>;

    readonly provenanceNote?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Regenerate culture facts from the source-of-truth catalog (src/culture/facts.cljk) and update derived DataScript tx-data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshCultureCatalog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshCultureCatalog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Regenerate culture facts from the source-of-truth catalog (src/culture/facts.cljk) and update derived DataScript tx-data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [catalogVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cultureCategory
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factKey
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [nameEn]
 * @param {ActionParam.PrimitiveType<"string">} nameEs
 * @param {ActionParam.PrimitiveType<"string">} [provenanceNote]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshCultureCatalog extends ActionDefinition<refreshCultureCatalog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshCultureCatalog';
    description: 'Regenerate culture facts from the source-of-truth catalog (src/culture/facts.cljk) and update derived DataScript tx-data.';
    displayName: 'Refresh Culture Catalog';
    modifiedEntities: {
      CultureFact: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshCultureCatalog.ParamsDefinition;
    rid: 'ri.action.refresh-culture-catalog';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-culture-catalog';

    signatures: refreshCultureCatalog.Signatures;
  };
  apiName: 'refreshCultureCatalog';
  type: 'action';
  unsanitizedApiName: 'refresh-culture-catalog';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshCultureCatalog: refreshCultureCatalog = {
  apiName: 'refreshCultureCatalog',
  type: 'action',
  unsanitizedApiName: 'refresh-culture-catalog',
  osdkMetadata: $osdkMetadata,
};
