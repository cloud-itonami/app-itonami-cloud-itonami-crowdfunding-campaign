import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceRolloutPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activatedAt: {
      displayName: 'ActivatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isCurrent: {
      displayName: 'IsCurrent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    phaseLabel: {
      displayName: 'PhaseLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseNumber: {
      displayName: 'PhaseNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requiresHumanReview: {
      displayName: 'RequiresHumanReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Moves the system to the next rollout phase (0→1→2→3). All phases require human review for campaign launch.
   */
  export interface Params {
    readonly activatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrent: ActionParam.PrimitiveType<'boolean'>;

    readonly phaseLabel: ActionParam.PrimitiveType<'string'>;

    readonly phaseNumber: ActionParam.PrimitiveType<'integer'>;

    readonly requiresHumanReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves the system to the next rollout phase (0→1→2→3). All phases require human review for campaign launch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceRolloutPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceRolloutPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves the system to the next rollout phase (0→1→2→3). All phases require human review for campaign launch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCurrent
 * @param {ActionParam.PrimitiveType<"string">} phaseLabel
 * @param {ActionParam.PrimitiveType<"integer">} phaseNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanReview]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceRolloutPhase extends ActionDefinition<advanceRolloutPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceRolloutPhase';
    description: 'Moves the system to the next rollout phase (0→1→2→3). All phases require human review for campaign launch.';
    displayName: 'Advance Rollout Phase';
    modifiedEntities: {
      RolloutPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceRolloutPhase.ParamsDefinition;
    rid: 'ri.action.advance-rollout-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-rollout-phase';

    signatures: advanceRolloutPhase.Signatures;
  };
  apiName: 'advanceRolloutPhase';
  type: 'action';
  unsanitizedApiName: 'advance-rollout-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceRolloutPhase: advanceRolloutPhase = {
  apiName: 'advanceRolloutPhase',
  type: 'action',
  unsanitizedApiName: 'advance-rollout-phase',
  osdkMetadata: $osdkMetadata,
};
