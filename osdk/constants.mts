export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-crowdfunding-campaign" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-crowdfun-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.crowdfundingcampaignadmission" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCrowdfundingCa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rewards Crowdfunding — Campaign Admission & Lifecycle" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the campaign admission pipeline where an LLM advisor produces findings, a governor enforces hard rules, and a named human decides whether a campaign may launch." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/crowdfunding-campaign-admission-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Campaign": "entityId",
  "RewardTier": "entityId",
  "AdvisorFinding": "entityId",
  "GovernorDecision": "entityId",
  "HumanAdjudication": "entityId",
  "RolloutPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-campaign-for-admission": {
    "objectType": "Campaign",
    "primaryKey": "entityId"
  },
  "run-advisor-evaluation": {
    "objectType": "AdvisorFinding",
    "primaryKey": "entityId"
  },
  "execute-governor-hard-checks": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "record-human-adjudication": {
    "objectType": "HumanAdjudication",
    "primaryKey": "entityId"
  },
  "advance-rollout-phase": {
    "objectType": "RolloutPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
