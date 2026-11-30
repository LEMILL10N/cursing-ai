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
        initialMessages: ["Salam! Ana l’assistant dyal had site. Sowlni 3la ay ma3louma kat9elleb 3liha."],
        i18n: {
          en: {
            title: 'Nora',
            subtitle: 'AI website assistant',
            footer: 'Powered by Gemini + n8n',
            getStarted: 'New conversation',
            inputPlaceholder: 'Ktəb sou2alek hna...'
          }
        }
      });
    `;
    document.body.appendChild(script);

    return () => {
      style.remove();
      script.remove();
    };
  }, []);

  return (
    <main className="shell">
      <section className="chat-card" aria-label="Nora AI website assistant">
        <div id="n8n-chat" />
      </section>
    </main>
  );
}