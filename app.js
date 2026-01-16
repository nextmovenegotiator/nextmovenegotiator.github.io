const $ = (id) => document.getElementById(id);

const steps = [
  { id: "scenario", label: "Scenario" },
  { id: "stage", label: "Stage" },
  { id: "power", label: "Power" },
  { id: "deadline", label: "Deadline" },
  { id: "risk", label: "Risk" },
  { id: "relationship", label: "Relationship" }
];

const state = {
  currentStep: 0,
  answers: {
    scenario: "salary_raise",
    stage: "initial",
    power: "equal",
    deadline: "moderate",
    risk: "neutral",
    relationship: "medium"
  },
  scripts: []
};

const toneBand = (risk, relationship) => {
  if (risk === "conservative" && relationship === "high") return "collaborative";
  if (risk === "assertive" && relationship === "low") return "firm";
  return "neutral";
};

const stageSnippet = (stage) => {
  if (stage === "initial") return "This is an initial request and I want to be clear and fair.";
  if (stage === "counter") return "Given your response, I want to find a workable middle ground.";
  return "Before we close this, I want to make one final, reasonable request.";
};

const toneSnippet = (tone) => {
  if (tone === "collaborative") return "I value our relationship and want to keep this constructive.";
  if (tone === "firm") return "I need to be clear on my boundaries while staying professional.";
  return "I want this to be straightforward and professional.";
};

const decisionRules = (answers) => {
  const scores = { A: 0, B: 0, C: 0, D: 0, E: 0 };

  if (answers.stage === "initial") {
    scores.A += 2; scores.B += 2; scores.D += 1; scores.C -= 1;
  }
  if (answers.stage === "counter") {
    scores.C += 2; scores.B += 1; scores.A += 1;
  }
  if (answers.stage === "final") {
    scores.E += 3; scores.D += 1; scores.A -= 1;
  }

  if (answers.power === "weaker") {
    scores.B += 2; scores.D += 2; scores.A += 1; scores.C -= 2; scores.E -= 1;
  }
  if (answers.power === "equal") {
    scores.A += 2; scores.C += 1;
  }
  if (answers.power === "stronger") {
    scores.E += 2; scores.A += 1;
  }

  if (answers.deadline === "none") {
    scores.D += 2;
  }
  if (answers.deadline === "urgent") {
    scores.E += 1; scores.A += 1; scores.D -= 1;
  }

  if (answers.risk === "conservative") {
    scores.B += 2; scores.D += 1; scores.E -= 1;
  }
  if (answers.risk === "assertive") {
    scores.E += 2; scores.A += 1;
  }

  if (answers.relationship === "high") {
    scores.B += 1; scores.D += 1; scores.E -= 1;
  }
  if (answers.relationship === "low") {
    scores.E += 1; scores.A += 1;
  }

  if (answers.power === "weaker" && (answers.stage === "initial" || answers.stage === "counter")) {
    scores.C -= 3;
  }

  return scores;
};

const pickMove = (answers) => {
  const scores = decisionRules(answers);
  const order = ["A", "B", "C", "D", "E"];
  let best = order[0];
  for (const move of order) {
    if (scores[move] > scores[best]) best = move;
  }
  return best;
};

const explainRationale = (answers, move) => {
  const points = [];

  if (answers.power === "weaker") {
    points.push("You marked weaker leverage, so the recommendation favors safer, lower-risk moves.");
  } else if (answers.power === "stronger") {
    points.push("You marked stronger leverage, so the recommendation can be more direct.");
  } else {
    points.push("You marked equal leverage, so balanced moves are prioritized.");
  }

  if (answers.stage === "initial") {
    points.push("At the initial stage, the tool prioritizes clear framing over heavy concessions.");
  } else if (answers.stage === "counter") {
    points.push("In a counter, it prioritizes structured tradeoffs and clarity.");
  } else {
    points.push("In a final push, it prioritizes a firm, clear boundary with a path forward.");
  }

  if (answers.relationship === "high") {
    points.push("High relationship importance favors collaborative language.");
  } else if (answers.relationship === "low") {
    points.push("Low relationship importance allows a more direct posture.");
  }

  const science = "Grounded in negotiation science: anchoring, interest-based framing, and structured tradeoffs.";
  return `Why this move: ${points.slice(0, 3).join(" ")} ${science}`;
};

const movePlain = (move) => {
  const map = {
    A: "State a reasonable range early so the discussion has a clear, professional target.",
    B: "Ask for their constraints and budget so you can propose within realistic limits.",
    C: "Offer a clear trade, such as scope or timing for price, instead of a simple yes or no.",
    D: "Ask for time or data to make a better decision without shutting the conversation down.",
    E: "Hold your position calmly, explain why, and leave a respectful exit option."
  };
  return map[move] || "";
};

const findScript = (scenario, move, stage, tone) => {
  const exact = state.scripts.find(
    (s) => s.scenario === scenario && s.move === move && s.stage === stage && s.tone === tone
  );
  if (exact) return exact;
  const byStage = state.scripts.find(
    (s) => s.scenario === scenario && s.move === move && s.stage === stage
  );
  if (byStage) return byStage;
  const base = state.scripts.find(
    (s) => s.scenario === scenario && s.move === move && s.stage === "base"
  );
  return base || state.scripts[0];
};

const composeScript = (base, stage, tone) => {
  const add = [toneSnippet(tone), stageSnippet(stage)];
  return `${base.script} ${add.join(" ")}`.trim();
};

const updateProgress = () => {
  const progress = ((state.currentStep + 1) / steps.length) * 100;
  $("progress-bar").style.width = `${progress}%`;
  $("progress-label").textContent = `Step ${state.currentStep + 1} of ${steps.length}`;
};

const showStep = () => {
  steps.forEach((step, index) => {
    const panel = $(step.id);
    panel.hidden = index !== state.currentStep;
  });
  $("btn-prev").disabled = state.currentStep === 0;
  $("btn-next").textContent = state.currentStep === steps.length - 1 ? "See Result" : "Next";
  updateProgress();
};

const sliderConfig = {
  scenario: [
    { value: "salary_raise", label: "Salary raise (current job)" },
    { value: "new_offer", label: "New job offer negotiation" },
    { value: "rent_increase", label: "Rent increase response" },
    { value: "scope_creep", label: "Freelance scope creep / pricing pushback" },
    { value: "vendor_increase", label: "Vendor/client rate increase" }
  ],
  stage: [
    { value: "initial", label: "Initial ask" },
    { value: "counter", label: "Counter" },
    { value: "final", label: "Final push" }
  ],
  power: [
    { value: "weaker", label: "Weaker" },
    { value: "equal", label: "Equal" },
    { value: "stronger", label: "Stronger" }
  ],
  deadline: [
    { value: "none", label: "None" },
    { value: "moderate", label: "Moderate" },
    { value: "urgent", label: "Urgent" }
  ],
  risk: [
    { value: "conservative", label: "Conservative" },
    { value: "neutral", label: "Neutral" },
    { value: "assertive", label: "Assertive" }
  ],
  relationship: [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" }
  ]
};

const setAdjustValue = (id, value) => {
  const options = sliderConfig[id];
  const idx = Math.max(0, options.findIndex((opt) => opt.value === value));
  const slider = $(`adjust-${id}`);
  slider.value = idx;
  $(`adjust-${id}-value`).textContent = options[idx].label;
};

const saveAnswer = () => {
  const step = steps[state.currentStep];
  const selected = document.querySelector(`input[name="${step.id}"]:checked`);
  if (selected) {
    state.answers[step.id] = selected.value;
  }
};

const renderResult = () => {
  const answers = state.answers;
  const tone = toneBand(answers.risk, answers.relationship);
  const move = pickMove(answers);
  const script = findScript(answers.scenario, move, "base", "neutral");

  const recommended = {
    title: script.title,
    script: composeScript(script, answers.stage, tone),
    why: script.why,
    avoid: script.avoid,
    followup: script.followup
  };

  $("result-move").textContent = recommended.title;
  $("result-rationale").textContent = explainRationale(answers, move);
  $("result-plain").textContent = movePlain(move);
  $("result-script").textContent = recommended.script;
  $("result-why-1").textContent = recommended.why[0];
  $("result-why-2").textContent = recommended.why[1];
  $("result-avoid").textContent = recommended.avoid;
  $("result-followup").textContent = recommended.followup;
  $("result-followup").parentElement.hidden = !recommended.followup;

  setAdjustValue("stage", answers.stage);
  setAdjustValue("power", answers.power);
  setAdjustValue("deadline", answers.deadline);
  setAdjustValue("risk", answers.risk);
  setAdjustValue("relationship", answers.relationship);

  if (window.DEMO_MODE) {
    const demo = demoPlaceholders(answers);
    $("result-move").textContent = demo.move;
    $("result-rationale").textContent = demo.rationale;
    $("result-plain").textContent = demo.plain;
    $("result-script").textContent = demo.script;
    $("result-why-1").textContent = demo.why1;
    $("result-why-2").textContent = demo.why2;
    $("result-avoid").textContent = demo.avoid;
    $("result-followup").textContent = demo.followup;
    $("result-followup").parentElement.hidden = false;
  }
};

const goNext = () => {
  saveAnswer();
  if (state.currentStep < steps.length - 1) {
    state.currentStep += 1;
    showStep();
  } else {
    renderResult();
    $("quiz").hidden = true;
    $("result").hidden = false;
  }
};

const goPrev = () => {
  if (state.currentStep > 0) {
    state.currentStep -= 1;
    showStep();
  }
};

const resetFlow = () => {
  state.currentStep = 0;
  $("quiz").hidden = false;
  $("result").hidden = true;
  showStep();
};

const demoPlaceholders = (answers) => {
  const scenarioLabels = {
    salary_raise: "salary raise",
    new_offer: "new job offer",
    rent_increase: "rent increase",
    scope_creep: "scope change",
    vendor_increase: "vendor rate increase"
  };
  const stageLabels = {
    initial: "initial ask",
    counter: "counter",
    final: "final push"
  };
  const toneLabels = {
    conservative: "cautious",
    neutral: "balanced",
    assertive: "direct"
  };
  const relationshipLabels = {
    low: "low-stakes",
    medium: "steady",
    high: "relationship-first"
  };

  const scenario = scenarioLabels[answers.scenario] || "negotiation";
  const stage = stageLabels[answers.stage] || "stage";
  const tone = toneLabels[answers.risk] || "balanced";
  const rel = relationshipLabels[answers.relationship] || "steady";

  return {
    move: "Your recommendation appears here",
    rationale: `This is a ${tone}, ${rel} response for a ${scenario} during a ${stage}.`,
    plain: "Here is a plain-language explanation of the recommended move.",
    script: "Here is a short script preview that will reflect your exact choices once unlocked.\nIt shows the tone, structure, and pacing you can expect in the paid version.\nYour final script will include your specific scenario and constraints.",
    why1: "Here is a clear reason this approach works for the situation.",
    why2: "Here is a second reason that supports the recommendation.",
    avoid: "Here is a reminder about what not to do.",
    followup: "Here is a brief follow-up line if they say no."
  };
};

const runDemoTour = () => {
  state.answers = {
    scenario: "salary_raise",
    stage: "initial",
    power: "equal",
    deadline: "moderate",
    risk: "neutral",
    relationship: "high"
  };

  document.querySelector("input[name=\"scenario\"][value=\"salary_raise\"]").checked = true;
  document.querySelector("input[name=\"stage\"][value=\"initial\"]").checked = true;
  document.querySelector("input[name=\"power\"][value=\"equal\"]").checked = true;
  document.querySelector("input[name=\"deadline\"][value=\"moderate\"]").checked = true;
  document.querySelector("input[name=\"risk\"][value=\"neutral\"]").checked = true;
  document.querySelector("input[name=\"relationship\"][value=\"high\"]").checked = true;

  renderResult();
  $("quiz").hidden = true;
  $("result").hidden = false;
  $("result").scrollIntoView({ behavior: "smooth" });
};

const buildExportText = () => {
  const parts = [
    `Recommended Move: ${$("result-move").textContent}`,
    `Rationale: ${$("result-rationale").textContent}`,
    "",
    "Script:",
    $("result-script").textContent,
    "",
    "Why this works:",
    `- ${$("result-why-1").textContent}`,
    `- ${$("result-why-2").textContent}`,
    "",
    "Avoid:",
    $("result-avoid").textContent
  ];
  const followup = $("result-followup").textContent;
  if (followup) {
    parts.push("", "If they say no:", followup);
  }
  return parts.join("\n");
};

const downloadText = () => {
  const blob = new Blob([buildExportText()], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "negotiation-move.txt";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

const openEmailDraft = () => {
  const subject = encodeURIComponent("Negotiation Move Recommendation");
  const body = encodeURIComponent(buildExportText());
  window.location.href = `mailto:?subject=${subject}&body=${body}`;
};

const copyScript = async () => {
  const text = $("result-script").textContent;
  await navigator.clipboard.writeText(text);
  const btn = $("btn-copy");
  const original = btn.textContent;
  btn.textContent = "Copied";
  btn.classList.add("btn--success");
  setTimeout(() => {
    btn.textContent = original;
    btn.classList.remove("btn--success");
  }, 1200);
};

const init = async () => {
  let data = null;
  try {
    const res = await fetch("scripts.json");
    data = await res.json();
  } catch (err) {
    data = window.SCRIPTS_DATA || null;
  }

  if (!data || !Array.isArray(data.scripts)) {
    console.error("scripts.json failed to load.");
    return;
  }

  state.scripts = data.scripts;
  const config = {
    demoMode: true,
    checkoutUrl: "https://your-checkout-url"
  };
  window.DEMO_MODE = config.demoMode;

  const demoBadge = document.querySelector(".badge");
  if (demoBadge) {
    demoBadge.hidden = !config.demoMode;
  }

  const purchaseNote = $("demo-note");
  if (purchaseNote) {
    purchaseNote.hidden = !config.demoMode;
  }

  const bindPurchase = (id) => {
    const btn = $(id);
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (config.checkoutUrl && config.checkoutUrl !== "https://your-checkout-url") {
        window.open(config.checkoutUrl, "_blank");
      }
    });
  };
  bindPurchase("btn-purchase");
  bindPurchase("btn-purchase-export");

  document.querySelectorAll(".options input").forEach((input) => {
    input.addEventListener("change", (e) => {
      state.answers[e.target.name] = e.target.value;
    });
  });

  $("btn-next").addEventListener("click", goNext);
  $("btn-prev").addEventListener("click", goPrev);
  $("btn-restart").addEventListener("click", resetFlow);
  $("btn-copy").addEventListener("click", copyScript);
  $("btn-print-export").addEventListener("click", () => window.print());
  $("btn-pdf-export").addEventListener("click", () => window.print());
  $("btn-text-export").addEventListener("click", downloadText);
  $("btn-email-export").addEventListener("click", openEmailDraft);
  $("btn-demo-tour").addEventListener("click", runDemoTour);

  if (config.demoMode) {
    ["btn-print-export", "btn-pdf-export", "btn-text-export", "btn-email-export"].forEach((id) => {
      const btn = $(id);
      btn.disabled = true;
    });
    const copyBtn = $("btn-copy");
    if (copyBtn) copyBtn.disabled = true;
    const copyNote = $("demo-copy-note");
    if (copyNote) copyNote.hidden = false;
    const purchaseCta = $("btn-purchase-export");
    if (purchaseCta) purchaseCta.hidden = false;
  } else {
    const purchaseCta = $("btn-purchase-export");
    if (purchaseCta) purchaseCta.hidden = true;
  }

  ["stage", "power", "deadline", "risk", "relationship"].forEach((id) => {
    const slider = $(`adjust-${id}`);
    slider.addEventListener("input", () => {
      const idx = parseInt(slider.value, 10);
      const picked = sliderConfig[id][idx];
      state.answers[id] = picked.value;
      $(`adjust-${id}-value`).textContent = picked.label;
      renderResult();
    });
  });

  showStep();
};

init();

window.openDetails = () => {
  $("details").scrollIntoView({ behavior: "smooth" });
};
