export interface FunnelStep {
  label: string;
  value: string;
  note?: string;
}

export interface TimelinePhase {
  dayRange: string;
  title: string;
  description: string;
}

export interface BenchmarkMetric {
  metric: string;
  value: string;
  context: string;
}

export interface CaseStudyFAQ {
  question: string;
  answer: string;
}

export interface CaseStudyItem {
  number: string;
  slug: string;
  clientType: string;
  shortTitle: string;
  duration: string;
  revenueOutcome: string;
  revenueType: string;
  rating?: number;
  headline: string;
  shortSummary: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  publishDate: string;
  directAnswer: string;
  executiveSummary: string;
  prospects: string;
  accepts: string;
  replies: string;
  interested: string;
  qualifiedConversations: string;
  meetings: string;
  clients: string;
  funnelSteps: FunnelStep[];
  timeline: TimelinePhase[];
  challenge: string;
  architectureBuilt: string[];
  strategicTakeaways: string[];
  benchmarks: BenchmarkMetric[];
  faqs: CaseStudyFAQ[];
}

export const REAL_CASE_STUDIES: CaseStudyItem[] = [
  {
    number: "01",
    slug: "performance-marketing-agency-25k-linkedin-outbound",
    clientType: "Performance Marketing Agency",
    shortTitle: "Performance Marketing Agency ($25K in 24 Days)",
    duration: "24 Days",
    revenueOutcome: "+$25K New Revenue",
    revenueType: "Recurring Client Revenue",
    headline: "How a Performance Marketing Agency Closed 7 Retainer Clients and $25K Revenue in 24 Days",
    shortSummary: "1,750 prospects → 32 meetings → 7 closed clients in 24 days using Heyreach inbox infrastructure and problem-focused LinkedIn outreach.",
    seoTitle: "Performance Marketing Agency Case Study: +$25K Revenue in 24 Days | ChroniqAI",
    seoDescription: "Verified B2B LinkedIn outbound case study: a Performance Marketing Agency turned 1,750 prospects into 870 accepts, 32 meetings, and $25,000 in new recurring revenue in 24 days.",
    keywords: "performance marketing agency case study, LinkedIn lead generation case study, B2B agency client acquisition, Heyreach outbound infrastructure, ChroniqAI Gravity results",
    publishDate: "2026-10-12",
    directAnswer: "In 24 days, ChroniqAI Gravity helped a Performance Marketing Agency contact 1,750 decision-makers on LinkedIn, generating 870 connection accepts (49.7%), 138 replies, 76 interested prospects, 39 qualified conversations, 32 sales meetings, and 7 closed retainer clients totaling $25,000 in new recurring revenue.",
    executiveSummary: "Facing inconsistent referrals and rising paid media acquisition costs, this performance marketing agency needed a predictable B2B pipeline targeting high-ticket growth brands. Within 24 days of deploying ChroniqAI Gravity's Heyreach inbox architecture and problem-framed messaging, the campaign converted 1,750 prospects into 32 sales calls and 7 paying clients ($25K new recurring revenue).",
    prospects: "1,750",
    accepts: "870",
    replies: "138",
    interested: "76",
    qualifiedConversations: "39",
    meetings: "32",
    clients: "7",
    funnelSteps: [
      { label: "Prospects Reached", value: "1,750" },
      { label: "Accepts", value: "870", note: "49.7% accept rate" },
      { label: "Replies", value: "138", note: "15.9% reply rate" },
      { label: "Interested", value: "76", note: "55.1% positive intent" },
      { label: "Qualified Conversations", value: "39" },
      { label: "Meetings Booked", value: "32" },
      { label: "Clients Closed", value: "7", note: "21.9% close rate" },
      { label: "New Revenue", value: "$25K" },
    ],
    timeline: [
      {
        dayRange: "Day 1 – 3",
        title: "ICP & Architecture",
        description: "Defined high-ticket buyer criteria, configured Heyreach inbox infrastructure, and prepared problem-focused outreach scripts.",
      },
      {
        dayRange: "Day 4 – 7",
        title: "First Traction Wave",
        description: "450+ connection accepts, 18 qualified inbound replies, and first 5 decision-maker meetings placed on calendar.",
      },
      {
        dayRange: "Day 8 – 16",
        title: "Pipeline Compounding",
        description: "76 positive conversations engaged, 22 sales calls held, and first 3 high-ticket clients signed ($11,000 cash).",
      },
      {
        dayRange: "Day 17 – 24",
        title: "Target Reached ($25K)",
        description: "32 total meetings held, 7 total clients closed, reaching $25,000 in new recurring client revenue.",
      },
    ],
    challenge: "Performance marketing agencies compete in one of the most saturated B2B markets on LinkedIn. Decision-makers routinely ignore generic ROAS audits and copy-paste agency pitches. The agency needed to bypass cold resistance, maintain high account safety across outbound senders, and generate qualified sales conversations within a sub-30-day window.",
    architectureBuilt: [
      "Tight high-ticket buyer criteria filtering out low-budget advertisers before any connection request was sent.",
      "Dedicated Heyreach inbox routing and account warmup architecture to preserve sender reputation at scale.",
      "Problem-focused conversational scripts centered on attribution blind spots and wasted ad spend rather than premature sales pitches.",
      "Rapid reply qualification workflow that moved 76 interested prospects smoothly into 39 deep dialogues and 32 booked meetings.",
    ],
    strategicTakeaways: [
      "49.7% connection acceptance proved that tight ICP filtering outperforms broad volume targeting.",
      "55.1% of all replies expressed genuine interest because the initial opener diagnosed a concrete bottleneck.",
      "First $11,000 cash was collected by Day 16, proving fast payback inside the first three weeks.",
    ],
    benchmarks: [
      { metric: "Connection Acceptance Rate", value: "49.7%", context: "870 accepted from 1,750 prospects" },
      { metric: "Reply Conversion Rate", value: "15.9%", context: "138 replies from accepted connections" },
      { metric: "Positive Interest Ratio", value: "55.1%", context: "76 interested out of 138 replies" },
      { metric: "Meeting-to-Client Close Rate", value: "21.9%", context: "7 retainers signed across 32 calls" },
    ],
    faqs: [
      {
        question: "How long did it take the Performance Marketing Agency to book its first sales calls?",
        answer: "The first 5 decision-maker meetings were placed on the agency's calendar between Days 4 and 7, alongside 450+ connection accepts and 18 qualified inbound replies.",
      },
      {
        question: "What was the total conversion funnel for this 24-day campaign?",
        answer: "From 1,750 prospects reached, 870 accepted, 138 replied, 76 showed interest, 39 entered qualified conversations, 32 booked meetings, and 7 signed as paying clients generating $25,000 in new revenue.",
      },
      {
        question: "What outbound infrastructure powered the campaign?",
        answer: "ChroniqAI configured Heyreach inbox infrastructure paired with strict ICP segmentation and problem-focused outreach scripts.",
      },
    ],
  },
  {
    number: "02",
    slug: "content-marketing-agency-18k-linkedin-client-acquisition",
    clientType: "Content Marketing Agency",
    shortTitle: "Content Marketing Agency ($18K in 21 Days)",
    duration: "21 Days",
    revenueOutcome: "+$18K New Revenue",
    revenueType: "Recurring Brand Retainers",
    headline: "How a Content Marketing Agency Unlocked $18K in Recurring Retainers in Just 21 Days",
    shortSummary: "1,109 prospects → 451 accepts → 15 meetings → 3 tier-1 brand retainers closed in 21 days at a $6K average retainer value.",
    seoTitle: "Content Marketing Agency Case Study: +$18K Revenue in 21 Days | ChroniqAI",
    seoDescription: "See how a Content Marketing Agency converted 1,109 targeted brand founders into 15 high-intent discovery calls and $18,000 in recurring client revenue in 21 days.",
    keywords: "content marketing agency case study, B2B retainer client acquisition, LinkedIn outbound for agencies, high-ticket content agency growth, ChroniqAI case study",
    publishDate: "2026-10-15",
    directAnswer: "Over a 21-day sprint, ChroniqAI Gravity targeted 1,109 high-growth brand founders for a Content Marketing Agency, yielding 451 connection accepts (40.7%), 38 replies, 26 interested leads, 20 qualified conversations, 15 discovery calls, and 3 tier-1 retainers worth $18,000 in new recurring revenue.",
    executiveSummary: "Selling high-ticket organic distribution and content engines requires reaching founders who already understand the compounding value of authority but lack internal execution bandwidth. In 21 days, ChroniqAI filtered 1,109 brand founders, drove 451 accepts, booked 15 discovery calls, and closed 3 tier-1 recurring retainers totaling $18,000.",
    prospects: "1,109",
    accepts: "451",
    replies: "38",
    interested: "26",
    qualifiedConversations: "20",
    meetings: "15",
    clients: "3",
    funnelSteps: [
      { label: "Prospects Reached", value: "1,109" },
      { label: "Accepts", value: "451", note: "40.7% accept rate" },
      { label: "Replies", value: "38" },
      { label: "Interested", value: "26", note: "68.4% of replies" },
      { label: "Qualified Conversations", value: "20" },
      { label: "Meetings Booked", value: "15" },
      { label: "Clients Closed", value: "3", note: "$6K avg retainer" },
      { label: "New Revenue", value: "$18K" },
    ],
    timeline: [
      {
        dayRange: "Day 1 – 4",
        title: "ICP Segmentation",
        description: "Filtered 1,100+ high-growth brand founders seeking organic distribution & content engines; launched conversational sequences.",
      },
      {
        dayRange: "Day 5 – 9",
        title: "Engagement Surge",
        description: "451 accepted connections (40.7% acceptance rate) and 26 positive replies expressing direct content bottleneck pain.",
      },
      {
        dayRange: "Day 10 – 16",
        title: "Calendar Saturation",
        description: "Conducted 20 qualified dialogues and slotted 15 high-intent discovery calls on agency leadership calendars.",
      },
      {
        dayRange: "Day 17 – 21",
        title: "Target Reached ($18K)",
        description: "Closed 3 recurring retainers with tier-1 brands, unlocking $18,000 in new recurring client revenue.",
      },
    ],
    challenge: "Content agencies often struggle with long sales cycles because prospects view content as a 'nice-to-have' unless approached during an active distribution bottleneck. Sending generic portfolio links yields low reply quality and tire-kickers.",
    architectureBuilt: [
      "Precision segmentation isolating 1,109 high-growth brand founders actively scaling organic channels.",
      "Conversational sequence architecture focused on executive content bottlenecks rather than creative deliverables.",
      "High-intent qualification filter that converted 68.4% of total replies (26 of 38) into interested prospects.",
      "Calendar saturation workflow placing 15 discovery calls directly onto leadership calendars within Day 16.",
    ],
    strategicTakeaways: [
      "68.4% positive-to-total-reply ratio shows how strongly organic distribution pain resonates with growth-stage founders.",
      "75% of qualified conversations (15 of 20) converted directly into scheduled discovery calls.",
      "Achieved full $18,000 recurring revenue target in just 3 weeks (21 days).",
    ],
    benchmarks: [
      { metric: "Connection Acceptance Rate", value: "40.7%", context: "451 accepted out of 1,109 prospects" },
      { metric: "Interested Share of Replies", value: "68.4%", context: "26 interested from 38 replies" },
      { metric: "Conversation-to-Meeting Rate", value: "75.0%", context: "15 meetings from 20 qualified dialogues" },
      { metric: "Average Deal Size", value: "$6,000", context: "3 tier-1 retainers totaling $18,000" },
    ],
    faqs: [
      {
        question: "How quickly did the Content Marketing Agency reach its $18K revenue target?",
        answer: "The campaign reached $18,000 in new recurring revenue in 21 days by closing 3 retainers with tier-1 brands.",
      },
      {
        question: "Who was targeted in the Content Marketing Agency outbound campaign?",
        answer: "We filtered 1,109 high-growth brand founders seeking scalable organic distribution and founder-led content engines.",
      },
      {
        question: "How many meetings were required to close 3 tier-1 retainers?",
        answer: "15 high-intent discovery calls were slotted on agency leadership calendars, converting 20% (3 clients) into recurring retainers.",
      },
    ],
  },
  {
    number: "03",
    slug: "digital-marketing-agency-23k-b2b-pipeline",
    clientType: "Digital Marketing Agency",
    shortTitle: "Digital Marketing Agency ($23K in 26 Days)",
    duration: "26 Days",
    revenueOutcome: "+$23K New Revenue",
    revenueType: "Recurring Client Contracts",
    headline: "How a Digital Marketing Agency Achieved 38.2% Reply Velocity and $23K New Revenue in 26 Days",
    shortSummary: "1,054 mid-market CMO prospects → 97 replies → 19 sales meetings → 4 new retainer contracts ($23K revenue) with <10 min AI response triage.",
    seoTitle: "Digital Marketing Agency Case Study: +$23K Revenue in 26 Days | ChroniqAI",
    seoDescription: "How a Digital Marketing Agency reached 1,054 enterprise CMOs with <10-minute AI response triage to generate 97 replies, 19 meetings, and $23,000 in new recurring revenue.",
    keywords: "digital marketing agency outbound case study, enterprise CMO LinkedIn outreach, AI response triage sales, ChroniqAI Gravity case study, B2B retainer pipeline",
    publishDate: "2026-10-18",
    directAnswer: "Over 26 days, ChroniqAI targeted 1,054 mid-market enterprise CMOs for a Digital Marketing Agency, using sub-10-minute AI response triage to generate 301 accepts, 97 replies, 32 interested decision-makers, 27 qualified conversations, 19 meetings, and 4 signed retainer contracts worth $23,000 in recurring revenue.",
    executiveSummary: "Enterprise CMOs evaluate digital agencies slowly when follow-ups lag. By combining sharp mid-market CMO targeting with <10-minute AI response triage, this digital marketing agency converted 301 accepts into 97 replies, 19 budget-qualified meetings, and 4 signed retainers worth $23,000 in 26 days.",
    prospects: "1,054",
    accepts: "301",
    replies: "97",
    interested: "32",
    qualifiedConversations: "27",
    meetings: "19",
    clients: "4",
    funnelSteps: [
      { label: "Prospects Reached", value: "1,054" },
      { label: "Accepts", value: "301" },
      { label: "Replies", value: "97", note: "38.2% reply velocity" },
      { label: "Interested", value: "32" },
      { label: "Qualified Conversations", value: "27" },
      { label: "Meetings Booked", value: "19" },
      { label: "Clients Closed", value: "4", note: "21.1% close rate" },
      { label: "New Revenue", value: "$23K" },
    ],
    timeline: [
      {
        dayRange: "Day 1 – 5",
        title: "Infrastructure & Launch",
        description: "Targeted mid-market enterprise CMOs; activated AI response triage to capture warm inbound leads in <10 minutes.",
      },
      {
        dayRange: "Day 6 – 12",
        title: "38.2% Reply Velocity",
        description: "97 replies generated with 32 decision-makers asking for pricing and audit breakdown calls.",
      },
      {
        dayRange: "Day 13 – 20",
        title: "19 Sales Meetings",
        description: "Executed 19 sales meetings with qualified prospects fitting all pre-set ICP budget thresholds.",
      },
      {
        dayRange: "Day 21 – 26",
        title: "Target Reached ($23K)",
        description: "Signed 4 new retainer contracts, securing $23,000 in new recurring client revenue.",
      },
    ],
    challenge: "Mid-market CMOs rarely wait hours for follow-ups after replying to an outreach touchpoint. Slow manual inbox management causes warm prospects requesting pricing or audit breakdowns to go cold before a meeting link is ever sent.",
    architectureBuilt: [
      "Mid-market enterprise CMO lead architecture calibrated around strict pre-set ICP budget thresholds.",
      "AI response triage capturing and routing warm inbound inquiries in under 10 minutes.",
      "Direct audit and pricing breakdown positioning that turned 97 replies into 32 explicit call requests.",
      "End-to-end calendar qualification verifying budget alignment across all 19 completed sales meetings.",
    ],
    strategicTakeaways: [
      "Sub-10-minute AI response triage preserved peak momentum, converting 32.2% of accepted connections into active replies.",
      "84.4% of interested prospects (27 of 32) advanced into qualified executive conversations.",
      "4 signed retainer contracts averaged $5,750/mo each across a 26-day cycle.",
    ],
    benchmarks: [
      { metric: "Reply Velocity", value: "38.2%", context: "97 replies generated across active threads" },
      { metric: "Interest-to-Qualified Rate", value: "84.4%", context: "27 qualified conversations from 32 interested CMOs" },
      { metric: "Qualified-to-Meeting Rate", value: "70.4%", context: "19 budget-verified meetings executed" },
      { metric: "Meeting Close Rate", value: "21.1%", context: "4 retainer contracts totaling $23,000" },
    ],
    faqs: [
      {
        question: "Why was AI response triage critical to this Digital Marketing Agency campaign?",
        answer: "Enterprise CMOs reply between meetings. Capturing warm replies in under 10 minutes kept 32 decision-makers engaged when they asked for pricing and audit breakdowns.",
      },
      {
        question: "How many meetings and clients were generated in 26 days?",
        answer: "The campaign delivered 19 budget-qualified sales meetings and closed 4 new retainer contracts worth $23,000 in recurring client revenue.",
      },
      {
        question: "What level of decision-maker responded to the campaign?",
        answer: "Outreach specifically targeted mid-market enterprise CMOs who met strict pre-set ICP budget criteria.",
      },
    ],
  },
  {
    number: "04",
    slug: "performance-marketing-ecommerce-27k-linkedin-meetings",
    clientType: "Performance Marketing Agency",
    shortTitle: "Performance Marketing Agency ($27.5K in 28 Days)",
    duration: "28 Days",
    revenueOutcome: "+$27.5K New Revenue",
    revenueType: "Recurring Monthly Retainers",
    headline: "Multi-Angle LinkedIn Outbound Generated 31 Founder Calls and $27.5K New Revenue in 28 Days",
    shortSummary: "2,328 e-commerce brand prospects → 521 accepts → 138 replies → 31 founder calls → 7 clients at $4K/mo average ($27.5K total).",
    seoTitle: "Performance Marketing E-Commerce Case Study: +$27.5K in 28 Days | ChroniqAI",
    seoDescription: "How multi-angle conversion tracking & CAC messaging turned 2,328 e-commerce founders into 31 sales meetings and $27,500 in new recurring revenue in 28 days.",
    keywords: "ecommerce performance marketing case study, LinkedIn outbound multi-angle testing, B2B agency pipeline, CAC problem framing outreach, ChroniqAI Gravity",
    publishDate: "2026-10-21",
    directAnswer: "In a 28-day campaign, ChroniqAI deployed 3 problem-framing scripts across 2,328 e-commerce brand founders for a Performance Marketing Agency, generating 521 accepts, 138 replies, 47 interested leads, 37 qualified conversations, 31 founder meetings, and 7 closed contracts totaling $27,500 in recurring revenue.",
    executiveSummary: "Scaling outbound to e-commerce brands requires testing which pain resonates fastest—tracking accuracy, rising CAC, or creative fatigue. Using 3 distinct problem-framing scripts across 2,328 prospects, ChroniqAI booked 31 founder meetings and closed 7 clients totaling $27,500 in new recurring revenue within 28 days.",
    prospects: "2,328",
    accepts: "521",
    replies: "138",
    interested: "47",
    qualifiedConversations: "37",
    meetings: "31",
    clients: "7",
    funnelSteps: [
      { label: "Prospects Reached", value: "2,328" },
      { label: "Accepts", value: "521" },
      { label: "Replies", value: "138", note: "26.5% reply rate" },
      { label: "Interested", value: "47" },
      { label: "Qualified Conversations", value: "37" },
      { label: "Meetings Booked", value: "31" },
      { label: "Clients Closed", value: "7", note: "22.6% close rate" },
      { label: "New Revenue", value: "$27.5K" },
    ],
    timeline: [
      {
        dayRange: "Day 1 – 6",
        title: "Multi-Angle Testing",
        description: "Deployed 3 distinct problem-framing scripts testing conversion tracking and CAC pains across e-commerce brands.",
      },
      {
        dayRange: "Day 7 – 14",
        title: "521 Accepts & 138 Replies",
        description: "Rapid conversion to 47 verified interested leads; initiated frictionless qualification calls.",
      },
      {
        dayRange: "Day 15 – 22",
        title: "31 Calls Conducted",
        description: "Conducted 31 high-value meetings with Founders, closing first 4 contracts at $4,000/mo average.",
      },
      {
        dayRange: "Day 23 – 28",
        title: "Target Reached ($27.5K)",
        description: "Closed 3 additional clients, pushing overall campaign haul to $27,500 in new recurring client revenue.",
      },
    ],
    challenge: "Relying on a single cold outreach message leaves pipeline results to guesswork. This performance agency needed rapid multi-variant testing across a large e-commerce founder pool without sacrificing personalization or message deliverability.",
    architectureBuilt: [
      "Concurrent 3-angle script testing targeting conversion tracking gaps and rising customer acquisition costs.",
      "High-volume prospect architecture covering 2,328 vetted e-commerce decision-makers.",
      "Frictionless qualification routing turning 47 interested leads into 37 qualified conversations and 31 founder calls.",
      "Structured closing cadence securing 4 contracts by Day 22 and 3 additional contracts by Day 28.",
    ],
    strategicTakeaways: [
      "Multi-angle problem framing drove a 26.5% reply rate among accepted connections (138 replies from 521 accepts).",
      "83.8% of qualified conversations (31 of 37) converted into completed founder sales calls.",
      "7 closed retainers pushed recurring client revenue to $27,500 in 4 weeks.",
    ],
    benchmarks: [
      { metric: "Accept-to-Reply Rate", value: "26.5%", context: "138 replies from 521 accepted connections" },
      { metric: "Qualified-to-Call Rate", value: "83.8%", context: "31 founder calls from 37 qualified threads" },
      { metric: "Call-to-Client Close Rate", value: "22.6%", context: "7 closed clients across 31 meetings" },
      { metric: "Total 28-Day Revenue", value: "$27.5K", context: "Initial 4 deals at $4,000/mo + 3 follow-on deals" },
    ],
    faqs: [
      {
        question: "What angles drove replies from e-commerce founders in this campaign?",
        answer: "We tested 3 distinct problem-framing scripts centered on conversion tracking accuracy and rising customer acquisition costs (CAC), generating 138 replies from 521 accepts.",
      },
      {
        question: "How many meetings and deals closed inside 28 days?",
        answer: "31 meetings were conducted with brand founders, resulting in 7 closed clients and $27,500 in new recurring client revenue.",
      },
      {
        question: "What was the average deal value for the initial clients?",
        answer: "The first 4 contracts closed between Days 15 and 22 averaged $4,000/month, followed by 3 additional contracts by Day 28.",
      },
    ],
  },
  {
    number: "05",
    slug: "ai-creative-marketing-agency-45k-linkedin-scale",
    clientType: "AI Creative Marketing Agency",
    shortTitle: "AI Creative Marketing Agency ($45K in 35 Days)",
    duration: "35 Days",
    revenueOutcome: "+$45K New Revenue",
    revenueType: "Record Recurring Client Revenue",
    headline: "How an AI Creative Marketing Agency Booked 74 Decision-Maker Calls and $45K Revenue in 35 Days",
    shortSummary: "2,859 prospects → 1,321 accepts (46.2%) → 166 replies → 74 meetings → 19 paying clients onboarded ($45K new revenue).",
    seoTitle: "AI Creative Marketing Agency Case Study: +$45K Revenue in 35 Days | ChroniqAI",
    seoDescription: "Record B2B LinkedIn outbound scale: 2,859 prospects turned into 1,321 accepts, 74 booked meetings, and 19 closed clients ($45,000 new revenue) in 35 days.",
    keywords: "AI creative agency case study, high-scale LinkedIn outbound, 74 sales meetings B2B, AI qualification workflow, ChroniqAI Gravity case study",
    publishDate: "2026-10-25",
    directAnswer: "In 35 days, ChroniqAI Gravity scaled LinkedIn outreach to 2,859 accounts for an AI Creative Marketing Agency, achieving 1,321 accepts (46.2%), 166 replies, 102 warm interested leads, 89 qualified conversations, 74 decision-maker meetings, and 19 closed paying clients totaling $45,000 in new recurring revenue.",
    executiveSummary: "Proving that high outbound volume does not have to sacrifice conversion quality, this AI creative marketing agency reached 2,859 prospects over 35 days. With a 46.2% acceptance rate and AI qualification workflows, the campaign booked 74 meetings in two weeks and onboarded 19 paying clients for a record $45,000 in new revenue.",
    prospects: "2,859",
    accepts: "1,321",
    replies: "166",
    interested: "102",
    qualifiedConversations: "89",
    meetings: "74",
    clients: "19",
    funnelSteps: [
      { label: "Prospects Reached", value: "2,859" },
      { label: "Accepts", value: "1,321", note: "46.2% accept rate" },
      { label: "Replies", value: "166" },
      { label: "Interested", value: "102", note: "61.4% of replies" },
      { label: "Qualified Conversations", value: "89" },
      { label: "Meetings Booked", value: "74" },
      { label: "Clients Closed", value: "19", note: "25.7% close rate" },
      { label: "New Revenue", value: "$45K" },
    ],
    timeline: [
      {
        dayRange: "Day 1 – 7",
        title: "High-Scale Onboarding",
        description: "Scaled outreach pool to 2,859 accounts; 1,321 accepted (46.2% acceptance rate), producing immediate inbound inquiries.",
      },
      {
        dayRange: "Day 8 – 17",
        title: "102 Warm Inbounds",
        description: "Generated 102 interested prospects; AI qualification workflow converted 89 into deep buying conversations.",
      },
      {
        dayRange: "Day 18 – 27",
        title: "74 Pipeline Meetings",
        description: "74 decision-maker calls completed across 10 business days; locked in first 11 agency clients.",
      },
      {
        dayRange: "Day 28 – 35",
        title: "Target Reached ($45K)",
        description: "19 total paying accounts onboarded, reaching a record $45,000 in new recurring client revenue.",
      },
    ],
    challenge: "Most agencies break when attempting high-scale outreach: connection acceptance drops, inboxes become unmanageable, and warm leads slip through the cracks. The AI creative agency needed enterprise-grade scale paired with automated qualification to sustain 7+ sales calls per day.",
    architectureBuilt: [
      "Multi-sender scale infrastructure cleanly onboarding 2,859 targeted accounts at a 46.2% acceptance rate.",
      "AI qualification workflow triaging 102 interested prospects and advancing 89 into deep buying conversations.",
      "High-velocity calendar orchestration executing 74 decision-maker calls within a 10-business-day sprint.",
      "Pipeline closing cadence that converted 11 initial deals by Day 27 and 19 total paying accounts by Day 35.",
    ],
    strategicTakeaways: [
      "Achieved 46.2% acceptance even at 2,859-prospect scale, validating profile positioning and targeting.",
      "AI qualification converted 87.3% of interested prospects (89 of 102) into structured buying dialogues.",
      "25.7% close rate across 74 meetings delivered 19 new clients and $45,000 in new recurring revenue.",
    ],
    benchmarks: [
      { metric: "Connection Acceptance Rate", value: "46.2%", context: "1,321 accepted from 2,859 accounts" },
      { metric: "Interested Share of Replies", value: "61.4%", context: "102 interested from 166 replies" },
      { metric: "Meeting Velocity", value: "7.4 Calls/Day", context: "74 calls completed across 10 business days" },
      { metric: "Meeting Close Rate", value: "25.7%", context: "19 paying clients onboarded ($45K)" },
    ],
    faqs: [
      {
        question: "How did the AI Creative Marketing Agency handle 74 sales calls without losing lead quality?",
        answer: "Our AI qualification workflow pre-screened 102 warm inquiries and converted 89 into structured buying dialogues before routing only qualified decision-makers to the calendar.",
      },
      {
        question: "What was the close rate on those 74 pipeline meetings?",
        answer: "19 of the 74 meetings converted into paying accounts—a 25.7% close rate generating $45,000 in new recurring revenue within 35 days.",
      },
      {
        question: "Did scaling to 2,859 prospects hurt LinkedIn acceptance rates?",
        answer: "No. Despite the high outreach volume, the campaign maintained a 46.2% acceptance rate (1,321 accepts).",
      },
    ],
  },
  {
    number: "06",
    slug: "gtm-agency-29k-mrr-b2b-saas-outbound",
    clientType: "GTM Agency",
    shortTitle: "GTM Agency (+$29K New MRR in 45 Days)",
    duration: "45 Days",
    revenueOutcome: "+$29K New MRR",
    revenueType: "Monthly Recurring Revenue",
    headline: "How a GTM Agency Added $29K in New MRR Targeting B2B Software Founders in 45 Days",
    shortSummary: "959 B2B SaaS prospects → 465 accepts (48.5%) → 101 replies (22.4%) → 57 interested (57%) → 31 meetings → 7 clients ($29K MRR).",
    seoTitle: "GTM Agency Case Study: +$29K New MRR in 45 Days | ChroniqAI",
    seoDescription: "Verified B2B GTM agency case study: 959 software founders turned into a 48.5% accept rate, 22.4% reply rate, 31 meetings, and $29,000 in new MRR in 45 days.",
    keywords: "GTM agency case study, B2B SaaS founder outbound, VP Growth LinkedIn acquisition, MRR growth case study, ChroniqAI Gravity",
    publishDate: "2026-10-29",
    directAnswer: "In 45 days, ChroniqAI Gravity helped a GTM Agency reach 959 B2B software founders and VP Growth leaders, delivering 465 accepts (48.5%), 101 replies (22.4%), 57 interested prospects (57%), 42 qualified conversations, 31 booked meetings, and 7 enterprise retainers adding $29,000 in new MRR.",
    executiveSummary: "Selling Go-To-Market architecture to B2B software founders and VP Growth leaders is the ultimate credibility test—buyers recognize automated spam instantly. By targeting just 959 verified SaaS executives with tailored offer angles, this GTM agency achieved a 48.5% accept rate, 22.4% reply rate, and $29,000 in new MRR.",
    prospects: "959",
    accepts: "465 (48.5%)",
    replies: "101 (22.4%)",
    interested: "57 (57%)",
    qualifiedConversations: "42",
    meetings: "31",
    clients: "7",
    funnelSteps: [
      { label: "Prospects Reached", value: "959" },
      { label: "Accepts", value: "465", note: "48.5% accept rate" },
      { label: "Replies", value: "101", note: "22.4% reply rate" },
      { label: "Interested", value: "57", note: "57% interest rate" },
      { label: "Qualified Conversations", value: "42" },
      { label: "Meetings Booked", value: "31" },
      { label: "Clients Closed", value: "7", note: "$4.1K avg MRR" },
      { label: "New MRR", value: "$29K MRR" },
    ],
    timeline: [
      {
        dayRange: "Day 1 – 10",
        title: "ICP & Architecture",
        description: "Targeted 959 verified B2B software founders and VP Growth leaders with personalized offer angles.",
      },
      {
        dayRange: "Day 11 – 22",
        title: "48.5% Acceptance Surge",
        description: "465 accepted connections and 101 replies in under 48 hours; 100 leads tagged for immediate follow-up.",
      },
      {
        dayRange: "Day 23 – 35",
        title: "57 Inbound Buying Inquiries",
        description: "57 prospects tagged as highly interested; automated routing placed 31 decision-maker meetings on calendar.",
      },
      {
        dayRange: "Day 36 – 45",
        title: "Target Reached ($29K MRR)",
        description: "Closed 7 enterprise retainers, adding $29,000 in recurring monthly revenue.",
      },
    ],
    challenge: "B2B software founders and VP Growth executives are among the hardest audiences to convert cold because they run outbound teams themselves. Only crisp, hyper-relevant GTM hypotheses earn executive attention.",
    architectureBuilt: [
      "Curated 959-account target list exclusively composed of B2B SaaS founders and VP Growth decision-makers.",
      "Personalized offer angles aligned with software pipeline expansion and outbound bottleneck relief.",
      "Real-time lead tagging surfacing 100 priority follow-up threads and 57 high-intent buying inquiries.",
      "Automated calendar routing scheduling 31 executive meetings and closing 7 enterprise retainers.",
    ],
    strategicTakeaways: [
      "Precision beats spray-and-pray: fewer than 1,000 prospects produced $29,000 in new MRR ($348K annualized ARR).",
      "57% of replies (57 of 101) converted directly into high-interest buying inquiries.",
      "Closed 7 enterprise retainers averaging ~$4,142/mo MRR per client.",
    ],
    benchmarks: [
      { metric: "Connection Acceptance Rate", value: "48.5%", context: "465 accepted from 959 SaaS executives" },
      { metric: "Reply Rate", value: "22.4%", context: "101 replies generated" },
      { metric: "Positive Interest Rate", value: "57.0%", context: "57 high-intent inquiries from replies" },
      { metric: "Annualized Run-Rate Added", value: "$348K ARR", context: "$29,000/mo MRR across 7 retainers" },
    ],
    faqs: [
      {
        question: "How many prospects were needed to generate $29K MRR for the GTM Agency?",
        answer: "Only 959 verified B2B software founders and VP Growth leaders were targeted, proving that laser ICP precision yields high enterprise MRR without burning large TAMs.",
      },
      {
        question: "What were the acceptance and reply benchmarks for SaaS founders?",
        answer: "The campaign achieved a 48.5% connection acceptance rate (465 accepts), a 22.4% reply rate (101 replies), and a 57% positive interest rate (57 interested).",
      },
      {
        question: "How many enterprise retainers closed over the 45 days?",
        answer: "From 31 booked decision-maker meetings, the GTM Agency closed 7 enterprise retainers adding $29,000 in monthly recurring revenue.",
      },
    ],
  },
  {
    number: "07",
    slug: "b2b-lead-gen-agency-34k-mrr-linkedin-system",
    clientType: "B2B Lead Gen Agency",
    shortTitle: "B2B Lead Gen Agency (+$34K New MRR in 39 Days)",
    duration: "39 Days",
    revenueOutcome: "+$34K New MRR",
    revenueType: "Monthly Recurring Revenue",
    headline: "58.3% Accept Rate & $34K New MRR From Just 528 Prospects for a B2B Lead Gen Agency",
    shortSummary: "528 tier-1 prospects → 308 accepts (58.3%) → 67 replies (23%) → 38 interested (57.6%) → 22 meetings → 6 clients ($34K MRR).",
    seoTitle: "B2B Lead Gen Agency Case Study: +$34K New MRR in 39 Days | ChroniqAI",
    seoDescription: "How a B2B Lead Gen Agency achieved a 58.3% acceptance rate and $34,000 in new MRR from just 528 tier-1 prospects over 39 days using ChroniqAI Gravity.",
    keywords: "B2B lead gen agency case study, 58% LinkedIn acceptance rate, high-ticket MRR outbound, tier-1 ICP targeting, ChroniqAI Gravity",
    publishDate: "2026-11-01",
    directAnswer: "Across 39 days, ChroniqAI Gravity helped a B2B Lead Gen Agency convert a focused list of 528 tier-1 prospects into 308 accepts (58.3%), 67 replies (23%), 38 interested prospects (57.6%), 28 qualified conversations, 22 sales calls, and 6 high-ticket clients worth $34,000 in new MRR ($5,667/mo average).",
    executiveSummary: "High-ticket B2B lead generation requires impeccable proof-of-execution in your own outreach. With laser ICP targeting across just 528 tier-1 prospects, this B2B Lead Gen Agency achieved a remarkable 58.3% acceptance rate, 23% reply rate, 22 booked calls, and 6 high-ticket clients adding $34,000 in MRR.",
    prospects: "528",
    accepts: "308 (58.3%)",
    replies: "67 (23%)",
    interested: "38 (57.6%)",
    qualifiedConversations: "28",
    meetings: "22",
    clients: "6",
    funnelSteps: [
      { label: "Prospects Reached", value: "528" },
      { label: "Accepts", value: "308", note: "58.3% accept rate" },
      { label: "Replies", value: "67", note: "23.0% reply rate" },
      { label: "Interested", value: "38", note: "57.6% positive intent" },
      { label: "Qualified Conversations", value: "28" },
      { label: "Meetings Booked", value: "22" },
      { label: "Clients Closed", value: "6", note: "27.3% close rate" },
      { label: "New MRR", value: "$34K MRR" },
    ],
    timeline: [
      {
        dayRange: "Day 1 – 9",
        title: "Laser ICP Targeting",
        description: "Loaded 528 tier-1 agency prospects; initiated hyper-personalized problem-focused outreach copy.",
      },
      {
        dayRange: "Day 10 – 19",
        title: "58.3% Accept Benchmark",
        description: "308 decision-makers accepted; 67 replies generated immediately (23% reply conversion rate).",
      },
      {
        dayRange: "Day 20 – 30",
        title: "22 Qualified Calls Slotted",
        description: "38 prospects confirmed high interest; 22 qualified sales calls placed directly on client calendars.",
      },
      {
        dayRange: "Day 31 – 39",
        title: "Target Reached ($34K MRR)",
        description: "Signed 6 high-ticket clients, locking in $34,000 in monthly recurring revenue.",
      },
    ],
    challenge: "When a B2B lead generation agency reaches out cold, prospects judge their service quality instantly by the relevance of the first message. Low-effort templates undermine authority before the conversation even begins.",
    architectureBuilt: [
      "Ultra-targeted 528-account tier-1 list ensuring every connection had verifiable high-ticket fit.",
      "Hyper-personalized, problem-focused messaging elevating connection acceptance to 58.3%.",
      "High-intent qualification tracking converting 57.6% of replies into confirmed interest.",
      "Structured calendar slotting yielding 22 sales calls and a 27.3% close rate (6 clients at ~$5.67K/mo).",
    ],
    strategicTakeaways: [
      "Generated $64.39 in new MRR for every single prospect contacted (528 prospects → $34,000 MRR).",
      "27.3% meeting-to-client close rate reflects exceptional pre-call prospect qualification.",
      "Proved that a 500-person hyper-curated cohort can add $408K in annualized recurring revenue.",
    ],
    benchmarks: [
      { metric: "Connection Acceptance Rate", value: "58.3%", context: "308 accepted from 528 tier-1 prospects" },
      { metric: "Reply Conversion Rate", value: "23.0%", context: "67 immediate executive replies" },
      { metric: "Positive Interest Ratio", value: "57.6%", context: "38 prospects confirmed high interest" },
      { metric: "Meeting Close Rate", value: "27.3%", context: "6 high-ticket clients from 22 calls ($34K MRR)" },
    ],
    faqs: [
      {
        question: "How did the B2B Lead Gen Agency achieve a 58.3% LinkedIn connection acceptance rate?",
        answer: "Instead of mass-blasting thousands of loose filters, we curated 528 tier-1 prospects and paired executive profile optimization with hyper-personalized problem-focused copy.",
      },
      {
        question: "How much MRR was added per closed client in this 39-day campaign?",
        answer: "Closing 6 high-ticket clients added $34,000 in monthly recurring revenue—an average of roughly $5,667/month per retainer.",
      },
      {
        question: "What percentage of meetings turned into paying clients?",
        answer: "27.3% of booked calls closed (6 out of 22 meetings), demonstrating high buyer intent before prospects reached the calendar.",
      },
    ],
  },
  {
    number: "08",
    slug: "linkedin-personal-branding-agency-19k-mrr-18-days",
    clientType: "LinkedIn Personal Branding Agency",
    shortTitle: "LinkedIn Branding Agency (+$19K New MRR in 18 Days)",
    duration: "18 Days",
    revenueOutcome: "+$19K New MRR",
    revenueType: "Monthly Recurring Revenue",
    headline: "How a LinkedIn Personal Branding Agency Added $19K MRR in Just 18 Days",
    shortSummary: "1,339 brand prospects → 577 accepts (43.1%) → 114 replies (21.5%) → 66 interested (58.4%) → 34 meetings → 5 clients ($19K MRR).",
    seoTitle: "LinkedIn Personal Branding Agency Case Study: +$19K MRR in 18 Days | ChroniqAI",
    seoDescription: "Fastest 18-day B2B sprint: a LinkedIn Personal Branding Agency generated 577 accepts, 114 replies, 34 sales meetings, and $19,000 in new MRR.",
    keywords: "LinkedIn personal branding agency case study, 18 day outbound sprint, executive branding MRR growth, ChroniqAI Gravity results, B2B lead tagging",
    publishDate: "2026-11-05",
    directAnswer: "In an 18-day sprint, ChroniqAI Gravity sequenced 1,339 high-ticket brand accounts for a LinkedIn Personal Branding Agency, producing 577 accepts (43.1%), 114 replies (21.5%), 66 interested buyers (58.4%), 46 qualified conversations, 34 sales meetings, and 5 signed retainers adding $19,000 in monthly recurring revenue.",
    executiveSummary: "Founder personal branding buyers move fast when approached directly on the exact platform they want to monetize. Over an ultra-fast 18-day sprint, ChroniqAI sequenced 1,339 accounts, generated 114 replies with automated buyer-intent tagging, conducted 34 meetings, and closed 5 retainers adding $19,000 in MRR.",
    prospects: "1,339",
    accepts: "577 (43.1%)",
    replies: "114 (21.5%)",
    interested: "66 (58.4%)",
    qualifiedConversations: "46",
    meetings: "34",
    clients: "5",
    funnelSteps: [
      { label: "Prospects Reached", value: "1,339" },
      { label: "Accepts", value: "577", note: "43.1% accept rate" },
      { label: "Replies", value: "114", note: "21.5% reply rate" },
      { label: "Interested", value: "66", note: "58.4% positive intent" },
      { label: "Qualified Conversations", value: "46" },
      { label: "Meetings Booked", value: "34" },
      { label: "Clients Closed", value: "5", note: "$3.8K avg MRR" },
      { label: "New MRR", value: "$19K MRR" },
    ],
    timeline: [
      {
        dayRange: "Day 1 – 4",
        title: "Warming & System Launch",
        description: "Sequenced 1,339 high-ticket brand accounts; set up automated qualification workflows and lead tagging.",
      },
      {
        dayRange: "Day 5 – 9",
        title: "577 Accepts & Peak Replies",
        description: "Generated 577 accepts and 114 replies (21.5% reply rate); 113 leads tagged with intense buyer intent.",
      },
      {
        dayRange: "Day 10 – 14",
        title: "34 Sales Meetings Conducted",
        description: "66 interested buyers engaged; booked 34 qualified sales conversations with decision-makers.",
      },
      {
        dayRange: "Day 15 – 18",
        title: "Target Reached ($19K MRR)",
        description: "Signed 5 high-ticket client retainers, adding $19,000 in monthly recurring revenue.",
      },
    ],
    challenge: "Executive branding prospects evaluate agencies based on speed, positioning clarity, and immediate authority. Any manual bottleneck between a prospect's LinkedIn reply and calendar booking loses momentum during fast sprints.",
    architectureBuilt: [
      "Rapid warmup and launch infrastructure sequencing 1,339 high-ticket brand founder profiles.",
      "Automated qualification workflows and granular buyer-intent lead tagging (flagging 113 high-intent threads by Day 9).",
      "Accelerated booking pipeline converting 46 qualified dialogues into 34 sales meetings by Day 14.",
      "Closing execution signing 5 high-ticket retainers ($3,800/mo average) by Day 18.",
    ],
    strategicTakeaways: [
      "Fastest revenue sprint in this cohort: $19,000 MRR ($228K annualized run-rate) added in just 18 days.",
      "58.4% of replies converted into interested buyers (66 of 114 replies).",
      "Automated lead tagging eliminated inbox lag during the Day 5–9 reply surge.",
    ],
    benchmarks: [
      { metric: "Connection Acceptance Rate", value: "43.1%", context: "577 accepted from 1,339 accounts" },
      { metric: "Reply Conversion Rate", value: "21.5%", context: "114 replies (113 buyer-intent tags)" },
      { metric: "Positive Interest Rate", value: "58.4%", context: "66 interested executives engaged" },
      { metric: "18-Day Sprint Velocity", value: "$19K MRR", context: "5 retainers closed from 34 meetings" },
    ],
    faqs: [
      {
        question: "How did the LinkedIn Personal Branding Agency close $19K MRR in only 18 days?",
        answer: "By pairing automated qualification workflows and lead tagging with a 1,339-account executive sequence, generating 577 accepts and 114 replies by Day 9 and 34 meetings by Day 14.",
      },
      {
        question: "What percentage of replies showed direct buying interest?",
        answer: "58.4% of replies (66 out of 114) were confirmed as interested prospects, leading directly to 46 qualified conversations and 34 booked meetings.",
      },
      {
        question: "What was the average monthly retainer value for the 5 closed clients?",
        answer: "Signing 5 retainers for $19,000 MRR equals an average retainer size of $3,800/month.",
      },
    ],
  },
];

export function getCaseStudyBySlug(slug?: string): CaseStudyItem | undefined {
  if (!slug) return undefined;
  return REAL_CASE_STUDIES.find((item) => item.slug === slug);
}
