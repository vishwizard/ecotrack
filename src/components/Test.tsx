import { useMemo } from "react";

export default function Test({ x }: { x: number[] }) {
  const sum = useMemo(() => {
    console.log("recalc");
    return x.reduce((ac, c) => ac + c, 0);
  }, [x]);

  return <div>{sum}</div>;
}
