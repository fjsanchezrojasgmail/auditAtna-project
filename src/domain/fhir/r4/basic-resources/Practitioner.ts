
export interface Practitioner {
  resourceType: "Practitioner";

  id?: string;

  meta?: {
    versionId?: string;
    lastUpdated?: string;
    profile?: string[];
  };

  identifier?: Identifier[];

  active?: boolean;

  name?: HumanName[];

  telecom?: ContactPoint[];

  address?: Address[];

  gender?: "male" | "female" | "other" | "unknown";

  birthDate?: string;

  qualification?: PractitionerQualification[];

  communication?: CodeableConcept[];
}

export interface Identifier {
  use?: "usual" | "official" | "temp" | "secondary" | "old";
  system?: string;
  value?: string;
}

export interface HumanName {
  use?: "usual" | "official" | "temp" | "nickname" | "anonymous" | "old" | "maiden";
  text?: string;
  family?: string;
  given?: string[];
  prefix?: string[];
  suffix?: string[];
}

export interface ContactPoint {
  system?: "phone" | "fax" | "email" | "pager" | "url" | "sms" | "other";
  value?: string;
  use?: "home" | "work" | "temp" | "old" | "mobile";
  rank?: number;
}

export interface Address {
  use?: "home" | "work" | "temp" | "old";
  type?: "postal" | "physical" | "both";
  text?: string;
  line?: string[];
  city?: string;
  district?: string;
  state?: string;
  postalCode?: string;
  country?: string;
}

export interface PractitionerQualification {
  identifier?: Identifier[];
  code: CodeableConcept;
  period?: {
    start?: string;
    end?: string;
  };
  issuer?: {
    reference?: string;
    display?: string;
  };
}

export interface CodeableConcept {
  coding?: Coding[];
  text?: string;
}

export interface Coding {
  system?: string;
  version?: string;
  code?: string;
  display?: string;
}
