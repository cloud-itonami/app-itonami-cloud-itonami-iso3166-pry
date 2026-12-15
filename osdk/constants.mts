export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-pry" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.prymarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Pry" as const;
export const ONTOLOGY_DISPLAY_NAME = "Paraguay Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for independent public-sector market-entry and procurement-compliance tracking for an already-incorporated operator entering public contracts in the Republic of Paraguay (ISO 3166 PRY)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pry-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CountryComplianceProfile": "entityId",
  "StatuteFact": "entityId",
  "CultureFact": "entityId",
  "ProcurementAuthority": "entityId",
  "OperatorRegistration": "entityId",
  "ComplianceAuditEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-country-compliance": {
    "objectType": "CountryComplianceProfile",
    "primaryKey": "entityId"
  },
  "register-operator-ruc": {
    "objectType": "OperatorRegistration",
    "primaryKey": "entityId"
  },
  "record-compliance-audit": {
    "objectType": "ComplianceAuditEntry",
    "primaryKey": "entityId"
  },
  "refresh-culture-catalog": {
    "objectType": "CultureFact",
    "primaryKey": "entityId"
  },
  "deactivate-procurement-authority": {
    "objectType": "ProcurementAuthority",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
