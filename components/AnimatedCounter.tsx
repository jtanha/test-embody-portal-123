"use client";

import { ClassValue } from "clsx";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { cn } from "../lib/utils";

type CounterProps = {
  from: number;
  to: number;
  duration?: number;
  className?: ClassValue;
};

export default function AnimatedCounter({
  from,
  to,
  duration = 1,
  className,
}: CounterProps) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => {
    return Math.round(latest).toLocaleString();
  });
  const ref = useRef(null);
  const inView = useInView(ref);

  useEffect(() => {
    if (inView) {
      animate(count, to, {
        duration,
        stiffness: 230,
        damping: 20,
        ease: "easeOut",
      });
    }
  }, [count, inView, to, duration]);

  return (
    <motion.span ref={ref} className={cn(className)}>
      {rounded}
    </motion.span>
  );
}
