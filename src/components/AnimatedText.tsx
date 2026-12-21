"use client";

import { Fragment, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

type Props = {
  text: string;
  className?: string;
};

type Word = {
  start: number;
  chars: string[];
};

function buildWords(text: string): Word[] {
  const words: Word[] = [];
  let index = 0;

  for (const token of text.split(/(\s+)/)) {
    if (!token) continue;
    const units = Array.from(token);
    if (/^\s+$/.test(token)) {
      index += units.length;
      continue;
    }
    words.push({ start: index, chars: units });
    index += units.length;
  }

  return words;
}

function Char({
  char,
  index,
  total,
  progress,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="animated-char">
      {char}
    </motion.span>
  );
}

export default function AnimatedText({ text, className }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

  const words = buildWords(text);
  const total = Array.from(text).length;

  if (reduceMotion) {
    return (
      <p ref={ref} className={className}>
        {text}
      </p>
    );
  }

  return (
    <p ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <Fragment key={`${word.start}-${word.chars.join("")}`}>
            <span className="animated-word">
              {word.chars.map((char, charIndex) => (
                <Char
                  key={charIndex}
                  char={char}
                  index={word.start + charIndex}
                  total={total}
                  progress={scrollYProgress}
                />
              ))}
            </span>
            {wordIndex < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </p>
  );
}
