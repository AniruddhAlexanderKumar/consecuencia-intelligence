# Consecuencia Intelligence

Official company and concept website. **Research-stage venture, not an AI product MVP.**

## Technology
Static HTML, CSS and JavaScript. No frameworks, third-party dependencies, backend, account creation, functional AI models or build system.

## Preview
Run `python -m http.server 8080` in the repository, then open http://localhost:8080.

## Edit company facts
Change `site.config.js`: company details and verified contact email, LinkedIn/Instagram URLs, founder and future team members, funding target and funds actually raised. `targetINR: 10000000` represents ₹1 crore; `raisedINR: 0` represents ₹0 actually raised. The remaining amount is calculated automatically. Blank social URLs and email display honest notices instead of fictional profiles.

If changing the headline proposition, also update the static SEO metadata and social preview.

## Deployment
GitHub Pages: Settings → Pages → Deploy from branch → `main` → `/ (root)`.
Vercel/Netlify: import repository as a static site. No build step; publish repository root.

## Claims
The six named CI capabilities are proposed, not operational. Architecture diagrams are illustrations, not product demos. RAG, fine-tuning and domain-model training are distinguished. No customer logos, testimonials, investment commitments or grants are claimed.

## Verification
Static syntax and HTML anchor checks passed on the locally generated source. Automated browser visual checks were attempted but blocked by the test environment, so final desktop/mobile visual review remains recommended before production deployment.