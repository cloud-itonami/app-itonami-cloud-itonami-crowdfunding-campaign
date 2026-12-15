import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHumanAdjudication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adjudicatorId: {
      displayName: 'AdjudicatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    adjudicatorName: {
      displayName: 'AdjudicatorName';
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
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decision: {
      displayName: 'Decision';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rationale: {
      displayName: 'Rationale';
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
   * Records a named human's approve or reject decision on a campaign that was escalated by the governor.
   */
  export interface Params {
    readonly adjudicatorId: ActionParam.PrimitiveType<'string'>;

    readonly adjudicatorName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a named human's approve or reject decision on a campaign that was escalated by the governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHumanAdjudication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHumanAdjudication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a named human's approve or reject decision on a campaign that was escalated by the governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adjudicatorId
 * @param {ActionParam.PrimitiveType<"string">} adjudicatorName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [rationale]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHumanAdjudication extends ActionDefinition<recordHumanAdjudication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHumanAdjudication';
    description: "Records a named human's approve or reject decision on a campaign that was escalated by the governor.";
    displayName: 'Record Human Adjudication';
    modifiedEntities: {
      HumanAdjudication: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHumanAdjudication.ParamsDefinition;
    rid: 'ri.action.record-human-adjudication';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-human-adjudication';

    signatures: recordHumanAdjudication.Signatures;
  };
  apiName: 'recordHumanAdjudication';
  type: 'action';
  unsanitizedApiName: 'record-human-adjudication';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHumanAdjudication: recordHumanAdjudication = {
  apiName: 'recordHumanAdjudication',
  type: 'action',
  unsanitizedApiName: 'record-human-adjudication',
  osdkMetadata: $osdkMetadata,
};
