"use client";

import { useEffect, useRef } from "react";
import initConteudos from "@/components/home/effects/Conteudos";
import { createEffects } from "@/components/home/effects/lifecycle";
import styles from "./blog.module.css";

export default function Book() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const life = createEffects(matchMedia("(prefers-reduced-motion: reduce)"));
    initConteudos(ref.current, life);
    return life.dispose;
  }, []);

  return (
    <div ref={ref} className={styles.book}>
      <button type="button" className="ct-flip" aria-label="Virar uma página do livro">
        <canvas className="ct-paper" aria-hidden="true" />
      </button>
    </div>
  );
}
