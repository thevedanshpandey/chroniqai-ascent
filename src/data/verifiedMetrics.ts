export interface VerifiedMetricItem {
  id: string;
  value: string;
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel: string;
  accent?: boolean;
}

// Single source of truth for site-wide verified client track record
// Validated against REAL_CASE_STUDIES cohort (#01-#08: 58 closed clients) & firm partner records
export const VERIFIED_METRICS: VerifiedMetricItem[] = [
  {
    id: "arr",
    value: "$2.64M+",
    target: 2.64,
    decimals: 2,
    prefix: "$",
    suffix: "M+",
    label: "Net Client ARR",
    sublabel: "Annualized recurring client revenue",
  },
  {
    id: "meetings",
    value: "1,500+",
    target: 1500,
    prefix: "",
    suffix: "+",
    label: "Meetings Booked",
    sublabel: "Sales-ready founder conversations",
    accent: true,
  },
  {
    id: "retainers",
    value: "58",
    target: 58,
    prefix: "",
    suffix: "",
    label: "Closed Retainers",
    sublabel: "Signed in 18 to 45 day sprints",
  },
  {
    id: "partners",
    value: "45+",
    target: 45,
    prefix: "",
    suffix: "+",
    label: "B2B Partners",
    sublabel: "Agencies, SaaS & advisory firms",
  },
];
