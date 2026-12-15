import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitCampaignForAdmission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    campaignTitle: {
      displayName: 'CampaignTitle';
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
    currentPledgeTotal: {
      displayName: 'CurrentPledgeTotal';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    deadline: {
      displayName: 'Deadline';
      multiplicity: false;
      nullable: true;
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
    goalAmount: {
      displayName: 'GoalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isLive: {
      displayName: 'IsLive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lifecyclePhase: {
      displayName: 'LifecyclePhase';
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
   * Transitions a draft campaign into the review phase, triggering the advisor to run the rule set and produce findings.
   */
  export interface Params {
    readonly campaignTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPledgeTotal: ActionParam.PrimitiveType<'double'>;

    readonly deadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly goalAmount: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lifecyclePhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a draft campaign into the review phase, triggering the advisor to run the rule set and produce findings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitCampaignForAdmission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitCampaignForAdmission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a draft campaign into the review phase, triggering the advisor to run the rule set and produce findings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} campaignTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentPledgeTotal
 * @param {ActionParam.PrimitiveType<"timestamp">} [deadline]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} goalAmount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLive]
 * @param {ActionParam.PrimitiveType<"string">} [lifecyclePhase]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitCampaignForAdmission extends ActionDefinition<submitCampaignForAdmission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitCampaignForAdmission';
    description: 'Transitions a draft campaign into the review phase, triggering the advisor to run the rule set and produce findings.';
    displayName: 'Submit Campaign for Admission';
    modifiedEntities: {
      Campaign: {
        created: true;
        modified: false;
      };
    };
    parameters: submitCampaignForAdmission.ParamsDefinition;
    rid: 'ri.action.submit-campaign-for-admission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-campaign-for-admission';

    signatures: submitCampaignForAdmission.Signatures;
  };
  apiName: 'submitCampaignForAdmission';
  type: 'action';
  unsanitizedApiName: 'submit-campaign-for-admission';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitCampaignForAdmission: submitCampaignForAdmission = {
  apiName: 'submitCampaignForAdmission',
  type: 'action',
  unsanitizedApiName: 'submit-campaign-for-admission',
  osdkMetadata: $osdkMetadata,
};
