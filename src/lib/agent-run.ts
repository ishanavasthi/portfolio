/**
 * One recorded Agent Store run, copied from the project's own log:
 * agent-store/evals/live-runs/2026-08-31T22-09-17Z.json (results[0]).
 *
 * Values and `lines` are verbatim excerpts: the decision's long `reasoning` and
 * most payer-bot lines are left to the linked log. The log times the run as a whole and never
 * its steps, so no step carries a duration; it also doesn't store what
 * get_product returned, so that step has no result. Don't fill either in.
 */
export const agentRun = {
  task: "Buy exactly one black oversized tee for under ₹1,500. Pick the best match in the catalog.",
  date: "31 Aug 2026",
  durationMs: 93955,
  costUsd: 0.289053,
  logUrl:
    "https://github.com/ishanavasthi/agent-store/blob/main/evals/live-report.md",
  decision: {
    action: "buy",
    want: "One RAAT Oversized Tee in jet black, size M — a 240 gsm oversized-fit black tee",
    budgetPaise: 119900,
    items: [{ variantId: "var_demo_01_raat_oversized_tee_m", quantity: 1 }],
  },
  payment: {
    lines: [
      "payer-bot: open checkout: done via [#mob-payment-btn] in main frame",
      "payer-bot: select UPI method: done via [[data-value=upi]] in checkout frame",
      "payer-bot: observe on-page confirmation: done via [text payment successful] in checkout frame",
    ],
  },
  outcome: {
    kind: "paid",
    orderId: "ord_d2465a6858f9499dbfb68ccc7cfb02a6",
    receiptVerified: true,
  },
} as const;
