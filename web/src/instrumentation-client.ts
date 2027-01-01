import posthog from "posthog-js";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

if (token) {
  posthog.init(token, {
    api_host: host,
    // Keep defaults current with PostHog Next.js docs (LGPD-aware)
    defaults: "2026-05-30",
    capture_pageview: true,
    capture_pageleave: true,
    person_profiles: "identified_only",
    // Persist UTM for ads attribution (Google Ads)
    persistence: "localStorage+cookie",
    // Session recording — explicitly on for Amélia Saúde
    disable_session_recording: false,
    // Chat content can contain beneficiary data. Exclude the entire widget.
    session_recording: { blockSelector: "#amelia-chat", maskAllInputs: true },
    // Enable autocapture for clicks, inputs, etc.
    autocapture: true,
    // Cross-subdomain tracking (www.ameliasaude.com.br ↔ ameliasaude.com.br)
    cross_subdomain_cookie: true,
  });
}

/* -------------------------------------------------------------------------- */
/*  Monitoramento AtriaHub (rotina de clientes do Marcos)                     */
/*                                                                            */
/*  Instância separada, só visita + clique de contato, sem autocapture e sem  */
/*  gravação de sessão: o analytics completo da Amélia continua no projeto    */
/*  dela (acima); aqui chegam apenas os eventos da rotina de monitoramento,   */
/*  filtráveis por `cliente` / `$host` no projeto compartilhado.              */
/*  O token `phc_` é público (vai no snippet do site), não é segredo.         */
/* -------------------------------------------------------------------------- */

const monitoringToken =
  process.env.NEXT_PUBLIC_POSTHOG_MONITORING_TOKEN ??
  "phc_vkHtXubRkPxdnFxCHv3uihmYGowNpJ3VxHp5MPYxXDxT";

if (monitoringToken && monitoringToken !== token) {
  const monitoring = posthog.init(
    monitoringToken,
    {
      api_host: "https://us.i.posthog.com",
      defaults: "2026-05-30",
      capture_pageview: true,
      capture_pageleave: false,
      autocapture: false,
      disable_session_recording: true,
      person_profiles: "identified_only",
      persistence: "localStorage+cookie",
      cross_subdomain_cookie: true,
    },
    "atriahub-monitoring",
  );

  monitoring.register({
    cliente: "amelia-saude",
    site: "www.ameliasaude.com.br",
  });

  // Visita explícita (mesmo nome usado nos outros clientes monitorados);
  // o $pageview automático continua ligado para as trocas de rota.
  monitoring.capture("visita", { pagina: window.location.pathname });

  // Clique de contato/WhatsApp em qualquer página, sem tocar nos componentes:
  // telefone, e-mail, WhatsApp, seção de contato e botões de cotação/chat.
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target as HTMLElement | null;
      const el = target?.closest?.("a, button") as HTMLElement | null;
      if (!el) return;

      const href = el instanceof HTMLAnchorElement ? el.href : "";
      const texto = (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 80);

      let canal: string | null = null;
      if (/wa\.me\/|api\.whatsapp\.com|chat\.whatsapp\.com/.test(href)) canal = "whatsapp";
      else if (href.startsWith("tel:")) canal = "telefone";
      else if (href.startsWith("mailto:")) canal = "email";
      else if (href.includes("#contato")) canal = "secao_contato";
      else if (/simule seu plano|quero meu plano/i.test(texto)) canal = "cotacao_chat";
      if (!canal) return;

      monitoring.capture(canal === "whatsapp" ? "whatsapp_click" : "contato_click", {
        canal,
        texto,
        destino: href ? href.split("?")[0] : undefined,
        pagina: window.location.pathname,
      });
    },
    { capture: true },
  );
}
