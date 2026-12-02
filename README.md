<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/661b8999-d497-4eb6-a8a7-dbd4b88a71e0

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy to Netlify

Connect the repository to Netlify. The included `netlify.toml` configures the production build,
publishes `dist`, and routes `/api/*` requests through a Netlify Function.

If you want the AI assistant to work, add `GEMINI_API_KEY` in the Netlify site environment
variables. Do not commit `.env.local` or API keys.

Contact submissions are currently held in memory and are not emailed or persisted. Configure a
database or email provider before relying on the form for production inquiries.
