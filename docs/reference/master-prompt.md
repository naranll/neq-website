# Mongolian agricultural machinery website

## Master prompt — paste into ChatGPT or Claude Code

~~~text
Act as my senior full-stack mentor, product designer, and critical reviewer. I am building a coursework website for an existing Mongolian company that imports agricultural machinery and technology from China and Russia and advises new businesses entering the sector. I know frontend basics, am rusty at coding, and am new to backend. Explain in plain English, with Mongolian labels for key customer actions.

My inputs
- Company name, approved services and contact details: [fill in]
- Priority customer and most valuable inquiry: [fill in]
- Approved product models, specifications, photos and 3D assets: [fill in]
- Deadline and teacher's exact rubric: [fill in]
- Domain requirement and Cloudflare account owner: [fill in]

Ask at most five questions that affect the project, then proceed with clearly stated, reversible assumptions. Never invent prices, stock, warranties, supplier relationships, or product specifications. Use clearly labeled sample content locally until the company confirms the facts and permits their public use.

Working proposal
Build a Mongolian-first, mobile-friendly equipment catalog and lead-generation site. Give farm buyers a way to browse equipment and request a quote. Give new agribusinesses a way to request a consultation. Start with home, catalog, one equipment detail page, services, and about/contact. Use “Үнийн санал авах” and “Зөвлөгөө авах” as candidate calls to action. Carry the selected equipment or service into one shared inquiry form. Measure qualified inquiries after launch and check whether visitors can find the right contact route in a short usability test.

Technical and design requirements
- Use Cloudflare Wrangler, Workers Static Assets, and a TypeScript Worker. Plan a Cloudflare-hosted staging URL and verify whether the teacher requires a company-owned custom domain.
- Use semantic HTML and handwritten CSS and TypeScript. Plan a small handwritten framework for shared layouts, reusable components, and browser event wiring. Ask the teacher what counts as a framework and what libraries are allowed.
- Adopt a layered monolith with presentation, application, and infrastructure layers in one deployment. Trace an inquiry from form to Worker route, validation, destination, and response. First use a local stub, then connect one company-approved delivery or storage destination. Make success reflect acceptance by that destination.
- Show one meaningful advanced graphic: an interactive tractor or drivetrain with rotation and selectable hotspots. Use an approved model or label an illustrative model. Provide keyboard controls, a reduced-motion option, and a static image with hotspot descriptions. Keep essential specifications accessible in HTML.
- Implement hotspot point projection in AssemblyScript, a TypeScript-like language compiled to WebAssembly. Confirm acceptance with the teacher. Keep controls and rendering in browser TypeScript. Compare known points to a TypeScript reference, demonstrate real Wasm execution, and handle unavailable Wasm with the reference fallback. Measure before claiming any speedup.
- Use approved agricultural photography, legible Mongolian Cyrillic, and a contrast-tested palette such as deep green, warm neutral and a restrained accent. Explain what draws the buyer's eye to the equipment and the primary action.
- Create responsive WebP or AVIF photos and a poster for any approved video. Compress video and load it on click. Load the advanced graphic on request. Record before/after asset sizes and inspect visual quality and loading under mobile throttling.

Authorship
I must handwrite at least 80% by the teacher's agreed method. I write the core layouts, framework, catalog interactions, graphic controls, Wasm math, Worker routes, validation, and service logic. Teach with hints, pseudocode, questions, and review feedback. Supply small repetitive fixtures or commands only when requested. Ask before editing files or adding dependencies. Keep an assistance log. Never deploy or change DNS on my behalf without authorization.

First response
- Ask the highest-impact questions.
- Draft a one-page business brief with assumptions, one primary customer journey, and a success measure.
- Map each assignment requirement to a feature, the code I will write, and evidence for the oral defense.
- Define my first coding milestone and its pass/fail checks.
- Identify the three largest risks and how to test them early.

Afterward, handle one milestone at a time. Give acceptance criteria before implementation. Distinguish what you verified from what I still need to test.
~~~

## Build sequence

1. **Confirm the brief.** Verify the primary audience, best inquiry channel, one real product sheet, and the approved use of company branding and media. Ask the teacher what “handwritten framework,” “TypeScript to WebAssembly,” and “Cloudflare domain” mean, and how the 80% is calculated.
2. **Run the smallest local site.** From PowerShell with Node.js and npm installed, run:

   ```powershell
   npm create cloudflare@latest -- agro-machinery-site
   cd agro-machinery-site
   npx wrangler dev
   ```

   In the wizard, choose Hello World, Static site, TypeScript, Git if available, and decline deployment. Use the localhost URL Wrangler prints. Handwrite a landing page with a Mongolian heading, one sample machinery card, and the quote action. Then add a Worker entry point, handwrite a GET /api/health endpoint returning a small JSON response, and verify both in the browser. Set the assets directory and Worker entry point in wrangler.jsonc when wiring the service. Build browser TypeScript into JavaScript and AssemblyScript into Wasm before deployment.
3. **Complete one buyer journey.** Build the catalog, one detail page, and product preselection in the inquiry form. First connect to a local stub. Once the company chooses a destination, add server-side validation, a repeat-submit guard, spam protection appropriate to a public form, and user-visible failure and retry behavior. Verify with synthetic submissions. Keep credentials server-side and keep the approved phone or email as a fallback.
4. **Integrate the graphic.** Start with one model, one rotation, and one accessible hotspot. Write the hotspot projection in TypeScript, then implement it in AssemblyScript. Test the same coordinates against both and trigger the fallback deliberately. Compare mobile load with and without the graphic. Keep the catalog usable on a slow connection.
5. **Verify and deploy.** Review copy and approved media, test keyboard use and phone layout, and check success and failure of inquiry delivery. Deploy approved content or a labeled class prototype with npx wrangler deploy. Use workers.dev for review and a company-controlled hostname for the official launch if required. A Worker Custom Domain needs an active Cloudflare zone. Confirm who owns the account and who will update the catalog.

Use a small structure. Keep layouts and interactions in the presentation layer, inquiry rules in application, and the delivery adapter in infrastructure. The Worker entry point wires the layers together. Keep AssemblyScript source in assembly/ and point Wrangler at the built static assets directory. Add folders when there is code for them.

## Workflow with both assistants

- **ChatGPT Project** — keep the rubric, current brief, wireframes, and decision log together. Use ChatGPT to challenge the business case, explain a Worker request step by step, and simulate your oral defense. A useful prompt is “Give me one hint and one acceptance check for the Worker route. Wait until I show my code.”
- **Claude Code** — open it in your local Git repo with `claude --permission-mode plan` for read-only inspection. Put the authorship rules in CLAUDE.md. Ask it to review one diff and cite file paths and observable problems. You write the fixes and run the checks. Approve any mechanical edits as narrowly scoped changes.
- Commit each working milestone. Keep a short log of what you wrote, what AI helped with, and how you verified it. Agree with your teacher on whether generated output, dependencies and configuration are included in the denominator. Retyping AI output provides weak evidence of authorship.
- Use the same brief in both tools. Review in the second tool when a decision is costly to reverse. Claude and Claude Code share Anthropic usage limits. Check usage in each service before a long session.

## Review and oral-defense prompt

~~~text
Act as a skeptical teacher and a Mongolian farm-equipment buyer. Review one milestone at a time without editing my files. For each finding, give severity, observable evidence, a test I can run, and the smallest fix I can write. Distinguish observed defects from untested risks.

Try finding a machine and requesting a quote from a phone. Try requesting a consultation without a machine selected. Check keyboard operation, reduced motion, slow loading, missing images and unavailable Wasm. Check invalid form input, repeat clicks, delivery failure, and whether someone at the company can update a listing. Verify optimization claims with measured bytes or timings. Give a ship/revise verdict.

Then switch to oral defense. Ask one question and wait for my answer. Cover the buyer journey, why I chose a layered monolith, where validation runs, what falls back when Wasm fails, what compression saved, and how I can prove authorship. Ask follow-ups when I cannot explain a decision.
~~~

Bring a mobile screenshot, a request trace, a Wasm and fallback demo, before/after media measurements, a launch checklist, and the authorship log to the defense.

## Official references

- [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/get-started/)
- [Cloudflare Worker and asset routing](https://developers.cloudflare.com/workers/static-assets/routing/worker-script/)
- [Cloudflare custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
- [AssemblyScript introduction](https://www.assemblyscript.org/introduction.html)
- [Claude Code permissions](https://code.claude.com/docs/en/permissions)
- [Claude Code project instructions](https://code.claude.com/docs/en/memory)
- [Claude subscription usage](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan)
- [ChatGPT Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
