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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-pry under ADR-2608130100 and ADR-0093.",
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

export const objCountryComplianceProfile = defineObject({
  apiName: "CountryComplianceProfile",
  displayName: "Country Compliance Profile",
  pluralDisplayName: "Country Compliance Profiles",
  description: "Top-level compliance profile for the Republic of Paraguay, anchoring all statute and culture facts under ISO 3166 PRY.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    countryName: str(),
    domainSlug: str(),
    governorId: str(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteFact = defineObject({
  apiName: "StatuteFact",
  displayName: "Statute Fact",
  pluralDisplayName: "Statute Facts",
  description: "A single statute-level fact from the Paraguay statute catalog, covering procurement, tax, and business registration requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factKey: str(),
    category: str(),
    authorityName: str(),
    requirementText: str(),
    isMandatory: bool(),
    effectiveDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFact = defineObject({
  apiName: "CultureFact",
  displayName: "Culture Fact",
  pluralDisplayName: "Culture Facts",
  description: "A single culture-catalog fact for Paraguay, covering national dishes, protected products, beverages, crafts, festivals, and heritage sites.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factKey: str(),
    cultureCategory: str(),
    nameEs: str(),
    nameEn: str(),
    provenanceNote: str(),
    catalogVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementAuthority = defineObject({
  apiName: "ProcurementAuthority",
  displayName: "Procurement Authority",
  pluralDisplayName: "Procurement Authoritys",
  description: "A government procurement authority in Paraguay, such as DNCP or SICP, governing public contracting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorityCode: str(),
    authorityNameEs: str(),
    authorityNameEn: str(),
    systemName: str(),
    isActive: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorRegistration = defineObject({
  apiName: "OperatorRegistration",
  displayName: "Operator Registration",
  pluralDisplayName: "Operator Registrations",
  description: "Registration record for the already-incorporated operator seeking to enter Paraguay public contracts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rucNumber: str(),
    commercialRegistrationId: str(),
    incorporationDate: ts(),
    isComplianceVerified: bool(),
    verificationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditEntry = defineObject({
  apiName: "ComplianceAuditEntry",
  displayName: "Compliance Audit Entry",
  pluralDisplayName: "Compliance Audit Entrys",
  description: "An immutable audit-ledger entry recording a compliance check or verification event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditTimestamp: ts(),
    checkType: str(),
    result: str(),
    notes: str(),
    ledgerSequence: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCountryHasStatuteFacts = defineLink({
  apiName: "countryHasStatuteFacts",
  one: {
    object: objCountryComplianceProfile,
    metadata: {
      apiName: "statuteFacts",
      displayName: "statuteFacts",
      pluralDisplayName: "statuteFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteFact,
    metadata: {
      apiName: "countryProfile",
      displayName: "countryProfile",
      pluralDisplayName: "countryProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCountryHasCultureFacts = defineLink({
  apiName: "countryHasCultureFacts",
  one: {
    object: objCountryComplianceProfile,
    metadata: {
      apiName: "cultureFacts",
      displayName: "cultureFacts",
      pluralDisplayName: "cultureFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureFact,
    metadata: {
      apiName: "countryProfile",
      displayName: "countryProfile",
      pluralDisplayName: "countryProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteFactGovernsAuthority = defineLink({
  apiName: "statuteFactGovernsAuthority",
  one: {
    object: objStatuteFact,
    metadata: {
      apiName: "governingAuthorities",
      displayName: "governingAuthorities",
      pluralDisplayName: "governingAuthorities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementAuthority,
    metadata: {
      apiName: "governedStatuteFact",
      displayName: "governedStatuteFact",
      pluralDisplayName: "governedStatuteFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorRegistrationHasAuditEntries = defineLink({
  apiName: "operatorRegistrationHasAuditEntries",
  one: {
    object: objOperatorRegistration,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAuditEntry,
    metadata: {
      apiName: "operatorRegistration",
      displayName: "operatorRegistration",
      pluralDisplayName: "operatorRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorRegistrationVerifiedAgainstCountry = defineLink({
  apiName: "operatorRegistrationVerifiedAgainstCountry",
  one: {
    object: objOperatorRegistration,
    metadata: {
      apiName: "verifiedCountryProfiles",
      displayName: "verifiedCountryProfiles",
      pluralDisplayName: "verifiedCountryProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCountryComplianceProfile,
    metadata: {
      apiName: "verifyingRegistrations",
      displayName: "verifyingRegistrations",
      pluralDisplayName: "verifyingRegistrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyCountryCompliance = defineCreateObjectAction({
  objectType: objCountryComplianceProfile,
  apiName: "verify-country-compliance",
  displayName: "Verify Country Compliance",
  description: "Re-verify all statute facts under the country compliance profile against live government sources (DNCP, SET).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3166Code: reqStr(),
    countryName: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorRuc = defineCreateObjectAction({
  objectType: objOperatorRegistration,
  apiName: "register-operator-ruc",
  displayName: "Register Operator RUC",
  description: "Create or update an operator registration record with the RUC number and commercial registration details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rucNumber: reqStr(),
    commercialRegistrationId: reqStr(),
    incorporationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceAuditEntry,
  apiName: "record-compliance-audit",
  displayName: "Record Compliance Audit",
  description: "Append a new immutable audit-ledger entry recording a compliance check result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditTimestamp: reqTs(),
    checkType: reqStr(),
    result: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshCultureCatalog = defineCreateObjectAction({
  objectType: objCultureFact,
  apiName: "refresh-culture-catalog",
  displayName: "Refresh Culture Catalog",
  description: "Regenerate culture facts from the source-of-truth catalog (src/culture/facts.cljk) and update derived DataScript tx-data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factKey: reqStr(),
    cultureCategory: reqStr(),
    nameEs: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateProcurementAuthority = defineCreateObjectAction({
  objectType: objProcurementAuthority,
  apiName: "deactivate-procurement-authority",
  displayName: "Deactivate Procurement Authority",
  description: "Mark a procurement authority as inactive when its official surface is no longer reachable or verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorityCode: reqStr(),
    authorityNameEs: reqStr(),
    authorityNameEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
