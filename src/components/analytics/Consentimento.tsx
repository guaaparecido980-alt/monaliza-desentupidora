"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ADS_ID, enviarPendentes, origemDaVisita } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CHAVE = "monaliza-consentimento";

/** Carrega o gtag (GA4 e/ou Google Ads). Só roda depois do "Aceitar". */
function carregarGA(id: string) {
  if (document.getElementById("ga4")) return;
  const s = document.createElement("script");
  s.id = "ga4";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag("js", new Date());
  if (GA_ID) w.gtag("config", GA_ID, { anonymize_ip: true });
  if (ADS_ID) w.gtag("config", ADS_ID); // Google Ads: mede o contato vindo dos anúncios
  enviarPendentes();
}

/** Primeira tag a carregar (o gtag.js serve para as duas). Vazio = sem rastreamento, sem aviso. */
const TAG = GA_ID || ADS_ID;

/**
 * Aviso de cookies. Só existe se houver GA4 ou Google Ads: sem rastreamento,
 * não há o que consentir e nada aparece. Nada carrega antes do "Aceitar".
 */
export function Consentimento() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    if (!TAG) return;
    origemDaVisita(); // grava de onde a pessoa veio já na primeira página
    let escolha: string | null = null;
    try {
      escolha = localStorage.getItem(CHAVE);
    } catch {}
    if (escolha === "aceito") carregarGA(TAG);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    else if (escolha !== "recusado") setVisivel(true);
  }, []);

  if (!TAG || !visivel) return null;

  function decidir(aceito: boolean) {
    try {
      localStorage.setItem(CHAVE, aceito ? "aceito" : "recusado");
    } catch {}
    if (aceito && TAG) carregarGA(TAG);
    setVisivel(false);
  }

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-[calc(var(--barra-mobile)+0.75rem)] z-[60] mx-auto max-w-xl border border-linha-escura bg-abismo p-5 text-gelo shadow-2xl md:bottom-6"
    >
      <p className="text-sm leading-relaxed text-nevoa">
        Usamos cookies de medição e de anúncios (Google) para entender como o site é usado e quais anúncios trazem contato. Você pode aceitar ou recusar.{" "}
        <Link href="/politica-de-privacidade" className="text-agua underline">
          Saiba mais
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => decidir(true)} className="btn btn-agua">
          Aceitar
        </button>
        <button type="button" onClick={() => decidir(false)} className="btn btn-linha">
          Recusar
        </button>
      </div>
    </div>
  );
}
