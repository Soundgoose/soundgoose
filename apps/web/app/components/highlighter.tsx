"use client";

import type React from "react";
import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { annotate } from "rough-notation";
import type { RoughAnnotation } from "rough-notation/lib/model";

export type AnnotationAction =
  | "highlight"
  | "underline"
  | "box"
  | "circle"
  | "strike-through"
  | "crossed-off"
  | "bracket";

export interface HighlighterProps {
  children: React.ReactNode;
  action?: AnnotationAction;
  color?: string;
  strokeWidth?: number;
  animationDuration?: number;
  iterations?: number;
  padding?: number;
  multiline?: boolean;
  /** Delay before the annotation draws in ms. */
  delay?: number;
  /** Wait until scrolled into view before drawing. */
  isView?: boolean;
  className?: string;
}

/**
 * Hand-drawn annotation wrapper powered by `rough-notation`, matching
 * Magic UI's Highlighter component.
 */
export function Highlighter({
  children,
  action = "highlight",
  color = "rgba(0, 143, 200, 0.24)",
  strokeWidth = 1.6,
  animationDuration = 700,
  iterations = 2,
  padding = 2,
  multiline = true,
  delay = 180,
  isView = true,
  className = "",
}: HighlighterProps) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const annotationRef = useRef<RoughAnnotation | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(elementRef, {
    once: true,
    margin: "-8%",
  });

  const shouldShow = !isView || isInView;

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !shouldShow) return;

    let timer: ReturnType<typeof setTimeout> | undefined;

    const annotation = annotate(element, {
      type: action,
      color,
      strokeWidth,
      animationDuration: shouldReduceMotion ? 0 : animationDuration,
      iterations,
      padding,
      multiline,
      animate: !shouldReduceMotion,
    });

    annotationRef.current = annotation;

    const showAnnotation = () => {
      annotation.show();
    };

    if (shouldReduceMotion || delay <= 0) {
      showAnnotation();
    } else {
      timer = setTimeout(showAnnotation, delay);
    }

    const resizeObserver = new ResizeObserver(() => {
      annotation.hide();
      annotation.show();
    });
    resizeObserver.observe(element);

    return () => {
      if (timer) clearTimeout(timer);
      resizeObserver.disconnect();
      annotation.remove();
      annotationRef.current = null;
    };
  }, [
    action,
    animationDuration,
    color,
    delay,
    iterations,
    multiline,
    padding,
    shouldReduceMotion,
    shouldShow,
    strokeWidth,
  ]);

  return (
    <span ref={elementRef} className={`relative inline-block ${className}`}>
      {children}
    </span>
  );
}
