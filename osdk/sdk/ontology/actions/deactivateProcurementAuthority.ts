import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateProcurementAuthority {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorityCode: {
      displayName: 'AuthorityCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authorityNameEn: {
      displayName: 'AuthorityNameEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authorityNameEs: {
      displayName: 'AuthorityNameEs';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    systemName: {
      displayName: 'SystemName';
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
   * Mark a procurement authority as inactive when its official surface is no longer reachable or verified.
   */
  export interface Params {
    readonly authorityCode: ActionParam.PrimitiveType<'string'>;

    readonly authorityNameEn: ActionParam.PrimitiveType<'string'>;

    readonly authorityNameEs: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly systemName?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a procurement authority as inactive when its official surface is no longer reachable or verified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateProcurementAuthority.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateProcurementAuthority.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a procurement authority as inactive when its official surface is no longer reachable or verified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorityCode
 * @param {ActionParam.PrimitiveType<"string">} authorityNameEn
 * @param {ActionParam.PrimitiveType<"string">} authorityNameEs
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [systemName]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateProcurementAuthority extends ActionDefinition<deactivateProcurementAuthority.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateProcurementAuthority';
    description: 'Mark a procurement authority as inactive when its official surface is no longer reachable or verified.';
    displayName: 'Deactivate Procurement Authority';
    modifiedEntities: {
      ProcurementAuthority: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateProcurementAuthority.ParamsDefinition;
    rid: 'ri.action.deactivate-procurement-authority';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-procurement-authority';

    signatures: deactivateProcurementAuthority.Signatures;
  };
  apiName: 'deactivateProcurementAuthority';
  type: 'action';
  unsanitizedApiName: 'deactivate-procurement-authority';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateProcurementAuthority: deactivateProcurementAuthority = {
  apiName: 'deactivateProcurementAuthority',
  type: 'action',
  unsanitizedApiName: 'deactivate-procurement-authority',
  osdkMetadata: $osdkMetadata,
};
