"use client";

import { useEffect, useState } from "react";

const TYPE_SPEED_MS = 70;
const DELETE_SPEED_MS = 35;
const PAUSE_AFTER_TYPED_MS = 1500;
const PAUSE_AFTER_DELETED_MS = 300;

export function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  useEffect(() => {
    if (reducedMotion || words.length === 0) return;

    const currentWord = words[wordIndex % words.length];

    if (!isDeleting && text === currentWord) {
      const timeout = setTimeout(
        () => setIsDeleting(true),
        PAUSE_AFTER_TYPED_MS,
      );
      return () => clearTimeout(timeout);
    }

    if (isDeleting && text === "") {
      const timeout = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }, PAUSE_AFTER_DELETED_MS);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(
      () => {
        setText((prev) =>
          isDeleting
            ? currentWord.slice(0, prev.length - 1)
            : currentWord.slice(0, prev.length + 1),
        );
      },
      isDeleting ? DELETE_SPEED_MS : TYPE_SPEED_MS,
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, reducedMotion]);

  if (reducedMotion) {
    return <span>{words[0]}</span>;
  }

  return (
    <span>
      {text}
      <span aria-hidden="true" className="animate-pulse">
        |
      </span>
    </span>
  );
}
