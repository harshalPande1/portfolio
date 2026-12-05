export interface ContactLinks {
  email: string;
  linkedin: string;
  github: string;
}

export interface Fact {
  label: string;
  /** Use `{years}` to insert the computed years of experience. */
  value: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  /** ISO date your professional experience started, used to compute years of experience. */
  experienceStart: string;
  contact: ContactLinks;
  /** Paragraphs for the About section. Use `{years}` to insert years of experience. */
  about: string[];
  facts: Fact[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface MetricPoint {
  label: string;
  value: number;
}

export interface Metric {
  title: string;
  unit: string;
  before: MetricPoint;
  after: MetricPoint;
  note: string;
}

export interface MonthYear {
  /** Shown on the page, e.g. "Dec 2022". */
  label: string;
  /** Machine-readable value for <time>, e.g. "2022-12". */
  dateTime: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  start: MonthYear;
  /** Leave out for a current role; the page shows "Present". */
  end?: MonthYear;
  /** Wrap text in **double asterisks** to highlight it. */
  highlights: string[];
  metric?: Metric;
  keyProject?: { name: string; href: string };
}

export interface NamedItem {
  name: string;
  detail?: string;
}

export interface Project {
  name: string;
  summary: string;
  role: string;
  company: string;
  stack: string[];
  pipeline: {
    title: string;
    stages: string[];
    note: string;
  };
  workManagement: {
    title: string;
    items: NamedItem[];
  };
  ai: {
    title: string;
    items: NamedItem[];
  };
  access: {
    title: string;
    text: string;
  };
  data: {
    title: string;
    items: string[];
  };
}

/** A smaller project shown as a link with a short description. */
export interface ProjectLink {
  name: string;
  description: string;
  url: string;
  /** Text for the link, usually the domain. */
  linkLabel: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  issued: MonthYear;
  credentialId: string;
  href: string;
}
