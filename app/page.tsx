"use client";

import { useEffect } from "react";

const WEBHOOK_URL = "https://araro125.app.n8n.cloud/webhook/bc362779-8c20-4a44-829d-aa4767a3ce22/chat";

export default function Home() {
  useEffect(() => {
    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/style.css";
    document.head.appendChild(style);

    const script = document.createElement("script");
    script.type = "module";
    script.textContent = `
      import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';
      createChat({
        webhookUrl: '${WEBHOOK_URL}',
        target: '#n8n-chat',
        mode: 'fullscreen',
        showWelcomeScreen: false,
        initialMessages: ["Salam! Ana 3abdl7a9 lm9awd. Sowlni 3la ay ma3louma bghiti."],
        i18n: {
          en: {
            title: '3abdl7a9 lm9awd',
            subtitle: 'Online / ready to help',
            footer: 'Powered by Gemini + n8n',
            getStarted: 'Start talking',
            inputPlaceholder: 'Kteb sou2alek hna...'
          }
        }
      });
    `;
    document.body.appendChild(script);
    return () => { style.remove(); script.remove(); };
  }, []);

  return (
    <main className="shell">
      <div className="noise" aria-hidden="true" />
      <section className="experience">
        <aside className="brand-panel">
          <div className="brand-top">
            <div className="mark">7</div>
            <span>AI / 2026</span>
          </div>
          <div className="brand-copy">
            <p className="eyebrow"><i /> YOUR DIGITAL SIDEKICK</p>
            <h1>3abdl7a9<br /><em>lm9awd</em></h1>
            <p className="tagline">Sowl. Fhem. W khelli l&apos;khadma 3lih.</p>
          </div>
          <div className="brand-bottom">
            <div><strong>24/7</strong><span>always online</span></div>
            <div><strong>AI</strong><span>Gemini powered</span></div>
            <p><i /> SYSTEM ACTIVE</p>
          </div>
        </aside>
        <section className="chat-card" aria-label="3abdl7a9 lm9awd AI assistant">
          <div className="mobile-brand"><span className="mark">7</span><b>3abdl7a9 lm9awd</b></div>
          <div id="n8n-chat" />
        </section>
      </section>
    </main>
  );
}