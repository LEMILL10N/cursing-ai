# 3abdl7a9 lm9awd

A polished, full-screen AI chat interface powered by an n8n webhook and Gemini. The UI is built with Next.js/React and `@n8n/chat`, with a responsive layout that works on desktop and mobile.

The assistant has an intentionally aggressive, unfiltered personality: it speaks casually, can be blunt, and may curse. It is designed as an entertaining Moroccan Darija sidekick rather than a formal customer-support bot.

## TEST
you can try it here
https://nora-n8n-chat.wiryloon18.chatgpt.site/


## Features

- Dark, neon-accented chat experience
- Responsive desktop and mobile layouts
- n8n webhook integration through the official chat widget
- Custom welcome message, labels, colors, and typography
- Aggressive, informal assistant persona with Moroccan Darija flavor
- Vinext/Cloudflare-compatible build setup

## Requirements

- Node.js `>=22.13.0`
- An n8n webhook that accepts chat messages

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by the dev server.

## Configure the webhook

The chat webhook is currently configured in [`app/page.tsx`](app/page.tsx) through the `WEBHOOK_URL` constant. Replace it with your own n8n webhook URL before deploying a different workflow.

> The webhook URL is sent to the browser, so do not put private credentials or secrets in the URL. Protect sensitive workflows in n8n with appropriate authentication and validation.

## Scripts

```bash
npm run dev       # start development
npm run build     # create a production build
npm run start     # serve the production build
npm test          # build and run the HTML smoke test
npm run lint      # run ESLint
```

## Project structure

- `app/page.tsx` — chat page and n8n widget configuration
- `app/globals.css` — visual design and responsive styles
- `tests/` — rendered HTML smoke test
- `.openai/hosting.json` — optional OpenAI Sites hosting configuration



No license has been specified yet.
