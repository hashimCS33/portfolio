"use client";

import { ArrowRight } from "lucide-react";
import { useId, useState } from "react";
import type { Workflow as WorkflowData } from "../content/types";

export function Workflow({ workflow }: { workflow: WorkflowData }) {
  const [selected, setSelected] = useState(0);
  const id = useId();
  return (
    <section className="workflow">
      <h3 id={id + "title"}>{workflow.title}</h3>
      <div role="group" aria-labelledby={id + "title"} className="workflow-steps flex">
        {workflow.steps.map((step, index) => (
          <button
            key={step.label}
            type="button"
            onClick={() => setSelected(index)}
            aria-pressed={selected === index}
            aria-controls={id + "detail"}
          >
            <span className="step-label"><span className="mono" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><bdi>{step.label}</bdi></span>
            {index < workflow.steps.length - 1 && <ArrowRight size={17} aria-hidden="true" />}
            <span className="step-line" aria-hidden />
          </button>
        ))}
      </div>
      <div id={id + "detail"} className="workflow-detail" aria-live="polite">
        <p key={selected}>{workflow.steps[selected].detail}</p>
      </div>
    </section>
  );
}
