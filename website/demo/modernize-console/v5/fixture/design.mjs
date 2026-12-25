// The component designs of Loan Applications that the console draws in its side panel: an entity's lifecycle and
// commands, a workflow's steps, a consumer's handlers. They are written from the rebuild's own source
// (modernize-walkthrough/project/src/main/java/com/example): the methods, events, statuses and steps named here
// are the ones in LoanApplicationEntity, LoanHandoverWorkflow, EligibilityCheckConsumer and ClientOpenLoansEntity.
// `firstPlan` gives the design as the film's first plan has it, before Review: without ClientOpenLoansEntity, the
// eligibility check asking the core banking system for the client's open loans.

// "name:Type name:Type" as the fields of a record.
const fields = (list) => ({ fields: list.split(" ").map((f) => ({ name: f.slice(0, f.indexOf(":")), type: f.slice(f.indexOf(":") + 1) })) });
const ev = (type, name, list) => ({ type, name, ...fields(list) });

const ENTITY = {
  sources: ["application/LoanApplicationEntity.java", "domain/LoanApplication.java", "domain/LoanApplicationEvent.java"],
  state: "LoanApplication", events: "LoanApplicationEvent",
  commands: [
    { method: "submit", input: "Submit", emits: ["application-submitted"], to: "CHECKING" },
    { method: "recordAnswer", input: "EligibilityAnswer", emits: ["eligibility-answered"], either: true, to: "ELIGIBLE", orTo: "NOT_ELIGIBLE" },
    { method: "resubmit", input: "Resubmit", emits: ["application-resubmitted"], to: "CHECKING" },
    { method: "approve", input: "StaffMember", emits: ["application-approved"], to: "APPROVED" },
    { method: "reject", input: "Reject", emits: ["application-rejected"], to: "REJECTED" },
    { method: "withdraw", input: "StaffMember", emits: ["application-withdrawn"], to: "WITHDRAWN" },
    { method: "completeHandover", inputType: "String coreBankingLoanId", emits: ["handover-completed"] },
    { method: "refuseHandover", inputType: "String reason", emits: ["handover-refused"] },
    { method: "restartHandover", input: "StaffMember", emits: ["handover-restarted"] },
    { method: "get", read: true },
  ],
  lifecycle: {
    nodes: [
      { id: "new", m: -0.5, c: 0, type: "dot" },
      { id: "CHECKING", m: 0, c: 0 },
      { id: "ELIGIBLE", m: 1, c: 0 },
      { id: "APPROVED", m: 2, c: 0, type: "final" },
      { id: "NOT_ELIGIBLE", m: 1, c: 1 },
      { id: "REJECTED", m: 2, c: 1, type: "final" },
      { id: "open", label: "Any status before a decision", m: 3, c: 0, type: "stub" },
      { id: "WITHDRAWN", m: 4, c: 0, type: "final" },
    ],
    edges: [
      { from: "new", to: "CHECKING" },
      { from: "CHECKING", to: "ELIGIBLE", label: "eligibility-answered" },
      { from: "CHECKING", to: "NOT_ELIGIBLE", label: "eligibility-answered", route: "cross" },
      { from: "ELIGIBLE", to: "APPROVED", label: "application-approved" },
      { from: "NOT_ELIGIBLE", to: "REJECTED", label: "application-rejected" },
      { from: "ELIGIBLE", to: "REJECTED", label: "application-rejected", route: "cross" },
      { from: "open", to: "WITHDRAWN", label: "application-withdrawn" },
    ],
  },
  callers: {
    submit: ["LoanApplicationEndpoint"], resubmit: ["LoanApplicationEndpoint"], withdraw: ["LoanApplicationEndpoint"],
    recordAnswer: ["EligibilityCheckConsumer"], approve: ["ApprovalQueueEndpoint"], reject: ["ApprovalQueueEndpoint"],
    completeHandover: ["LoanHandoverWorkflow"], refuseHandover: ["LoanHandoverWorkflow"], restartHandover: ["LoanHandoverWorkflow"],
  },
  eventList: [
    ev("application-submitted", "ApplicationSubmitted", "applicationId:String clientId:String branchId:String enteredBy:StaffMember terms:LoanTerms clientFacts:ClientFacts submittedAt:Instant"),
    ev("application-resubmitted", "ApplicationResubmitted", "submissionNumber:int terms:LoanTerms clientFacts:ClientFacts submittedAt:Instant"),
    ev("eligibility-answered", "EligibilityAnswered", "answer:EligibilityAnswer"),
    ev("application-approved", "ApplicationApproved", "decidedBy:StaffMember decidedAt:Instant"),
    ev("application-rejected", "ApplicationRejected", "decidedBy:StaffMember decidedAt:Instant reason:RejectionReason otherReasonText:Optional<String>"),
    ev("application-withdrawn", "ApplicationWithdrawn", "withdrawnBy:StaffMember withdrawnAt:Instant"),
    ev("handover-completed", "HandoverCompleted", "coreBankingLoanId:String at:Instant"),
    ev("handover-refused", "HandoverRefused", "reason:String at:Instant"),
    ev("handover-restarted", "HandoverRestarted", "restartedBy:StaffMember at:Instant"),
  ],
  types: { LoanApplication: fields("applicationId:String clientId:String clientName:String branchId:String enteredBy:StaffMember enteredAt:Instant terms:LoanTerms status:ApplicationStatus submissionNumber:int answers:List<EligibilityAnswer> decision:Optional<Decision> withdrawal:Optional<Withdrawal> handover:Optional<Handover> retentionFrom:Optional<Instant>") },
};

const WORKFLOW = {
  sources: ["application/LoanHandoverWorkflow.java", "application/CoreBankingGateway.java", "application/LoanHandoverConsumer.java"],
  state: "State", settings: { defaultStepTimeout: "60 s" },
  commands: [
    { method: "start", to: "create-loan" },
    { method: "restart", input: "StaffMember", to: "record-restart" },
    { method: "retryAfterWait", to: "create-loan" },
    { method: "get", read: true },
  ],
  steps: [
    { name: "create-loan", uses: "CoreBankingGateway", calls: [["LoanApplicationEntity", "get"]] },
    { name: "approve-loan", uses: "CoreBankingGateway", calls: [["LoanApplicationEntity", "completeHandover"]] },
    { name: "record-restart", calls: [["LoanApplicationEntity", "restartHandover"]] },
  ],
  graph: {
    nodes: [
      { id: "start", m: 0, c: 0, type: "entry" },
      { id: "create-loan", m: 1, c: 0 },
      { id: "approve-loan", m: 2, c: 0 },
      { id: "DONE", m: 3, c: 0, type: "final" },
      { id: "retry", label: "Core banking not reached: waits, then tries again", m: 1, c: 1, type: "wait" },
      { id: "refused", label: "Refused: waits for operations", m: 2, c: 1, type: "wait" },
      { id: "restart", m: 3, c: 1, type: "entry" },
      { id: "record-restart", m: 4, c: 1 },
    ],
    edges: [
      { from: "start", to: "create-loan" },
      { from: "create-loan", to: "approve-loan" },
      { from: "approve-loan", to: "DONE" },
      { from: "create-loan", to: "retry", label: "not reached", route: "cross" },
      { from: "approve-loan", to: "refused", label: "refused", route: "cross" },
      { from: "refused", to: "restart", dashed: true },
      { from: "restart", to: "record-restart" },
    ],
  },
  callers: { start: ["LoanHandoverConsumer"], restart: ["HandoverEndpoint"] },
  types: { State: fields("applicationId:String status:Status") },
};

const check = (reads) => [reads, ["LoanApplicationEntity", "recordAnswer"]];
const consumer = (first) => ({
  sources: ["application/EligibilityCheckConsumer.java", "domain/LendingPolicy.java", "domain/LoanApplicationEvent.java"],
  source: "LoanApplicationEntity",
  handlers: first
    ? [
        { event: "application-submitted", calls: [["LoanApplicationEntity", "recordAnswer"]], with: "Open loans read from core banking" },
        { event: "application-resubmitted", calls: [["LoanApplicationEntity", "recordAnswer"]], with: "Open loans read from core banking" },
      ]
    : [
        { event: "application-submitted", calls: check(["ClientOpenLoansEntity", "countAndHold"]), with: "CountAndHold" },
        { event: "application-resubmitted", calls: check(["ClientOpenLoansEntity", "countAndHold"]), with: "CountAndHold" },
        { event: "application-rejected", calls: [["ClientOpenLoansEntity", "release"]] },
        { event: "handover-completed", calls: [["ClientOpenLoansEntity", "release"]] },
      ],
  targetId: "Application id",
  callers: {}, ignores: first ? 7 : 5, types: {},
});

const OPEN_LOANS = {
  sources: ["application/ClientOpenLoansEntity.java", "domain/ClientOpenLoans.java"],
  state: "ClientOpenLoans", key: "Client id",
  commands: [
    { method: "countAndHold", input: "CountAndHold", effect: "Counts the client's open loans and holds a place for this application", replies: ["Integer"] },
    { method: "release", inputType: "String applicationId", effect: "Releases the place held for the application", replies: ["Done"] },
  ],
  callers: { countAndHold: ["EligibilityCheckConsumer"], release: ["EligibilityCheckConsumer"] },
  types: { ClientOpenLoans: fields("clientId:String heldApplicationIds:Set<String>"), CountAndHold: fields("applicationId:String coreBankingLoans:List<CoreBankingLoan> otherRulesMet:boolean") },
};

/** The answers to add to a fixture: each component's design, and for the first plan the component list without the entity. */
export function designAnswers(components, firstPlan) {
  const path = (name) => `/specify/loan-applications/design/components/${name}/anatomy`;
  const out = [
    [path("LoanApplicationEntity"), ENTITY],
    [path("LoanHandoverWorkflow"), WORKFLOW],
    [path("EligibilityCheckConsumer"), consumer(firstPlan)],
  ];
  if (!firstPlan) return [...out, [path("ClientOpenLoansEntity"), OPEN_LOANS]];
  const list = components.components.filter((c) => c.name !== "ClientOpenLoansEntity")
    .map((c) => ({ ...c, calls: c.calls.filter((n) => n !== "ClientOpenLoansEntity"),
      ...(c.name === "EligibilityCheckConsumer" ? { purpose: "Checks each submission against the lending rules, asking the core banking system for the client's open loans, and records the answer on the application." } : {}) }));
  // Before anything is built there are no tests to count.
  return [...out, ["/specify/loan-applications/design/components", { ...components, components: list }],
    ["/testing/loan-applications/integration", { service: "loan-applications", classes: [] }]];
}
