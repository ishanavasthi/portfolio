import { Bot, CreditCard, ReceiptText, Search } from "lucide-react";
import { SectionHead } from "@/components/layout/section-head";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { ToolCallCard } from "@/components/ui/tool-call-card-clean";
import { agentRun } from "@/lib/agent-run";

const facts = [
  { label: "whole run", value: `${(agentRun.durationMs / 1000).toFixed(1)}s` },
  { label: "model cost, est.", value: `$${agentRun.costUsd.toFixed(2)}` },
  { label: "recorded", value: agentRun.date },
];

/**
 * A real Agent Store purchase, step by step. A record rather than a replay:
 * nothing plays on its own, so it stays subordinate to the hero's DotLattice.
 */
export function AgentRun() {
  return (
    <section id="agent-run" className="border-b border-border py-[88px]">
      <div className="mx-auto max-w-[1080px] px-6">
        <Reveal direction="up">
          <SectionHead index="02" title="One recorded run" />
        </Reveal>

        <StaggerGroup className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
          <StaggerItem>
            <h3 className="text-[26px] leading-[1.25] font-semibold tracking-[-0.02em] text-foreground">
              A Claude agent buys a tee from Agent Store
            </h3>
            <p className="mt-5 text-[15px] text-[var(--text-dim)]">
              Its task: “{agentRun.task}”
            </p>
            <p className="mt-4 text-[15px] text-[var(--text-dim)]">
              It ran against the deployed store on Razorpay&apos;s test rails,
              so no real money moved. A script stood in for the person who
              approves the payment.
            </p>
            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4 font-mono">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse">
                  <dt className="text-[11px] text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="text-[15px] text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={agentRun.logUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block font-mono text-[13px] text-muted-foreground transition-colors duration-[180ms] ease-out hover:text-accent"
            >
              Read the full log ↗
            </a>
          </StaggerItem>

          <StaggerItem className="agent-run flex min-w-0 flex-col gap-3">
            <ToolCallCard
              name="get_product"
              summary="Reads the catalog"
              icon={<Search aria-hidden />}
              status="success"
              args={{}}
            />
            <ToolCallCard
              name="decision"
              summary="One tee, ₹1,199 cap"
              icon={<Bot aria-hidden />}
              status="success"
              result={agentRun.decision}
              maxCodeHeight={260}
              defaultOpen
            />
            <ToolCallCard
              name="payment"
              summary="Test UPI payment"
              icon={<CreditCard aria-hidden />}
              status="success"
              result={agentRun.payment.lines.join("\n")}
            />
            <ToolCallCard
              name="receipt"
              summary="Signature verified"
              icon={<ReceiptText aria-hidden />}
              status="success"
              result={agentRun.outcome}
            />
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
