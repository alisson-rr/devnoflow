"use client";

import { useEffect, useState } from "react";
import styles from "./SectionNav.module.css";

const sections = [
  ["dnf-opening", "Início"],
  ["dnf-problema", "O problema"],
  ["dnf-virada", "A virada"],
  ["dnf-servicos", "Serviços"],
  ["dnf-possibilidades", "Possibilidades"],
  ["dnf-metodo", "Método Flow"],
  ["dnf-formatos", "Formatos de trabalho"],
  ["dnf-projetos", "Projetos"],
  ["dnf-sobre", "Sobre mim"],
  ["dnf-conteudos", "Conteúdos"],
  ["dnf-faq", "Perguntas frequentes"],
  ["dnf-chamada", "Contato"],
  ["dnf-rodape", "Rodapé"],
] as const;

export default function SectionNav() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)!);
    let starts: number[] = [];
    let readingLine = 0;
    let end = 0;
    let previous = -1;

    function update() {
      const y = window.scrollY;
      let current = 0;
      if (y > 0 && y >= end - 1) {
        // On a tall display several anchors can share the last scroll position.
        const selected = sections.findIndex(([id]) => location.hash === "#" + id);
        current = selected >= 0 && starts[selected] >= end - 1 ? selected : starts.length - 1;
      } else if (y > 0) {
        while (current + 1 < starts.length && starts[current + 1] <= y + readingLine) current++;
      }
      if (current !== previous) {
        previous = current;
        setActive(current);
      }
    }

    // Recalculate only when the layout changes, including when an FAQ answer opens.
    function measure() {
      const y = window.scrollY;
      starts = targets.map((section) => section.getBoundingClientRect().top + y);
      end = document.documentElement.scrollHeight - window.innerHeight;
      readingLine = Math.min(240, window.innerHeight * 0.3);
      update();
    }

    const observer = new ResizeObserver(measure);
    targets.forEach((section) => observer.observe(section));
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  return (
    <nav className={styles.rail} aria-label="Seções da página">
      {sections.map(([id, label], index) => (
        <a key={id} href={"#" + id} aria-current={active === index ? "location" : undefined}>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
