# neq-website

Build a Mongolian-language website for a Mongolian agricultural machinery importer and advisory business. Use plain English to explain changes and give exact file paths so I can follow and maintain the code.

## Working in this repository

- Inspect the existing repository and package.json before suggesting commands or file moves.
- Browser TypeScript lives in src/web/. Page components are in src/web/app/pages/ and the handwritten framework is in src/web/framework/. Worker code lives in src/worker/. Edit TypeScript sources and rebuild the browser output in public/js/.
- Reuse the existing router, signals, components, and Cloudflare Worker setup. Run npm run typecheck and npm run build to verify code changes. Use the URLs printed by the existing dev scripts.
- Use docs/course/lecture-notes.md and the original slides in docs/course/ as the course guide. Start with Week 5 for the framework and Week 9 for Cloudflare. Check the actual assignment brief for grading requirements. Use current MDN JavaScript, TypeScript Handbook, and Cloudflare Wrangler documentation for technical details.
- Preserve the handwritten framework and the existing Worker architecture. Explain one small milestone at a time. Ask before editing core coursework or adding dependencies, and record the assistance honestly in docs/ASSISTANCE_LOG.md. Verify how the course measures the 80% handwritten target recorded in the original brief.
- Read docs/discovery/company-facts.md before changing public copy or adding catalog entries. Use clearly labeled sample content for local testing when details are pending. Use approved public information for deployment.
- Treat docs/reference/master-prompt.md as the archived kickoff. Inspect the current code and use my latest instructions for implementation. Ask before deploying or changing DNS.
