window.SCRIPTS_DATA = {
  "version": "1.0",
  "moves": {
    "A": "Anchor with a range",
    "B": "Ask for constraints and budget",
    "C": "Trade concessions for price or terms",
    "D": "Delay commitment and request time/data",
    "E": "Hold firm with calm rationale + exit option"
  },
  "scripts": [
    {
      "scenario": "salary_raise",
      "move": "A",
      "stage": "base",
      "tone": "neutral",
      "title": "Anchor with a range",
      "script": "Thanks for discussing my compensation. Based on my impact and the market, I am looking for a base range of $X to $Y. I am open to hearing your structure, but I want to align on the range before we finalize details. If that range is workable, I can share the specific components I can commit to this cycle. I value the team and want the adjustment to be sustainable for both sides. What range can you support for this role?",
      "why": ["Sets a clear target while leaving room to collaborate.", "Frames the request as alignment, not a demand."],
      "avoid": "Avoid anchoring before you have defined your contributions for the next period.",
      "followup": "If that is not possible now, what would need to change for us to revisit this in a defined timeframe?"
    },
    {
      "scenario": "salary_raise",
      "move": "B",
      "stage": "base",
      "tone": "neutral",
      "title": "Ask for constraints and budget",
      "script": "I want to make this request in a way that fits our compensation framework. What budget range or band applies to this role right now? If there are constraints, I would like to understand them so I can calibrate my ask. I am open to structuring this as base, bonus, or timing as needed. My goal is to reach a fair adjustment that reflects current responsibilities. What options are most realistic on your side?",
      "why": ["Surfaces limits early so you can propose within them.", "Signals flexibility without conceding value."],
      "avoid": "Avoid implying that any number will work for you.",
      "followup": "If the budget is fixed, what is the most you can approve within the current band?"
    },
    {
      "scenario": "salary_raise",
      "move": "C",
      "stage": "base",
      "tone": "neutral",
      "title": "Trade concessions for price or terms",
      "script": "I want this to be a win for both sides. If we can move the base to $X, I can commit to Y outcomes over the next quarter. If that number is difficult, we could adjust scope or timing while keeping the total value aligned. I am open to options that pair compensation with measurable results. What tradeoffs would make this workable for you?",
      "why": ["Creates a structured trade instead of a simple yes/no.", "Connects pay to concrete outcomes."],
      "avoid": "Avoid trading away core responsibilities without clarity on expectations.",
      "followup": "Which outcome would make the strongest case for the adjustment?"
    },
    {
      "scenario": "salary_raise",
      "move": "D",
      "stage": "base",
      "tone": "neutral",
      "title": "Delay commitment and request time/data",
      "script": "I appreciate the conversation and want to be thoughtful. Can we review the current compensation data and role scope before finalizing? If you can share the band and timing, I can come back with a precise proposal. I want to make sure we align on expectations and a sustainable path forward. Could we schedule a follow-up next week to finalize?",
      "why": ["Buys time to gather data without stalling the process.", "Keeps momentum with a clear next step."],
      "avoid": "Avoid delaying without scheduling a specific follow-up.",
      "followup": "What date works for you to finalize the adjustment?"
    },
    {
      "scenario": "salary_raise",
      "move": "E",
      "stage": "base",
      "tone": "neutral",
      "title": "Hold firm with calm rationale + exit option",
      "script": "I value my role here and want to keep growing with the team. At the same time, the compensation needs to reflect the current scope. I am looking for a base of $X to continue in this role under the current responsibilities. If that is not possible, I will need to understand the timeline for a path to that range. Please let me know the most realistic option you can support. I would prefer to resolve this with you directly. ",
      "why": ["Signals seriousness without escalating tone.", "Keeps the door open while stating a clear boundary."],
      "avoid": "Avoid ultimatums unless you are prepared to act on them.",
      "followup": "If that range cannot be met, what alternative arrangement can you propose?"
    },

    {
      "scenario": "new_offer",
      "move": "A",
      "stage": "base",
      "tone": "neutral",
      "title": "Anchor with a range",
      "script": "Thanks for the offer. Based on the role scope and market data, I am targeting a total compensation range of $X to $Y. If we can align in that range, I am comfortable moving forward quickly. I am open to structuring this across base, bonus, and equity as needed. What flexibility do you have to reach that range?",
      "why": ["Anchors the discussion early before details harden.", "Shows willingness to structure the package."],
      "avoid": "Avoid sharing a range without a clear rationale.",
      "followup": "If the base is fixed, what adjustments can you make in other components?"
    },
    {
      "scenario": "new_offer",
      "move": "B",
      "stage": "base",
      "tone": "neutral",
      "title": "Ask for constraints and budget",
      "script": "I am excited about the role and want to find a package that works on both sides. What budget range is approved for this position? If there are constraints, I want to align my request with them. I am flexible on structure, but I want the overall package to reflect the role’s scope. What range can you support?",
      "why": ["Invites transparency about limits.", "Prevents a low anchor from locking in."],
      "avoid": "Avoid negotiating against yourself before hearing constraints.",
      "followup": "If the budget is capped, what additional levers are available?"
    },
    {
      "scenario": "new_offer",
      "move": "C",
      "stage": "base",
      "tone": "neutral",
      "title": "Trade concessions for price or terms",
      "script": "I want to accept, and I also want the offer to reflect the role. If we can move the base to $X, I can be flexible on start date or bonus structure. If that is difficult, we could shift the mix of equity and cash while keeping the total value aligned. What tradeoffs would make sense for you?",
      "why": ["Creates options without lowering expectations.", "Lets you trade flexibility for value."],
      "avoid": "Avoid trading items that matter most to you long-term.",
      "followup": "Which component is easiest for you to adjust?"
    },
    {
      "scenario": "new_offer",
      "move": "D",
      "stage": "base",
      "tone": "neutral",
      "title": "Delay commitment and request time/data",
      "script": "Thank you for the offer. I want to review the details carefully so I can respond decisively. Could you share the full compensation breakdown and any flexibility you have? I can come back with a clear response by [date]. I am very interested and want to make sure we align on the full package. Does that timeline work?",
      "why": ["Creates space to evaluate without signaling rejection.", "Keeps the process professional and clear."],
      "avoid": "Avoid asking for more time without a firm response date.",
      "followup": "If you need a decision sooner, what is the latest you can accommodate?"
    },
    {
      "scenario": "new_offer",
      "move": "E",
      "stage": "base",
      "tone": "neutral",
      "title": "Hold firm with calm rationale + exit option",
      "script": "I am enthusiastic about the role. For this scope, I need the total package to be at least $X to move forward. If that is not possible, I understand and will need to step back. I would prefer to find a path that works for both sides, so please let me know if you can reach that number or propose a comparable structure. I can decide quickly once we align. ",
      "why": ["Clarifies your minimum without escalating tone.", "Keeps a door open for a revised offer."],
      "avoid": "Avoid overstating alternatives you do not have.",
      "followup": "If you cannot meet that level, what is the best you can do?"
    },

    {
      "scenario": "rent_increase",
      "move": "A",
      "stage": "base",
      "tone": "neutral",
      "title": "Anchor with a range",
      "script": "Thanks for the notice. Based on comparable units and my payment history, I can support a new rent in the range of $X to $Y. I am open to discussing the timing, but I want the amount to be reasonable. If that range works, I can commit to a longer lease. What number can you accept within that range?",
      "why": ["Starts with a reasonable anchor instead of reacting to their number.", "Uses lease length as a value trade."],
      "avoid": "Avoid rejecting the increase without offering a workable alternative.",
      "followup": "If that range is too low, what adjustment would make sense with a longer lease?"
    },
    {
      "scenario": "rent_increase",
      "move": "B",
      "stage": "base",
      "tone": "neutral",
      "title": "Ask for constraints and budget",
      "script": "I want to understand the basis for the increase so we can find a fair number. What factors drove the new rate, and what flexibility do you have? I have been a consistent tenant and would like to stay. If we can align on a reasonable amount, I can renew without a gap. What range can you approve?",
      "why": ["Invites transparency without confrontation.", "Positions you as a stable tenant worth keeping."],
      "avoid": "Avoid debating market conditions without data.",
      "followup": "If we agree on a smaller increase, can we lock in a longer term?"
    },
    {
      "scenario": "rent_increase",
      "move": "C",
      "stage": "base",
      "tone": "neutral",
      "title": "Trade concessions for price or terms",
      "script": "I would like to renew, but the new rate is higher than I can support. If we reduce the increase to $X, I can sign a longer lease or adjust the renewal date to help with occupancy. I am open to a reasonable middle ground that works for both sides. What tradeoff would you prefer?",
      "why": ["Offers a concrete exchange instead of a flat no.", "Shows willingness to commit."],
      "avoid": "Avoid offering concessions without confirming the new price.",
      "followup": "If I commit to a longer term, what rate can you offer?"
    },
    {
      "scenario": "rent_increase",
      "move": "D",
      "stage": "base",
      "tone": "neutral",
      "title": "Delay commitment and request time/data",
      "script": "Thanks for the update. I need a little time to review the increase and comparable listings. Can we revisit this by [date]? If we can find a rate that fits both sides, I would like to stay. I will come back with a clear response after reviewing the numbers. Does that work for you?",
      "why": ["Buys time while keeping the conversation open.", "Signals you are evaluating objectively."],
      "avoid": "Avoid delaying without giving a response date.",
      "followup": "If you need a quicker answer, what deadline should I plan for?"
    },
    {
      "scenario": "rent_increase",
      "move": "E",
      "stage": "base",
      "tone": "neutral",
      "title": "Hold firm with calm rationale + exit option",
      "script": "I value living here and would like to renew. However, I cannot accept the new rate as proposed. I can renew at $X, which reflects the market and my history here. If that is not possible, I may need to explore other options. I hope we can find a workable number. ",
      "why": ["States a clear limit without escalating.", "Signals that you are open to staying if terms work."],
      "avoid": "Avoid threatening to move unless you are prepared to follow through.",
      "followup": "If $X is not workable, what is the closest rate you can offer?"
    },

    {
      "scenario": "scope_creep",
      "move": "A",
      "stage": "base",
      "tone": "neutral",
      "title": "Anchor with a range",
      "script": "Thanks for the additional requests. Based on the added scope, the updated project range is $X to $Y. If you would like to keep the original budget, we can prioritize a smaller set of deliverables. I am happy to adjust the plan, but I want to align on scope and price before proceeding. Which direction would you prefer?",
      "why": ["Anchors the new value before more work happens.", "Offers a clear choice rather than a debate."],
      "avoid": "Avoid completing extra work without a signed change in scope.",
      "followup": "If we keep the budget fixed, which items should we drop?"
    },
    {
      "scenario": "scope_creep",
      "move": "B",
      "stage": "base",
      "tone": "neutral",
      "title": "Ask for constraints and budget",
      "script": "I can help with these additions. What budget range are you working within for this phase? If there is a fixed limit, I can propose a version that fits it. If you have flexibility, I can provide a full estimate for the expanded scope. What range should I plan around?",
      "why": ["Surfaces budget before proposing changes.", "Helps avoid misalignment on cost."],
      "avoid": "Avoid giving new estimates without understanding budget limits.",
      "followup": "If the budget is fixed, which outcomes are most important?"
    },
    {
      "scenario": "scope_creep",
      "move": "C",
      "stage": "base",
      "tone": "neutral",
      "title": "Trade concessions for price or terms",
      "script": "I can add those items if we adjust scope or price. If we keep the original budget, we can extend the timeline and trim the lowest‑impact items. If you want the new items on the same timeline, the updated fee would be $X. Which tradeoff works best for you?",
      "why": ["Creates a structured exchange instead of a no.", "Keeps timeline and budget aligned."],
      "avoid": "Avoid agreeing to extras without changing either price or timeline.",
      "followup": "If we expand scope, do you want to adjust fee or schedule?"
    },
    {
      "scenario": "scope_creep",
      "move": "D",
      "stage": "base",
      "tone": "neutral",
      "title": "Delay commitment and request time/data",
      "script": "I can review these additions and provide a clear update. I need to assess the impact on scope, timeline, and budget. Can I come back by [date] with a revised estimate? I want to make sure any changes are accurate and fair. Does that timeline work?",
      "why": ["Prevents rushed commitments.", "Keeps the process professional and clear."],
      "avoid": "Avoid agreeing to changes before reviewing impact.",
      "followup": "If you need a faster answer, which items are highest priority?"
    },
    {
      "scenario": "scope_creep",
      "move": "E",
      "stage": "base",
      "tone": "neutral",
      "title": "Hold firm with calm rationale + exit option",
      "script": "I want to deliver a great result, and I also need to keep the project aligned with the original scope. The new requests are outside our current agreement. I can proceed if we approve a change order at $X, or we can keep the original scope as planned. Please let me know which option you prefer. ",
      "why": ["Protects boundaries while offering a path forward.", "Frames the change as a formal scope decision."],
      "avoid": "Avoid continuing work without a clear change order.",
      "followup": "If you want to expand scope, I can send a revised estimate today."
    },

    {
      "scenario": "rate_increase",
      "move": "A",
      "stage": "base",
      "tone": "neutral",
      "title": "Anchor with a range",
      "script": "I am updating my rates to reflect demand and the value I deliver. For this engagement, the new range is $X to $Y starting on [date]. If you would like to keep the current scope, we can align within that range. If the budget is fixed, we can adjust scope or cadence. Which approach would you prefer?",
      "why": ["Sets a clear expectation before negotiating details.", "Pairs rate changes with scope flexibility."],
      "avoid": "Avoid apologizing for the increase.",
      "followup": "If you need a fixed budget, which scope changes would work?"
    },
    {
      "scenario": "rate_increase",
      "move": "B",
      "stage": "base",
      "tone": "neutral",
      "title": "Ask for constraints and budget",
      "script": "I want to update my rate for this work. What budget range is available for the next phase? If there is a firm cap, I can propose a scope that fits it. If there is flexibility, I can outline options at different levels. What range should I plan around?",
      "why": ["Aligns the proposal with their budget realities.", "Keeps the conversation structured and calm."],
      "avoid": "Avoid offering multiple options without knowing the budget floor.",
      "followup": "If there is a cap, what outcome matters most to you?"
    },
    {
      "scenario": "rate_increase",
      "move": "C",
      "stage": "base",
      "tone": "neutral",
      "title": "Trade concessions for price or terms",
      "script": "I can continue at the current rate if we reduce the scope or frequency. If you want to maintain the same scope, the updated rate is $X starting on [date]. I am open to a middle option that adjusts both scope and rate. Which tradeoff is most workable for you?",
      "why": ["Creates a balanced exchange rather than a yes/no.", "Protects your value while offering flexibility."],
      "avoid": "Avoid reducing scope without clarifying new expectations.",
      "followup": "If we adjust scope, which items should stay?"
    },
    {
      "scenario": "rate_increase",
      "move": "D",
      "stage": "base",
      "tone": "neutral",
      "title": "Delay commitment and request time/data",
      "script": "I want to make this transition smooth. I can send a full rate update and scope options by [date] after reviewing the current workload. That will let you choose the best path forward. Would that timeline work?",
      "why": ["Buys time to propose a clean update.", "Keeps the relationship steady."],
      "avoid": "Avoid leaving the decision open-ended.",
      "followup": "If you need a decision sooner, I can prioritize a shorter summary."
    },
    {
      "scenario": "rate_increase",
      "move": "E",
      "stage": "base",
      "tone": "neutral",
      "title": "Hold firm with calm rationale + exit option",
      "script": "I value our work together, and I need to update my rates to keep the engagement sustainable. The new rate is $X starting on [date]. If that does not fit the budget, I understand and we can plan a clean wrap‑up. I would like to continue if we can align on the new rate. ",
      "why": ["States your boundary clearly without escalating.", "Offers a respectful exit option."],
      "avoid": "Avoid implying you will continue at the old rate.",
      "followup": "If the new rate does not work, when should we plan a transition?"
    },

    {
      "scenario": "vendor_increase",
      "move": "A",
      "stage": "base",
      "tone": "neutral",
      "title": "Anchor with a range",
      "script": "Thanks for the notice. Based on comparable services, I can support a revised rate in the range of $X to $Y. If that range is workable, I can approve a renewal quickly. If not, we may need to adjust scope or timing. What range can you accommodate?",
      "why": ["Sets a reasonable anchor instead of accepting the first increase.", "Keeps the conversation collaborative."],
      "avoid": "Avoid anchoring without a basis for the range.",
      "followup": "If we adjust scope, what rate could you offer?"
    },
    {
      "scenario": "vendor_increase",
      "move": "B",
      "stage": "base",
      "tone": "neutral",
      "title": "Ask for constraints and budget",
      "script": "I want to understand the drivers behind the increase. What changed on your side, and what flexibility do you have? If we know the constraints, we can find a solution that works for both sides. What range can you support?",
      "why": ["Surfaces constraints before committing.", "Keeps the tone professional and factual."],
      "avoid": "Avoid debating costs without data.",
      "followup": "If the increase is fixed, what value can you add to justify it?"
    },
    {
      "scenario": "vendor_increase",
      "move": "C",
      "stage": "base",
      "tone": "neutral",
      "title": "Trade concessions for price or terms",
      "script": "I can consider the new rate if we adjust scope or contract length. If we keep the current scope, I can support a smaller increase. If you can offer a longer term, I can approve a higher rate. Which tradeoff works best for you?",
      "why": ["Creates options rather than rejecting the increase.", "Aligns price with measurable changes."],
      "avoid": "Avoid accepting a higher rate without improved terms.",
      "followup": "If we extend the term, what rate can you offer?"
    },
    {
      "scenario": "vendor_increase",
      "move": "D",
      "stage": "base",
      "tone": "neutral",
      "title": "Delay commitment and request time/data",
      "script": "Thanks for the update. I need time to review our options and budget. Can we revisit this by [date]? That will let me confirm our priorities and respond clearly. I want to keep the relationship strong and make an informed decision. Does that timeline work?",
      "why": ["Buys time without rejecting the request.", "Keeps the process structured."],
      "avoid": "Avoid delaying without a specific decision date.",
      "followup": "If you need a quicker decision, what deadline should I plan for?"
    },
    {
      "scenario": "vendor_increase",
      "move": "E",
      "stage": "base",
      "tone": "neutral",
      "title": "Hold firm with calm rationale + exit option",
      "script": "I value our partnership, and I also need to keep this within budget. I can continue at $X. If that is not possible, I will need to consider alternatives. I would prefer to stay with you if we can align on a workable number. Please let me know your best option. ",
      "why": ["Sets a clear boundary without escalation.", "Signals openness to continue if terms fit."],
      "avoid": "Avoid threatening to switch vendors without a plan.",
      "followup": "If $X does not work, what is the closest rate you can offer?"
    }
  ]
}
;
