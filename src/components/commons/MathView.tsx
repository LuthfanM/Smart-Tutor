"use client";

import { InlineMath } from "react-katex";

export function MathView() {
  return (
    <div className="space-y-3 text-slate-900">
      <p className="text-base leading-7">
        Convert the number <InlineMath math={"0.00000000031"} /> to the form{" "}
        <InlineMath math={"a \\times 10^{n}"} />, where{" "}
        <InlineMath math={"1 \\le a < 10"} /> and <InlineMath math={"n"} /> is
        an integer.
      </p>
    </div>
  );
}
