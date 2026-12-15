import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeGovernorHardChecks {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checksRun: {
      displayName: 'ChecksRun';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    decisionOutcome: {
      displayName: 'DecisionOutcome';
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
    hardCheckFailed: {
      displayName: 'HardCheckFailed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    rejectionReason: {
      displayName: 'RejectionReason';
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
   * Runs the six HARD checks against the advisor findings and produces a reject or escalate decision. Never approves.
   */
  export interface Params {
    readonly checksRun?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hardCheckFailed: ActionParam.PrimitiveType<'boolean'>;

    readonly rejectionReason: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the six HARD checks against the advisor findings and produces a reject or escalate decision. Never approves.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeGovernorHardChecks.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeGovernorHardChecks.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the six HARD checks against the advisor findings and produces a reject or escalate decision. Never approves.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [checksRun]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hardCheckFailed
 * @param {ActionParam.PrimitiveType<"string">} rejectionReason
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeGovernorHardChecks extends ActionDefinition<executeGovernorHardChecks.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeGovernorHardChecks';
    description: 'Runs the six HARD checks against the advisor findings and produces a reject or escalate decision. Never approves.';
    displayName: 'Execute Governor Hard Checks';
    modifiedEntities: {
      GovernorDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: executeGovernorHardChecks.ParamsDefinition;
    rid: 'ri.action.execute-governor-hard-checks';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-governor-hard-checks';

    signatures: executeGovernorHardChecks.Signatures;
  };
  apiName: 'executeGovernorHardChecks';
  type: 'action';
  unsanitizedApiName: 'execute-governor-hard-checks';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeGovernorHardChecks: executeGovernorHardChecks = {
  apiName: 'executeGovernorHardChecks',
  type: 'action',
  unsanitizedApiName: 'execute-governor-hard-checks',
  osdkMetadata: $osdkMetadata,
};
