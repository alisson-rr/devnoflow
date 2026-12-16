"use client";

import { useEffect } from "react";
import { createEffects } from "./effects/lifecycle";
import initAbertura from "./effects/Abertura";
import initProblema from "./effects/Problema";
import initVirada from "./effects/Virada";
import initServicos from "./effects/Servicos";
import initPossibilidades from "./effects/Possibilidades";
import initMetodo from "./effects/Metodo";
import initFormatos from "./effects/Formatos";
import initProjetos from "./effects/Projetos";
import initSobre from "./effects/Sobre";
import initConteudos from "./effects/Conteudos";
import initFAQ from "./effects/FAQ";
import initChamada from "./effects/Chamada";
import initRodape from "./effects/Rodape";

const sections = {
  opening: initAbertura,
  problema: initProblema,
  virada: initVirada,
  servicos: initServicos,
  possibilidades: initPossibilidades,
  metodo: initMetodo,
  formatos: initFormatos,
  projetos: initProjetos,
  sobre: initSobre,
  conteudos: initConteudos,
  faq: initFAQ,
  chamada: initChamada,
  rodape: initRodape,
};

export default function HomeEffects() {
  useEffect(() => {
    const home = document.getElementById("dnf-home");
    const life = createEffects();
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const toggle = home.querySelector(".ft-motion-toggle");

    function setReducedMotion(reduced) {
      home.dataset.reducedMotion = String(reduced);
      toggle.setAttribute("aria-checked", String(reduced));
      if (life.motion.matches === reduced) return;
      life.motion.matches = reduced;
      life.motion.dispatchEvent(new Event("change"));
    }

    setReducedMotion(preference.matches);
    life.on(preference, "change", () => setReducedMotion(preference.matches));
    life.on(toggle, "click", () => setReducedMotion(!life.motion.matches));

    for (const [id, init] of Object.entries(sections)) {
      init(home.querySelector("#dnf-" + id), life, home);
    }
    return life.dispose;
  }, []);
  return null;
}
