# Ctrotech branded search appearance

Date: 2026-09-26. Status: local implementation; not deployed.

## Audit and decisions

The confirmed preferred domain is **https://ctrotech.com**, not crotech.com.
The existing visible brand is Ctrotech.com, with Ctrotech used throughout the
site as its shorter name. Both now appear consistently in business/site schema.
Korede Abdulsalam confirmed the founder relationship in the preceding identity
audit; the Person declaration remains limited to the About page and uses only
his supplied LinkedIn URL. No company social profile has been verified.

Framework: React 19, TypeScript, Vite 8, React Router, Tailwind and Framer Motion.
Vercel serves the `dist` build with clean URLs; middleware normalizes HTTPS/www,
case and trailing-slash aliases, while preview deployments receive noindex.
The contact endpoint is a separate API. Static React rendering produces the
main page content and metadata before JavaScript executes; client navigation
updates the same metadata and JSON-LD script in place.

Audited page/component/data files, metadata utilities, routes, prerender/build
scripts, icons, configuration, server/API code and documentation. Existing work
already provides unique titles/descriptions, Open Graph/Twitter cards, visible
breadcrumbs with matching JSON-LD, canonicals, robots and an XML sitemap.
No duplicate conflicting entity blocks, fictitious review markup, phone numbers,
opening hours or address declarations were found. The public support email is
`support@ctrotech.com`, matching the footer and Organization contactPoint.

| Public route | Finding |
| --- | --- |
| `/` | Indexable, prerendered; homepage title now leads with the brand. |
| `/about` | Indexable; visible founder profile, LinkedIn and matching Person. |
| `/services` and 13 service routes | Indexable; linked navigation, breadcrumbs and service schema. |
| `/contact` | Indexable; existing contact form and descriptive navigation retained. |
| Projects | No `/projects` route exists. Client previews were replaced with Ctrotech solutions at the preserved `/#case-studies` anchor. |
| `/insights` | Empty publication collection; intentionally noindex. |
| Three legal pages | Unfinished content; intentionally noindex. |
| Unknown routes | Custom HTTP 404; noindex, no canonical. |

There remain 22 generated pages and 17 canonical sitemap URLs. The earlier live
checks in `IDENTITY-AUDIT.md` found HTTP 200, rendered content and indexable metadata
on the four main pages. Build tests check every local production route.

The user explicitly chose to promote Ctrotech's own offerings rather than show
client work. The homepage now presents linked company solutions; client previews
were removed from service pages, social cards, image schema and sitemap image entries.
Navigation calls the section **Solutions**, keeping its old fragment working.
No thin Projects page or invented proprietary product was added. Existing planned
product categories retain their development status. Client example source records
and image files are retained locally; they are no longer featured on public pages.
Services, About and Contact already have direct navigation and footer links.
Google selects sitelinks automatically; there is no markup to force four chosen
links or copy another business's result layout.
[Google sitelinks guidance](https://developers.google.com/search/docs/appearance/sitelinks).

## Implemented changes

- `src/utils/siteIdentity.ts`: shared short brand name and concise service summary.
- `src/data/seo.ts`: homepage title **Ctrotech | Software Development, AI & Cybersecurity**;
  shorter About, Services and Contact titles. Shared data keeps social metadata aligned.
- `src/utils/seo.ts`: Ctrotech as the established alternateName of both Organization
  and WebSite, preserving stable IDs, the company logo and separate founder identity.
- `index.html`: explicit SVG `sizes="any"`, 96px PNG favicon and 180px Apple touch icon.
- `scripts/optimize-images.mjs`: reproducibly generates both PNG icons from the
  existing SVG brand symbol; no new dependency or logo redesign.
- `public/favicon-96.png`, `public/apple-touch-icon.png`: generated brand assets.
- `scripts/seo.test.mjs`: brand/social metadata consistency, icon dimensions and
  HTTP availability, absence of client previews from HTML/schema/sitemap, and
  regression protection against unsupported business claims.
- `src/components/home/CaseStudiesSection.tsx`, `src/data/site.ts`: replace client
  previews with Ctrotech solution links using existing styles and stable anchors.
- `src/pages/ServiceDetail.tsx`: remove client example sections. SEO data now uses
  Ctrotech's own hero image for service social cards rather than client screenshots.
- `reports/seo-routes.json`: refreshed production artifact inventory.

The 512px square logo remains at `/images/ctrotech-logo.png`; favicon URLs are stable
and robots permits them. The generated 96px icon was visually inspected. Logo,
favicon and on-page symbol use the same existing C-shaped ring and accent.
[Google favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search).

Generic **Organization** is the accurate type with the available evidence.
Corporation would imply an unconfirmed legal form, and a LocalBusiness subtype
would imply unverified local business facts. No company sameAs URLs, ratings,
reviews, address, telephone or hours were invented. Organization markup can help
disambiguation but does not itself create a Business Profile or guarantee a
knowledge panel. Site name is also selected by Google.
[Organization guidance](https://developers.google.com/search/docs/appearance/structured-data/organization),
[site-name guidance](https://developers.google.com/search/docs/appearance/site-names).

## Google Business Profile: manual workflow, only if eligible

No existing Business Profile integration, verified Maps listing or setup guide
was found in this project. The user says they can visit customers and travel.
The service-area route is the relevant option if this is an actual operating
practice. A staffed storefront, genuine customer-contact schedule and contact
details were not established; willingness alone does not establish eligibility.
Google generally requires in-person customer contact during stated hours and
excludes online-only businesses. If entirely online, do not create a local profile
merely to obtain a panel. Continue with organic search and accurate company signals.
[Eligibility rules](https://support.google.com/business/answer/13763036).

For an eligible business:

1. Search Google Maps for the actual business name and location to avoid duplicates.
   Claim the correct existing listing or request ownership if another account manages it.
   If absent, use https://business.google.com/add with a business-controlled account.
   [Add/claim instructions](https://support.google.com/business/answer/2911778).
2. Enter the real-world business name without SEO keywords. Choose the most precise
   available primary category matching the main activity; **Software company** is
   a candidate only if available and accurate. Use few relevant secondary categories.
3. Set the official website to `https://ctrotech.com/`. Upload the existing logo and
   genuine business photographs. Describe actual software, AI, security and cloud
   services without adding unverified achievements or claims.
4. Use a customer-facing staffed address only if it meets Google's location rules.
   If visiting customers without receiving them at the address, configure an accurate
   service area and hide the address as required. Do not substitute a virtual office.
   Add the business's actual reachable phone number, applicable service areas and
   real customer-contact hours, including holiday changes. These facts were not supplied.
   [Representation guidelines](https://support.google.com/business/answer/3038177).
5. Complete the verification methods Google offers. Google determines the options;
   be ready to demonstrate business operation and management. Do not share codes.
   [Verification instructions](https://support.google.com/business/answer/7107242).
6. Keep the verified listing accurate. Reviews must reflect genuine customer
   experiences; do not fabricate, purchase or selectively solicit positive reviews.
   Do not copy a desired rating/count into website JSON-LD.

## Validation results

- `npm run lint`: passed (exit 0).
- `npm run build`: passed (exit 0), including TypeScript, image/icon generation,
  Vite bundling and all 22 prerendered pages; 17 canonical sitemap URLs.
- `npm test`: passed (exit 0), 6 contact tests and 28 SEO tests.
- Tests inspect production HTML and parse JSON-LD on every route; verify titles,
  descriptions, social metadata, stable distinct identities, icon/logo dimensions,
  internal links, sitemap, redirects and public HTTP 200/404 responses locally.
- Tests confirm client examples do not appear in page HTML/schema or sitemap.
- `git diff --check`: passed. No new dependencies. Prior identity changes and
  pre-existing deployment/configuration edits were preserved.
- Google Rich Results Test and Search Console checks remain post-deployment steps;
  no live Google validator result or Business Profile verification is claimed.

## External consistency and release checks

The previous audit found unrelated-looking Ctrotech profiles at
https://dev.to/ctrotech and https://ctrotech.substack.com/ using **Odejobi Abiola Samuel**.
Do not claim those profiles, use them as company sameAs, or replace their authorship.
Correct only factual misattributions involving this business. The supplied personal
profile remains https://www.linkedin.com/in/abdulsalamkorede. Add official company
profiles to visible links and Organization sameAs only after ownership is verified.

After deployment, inspect the homepage, About, Services and Contact with Search
Console's **Test live URL**. Confirm HTTP 200, public access, rendered content,
expected canonical and indexing permission. Check HTTP/www aliases reach HTTPS
non-www without loops. Validate homepage/About using Schema.org Validator and
Google Rich Results Test; generic Person/WebSite need not qualify for a rich result.
Submit `https://ctrotech.com/sitemap.xml` and request indexing of changed key pages.
Recheck the favicon and logo URLs for public HTTP 200 responses.

Google controls rankings, displayed titles/descriptions, sitelinks, knowledge
panels and crawl timing. No first-place result, particular layout, review display
or immediate indexing change is promised. No Google account changes were made.
