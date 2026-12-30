# Consecuencia Intelligence
Official concept and company site. The company is at the idea and research validation stage; all six capabilities and architecture are explicitly proposed.
 
## Stack and preview
Static HTML, CSS, vanilla JavaScript and editable SVG assets. No build step, server APIs, login, model training or simulated product functionality. Run `python -m http.server 8080` from the repository root and visit http://localhost:8080.

## Configuration
Edit `site.config.js` for the company name, tagline, description, stage, verified contact details, social links, team and fundraising. Amounts are Indian rupees: `targetINR: 10000000` is ₹1 crore. `raisedINR: 0` is capital actually raised. The remaining amount is calculated automatically. Use the company social channels until a legitimate public email is available. Static HTML contains crawlable fallback content; if the primary positioning changes, update the title, metadata and social preview SVG too.

## Deployment
The existing Vercel deployment serves the repository root from `main`. No dependencies or environment variables are required.

## Quality
The responsive layout uses CSS and SVG diagrams for proposed architecture and does not require external images or fonts. Keyboard-aware navigation, accessible section labels, focus outlines, reduced-motion support, and honest target market and fundraising language are included.
