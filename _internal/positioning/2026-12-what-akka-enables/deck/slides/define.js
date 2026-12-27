/* What an AI platform is, before Akka is shown: a small architecture map whose parts open one at a time.
   Top: the people who use it, a row of six roles, each a ring with a drawn mark and a pin down into the platform.
   Bottom: what the company already has: its tools, systems of record, its data, third-party agents and its models.
   Each is a row of marks of vendors a company may have, with its name under them, joined to a port on the
   platform's lower edge.
   Middle: the platform, a yellow frame. Each part is drawn small and placed by what it depends on.
   - The AI SDLC is the way in for every role. It is one outline: a band under the roles, where every pin lands and
     which names the four ways of working, and a column down the left that holds the nine stations. The company's
     tools join the column's foot. This is pre-production.
   - What the SDLC ships leaves the column for production. A system (yellow) enters the runtime; a control (cyan)
     stops at the governance shell.
   - AI governance is a cyan shell around everything in production, with a cyan checkpoint on every line that
     crosses it.
   - Inside the shell, the AI runtime has AI memory and AI knowledge under it, and its agents call AI optimization
     beside it. Optimization also takes model calls from third-party agents, and sends calls on to the company's
     models.
   The roles, the frame and the company's own things come on the first beat and the map on the second. Each beat
   after that opens one part in place into a larger panel that draws what happens inside it, while the rest of the
   map steps back; the next beat closes it. The last beat leaves the map as it was. The order is the order work
   passes through: the SDLC, the runtime, memory with knowledge, optimization, governance.
   What moves inside a panel runs on the live clock, so it keeps going while the presenter talks. */
registerSlide({
  id: 'define',
  act: 'akka',
  title: 'To absorb change, a platform should serve every team',
  transition: 'cross',
  beats: [
    { t: 4.6, say: "An AI platform is defined first by who uses it. Engineers, analysts and data scientists create with it. Risk officers secure what it does. Executives and the AI transformation team follow what it delivers. The platform also has to work with what the company already runs: its tools, its systems of record, its data, the agents it buys, and the models it prefers." },
    { t: 11.0, say: "Every one of those people works through the AI software development lifecycle. It is their direct interface to the platform, in no code, low code, pro code, or risk code. What they build ships into production. The runtime keeps memory and reads knowledge, its agents call models through optimization, and governance surrounds all of it." },
    { t: 14.6, say: "The lifecycle is the same for a person who creates and a person who secures. An idea or a control moves through nine stations, from discovery to ship, with the tools your teams already use. Systems ship into the runtime, and controls ship into governance." },
    { t: 18.2, say: "Work reaches the runtime as a request at an endpoint, as an event at a consumer, or when a timer fires. Orchestration runs the work as steps, in sequence or in parallel, and the steps call agents. Views keep the results ready to query." },
    { t: 21.8, say: "Memory keeps every session, the durable state of every agent, and the history of events. Knowledge gives the agents retrieval over your documents." },
    { t: 25.4, say: "Optimization sits between the agents and the models. It takes model calls from agents on the runtime and from agents that run elsewhere, counts them against a token budget, and routes each call to a model the platform hosts or to a model you prefer. It also trains small models on your data." },
    { t: 29.0, say: "Governance acts on every call that crosses the boundary. A sanitizer removes sensitive data, a guardrail checks the call, and a human approves it where the policy requires. Every call leaves a trace. Evaluations score it and the verdict is recorded. A release gate holds a release until its evaluations pass, and the evidence is kept." },
    { t: 30.4, say: "An AI platform is these parts working together, used by every team and connected to what the company already runs." },
  ],

  /* marks drawn on a 32 x 32 grid in hairline strokes; .f is a filled part, .n a node that covers the line under it.
     Each role is [name, mark, the name's width in px as set], and the width spaces the row evenly. */
  AUD: [
    ['Engineers', '<path d="M12 9l-7 7 7 7M20 9l7 7-7 7"/>', 112],
    ['Analysts', '<path d="M4 27h24"/><rect x="6.5" y="16" width="5" height="8"/><rect x="13.5" y="10" width="5" height="14"/><rect x="20.5" y="5" width="5" height="19"/>', 96],
    ['AI transformation', '<path d="M26 13.5a10.5 10.5 0 0 0-19-3.5M6 18.5a10.5 10.5 0 0 0 19 3.5"/><path d="M7 4v6h6M25 28v-6h-6"/>', 194],
    ['Executives', '<circle cx="16" cy="16" r="12"/><path d="M21.5 10.5l-3.4 7.6-7.6 3.4 3.4-7.6z"/>', 121],
    ['Risk officers', '<path d="M16 3l11 4v8c0 7-4.6 11.6-11 14C9.6 26.6 5 22 5 15V7z"/><path d="M11 15.5l3.6 3.6 6.4-7.2"/>', 135],
    ['Data scientists', '<path d="M5 4v23h23"/><path d="M9 22c6-1 8-12 17-14"/><circle class="f" cx="12.5" cy="13" r="1.7"/><circle class="f" cx="19" cy="19" r="1.7"/><circle class="f" cx="23" cy="13.5" r="1.7"/>', 163],
  ],
  /* the stations of the console's Ideas page, in order */
  STATIONS: ['Discover', 'Specify', 'Clarify', 'Plan', 'Tasks', 'Implement', 'Review', 'Conform', 'Ship'],
  G: {
    doc: '<path d="M8.5 4H19l6 6v16a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 7 26V5.5A1.5 1.5 0 0 1 8.5 4z"/><path d="M19 4v6h6"/><path d="M11 15h10M11 19.5h10M11 24h6"/>',
    blocks: '<rect x="4" y="17" width="11" height="11" rx="1"/><rect x="17" y="17" width="11" height="11" rx="1"/><rect x="10.5" y="4" width="11" height="11" rx="1"/>',
    check: '<rect x="4" y="4" width="24" height="24" rx="3"/><path d="M10 16.5l4.2 4.2L22.5 11"/>',
    fence: '<path d="M3 12.5h26M3 19.5h26"/><path d="M8 8v18M16 8v18M24 8v18"/>',
    person: '<circle cx="16" cy="10" r="5.5"/><path d="M5 28c0-6.5 4.5-10.5 11-10.5S27 21.5 27 28"/>',
    evidence: '<rect x="5" y="4" width="18" height="24" rx="1.5"/><path d="M9 10h10M9 14.5h10M9 19h4"/><circle class="n" cx="22.5" cy="22.5" r="5.5"/><path d="M20 22.6l1.8 1.8 3.2-3.6"/>',
    endpoint: '<path d="M2 16h14M11.5 11l5 5-5 5"/><path d="M21 6v20M21 11h7M21 21h7"/>',
    agent: '<path d="M16 3.5l10.8 6.25v12.5L16 28.5 5.2 22.25V9.75z"/><circle class="f" cx="16" cy="16" r="3.2"/>',
    agent3p: '<path d="M16 3.5l10.8 6.25v12.5L16 28.5 5.2 22.25V9.75z"/><rect x="12.5" y="12.5" width="7" height="7"/>',
    session: '<path d="M5 6h22a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H14.5l-6 5.5V21H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M9 11.5h14M9 16h9"/>',
    state: '<ellipse cx="16" cy="8" rx="10" ry="4"/><path d="M6 8v16c0 2.2 4.5 4 10 4s10-1.8 10-4V8"/><path d="M6 16c0 2.2 4.5 4 10 4s10-1.8 10-4"/>',
    events: '<path d="M12 8h16M12 16h16M12 24h16"/><path d="M5.5 8v16"/><circle class="f" cx="5.5" cy="8" r="2.4"/><circle class="f" cx="5.5" cy="16" r="2.4"/><circle class="f" cx="5.5" cy="24" r="2.4"/>',
    docs: '<path d="M11 4h9l6 6v14a1.5 1.5 0 0 1-1.5 1.5H11A1.5 1.5 0 0 1 9.5 24V5.5A1.5 1.5 0 0 1 11 4z"/><path d="M20 4v6h6"/><path d="M13.5 15h8.5M13.5 19.5h8.5"/><path d="M6 9v17.5A1.5 1.5 0 0 0 7.5 28H19"/>',
    search: '<circle cx="13" cy="13" r="9"/><path d="M19.8 19.8L28 28"/><circle class="f" cx="10" cy="11.5" r="1.7"/><circle class="f" cx="15.5" cy="9.5" r="1.7"/><circle class="f" cx="14" cy="16" r="1.7"/>',
    route: '<path d="M3 13h10M16 16v13M14 15c-3 3-7 5-7 14M18 15c3 3 7 5 7 14"/><circle class="n" cx="16" cy="13" r="3"/>',
    model: '<circle cx="16" cy="16" r="11.5"/><circle class="f" cx="16" cy="16" r="3.4"/>',
    train: '<path d="M5 5v22h22"/><path d="M9 8c2 11 7 15 17 15.5"/>',
    sanitize: '<path d="M4 8h24M4 24h16"/><rect class="f" x="4" y="13" width="24" height="6" rx="1"/>',
    trace: '<path d="M4 8h13M10 16h13M16 24h12"/>',
    gauge: '<path d="M3 23a13 13 0 0 1 26 0"/><path d="M16 23l7-10"/>',
    verdict: '<circle cx="16" cy="16" r="12"/><path d="M10.5 16.5l3.8 3.8 7.2-8"/>',
    sliders: '<path d="M4 9h24M4 16h24M4 23h24"/><circle class="n" cx="11" cy="9" r="3"/><circle class="n" cx="21" cy="16" r="3"/><circle class="n" cx="13" cy="23" r="3"/>',
    code: '<path d="M11 9l-7 7 7 7M21 9l7 7-7 7M18.5 6l-5 20"/>',
    riskcode: '<path d="M16 3l11 4v8c0 7-4.6 11.6-11 14C9.6 26.6 5 22 5 15V7z"/><path d="M13.5 11.5l-3.5 4 3.5 4M18.5 11.5l3.5 4-3.5 4"/>',
    feed: '<circle cx="7" cy="25" r="2.4"/><path d="M4 15a13 13 0 0 1 13 13M4 5a23 23 0 0 1 23 23"/>',
    clock: '<circle cx="16" cy="16" r="12"/><path d="M16 9v7l5 3"/>',
    table: '<rect x="3" y="5" width="26" height="22" rx="2"/><path d="M3 12h26M3 19.5h26M12 5v22M20.5 5v22"/>',
    gate: '<path d="M7 28V6M3 28h8M27 28V13"/><path d="M7 13L25 4"/>',
  },
  /* what the company already has: [name, the marks of vendors it may have, x of its port on the frame] */
  DOCKS: [
    ['Your tools', ['claude', 'cursor', 'githubcopilot'], 284],
    ['Systems of record', ['sap', 'salesforce', 'oracle'], 576],
    ['Your data', ['snowflake', 'postgresql', 'mongodb'], 978],
    ['Third-party agents', ['microsoft', 'langchain', 'crewai'], 1340],
    ['Your models', ['openai', 'anthropic', 'googlegemini'], 1640],
  ],
  /* a mark that is much wider than it is tall is drawn this much larger, so it reads at the weight of the others */
  WIDE: { sap: 1.3, oracle: 1.25 },
  /* vendor marks from the Simple Icons set, each one filled outline on a 24 x 24 grid */
  LOGO: {
    claude: 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z',
    cursor: 'M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23',
    githubcopilot: 'M23.922 16.997C23.061 18.492 18.063 22.02 12 22.02 5.937 22.02.939 18.492.078 16.997A.641.641 0 0 1 0 16.741v-2.869a.883.883 0 0 1 .053-.22c.372-.935 1.347-2.292 2.605-2.656.167-.429.414-1.055.644-1.517a10.098 10.098 0 0 1-.052-1.086c0-1.331.282-2.499 1.132-3.368.397-.406.89-.717 1.474-.952C7.255 2.937 9.248 1.98 11.978 1.98c2.731 0 4.767.957 6.166 2.093.584.235 1.077.546 1.474.952.85.869 1.132 2.037 1.132 3.368 0 .368-.014.733-.052 1.086.23.462.477 1.088.644 1.517 1.258.364 2.233 1.721 2.605 2.656a.841.841 0 0 1 .053.22v2.869a.641.641 0 0 1-.078.256Zm-11.75-5.992h-.344a4.359 4.359 0 0 1-.355.508c-.77.947-1.918 1.492-3.508 1.492-1.725 0-2.989-.359-3.782-1.259a2.137 2.137 0 0 1-.085-.104L4 11.746v6.585c1.435.779 4.514 2.179 8 2.179 3.486 0 6.565-1.4 8-2.179v-6.585l-.098-.104s-.033.045-.085.104c-.793.9-2.057 1.259-3.782 1.259-1.59 0-2.738-.545-3.508-1.492a4.359 4.359 0 0 1-.355-.508Zm2.328 3.25c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1-.549 0-1-.451-1-1v-2c0-.549.451-1 1-1Zm-5 0c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1-.549 0-1-.451-1-1v-2c0-.549.451-1 1-1Zm3.313-6.185c.136 1.057.403 1.913.878 2.497.442.544 1.134.938 2.344.938 1.573 0 2.292-.337 2.657-.751.384-.435.558-1.15.558-2.361 0-1.14-.243-1.847-.705-2.319-.477-.488-1.319-.862-2.824-1.025-1.487-.161-2.192.138-2.533.529-.269.307-.437.808-.438 1.578v.021c0 .265.021.562.063.893Zm-1.626 0c.042-.331.063-.628.063-.894v-.02c-.001-.77-.169-1.271-.438-1.578-.341-.391-1.046-.69-2.533-.529-1.505.163-2.347.537-2.824 1.025-.462.472-.705 1.179-.705 2.319 0 1.211.175 1.926.558 2.361.365.414 1.084.751 2.657.751 1.21 0 1.902-.394 2.344-.938.475-.584.742-1.44.878-2.497Z',
    sap: 'M0 6.064v11.872h12.13L24 6.064zm3.264 2.208h.005c.863.001 1.915.245 2.676.633l-.82 1.43c-.835-.404-1.255-.442-1.73-.467-.708-.038-1.064.215-1.069.488-.007.332.669.633 1.305.838.964.306 2.19.715 2.377 1.9L7.77 8.437h2.046l2.064 5.576-.007-5.575h2.37c2.257 0 3.318.764 3.318 2.519 0 1.575-1.09 2.514-2.936 2.514h-.763l-.01 2.094-3.588-.003-.25-.908c-.37.122-.787.189-1.23.189-.456 0-.885-.071-1.263-.2l-.358.919-2 .006.09-.462c-.029.025-.057.05-.087.074-.535.43-1.208.629-2.037.644l-.213.002a5.075 5.075 0 0 1-2.581-.675l.73-1.448c.79.467 1.286.572 1.956.558.347-.007.598-.07.761-.239a.557.557 0 0 0 .156-.369c.007-.376-.53-.553-1.185-.756-.531-.164-1.135-.389-1.606-.735-.559-.41-.825-.924-.812-1.65a1.99 1.99 0 0 1 .566-1.377c.519-.537 1.357-.863 2.363-.863zm10.597 1.67v1.904h.521c.694 0 1.247-.23 1.248-.964 0-.709-.554-.94-1.248-.94zm-5.087.767l-.748 2.362c.223.085.481.133.757.133.268 0 .52-.047.742-.126l-.736-2.37z',
    salesforce: 'M10.006 5.415a4.195 4.195 0 013.045-1.306c1.56 0 2.954.9 3.69 2.205.63-.3 1.35-.45 2.1-.45 2.85 0 5.159 2.34 5.159 5.22s-2.31 5.22-5.176 5.22c-.345 0-.69-.044-1.02-.104a3.75 3.75 0 01-3.3 1.95c-.6 0-1.155-.15-1.65-.375A4.314 4.314 0 018.88 20.4a4.302 4.302 0 01-4.05-2.82c-.27.062-.54.076-.825.076-2.204 0-4.005-1.8-4.005-4.05 0-1.5.811-2.805 2.01-3.51-.255-.57-.39-1.2-.39-1.846 0-2.58 2.1-4.65 4.65-4.65 1.53 0 2.85.705 3.72 1.8',
    oracle: 'M16.412 4.412h-8.82a7.588 7.588 0 0 0-.008 15.176h8.828a7.588 7.588 0 0 0 0-15.176zm-.193 12.502H7.786a4.915 4.915 0 0 1 0-9.828h8.433a4.914 4.914 0 1 1 0 9.828z',
    snowflake: 'M24 3.459c0 .646-.418 1.18-1.141 1.18-.723 0-1.142-.534-1.142-1.18 0-.647.419-1.18 1.142-1.18.723 0 1.141.533 1.141 1.18zm-.228 0c0-.533-.38-.951-.913-.951s-.913.38-.913.95c0 .533.38.952.913.952.57 0 .913-.419.913-.951zm-1.37-.533h.495c.266 0 .456.152.456.38 0 .153-.076.229-.19.305l.19.266v.038h-.266l-.19-.266h-.229v.266h-.266zm.495.228h-.229v.267h.229c.114 0 .152-.038.152-.114.038-.077-.038-.153-.152-.153zM7.602 12.4c.038-.151.076-.304.076-.456 0-.114-.038-.228-.038-.342-.114-.343-.304-.647-.646-.838l-4.87-2.777c-.685-.38-1.56-.152-1.94.533-.381.685-.153 1.56.532 1.94l2.701 1.56-2.701 1.56c-.685.38-.913 1.256-.533 1.94.38.685 1.256.914 1.94.533l4.832-2.777c.343-.267.571-.533.647-.876zm1.332 2.626c-.266-.038-.57.038-.837.19l-4.832 2.777c-.685.38-.913 1.256-.532 1.94.38.686 1.255.914 1.94.533l2.701-1.56v3.12c0 .8.647 1.408 1.446 1.408.799 0 1.407-.647 1.407-1.408v-5.592c0-.761-.57-1.37-1.293-1.408zm4.946-6.088c.266.038.57-.038.837-.19l4.832-2.777c.685-.38.913-1.256.532-1.94-.38-.686-1.255-.914-1.94-.533l-2.701 1.56V1.975c0-.799-.647-1.408-1.446-1.408-.799 0-1.446.609-1.446 1.408V7.53c0 .76.609 1.37 1.332 1.407zM3.265 5.97l4.832 2.777c.266.152.533.19.837.19.723-.038 1.331-.684 1.331-1.407V1.975c0-.799-.646-1.408-1.407-1.408-.799 0-1.446.647-1.446 1.408v3.12l-2.701-1.56c-.685-.38-1.56-.152-1.94.533-.419.646-.19 1.521.494 1.902zm9.093 6.011a.412.412 0 00-.114-.266l-.57-.571a.346.346 0 00-.267-.114.412.412 0 00-.266.114l-.571.57a.411.411 0 00-.114.267c0 .076.038.19.114.267l.57.57a.345.345 0 00.267.114c.076 0 .19-.038.266-.114l.571-.57a.412.412 0 00.114-.267zm1.598.533L11.94 14.53c-.039.038-.153.114-.229.114h-.608a.411.411 0 01-.267-.114L8.82 12.514a.408.408 0 01-.076-.229v-.608c0-.076.038-.19.114-.267l2.016-2.016a.41.41 0 01.267-.114h.608a.41.41 0 01.267.114l2.016 2.016a.347.347 0 01.114.267v.608c-.076.077-.114.19-.19.229zm5.593 5.44l-4.832-2.777c-.266-.152-.57-.19-.837-.152-.723.038-1.332.684-1.332 1.408v5.554c0 .8.647 1.408 1.408 1.408.799 0 1.446-.647 1.446-1.408v-3.12l2.7 1.56c.686.38 1.561.152 1.941-.533.419-.646.19-1.521-.494-1.94zm2.549-7.533l-2.701 1.56 2.7 1.56c.686.38.914 1.256.533 1.94-.38.685-1.255.913-1.94.533l-4.832-2.778a1.644 1.644 0 01-.647-.798c-.037-.153-.076-.305-.076-.457 0-.114.039-.228.039-.342.114-.343.342-.647.646-.837l4.832-2.778c.685-.38 1.56-.152 1.94.533.457.609.19 1.484-.494 1.864',
    postgresql: 'M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z',
    mongodb: 'M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z',
    microsoft: 'M0 0v11.408h11.408V0zm12.594 0v11.408H24V0zM0 12.594V24h11.408V12.594zm12.594 0V24H24V12.594z',
    langchain: 'M13.796 0a6.93 6.93 0 0 0-4.91 2.019L5.451 5.455l3.273 3.27 3.432-3.432a2.284 2.284 0 0 1 3.277 0 2.28 2.28 0 0 1 0 3.275L12 12.001l3.273 3.273 3.433-3.435c2.692-2.692 2.692-7.127 0-9.82A6.92 6.92 0 0 0 13.796 0m-5.07 8.728-3.433 3.434c-2.692 2.693-2.692 7.126 0 9.819A6.92 6.92 0 0 0 10.203 24a6.93 6.93 0 0 0 4.911-2.02l3.432-3.432-3.271-3.272-3.433 3.433a2.284 2.284 0 0 1-3.277 0 2.28 2.28 0 0 1 0-3.276L12 12z',
    crewai: 'M12.482.18C7.161 1.319 1.478 9.069 1.426 15.372c-.051 5.527 3.1 8.68 8.68 8.627 6.716-.05 14.259-6.87 12.09-10.9-.672-1.292-1.396-1.344-2.687-.207-1.602 1.395-1.654.31-.207-2.893 1.757-3.98 1.705-5.322-.31-7.544C17.03.388 14.962-.388 12.482.181Zm5.322 2.068c2.273 2.015 2.376 4.236.465 8.42-1.395 3.1-2.17 3.515-3.824 1.86-1.24-1.24-1.343-3.46-.258-6.044 1.137-2.635.982-3.1-.568-1.653-3.72 3.358-6.458 9.765-5.424 12.503.464 1.189.825 1.395 2.737 1.395 2.79 0 6.303-1.705 7.957-3.926 1.756-2.274 2.79-2.274 2.79-.052 0 3.875-6.459 8.627-11.625 8.627-6.251 0-9.351-4.752-7.491-11.47.878-2.995 4.443-7.904 7.077-9.66 3.255-2.17 5.684-2.17 8.164 0z',
    openai: 'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z',
    anthropic: 'M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z',
    googlegemini: 'M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81',
  },

  render(root) {
    const M = Mock, G = this.G;
    root.classList.add('sl-df');
    M.style('sl-df', `
      .sl-df .ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-df .ov text { font-family: var(--sans); fill: var(--ink); }
      .sl-df .ov .t-zone { font-weight: 600; font-size: 19px; letter-spacing: .16em; fill: var(--soft-grey); }
      .sl-df .ov .t-leg { font-weight: 600; font-size: 19px; letter-spacing: .16em; fill: var(--yellow); }
      .sl-df .ov .t-title { font-weight: 700; font-size: 24px; letter-spacing: -.02em; }
      .sl-df .ov .t-item { font-weight: 500; font-size: 20px; fill: var(--ink-2); }
      .sl-df .ov .t-name { font-weight: 600; font-size: 24px; letter-spacing: -.01em; }
      .sl-df .ov .t-dock { font-weight: 600; font-size: 22px; letter-spacing: -.01em; }
      .sl-df .ov .frame { fill: none; stroke: var(--yellow); stroke-width: 1.5; }
      .sl-df .ov .cut { fill: #000; }
      .sl-df .ov .bx { fill: #060606; stroke: rgba(241,241,241,.55); stroke-width: 1.5; }
      .sl-df .ov .gv { fill: #060606; stroke: var(--cyan); stroke-width: 1.5; }
      .sl-df .ov .sh { fill: none; stroke: var(--cyan); stroke-width: 1.5; }
      .sl-df .ov .ck { fill: var(--cyan); }
      .sl-df .ov .cy { fill: none; stroke: var(--cyan); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
      .sl-df .ov .gl { fill: none; stroke: var(--ink); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
      .sl-df .ov .gl * { vector-effect: non-scaling-stroke; }
      .sl-df .ov .gl .f { fill: var(--ink); stroke: none; }
      .sl-df .ov .gl .n { fill: #060606; }
      .sl-df .ov .vn { fill: rgba(241,241,241,.86); }
      .sl-df .ov .gs { fill: none; stroke: var(--ink); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
      .sl-df .ov .ring { fill: #000; stroke: rgba(241,241,241,.55); stroke-width: 1.5; }
      .sl-df .ov .pin { stroke: rgba(241,241,241,.4); stroke-width: 1.5; }
      .sl-df .ov .port { fill: #000; stroke: var(--yellow); stroke-width: 1.5; }
      .sl-df .ov .cn { fill: none; stroke: rgba(241,241,241,.55); stroke-width: 1.5; stroke-dasharray: 5 7; }
      .sl-df .ov .ln { fill: none; stroke: rgba(241,241,241,.5); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
      .sl-df .ov .hl { fill: none; stroke: rgba(241,241,241,.22); stroke-width: 1.5; }
      .sl-df .ov .nd { fill: #060606; stroke: rgba(241,241,241,.8); stroke-width: 1.5; }
      .sl-df .ov .ev { fill: var(--ink); }
      .sl-df .ov .tl { fill: #000; stroke: rgba(241,241,241,.55); stroke-width: 1.5; }
      .sl-df .ov .wk { fill: var(--yellow); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['To absorb change, a platform should', '<span class="tk-y">serve every team.</span>']);

    const ov = M.html('<svg class="ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>');
    root.appendChild(ov);
    const el = (tag, attrs, p) => M.svg(tag, attrs, p);
    const text = (p, x, y, s, cls = 't-item') => { const n = el('text', { x, y, class: cls }, p); n.textContent = s; return n; };
    /* a label centred on x */
    const ctext = (p, x, y, s, cls) => { const n = text(p, x, y, s, cls); n.setAttribute('text-anchor', 'middle'); return n; };
    /* a mark at (x, y), `size` px square; its strokes keep their width at any size */
    const mark = (p, x, y, body, size = 28) => {
      const g = el('g', { class: 'gl' }, el('g', { transform: `translate(${x} ${y}) scale(${size / 32})` }, p));
      g.innerHTML = body;
      return g;
    };
    /* a vendor's mark in the `size` px square at (x, y); a wide mark grows about the square's centre */
    const logo = (p, x, y, id, size = 28) => {
      const s = size * (this.WIDE[id] || 1), d = (s - size) / 2;
      return el('path', { class: 'vn', d: this.LOGO[id], transform: `translate(${x - d} ${y - d}) scale(${s / 24})` }, p);
    };
    const line = (p, d, cls = 'cn') => el('path', { class: cls, d }, p);
    const dot = (p, r = 6) => el('circle', { class: 'wk', r }, p);

    /* the roles' row and the frame */
    const AY = 362, FY = 420, FB = 786;
    /* the SDLC: a band from X0 to X1 under the frame's top edge, and a column under the band's left end as far as CX */
    const X0 = 172, X1 = 1748, BT = 442, BB = 498, CX = 424;
    /* the governance shell, and inside it the runtime's row and the row of what the runtime depends on */
    const SX = 446, ST = 524, SW = X1 - SX, SB = 764, TH = 64, YA = 556, CA = YA + TH / 2, YB = 666;
    this.frame = el('rect', { class: 'frame', x: 150.75, y: FY, width: 1618.5, height: FB - FY, rx: 14 }, ov);
    this.legend = el('g', {}, ov);
    el('rect', { class: 'cut', x: 1336, y: FY - 12, width: 178, height: 24 }, this.legend);
    text(this.legend, 1346, FY + 7, 'AI PLATFORM', 't-leg');

    /* the roles, with equal gaps between them. Each is pinned to the frame, and from there to the SDLC's band */
    const gap = (1620 - this.AUD.reduce((sum, a) => sum + 69 + a[2], 0)) / 5;
    let ax = 150;
    this.aud = this.AUD.map(([name, body, w]) => {
      const cx = ax + 27;
      ax += 69 + w + gap;
      return {
        pin: el('line', { class: 'pin', x1: cx, y1: AY + 27, x2: cx, y2: FY - 5 }, ov),
        drop: el('line', { class: 'pin', x1: cx, y1: FY + 5, x2: cx, y2: BT }, ov),
        port: el('circle', { class: 'port', cx, cy: FY, r: 5 }, ov),
        ring: el('circle', { class: 'ring', cx, cy: AY, r: 26.25, transform: `rotate(-90 ${cx} ${AY})` }, ov),
        gl: mark(ov, cx - 15, AY - 15, body, 30),
        name: text(ov, cx + 42, AY + 8, name, 't-name'),
      };
    });

    /* what the company already has: a row of vendor marks centred under its port, its name centred under them,
       and a stub up to the port. The stub is drawn in the direction the work goes, which is out of the platform
       only for the models */
    const LS = 32, LP = 48;
    this.docks = this.DOCKS.map(([name, marks, px], k) => {
      const g = el('g', {}, ov), x0 = px - ((marks.length - 1) * LP + LS) / 2;
      marks.forEach((id, j) => logo(g, x0 + j * LP, FB + 20, id, LS));
      ctext(g, px, FB + 78, name, 't-dock');
      return {
        g,
        stub: line(ov, k === 4 ? `M${px} ${FB}V${FB + 14}` : `M${px} ${FB + 14}V${FB}`),
        port: el('circle', { class: 'port', cx: px, cy: FB, r: 5 }, ov),
      };
    });
    const [PT, PS, PK, PA, PM] = this.DOCKS.map((d) => d[2]);

    /* the map. `back` holds what steps back while a part is open: the shell, the lines and what travels them.
       `tiles` holds the parts. `over` holds production's name, which sits on the shell's line. The open SDLC covers
       production, so `back` and `over` go while it is open */
    const back = this.back = el('g', {}, ov), tiles = this.tiles = el('g', {}, ov), over = this.over = el('g', {}, ov);
    this.shell = el('rect', { class: 'sh', x: SX, y: ST, width: SW, height: SB - ST, rx: 16 }, back);
    el('rect', { class: 'cut', x: X1 - 190, y: ST - 12, width: 176, height: 24 }, over);
    text(over, X1 - 24, ST + 7, 'PRODUCTION', 't-zone').setAttribute('text-anchor', 'end');

    /* each part while small is [x, y, width, height]. The SDLC's is its band */
    const TILE = {
      sdlc: [X0, BT, X1 - X0, BB - BT], run: [548, YA, 580, TH], opt: [1270, YA, 318, TH],
      mem: [604, YB, 252, TH], know: [880, YB, 248, TH], gov: [SX + 20, ST - 17, 428, 34],
    };
    /* the panel each part opens into. The SDLC's column widens until its outline is one rectangle; governance
       fills its shell; the others open inside the shell */
    const OPEN = {
      sdlc: [X0, BT, X1 - X0, SB - BT], run: [470, 544, 1254, 212], opt: [470, 544, 1254, 212],
      mem: [470, 544, 617, 212], know: [1107, 544, 617, 212], gov: [SX, ST, SW, SB - ST],
    };
    const right = (r) => r[0] + r[2], foot = (r) => r[1] + r[3], mid = (r) => r[0] + r[2] / 2;
    /* the SDLC's outline with the column's right edge at cx */
    this.outline = (cx) => {
      const r = 10, q = Math.min(r, (X1 - cx) / 2), n = (v) => v.toFixed(2);
      return `M${X0 + r} ${BT}H${X1 - r}a${r} ${r} 0 0 1 ${r} ${r}V${n(BB - q)}a${n(q)} ${n(q)} 0 0 1 ${n(-q)} ${n(q)}H${n(cx + q)}a${n(q)} ${n(q)} 0 0 0 ${n(-q)} ${n(q)}`
        + `V${SB - r}a${r} ${r} 0 0 1 ${-r} ${r}H${X0 + r}a${r} ${r} 0 0 1 ${-r} ${-r}V${BT + r}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
    };
    this.COL = [CX, X1];

    /* the lines between the parts, each drawn in the direction the work goes */
    const W = this.wire = {
      release: line(back, `M${CX} ${CA}H${TILE.run[0]}`),
      call: line(back, `M${right(TILE.run)} ${CA}H${TILE.opt[0]}`),
      tools: line(back, `M${PT} ${FB}V${SB}`),
      systems: line(back, `M${PS} ${FB}V${foot(TILE.run)}`),
      data: line(back, `M${PK} ${FB}V${foot(TILE.know)}`),
      agents: line(back, `M${PA} ${FB}V${foot(TILE.opt)}`),
      models: line(back, `M${right(TILE.opt)} ${CA}H${PM - 12}a12 12 0 0 1 12 12V${FB}`),
    };
    this.joins = [TILE.mem, TILE.know].map((r) => line(back, `M${mid(r)} ${foot(TILE.run)}V${r[1]}`, 'ln'));
    /* an arrowhead where a line arrives, and a checkpoint where it crosses the shell */
    this.heads = {
      release: line(back, `M${TILE.run[0] - 9} ${CA - 6}l8 6-8 6`, 'ln'),
      call: line(back, `M${TILE.opt[0] - 9} ${CA - 6}l8 6-8 6`, 'ln'),
      agents: line(back, `M${PA - 5} ${foot(TILE.opt) + 9}l5-6 5 6`, 'ln'),
      models: line(back, `M${PM - 5} ${FB + 7}l5 6 5-6`, 'ln'),
    };
    this.cks = {
      release: el('circle', { class: 'ck', cx: SX, cy: CA, r: 5 }, back),
      systems: el('circle', { class: 'ck', cx: PS, cy: SB, r: 5 }, back),
      data: el('circle', { class: 'ck', cx: PK, cy: SB, r: 5 }, back),
      agents: el('circle', { class: 'ck', cx: PA, cy: SB, r: 5 }, back),
      models: el('circle', { class: 'ck', cx: PM, cy: SB, r: 5 }, back),
    };
    /* model calls into optimization and out of it */
    this.reqIn = dot(back, 5);
    this.reqOut = dot(back, 5);
    this.INS = [[right(TILE.run) + 4, CA, TILE.opt[0] - 6, CA], [PA, FB + 14, PA, foot(TILE.opt) + 4]];
    /* a shipment leaves the rail at SHIP[0] on the line SHIP[3]; a system goes on to SHIP[1], a control stops at SHIP[2] */
    this.SHIP = [PT + 10, TILE.run[0] - 6, SX, CA];

    /* a part: its outline, its name, a miniature of what is inside it while small, and what it draws when open.
       The name sits at the tile's middle left while small and at the panel's top left when open; the SDLC's name
       stays in its band */
    const A = this.A = {};
    const area = (id, title, cls = 'bx') => {
      const tile = TILE[id], open = OPEN[id], g = el('g', {}, tiles);
      const rect = id === 'sdlc' ? el('path', { class: cls }, g) : el('rect', { class: cls, rx: id === 'gov' ? 16 : 10 }, g);
      const mini = el('g', {}, g);
      const body = el('g', { transform: `translate(${open[0]} ${open[1]})` }, g);
      const head = el('g', {}, g);
      text(head, 0, 24, title, 't-title');
      const from = id === 'gov' ? [tile[0] + 8, tile[1] + 2] : [tile[0] + 18, tile[1] + (tile[3] - 30) / 2];
      return (A[id] = { g, rect, mini, body, head, tile, open, from, to: id === 'sdlc' ? from : [open[0] + 22, open[1] + 16] });
    };
    /* the shell's own line is cut behind governance's name and miniature, which sit on it */
    el('rect', { class: 'cut', x: TILE.gov[0], y: TILE.gov[1], width: TILE.gov[2], height: TILE.gov[3] }, back);
    area('sdlc', 'AI SDLC');
    area('run', 'AI runtime');
    area('mem', 'AI memory');
    area('know', 'AI knowledge');
    area('opt', 'AI optimization');
    area('gov', 'AI governance', 'gv');
    const V = this.v = {};
    /* a row of small marks from x, centred on the line y */
    const minis = (p, x, y, marks, size = 22, pitch = 28) => marks.forEach((gl, i) => mark(p, x + i * pitch, y - size / 2, gl, size));
    minis(A.mem.mini, TILE.mem[0] + 156, YB + TH / 2, [G.session, G.state, G.events]);
    minis(A.know.mini, TILE.know[0] + 184, YB + TH / 2, [G.docs, G.search]);
    minis(A.opt.mini, TILE.opt[0] + 202, CA, [G.route]);
    minis(A.opt.mini, TILE.opt[0] + 236, CA, [G.model, G.model, G.model], 16, 22);
    /* governance's controls, then what it records */
    minis(A.gov.mini, TILE.gov[0] + 184, ST, [G.sanitize, G.fence, G.person], 20, 28);
    minis(A.gov.mini, TILE.gov[0] + 282, ST, [G.trace, G.gauge, G.verdict, G.gate, G.evidence], 20, 28);

    /* the SDLC's band: the four ways of working, spaced evenly along it. They stay when the SDLC opens */
    {
      const g = A.sdlc.g, cy = (BT + BB) / 2, cell = (X1 - 440) / 4;
      this.modes = [['No code', G.session], ['Low code', G.sliders], ['Pro code', G.code], ['Risk code', G.riskcode]].map(([name, gl], i) => {
        const c = 440 + cell * (i + 0.5);
        return { gl: mark(g, c - 60, cy - 11, gl, 22), tx: text(g, c - 28, cy + 7, name) };
      });
      text(g, X0 + 18, BB + 36, 'PRE-PRODUCTION', 't-zone');
    }
    /* the SDLC's column while small: the nine stations as a rail from the foot, where the tools join, up to Ship,
       which is level with the runtime. A shipment leaves Ship for production */
    {
      const m = A.sdlc.mini, y = (k) => CA + (8 - k) * 19;
      line(m, `M${PT} ${SB}V${y(8)}`, 'ln');
      this.STATIONS.forEach((s, k) => el('circle', { class: 'nd', cx: PT, cy: y(k), r: 3.6 }, m));
      V.rail = { x: PT, y, out: line(m, `M${PT + 10} ${CA}H${CX}`), idea: dot(m, 4.5), ship: dot(m) };
    }
    /* the SDLC open: the stations by name in three groups, each under a mark for what the group produces. Four
       pieces of work are on the rail at once, one from each way of working; the fourth is a control */
    {
      const b = A.sdlc.body, x = (k) => 150 + k * 150, RY = 240, END = 1530;
      [G.doc, G.blocks, G.check].forEach((gl, j) => {
        mark(b, x(j * 3 + 1) - 20, 138, gl, 40);
        line(b, `M${x(j * 3) - 30} ${RY - 26}v-6H${x(j * 3 + 2) + 30}v6`, 'hl');
      });
      line(b, `M${x(0)} ${RY}H${x(8)}`, 'ln');
      const out = line(b, `M${x(8) + 12} ${RY}H${END}`);
      line(b, `M${END - 8} ${RY - 6}l8 6-8 6`, 'ln');
      this.STATIONS.forEach((s, k) => { el('circle', { class: 'nd', cx: x(k), cy: RY, r: 6 }, b); ctext(b, x(k), RY + 40, s); });
      V.sdlc = { x, RY, END, out, ideas: [0, 1, 2, 3].map((i) => { const d = dot(b, 7); if (i === 3) d.style.fill = 'var(--cyan)'; return d; }) };
    }

    /* the runtime while small: the ways work starts, steps, agents, a view, and the systems running on it */
    {
      const m = A.run.mini, x0 = TILE.run[0];
      minis(m, x0 + 158, CA, [G.endpoint, G.feed, G.clock], 20, 26);
      line(m, `M${x0 + 238} ${CA}h18m-5-4l5 4-5 4`, 'ln');
      const N = [[x0 + 270, CA], [x0 + 292, CA - 11], [x0 + 292, CA + 11], [x0 + 314, CA]];
      [[0, 1], [0, 2], [1, 3], [2, 3]].forEach(([a, c]) => line(m, `M${N[a][0]} ${N[a][1]}L${N[c][0]} ${N[c][1]}`, 'ln'));
      const steps = N.map(([x, y]) => el('circle', { class: 'nd', cx: x, cy: y, r: 4.5 }, m));
      line(m, `M${x0 + 328} ${CA}h18m-5-4l5 4-5 4`, 'ln');
      minis(m, x0 + 358, CA, [G.agent, G.agent], 20, 26);
      minis(m, x0 + 414, CA, [G.table], 20);
      const squares = [0, 1, 2, 3].map((i) => {
        const x = right(TILE.run) - 104 + i * 22, y = CA - 8, s = 16;
        el('rect', { class: 'tl', x: x + 0.75, y: y + 0.75, width: s - 1.5, height: s - 1.5, rx: 3 }, m);
        return { y, s, f: el('rect', { class: 'wk', x, y: y + s, width: s, height: 0, rx: 3 }, m) };
      });
      V.runMini = { steps, squares };
    }
    /* the runtime open: work starts at an endpoint, a consumer or a timer. Orchestration runs it as steps, two of
       them in parallel, and each parallel step calls an agent. The last step's result becomes a row of a view */
    {
      const b = A.run.body, LY = 108, LBL = 190, N = [[430, LY], [575, LY - 40], [575, LY + 40], [720, LY]], AX = 925, VIEW = 1135;
      /* the ways work starts: each a mark, its name, and a lane to the first step. The timer is a clock whose
         hand turns */
      const CLOCK = [50, 146];
      const ins = [['Endpoints', G.endpoint, 70], ['Consumers', G.feed, 108], ['Timers', null, CLOCK[1]]].map(([s, gl, y]) => ({
        parts: gl ? [mark(b, 36, y - 14, gl, 28)] : [el('circle', { class: 'gs', cx: CLOCK[0], cy: y, r: 12 }, b)],
        tx: text(b, 78, y + 7, s),
        lane: line(b, `M206 ${y}C300 ${y} 300 ${LY} ${N[0][0] - 14} ${LY}`),
      }));
      const hand = line(b, `M${CLOCK[0]} ${CLOCK[1]}v-8`, 'gs');
      ins[2].parts.push(hand);
      const edges = [[0, 1], [0, 2], [1, 3], [2, 3]].map(([a, c]) => ({ to: c, l: line(b, `M${N[a][0]} ${N[a][1]}L${N[c][0]} ${N[c][1]}`, 'ln') }));
      /* each parallel step calls the agent level with it: a faint line always, and moving dashes during the call */
      [1, 2].forEach((n) => line(b, `M${N[n][0] + 14} ${N[n][1]}H${AX - 24}`, 'hl'));
      const calls = [1, 2].map((n) => line(b, `M${N[n][0] + 14} ${N[n][1]}H${AX - 24}`));
      const agents = [1, 2].map((n) => mark(b, AX - 17, N[n][1] - 17, G.agent, 34));
      /* the view: a table the last step writes to, one row for each piece of work */
      line(b, `M${N[3][0] + 14} ${LY}H${VIEW - 40}`, 'hl');
      const write = line(b, `M${N[3][0] + 14} ${LY}H${VIEW - 40}`);
      el('rect', { class: 'nd', x: VIEW - 34, y: LY - 34, width: 68, height: 68, rx: 5 }, b);
      line(b, `M${VIEW - 34} ${LY - 17}h68`, 'hl');
      line(b, `M${VIEW - 24} ${LY - 25}h22`, 'gs');
      const rows = [0, 1, 2, 3].map((i) => line(b, `M${VIEW - 24} ${LY - 7 + i * 11}h14m8 0h26`, 'gs'));
      N.forEach(([x, y]) => el('circle', { class: 'nd', cx: x, cy: y, r: 10 }, b));
      const fills = N.map(([x, y]) => el('circle', { cx: x, cy: y, r: 10 }, b));
      ctext(b, N[1][0], LBL, 'Orchestration');
      ctext(b, AX, LBL, 'Agents');
      ctext(b, VIEW, LBL, 'Views');
      V.run = { LY, N, VIEW, CLOCK, ins, hand, edges, calls, agents, write, rows, fills, req: dot(b), res: dot(b) };
    }

    /* memory open: what it holds, and events being appended to the history */
    {
      const b = A.mem.body, TY = 176;
      [['Sessions', G.session, 120], ['Durable state', G.state, 308], ['Event history', G.events, 497]].forEach(([s, gl, cx]) => { mark(b, cx - 20, 66, gl, 40); ctext(b, cx, 138, s); });
      line(b, `M50 ${TY}H567`, 'hl');
      V.mem = { ev: Array.from({ length: 10 }, (_, i) => el('circle', { class: 'ev', cx: 70 + i * 53, cy: TY, r: 5 }, b)) };
    }
    /* knowledge open: what it holds, and a search picking the nearest documents */
    {
      const b = A.know.body, TY = 176;
      [['Documents', G.docs, 180], ['Vector search', G.search, 437]].forEach(([s, gl, cx]) => { mark(b, cx - 20, 66, gl, 40); ctext(b, cx, 138, s); });
      const at = (i) => 116 + i * 34;
      Array.from({ length: 12 }, (_, i) => el('rect', { class: 'nd', x: at(i), y: TY - 8, width: 12, height: 16, rx: 2 }, b));
      V.know = { hits: Array.from({ length: 12 }, (_, i) => el('rect', { class: 'wk', x: at(i), y: TY - 8, width: 12, height: 16, rx: 2 }, b)), SETS: [[1, 2, 4], [6, 7, 9], [0, 5, 10]] };
    }

    /* optimization open: model calls come in from an agent on the runtime and from a third-party agent, count
       against a token budget, and are routed to a model the platform hosts or to one of the company's. Training
       feeds the smallest hosted model */
    {
      const b = A.opt.body, LY = 100, LBL = 188, TOP = 62, LOW = 148;
      mark(b, 36, 53, G.agent, 30);
      text(b, 78, 75, 'Runtime agents');
      mark(b, 36, 117, G.agent3p, 30);
      text(b, 78, 139, 'Third-party agents');
      const lanes = [line(b, `M262 68C322 68 322 ${LY} 376 ${LY}`), line(b, `M262 132C322 132 322 ${LY} 376 ${LY}`)];
      line(b, `M376 ${LY}H410M570 ${LY}H660`, 'ln');
      el('rect', { class: 'nd', x: 410, y: LY - 10, width: 160, height: 20, rx: 10 }, b);
      const meter = el('rect', { class: 'wk', x: 414, y: LY - 6, width: 0, height: 12, rx: 6 }, b);
      line(b, `M${414 + 152 * 0.85} ${LY - 16}v32`, 'hl');
      el('circle', { class: 'nd', cx: 680, cy: LY, r: 19 }, b);
      mark(b, 667, LY - 14, G.route, 26);
      const ways = [line(b, `M699 ${LY - 6}C770 ${LY - 6} 786 ${TOP} 850 ${TOP}`), line(b, `M699 ${LY + 6}C770 ${LY + 6} 786 ${LOW} 850 ${LOW}`)];
      mark(b, 861, TOP - 9, G.model, 18);
      mark(b, 893, TOP - 13, G.model, 26);
      mark(b, 931, TOP - 13, G.model, 26);
      text(b, 976, TOP + 7, 'Hosted models');
      mark(b, 858, 93, G.train, 24);
      line(b, 'M870 89v-10M866 83l4-5 4 5', 'ln');
      text(b, 894, 112, 'Small-model training');
      this.DOCKS[4][1].forEach((id, i) => logo(b, 856 + i * 38, LOW - 14, id));
      text(b, 976, LOW + 7, 'Your models');
      ctext(b, 490, LBL, 'Token budgets');
      ctext(b, 680, LBL, 'Routing');
      /* a point lights on the model that served a call, and on the small model when a training run ends */
      const lit = [[906, TOP], [870, LOW], [870, TOP]].map(([cx, cy]) => { const c = dot(b, 4); c.setAttribute('cx', cx); c.setAttribute('cy', cy); return c; });
      /* between the lanes and the ways a call runs straight from MID[0] to MID[1]; the meter is FULL px when spent */
      V.opt = { LY, MID: [376, 680], FULL: 152 * 0.8, lanes, ways, meter, lit, req: dot(b) };
    }

    /* governance open: a call crosses three controls, each on a checkpoint, and what follows from it is drawn below:
       its trace, the evaluation's score, the verdict, the release gate and the evidence. A control turns cyan once
       it has acted */
    {
      const b = A.gov.body, LY = 112, RY = 208, GY = 58, XS = [250, 651, 1052], RX = [110, 332, 590, 813, 1077], END = 1262;
      const lane = line(b, `M40 ${LY}H${END}`);
      line(b, `M${END - 8} ${LY - 6}l8 6-8 6`, 'ln');
      /* a sanitizer: three lines of text, the middle one covered */
      const lines = el('g', { class: 'gl' }, b);
      lines.innerHTML = `<path d="M${XS[0] - 22} ${GY - 12}h44M${XS[0] - 22} ${GY}h44M${XS[0] - 22} ${GY + 12}h28"/>`;
      const bar = el('rect', { class: 'ck', x: XS[0] - 22, y: GY - 6, width: 0, height: 12, rx: 2 }, b);
      const fence = mark(b, XS[1] - 20, GY - 20, G.fence, 40);
      mark(b, XS[2] - 20, GY - 20, G.person, 40);
      const ring = el('circle', { class: 'cy', cx: XS[2], cy: GY, r: 28, transform: `rotate(-90 ${XS[2]} ${GY})` }, b);
      const ok = line(b, `M${XS[2] + 36} ${GY}l6 6 11-13`, 'cy');
      ['Sanitizers', 'Guardrails', 'Human in the loop'].forEach((s, i) => { el('circle', { class: 'ck', cx: XS[i], cy: LY, r: 5 }, b); ctext(b, XS[i], LY + 38, s); });
      line(b, `M40 174H${END}`, 'hl');
      /* traces: spans that appear as each control acts */
      const spans = [[0, -9, 16], [7, 0, 16], [14, 9, 14]].map(([dx, dy, w]) => line(b, `M${RX[0] + dx} ${RY + dy}h${w}`, 'gs'));
      /* evaluations: a gauge whose needle rises to a score */
      line(b, `M${RX[1]} ${RY + 9}a15 15 0 0 1 30 0`, 'gs');
      const needle = line(b, `M${RX[1] + 15} ${RY + 9}v-13`, 'gs');
      /* verdicts: a pass */
      const pass = line(b, `M${RX[2] + 4} ${RY}l6 6 13-14`, 'gs');
      /* release gates: two posts and an arm across them, which lifts about PIVOT when the verdict passes */
      const gate = el('g', {}, b), PIVOT = [RX[3] + 5, RY - 6];
      line(gate, `M${PIVOT[0]} ${RY + 13}V${RY - 11}M${RX[3] + 1} ${RY + 13}h8M${RX[3] + 27} ${RY + 13}V${PIVOT[1]}`, 'gs');
      const arm = line(gate, `M${PIVOT[0]} ${PIVOT[1]}h22`, 'gs');
      const evid = mark(b, RX[4], RY - 15, G.evidence, 30);
      ['Traces', 'Evaluations', 'Verdicts', 'Release gates', 'Evidence'].forEach((s, i) => text(b, RX[i] + 42, RY + 7, s));
      V.gov = { LY, XS, RX, RY, GY, END, R: 28, PIVOT, lane, bar, fence, ring, ok, spans, needle, pass, gate, arm, evid, req: dot(b) };
    }
  },

  at(t) {
    const M = Mock, T = this.beats.map((b) => b.t), E = M.ease.inOutCubic, live = M.abs(t), A = this.A, V = this.v, W = this.wire;
    const YELLOW = 'var(--yellow)', CYAN = 'var(--cyan)';
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    const set = (n, o) => { n.style.opacity = M.clamp(o).toFixed(3); };
    const show = (n, start, dur = 0.4) => set(n, M.ease.css(M.prog(t, start, dur)));
    const put = (n, x, y) => { n.setAttribute('cx', x.toFixed(1)); n.setAttribute('cy', y.toFixed(1)); };
    /* a mark appears by growing from half size about its centre */
    const pop = (g, start) => {
      const k = M.p(t, start, 0.5, 'outCubic');
      g.setAttribute('transform', `translate(16 16) scale(${(0.5 + 0.5 * k).toFixed(3)}) translate(-16 -16)`);
      set(g, M.prog(t, start, 0.3));
    };
    /* dashes move along a line in the direction it was drawn */
    const flow = (n, start) => { show(n, start); M.march(n, live, 14); };
    /* a point `p` of the way along a path */
    const on = (n, path, p) => {
      if (path._len == null) path._len = path.getTotalLength();
      const q = path.getPointAtLength(path._len * M.clamp(p));
      put(n, q.x, q.y);
    };
    /* rises to 1 over `d` seconds from `a`, and falls back over `d` seconds before `b` */
    const during = (x, a, b, d = 0.2) => M.prog(x, a, d) * (1 - M.prog(x, b - d, d));

    const S1 = T[0] + 0.2;
    /* the roles, and the frame they are pinned to. Their pins reach the SDLC's band when the map comes */
    this.aud.forEach((a, i) => {
      const s = 0.9 + i * 0.16;
      M.draw(a.ring, t, s, 0.7, 'inOutCubic');
      pop(a.gl, s + 0.3);
      M.rise(a.name, t, s + 0.2, { dy: 8 });
      M.draw(a.pin, t, 2.3 + i * 0.06, 0.4);
      M.fade(a.port, t, 2.6 + i * 0.06, 0.3);
      show(a.drop, S1 + 0.6 + i * 0.06, 0.3);
    });
    M.draw(this.frame, t, 1.9, 1.2, 'inOutCubic');
    M.fade(this.legend, t, 2.4, 0.5);
    /* what the company already has, each joined to the frame's lower edge */
    this.docks.forEach((d, k) => {
      const s = 2.9 + k * 0.18;
      M.rise(d.g, t, s, { dy: 10, dur: 0.6, fade: 0.5 });
      flow(d.stub, s + 0.4);
      M.fade(d.port, t, s + 0.6, 0.3);
    });

    /* how far open each part is, 0 to 1. A part opens just after its beat starts and closes as the next one starts;
       memory and knowledge open together */
    const k = (b) => E(M.prog(t, T[b - 1] + 0.35, 0.9)) - E(M.prog(t, T[b], 0.7));
    const K = { sdlc: k(2), run: k(3), mem: k(4), know: k(4), opt: k(5), gov: k(6) };
    const most = Math.max(...Object.values(K)), dim = 1 - 0.8 * most;
    /* the part that is open is drawn over the others */
    const top = Object.keys(K).filter((id) => K[id] > 0.001).join();
    if (top && top !== this.top) { top.split(',').forEach((id) => this.tiles.appendChild(A[id].g)); this.top = top; }

    /* the map, in the order work passes through it. A line appears once the part it runs to is there */
    const BORN = { sdlc: S1 + 0.3, gov: S1 + 1.5, run: S1 + 1.6, mem: S1 + 2.2, know: S1 + 2.4, opt: S1 + 2.6 };
    this.back.style.opacity = (dim * (1 - K.sdlc)).toFixed(3);
    /* production's name stays lit while governance fills the shell, and goes under the open SDLC */
    this.over.style.opacity = (M.ease.css(M.prog(t, S1 + 1.6, 0.5)) * Math.max(dim, K.gov) * (1 - K.sdlc)).toFixed(3);
    M.draw(this.shell, t, S1 + 0.9, 1.1, 'inOutCubic');
    const hit = (r, s) => r[0] < s[0] + s[2] && s[0] < r[0] + r[2] && r[1] < s[1] + s[3] && s[1] < r[1] + r[3];
    const ids = Object.keys(A);
    ids.forEach((id) => {
      const a = A[id], o = K[id], born = M.ease.css(M.prog(t, BORN[id], 0.5));
      /* a tile that an open panel covers goes; a tile beside the panel steps back */
      const under = Math.max(0, ...ids.filter((x) => x !== id && hit(A[x].open, a.tile)).map((x) => K[x]));
      if (id === 'sdlc') a.rect.setAttribute('d', this.outline(M.lerp(this.COL[0], this.COL[1], o)));
      else {
        /* governance has no outline of its own: its name sits on the shell, and opening it fills the shell */
        const r = id === 'gov' ? a.open : a.tile.map((v, i) => M.lerp(v, a.open[i], o));
        ['x', 'y', 'width', 'height'].forEach((name, i) => a.rect.setAttribute(name, r[i].toFixed(2)));
      }
      a.head.setAttribute('transform', `translate(${M.lerp(a.from[0], a.to[0], o).toFixed(2)} ${M.lerp(a.from[1], a.to[1], o).toFixed(2)})`);
      a.g.style.opacity = (born * (o > 0.02 ? 1 : Math.min(dim, M.clamp(1 - under * 2.5)))).toFixed(3);
      set(a.mini, 1 - o / 0.35);
      set(a.body, (o - 0.85) / 0.15);
      if (id === 'gov') set(a.rect, o);
    });
    flow(W.tools, S1 + 0.7);
    M.march(V.rail.out, live, 14);
    flow(W.release, S1 + 2.0);
    show(this.heads.release, S1 + 2.0);
    show(this.cks.release, S1 + 2.2, 0.3);
    this.joins.forEach((j, i) => show(j, S1 + 2.5 + i * 0.2));
    flow(W.call, S1 + 2.9);
    show(this.heads.call, S1 + 2.9);
    ['systems', 'data', 'agents', 'models'].forEach((id, i) => {
      const s = S1 + 3.1 + i * 0.15;
      flow(W[id], s);
      show(this.cks[id], s + 0.2, 0.3);
      if (this.heads[id]) show(this.heads[id], s + 0.2, 0.3);
    });

    /* a shipment climbs the rail and leaves for production: once as the map builds, then every six seconds, one
       from each way of working in turn. The first fills the runtime's squares. The fourth is a control: it is
       cyan, and it stops at the shell, whose checkpoint swells as it lands */
    const W0 = S1 + 3.0, F0 = W0 + 1.7, building = t < F0 + 1.2;
    const turnS = building ? 2 : Math.floor(live / 6) % 4, u = building ? t - W0 : live % 6, control = turnS === 3;
    const [sx0, sx1, sx2, sy] = this.SHIP;
    V.rail.idea.style.fill = V.rail.ship.style.fill = control ? CYAN : '';
    put(V.rail.idea, V.rail.x, M.lerp(V.rail.y(0), V.rail.y(8), E(M.prog(u, 0, 1.0))));
    set(V.rail.idea, t < W0 ? 0 : during(u, 0, 1.15, 0.15));
    put(V.rail.ship, M.lerp(sx0, control ? sx2 : sx1, E(M.prog(u, 1.0, 0.7))), sy);
    set(V.rail.ship, t < W0 ? 0 : during(u, 1.0, 1.75, 0.15));
    this.cks.release.setAttribute('r', (5 + 3 * (control ? during(u, 1.5, 2.5, 0.3) : 0)).toFixed(2));
    V.runMini.squares.forEach((q, i) => {
      const h = q.s * E(M.prog(t, F0 + i * 0.2, 0.5));
      q.f.setAttribute('y', (q.y + q.s - h).toFixed(2));
      q.f.setAttribute('height', h.toFixed(2));
    });
    /* steps light in turn on the small runtime */
    const sq = M.loop(t, 3.6) * 3.6;
    V.runMini.steps.forEach((n, i) => { n.style.fill = sq >= [0.4, 1.0, 1.0, 1.9][i] && sq < [1.0, 1.9, 1.9, 2.6][i] ? YELLOW : ''; });
    /* a model call every three seconds. They come by turns from the runtime's agents and from third-party agents,
       and every other pair goes on to the company's models */
    const turn = Math.floor(live / 3) % 4, c = M.loop(t, 3) * 3, alive = M.prog(t, S1 + 3.9, 0.3), way = this.INS[turn % 2], pc = E(M.prog(c, 0, 0.8));
    put(this.reqIn, M.lerp(way[0], way[2], pc), M.lerp(way[1], way[3], pc));
    set(this.reqIn, during(c, 0, 0.8, 0.15) * alive);
    on(this.reqOut, W.models, E(M.prog(c, 1.0, 1.3)));
    set(this.reqOut, turn > 1 ? 0 : during(c, 1.0, 2.3, 0.15) * alive);

    /* the SDLC open: four pieces of work, each waiting at a station and then moving to the next; past Ship they
       leave for production */
    const P = [0, 1, 2, 3].map((i) => (live * 0.5 + i * 2.4) % 9.6);
    if (K.sdlc > 0) {
      const v = V.sdlc;
      M.march(v.out, live, 14);
      v.ideas.forEach((d, i) => {
        const p = P[i], n = Math.floor(p), f = p - n;
        const x = p < 8 ? M.lerp(v.x(n), v.x(n + 1), E(M.clamp((f - 0.4) / 0.6))) : M.lerp(v.x(8), v.END - 10, E(M.clamp((p - 8.4) / 1.2)));
        put(d, x, v.RY);
        set(d, Math.min(p / 0.3, (9.6 - p) / 0.3));
      });
    }
    /* a way of working lights while its work sets out: on the small map with each shipment, and in the open SDLC
       while its piece of work is at the first station */
    this.modes.forEach((m, i) => {
      const lit = K.sdlc > 0.5 ? P[i] < 1.4 : t >= W0 && turnS === i && u < 1.9;
      m.gl.style.stroke = m.tx.style.fill = lit ? (i === 3 ? CYAN : YELLOW) : '';
    });

    /* the runtime open: work starts by turns at the endpoint, the consumer and the timer, whose hand comes round to
       the top as its turn begins. The steps run, each parallel step calls its agent, and the last step's result
       lands as the next row of the view */
    if (K.run > 0) {
      const v = V.run, PERIOD = 6.4, n = Math.floor(live / PERIOD), q = live - n * PERIOD, src = n % 3, row = n % 4;
      const ON = [1.3, 1.9, 1.9, 3.1], OFF = [1.9, 3.1, 3.1, 4.3], rest = 1 - M.prog(q, 5.6, 0.6);
      v.ins.forEach((w, i) => {
        const lit = i === src && q < 1.5;
        M.march(w.lane, live, 14);
        set(w.lane, i === src ? 1 : 0.4);
        w.parts.forEach((part) => { part.style.stroke = lit ? YELLOW : ''; });
        w.tx.style.fill = lit ? YELLOW : '';
      });
      v.hand.setAttribute('transform', `rotate(${(120 * ((live / PERIOD) % 3 - 2)).toFixed(1)} ${v.CLOCK[0]} ${v.CLOCK[1]})`);
      on(v.req, v.ins[src].lane, E(M.prog(q, 0.2, 1.1)));
      set(v.req, during(q, 0.2, 1.3, 0.15));
      v.fills.forEach((f, i) => {
        const running = q >= ON[i] && q < OFF[i];
        f.style.fill = running ? YELLOW : 'var(--ink)';
        set(f, running ? 1 : q >= OFF[i] ? rest : 0);
      });
      v.edges.forEach((e) => set(e.l, 0.35 + 0.65 * (q >= ON[e.to] ? rest : 0)));
      v.calls.forEach((l, i) => {
        const running = during(q, ON[i + 1], OFF[i + 1]);
        set(l, running);
        M.march(l, live, 14);
        v.agents[i].style.stroke = running > 0.5 ? YELLOW : '';
      });
      set(v.write, during(q, 4.3, 5.3));
      M.march(v.write, live, 14);
      put(v.res, M.lerp(v.N[3][0] + 14, v.VIEW - 40, E(M.prog(q, 4.3, 0.7))), v.LY);
      set(v.res, during(q, 4.3, 5.0, 0.15));
      v.rows.forEach((r, i) => {
        const landed = i === row && q >= 5.0;
        r.style.stroke = landed ? YELLOW : '';
        set(r, i < row || landed ? 1 : 0.25);
      });
    }

    /* memory open: events are appended to the history, the newest in yellow */
    if (K.mem > 0) {
      const n = (live * 1.6) % 13;
      V.mem.ev.forEach((d, i) => {
        d.style.fill = i === Math.min(9, Math.floor(n)) && n < 11 ? YELLOW : '';
        set(d, M.clamp((n - i) / 0.4) * (1 - M.prog(n, 11.6, 1)));
      });
    }
    /* knowledge open: each search lights the documents nearest the question */
    if (K.know > 0) {
      const s = live / 1.8, found = V.know.SETS[Math.floor(s) % 3], f = s % 1;
      V.know.hits.forEach((d, i) => set(d, found.includes(i) ? during(f, 0.1, 0.95) : 0));
    }

    /* optimization open: a call every 1.8 seconds, by turns from each kind of agent. Two in three go to a hosted
       model and the third to the company's; the budget fills as they pass and starts again when it is spent */
    if (K.opt > 0) {
      const v = V.opt, PERIOD = 1.8, n = Math.floor(live / PERIOD), f = (live / PERIOD - n) * PERIOD, dst = n % 3 === 1 ? 1 : 0;
      v.lanes.forEach((l) => M.march(l, live, 14));
      v.ways.forEach((l) => M.march(l, live, 14));
      if (f < 0.55) on(v.req, v.lanes[n % 2], E(f / 0.55));
      else if (f < 1.1) put(v.req, M.lerp(v.MID[0], v.MID[1], M.clamp((f - 0.55) / 0.45)), v.LY);
      else on(v.req, v.ways[dst], E((f - 1.1) / 0.5));
      set(v.req, during(f, 0, 1.7, 0.1));
      const spent = n % 6, level = (spent === 0 ? M.lerp(6, 0, M.prog(f, 0, 0.3)) : spent) + M.prog(f, 0.75, 0.2);
      v.meter.setAttribute('width', (v.FULL * Math.min(level, 6) / 6).toFixed(1));
      set(v.lit[0], dst === 0 ? during(f, 1.55, 1.8, 0.1) : 0);
      set(v.lit[1], dst === 1 ? during(f, 1.55, 1.8, 0.1) : 0);
      set(v.lit[2], n % 4 === 3 ? during(f, 0.2, 1.4, 0.3) : 0);
    }

    /* governance open: a call crosses the sanitizer, the guardrail and the person in turn, waiting at each while it
       acts. Each adds a span to the trace; then the evaluation scores it, the verdict passes, the release gate
       lifts and the evidence is kept. Everything returns to rest before the next call */
    if (K.gov > 0) {
      const v = V.gov, q = M.loop(t, 9) * 9, rest = 1 - M.prog(q, 8.3, 0.5), X = v.XS;
      const leg = (a, x0, x1) => M.lerp(x0, x1, E(M.prog(q, a, 0.8)));
      M.march(v.lane, live, 14);
      put(v.req, q < 1.5 ? leg(0.1, 40, X[0]) : q < 2.9 ? leg(1.5, X[0], X[1]) : q < 5.1 ? leg(2.9, X[1], X[2]) : leg(5.1, X[2], v.END - 8), v.LY);
      set(v.req, during(q, 0, 5.95, 0.15));
      v.bar.setAttribute('width', (30 * E(M.prog(q, 0.9, 0.5)) * rest).toFixed(1));
      v.fence.style.stroke = q >= 2.3 && q < 8.4 ? CYAN : '';
      const C = 2 * Math.PI * v.R;
      v.ring.style.strokeDasharray = `${C} ${C}`;
      v.ring.style.strokeDashoffset = (C * (1 - E(M.prog(q, 3.7, 1.2)))).toFixed(1);
      set(v.ring, q >= 3.7 ? rest : 0);
      set(v.ok, M.prog(q, 4.9, 0.2) * rest);
      const seen = (a) => 0.28 + 0.72 * M.prog(q, a, 0.3) * rest;
      v.spans.forEach((s, i) => set(s, seen([1.0, 2.4, 3.8][i])));
      v.needle.setAttribute('transform', `rotate(${M.lerp(-70, 40, E(M.prog(q, 5.9, 0.8)) * rest).toFixed(1)} ${v.RX[1] + 15} ${v.RY + 9})`);
      set(v.pass, seen(6.7));
      v.pass.style.stroke = q >= 6.7 && q < 8.4 ? '#72D35B' : '';
      set(v.gate, seen(7.1));
      v.arm.setAttribute('transform', `rotate(${(-50 * E(M.prog(q, 7.1, 0.4)) * rest).toFixed(1)} ${v.PIVOT[0]} ${v.PIVOT[1]})`);
      set(v.evid, seen(7.5));
    }
  },
});
