export const QUESTION_GROUPS = [
  "Business Profile",
  "Current Delivery Model",
  "Delivery Characteristics",
  "Operational Challenges",
  "Interest",
] as const;

export type QuestionGroup = (typeof QUESTION_GROUPS)[number];

export type QuestionId =
  | "businessCategory"
  | "operationSize"
  | "deliveryModel"
  | "routePlanning"
  | "routesPerDay"
  | "typicalRoute"
  | "biggestChallenge"
  | "operationalImpact"
  | "primaryInterest";

export type AssessmentQuestion = {
  id: QuestionId;
  group: QuestionGroup;
  title: string;
  options: readonly string[];
  allowOther?: boolean;
  otherPlaceholder?: string;
};

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: "businessCategory",
    group: "Business Profile",
    title: "What best describes your business?",
    options: [
      "Wholesale Distribution",
      "Manufacturing",
      "Retail",
      "Healthcare / Medical",
      "Construction / Trades",
      "Service Business",
      "E-commerce",
      "Third-Party Logistics (3PL)",
      "Transportation Company",
      "Other",
    ],
    allowOther: true,
    otherPlaceholder: "Tell us about your business",
  },
  {
    id: "operationSize",
    group: "Business Profile",
    title: "How would you describe the size of your operation?",
    options: [
      "Under 10 employees",
      "10–50 employees",
      "51–200 employees",
      "201–1,000 employees",
      "Over 1,000 employees",
      "Not sure / prefer not to say",
    ],
  },
  {
    id: "deliveryModel",
    group: "Current Delivery Model",
    title: "How do you handle deliveries today?",
    options: [
      "Own fleet and drivers",
      "Mix of owned and contracted",
      "Third-party carriers only",
      "Customer pickup / will-call only",
      "We don't deliver yet",
      "Other",
    ],
    allowOther: true,
    otherPlaceholder: "Describe your delivery model",
  },
  {
    id: "routePlanning",
    group: "Current Delivery Model",
    title: "Who plans and assigns routes?",
    options: [
      "Dispatch / operations team",
      "Drivers plan their own routes",
      "Dedicated routing or logistics role",
      "Outsourced to a 3PL or carrier",
      "No formal route planning",
      "Other",
    ],
    allowOther: true,
    otherPlaceholder: "Describe how routes are planned",
  },
  {
    id: "routesPerDay",
    group: "Delivery Characteristics",
    title: "How many delivery routes do you run on a typical day?",
    options: [
      "1–5",
      "6–15",
      "16–50",
      "51–100",
      "Over 100",
      "Varies significantly",
      "Not sure",
    ],
  },
  {
    id: "typicalRoute",
    group: "Delivery Characteristics",
    title: "What best describes a typical route?",
    options: [
      "Mostly fixed, recurring stops",
      "Mix of recurring and one-off deliveries",
      "Mostly dynamic / daily orders",
      "Highly variable by season or demand",
      "Not sure",
    ],
  },
  {
    id: "biggestChallenge",
    group: "Operational Challenges",
    title: "What's your biggest delivery challenge?",
    options: [
      "Route efficiency and drive time",
      "On-time delivery reliability",
      "Driver capacity and scheduling",
      "Rising fuel and labor costs",
      "Lack of visibility into routes",
      "Scaling as volume grows",
      "Other",
    ],
    allowOther: true,
    otherPlaceholder: "Describe your biggest challenge",
  },
  {
    id: "operationalImpact",
    group: "Operational Challenges",
    title: "How much is this affecting your operations?",
    options: [
      "Minor inconvenience",
      "Noticeable but manageable",
      "Significant operational drag",
      "Major cost or customer impact",
      "Critical — needs to be solved soon",
    ],
  },
  {
    id: "primaryInterest",
    group: "Interest",
    title: "What would you most like to improve?",
    options: [
      "Reduce cost per delivery",
      "Improve on-time performance",
      "Plan routes faster with less manual work",
      "Understand where routes can improve",
      "Prepare for growth or seasonality",
      "Evaluate before changing systems or vendors",
      "Other",
    ],
    allowOther: true,
    otherPlaceholder: "Tell us what you're looking for",
  },
];

export type AssessmentAnswers = Partial<
  Record<QuestionId | `${QuestionId}Other`, string>
>;

export function getOtherAnswerKey(id: QuestionId): `${QuestionId}Other` {
  return `${id}Other`;
}

export function isQuestionAnswered(
  question: AssessmentQuestion,
  answers: AssessmentAnswers,
): boolean {
  const selected = answers[question.id];

  if (!selected) {
    return false;
  }

  if (selected === "Other" && question.allowOther) {
    return Boolean(answers[getOtherAnswerKey(question.id)]?.trim());
  }

  return true;
}
