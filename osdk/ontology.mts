import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-crowdfunding-campaign under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCampaign = defineObject({
  apiName: "Campaign",
  displayName: "Campaign",
  pluralDisplayName: "Campaigns",
  description: "A crowdfunding campaign record that tracks the full lifecycle from draft through launch and closure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignTitle: str(),
    goalAmount: dbl(),
    currentPledgeTotal: dbl(),
    deadline: ts(),
    isLive: bool(),
    lifecyclePhase: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRewardTier = defineObject({
  apiName: "RewardTier",
  displayName: "Reward Tier",
  pluralDisplayName: "Reward Tiers",
  description: "A pledge reward tier offered to backers at a specific funding level.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tierName: str(),
    pledgeAmount: dbl(),
    rewardDescription: str(),
    estimatedDelivery: ts(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorFinding = defineObject({
  apiName: "AdvisorFinding",
  displayName: "Advisor Finding",
  pluralDisplayName: "Advisor Findings",
  description: "A finding produced by the LLM advisor node after running the rule set against a campaign draft. Findings are never verdicts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    findingType: str(),
    severity: str(),
    findingText: str(),
    ruleId: str(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "The governor's pass/fail record for a campaign admission attempt. The governor rejects; it never approves.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    rejectionReason: str(),
    hardCheckFailed: bool(),
    decidedAt: ts(),
    checksRun: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHumanAdjudication = defineObject({
  apiName: "HumanAdjudication",
  displayName: "Human Adjudication",
  pluralDisplayName: "Human Adjudications",
  description: "A record of a named human's decision on whether a campaign may launch. This is the only path to approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adjudicatorId: str(),
    adjudicatorName: str(),
    decision: str(),
    rationale: str(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutPhase = defineObject({
  apiName: "RolloutPhase",
  displayName: "Rollout Phase",
  pluralDisplayName: "Rollout Phases",
  description: "A phase gate in the 0→3 rollout sequence. Each phase has progressively fewer restrictions but all phases require human review for launch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseNumber: int(),
    phaseLabel: str(),
    isCurrent: bool(),
    requiresHumanReview: bool(),
    activatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignHasRewardTiers = defineLink({
  apiName: "campaignHasRewardTiers",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "rewardTiers",
      displayName: "rewardTiers",
      pluralDisplayName: "rewardTiers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRewardTier,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignProducedFindings = defineLink({
  apiName: "campaignProducedFindings",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "findings",
      displayName: "findings",
      pluralDisplayName: "findings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisorFinding,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFindingEvaluatedByGovernor = defineLink({
  apiName: "findingEvaluatedByGovernor",
  one: {
    object: objAdvisorFinding,
    metadata: {
      apiName: "evaluations",
      displayName: "evaluations",
      pluralDisplayName: "evaluations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "finding",
      displayName: "finding",
      pluralDisplayName: "finding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionEscalatedToAdjudication = defineLink({
  apiName: "governorDecisionEscalatedToAdjudication",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "adjudications",
      displayName: "adjudications",
      pluralDisplayName: "adjudications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHumanAdjudication,
    metadata: {
      apiName: "governorDecision",
      displayName: "governorDecision",
      pluralDisplayName: "governorDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignGatedByRolloutPhase = defineLink({
  apiName: "campaignGatedByRolloutPhase",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "activePhase",
      displayName: "activePhase",
      pluralDisplayName: "activePhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRolloutPhase,
    metadata: {
      apiName: "campaigns",
      displayName: "campaigns",
      pluralDisplayName: "campaigns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitCampaignForAdmission = defineCreateObjectAction({
  objectType: objCampaign,
  apiName: "submit-campaign-for-admission",
  displayName: "Submit Campaign for Admission",
  description: "Transitions a draft campaign into the review phase, triggering the advisor to run the rule set and produce findings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignTitle: reqStr(),
    goalAmount: reqDbl(),
    currentPledgeTotal: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunAdvisorEvaluation = defineCreateObjectAction({
  objectType: objAdvisorFinding,
  apiName: "run-advisor-evaluation",
  displayName: "Run Advisor Evaluation",
  description: "Executes the LLM advisor node against a campaign draft, producing a set of findings without any verdict.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    findingType: reqStr(),
    severity: reqStr(),
    findingText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteGovernorHardChecks = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "execute-governor-hard-checks",
  displayName: "Execute Governor Hard Checks",
  description: "Runs the six HARD checks against the advisor findings and produces a reject or escalate decision. Never approves.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    rejectionReason: reqStr(),
    hardCheckFailed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHumanAdjudication = defineCreateObjectAction({
  objectType: objHumanAdjudication,
  apiName: "record-human-adjudication",
  displayName: "Record Human Adjudication",
  description: "Records a named human's approve or reject decision on a campaign that was escalated by the governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adjudicatorId: reqStr(),
    adjudicatorName: reqStr(),
    decision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRolloutPhase = defineCreateObjectAction({
  objectType: objRolloutPhase,
  apiName: "advance-rollout-phase",
  displayName: "Advance Rollout Phase",
  description: "Moves the system to the next rollout phase (0→1→2→3). All phases require human review for campaign launch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseNumber: reqInt(),
    phaseLabel: reqStr(),
    isCurrent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
