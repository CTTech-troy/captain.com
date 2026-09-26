# Ctrotech identity audit — 2026-09-26

## Verified identity and scope

The user confirmed that the correct domain is **https://ctrotech.com/** (not
crotech.com) and explicitly confirmed their role as **founder** during this audit.
The user supplied the professional name **Korede Abdulsalam**, profession
**software engineer**, and profile https://www.linkedin.com/in/abdulsalamkorede.
LinkedIn could not be independently fetched; the profile reference is user supplied.
No employment history, credentials, dates, awards, ownership percentage, or
additional personal profiles were inferred.

## Findings

- Searched application source, page/component/data files, SEO utilities, API/server
  code, scripts, public text assets, configuration, documentation and existing
  production output for the requested names and identity-related terms. No
  Odejebi Abiola Samuel, Abiola Samuel, Korede Abdulsalam, or Abdulsalam Olukorede
  profile existed before these changes. No unrelated person's identity was removed.
- All existing brand/domain declarations consistently targeted Ctrotech.com.
  There was no reason to migrate canonicals to crotech.com after clarification.
- The About page had an empty team collection and no Person schema or professional
  profile link. Organization data existed, but there was no verified founder link.
- Homepage, About, Services, Contact, service detail pages, Insights, legal pages,
  footer/navigation and routing share the existing SEO implementation. There are
  no published articles or author routes. Placeholder case studies remain marked
  as placeholders; they are not attributed to Korede as personal achievements.
- Metadata, Open Graph and Twitter cards share the same page data in prerendered
  HTML and client navigation. The existing schema script is updated in place.
- React/Vite already prerenders 22 HTML pages, including a custom 404. The sitemap
  deliberately includes 17 indexable pages. Empty Insights, unfinished legal pages,
  APIs and the 404 are excluded. Production middleware allows indexing; preview
  deployments deliberately receive noindex. Existing clean URL behavior is kept.
- Live read-only checks of `/`, `/about`, `/services`, `/contact`, `/robots.txt`
  and `/sitemap.xml` returned HTTP 200. The four pages contained main content in
  initial HTML, correct ctrotech.com canonicals, index/follow metadata and no
  X-Robots-Tag blocking header. None contained the reported wrong identity or a
  Person declaration. These checks describe production **before deployment**.

## Likely external source, not a proven Google attribution trace

Search found an apparent name collision:

- https://dev.to/ctrotech identifies **Odejobi Abiola Samuel** (a spelling variant
  of the reported name) and describes him as founder of **Ctrotech Tutor Insights**.
  It links to https://ctrotech.vercel.app/ rather than the confirmed company domain.
- https://ctrotech.substack.com/ is titled **CTROTECH JOURNAL** and publishes under
  **Odejobi Abiola Samuel**.
- Other similarly named businesses appear for “crotech”, including
  https://www.crotech.io/ and https://hr.linkedin.com/company/crotech.

The missing first-party person profile and similarly named external entities are
a plausible explanation for conflation. The exact AI Overview and its citations
were not reproduced, so its causal source cannot be established. These external
profiles were not modified or added to sameAs. They may legitimately describe
other people/businesses and cannot be corrected by changing this repository.

## Changed files

- `src/data/team.ts`: one user-confirmed founder profile, shared with structured data.
- `src/types/content.ts`: optional portrait and LinkedIn URL; no fabricated headshot.
- `src/pages/About.tsx`: visible profile heading, role, biography and LinkedIn link
  at `/about#korede-abdulsalam`, using existing layout styles.
- `src/data/site.ts`: footer link to the profile, retaining existing About links.
- `src/data/seo.ts`: About description includes the confirmed professional identity;
  reused by description, Open Graph, Twitter and page schema.
- `src/utils/seo.ts`: stable Person ID on About and Organization founder reference.
  Company and person remain distinct; only Person has the personal LinkedIn sameAs.
- `scripts/seo.test.mjs`: production-artifact identity regression checks alongside
  existing metadata, sitemap, content, link, image, HTTP and redirect tests.
- `reports/seo-routes.json`: regenerated production build manifest.

Pre-existing edits to `.gitignore`, `tsconfig.json`, `vercel.json`, `.vercelignore`
and `reports/production-check.json` were preserved. No dependencies were added.

## Validation

- `npm run lint` passed with exit code 0.
- Production build passed, including image generation, TypeScript project checks,
  Vite bundling and prerendering: 22 HTML pages and 17 sitemap URLs.
- `npm test` passed: 6 contact tests and 27 SEO tests. This includes all generated
  HTML, JSON-LD parsing, unique entity IDs, consistent Organization declarations,
  the single About-page Person, matching visible biography and LinkedIn URL,
  internal profile anchors, canonical URLs, robots, social cards and HTTP statuses.
- Direct inspection of `dist/about.html` confirmed the name, role, canonical,
  description, LinkedIn sameAs and Organization-to-Person founder reference.
- `git diff --check` passed. No claimed deployment or Google validator result.
- Early overlapping build retries encountered Windows EBUSY image-copy locks;
  the completed build subsequently passed and its artifacts passed the full suite.

## Deployment and manual verification

Changes are local; this task does not deploy them or access Search Console.

1. Deploy the tested build through the existing production deployment workflow
   for **ctrotech.com**. Verify the production environment has no deployment
   authentication or noindex header.
2. In the ctrotech.com Google Search Console property, inspect
   `https://ctrotech.com/` and `https://ctrotech.com/about`. Run **Test live URL**,
   then inspect the tested HTML for the name, visible biography, LinkedIn link,
   Organization founder reference and Person JSON-LD. Confirm HTTP 200, crawling
   allowed, indexing allowed, and the expected declared canonical. The indexed
   result may still show an older crawl and Google's previous canonical choice.
3. Use **Request indexing** for the homepage and About page after the live test
   succeeds. Submit `https://ctrotech.com/sitemap.xml` under **Sitemaps**.
4. Validate homepage and About URLs in https://validator.schema.org/ for the full
   Schema.org graph, and https://search.google.com/test/rich-results for Google's
   supported features. A generic Person need not qualify for a rich result.
5. Inspect the problematic AI Overview's actual source links. If it conflates the
   company with the external profiles above, use Google's feedback control with
   the canonical About page as evidence. Correct only profiles you own or factual
   misattributions about your business; do not replace another person's identity.
6. If your LinkedIn currently uses an outdated name or company URL, update those
   fields to the verified details. No LinkedIn account changes were made here.

Google controls crawling, indexing, entity interpretation and AI summaries. These
changes provide consistent evidence but do not guarantee immediate correction.

References: [Organization guidance](https://developers.google.com/search/docs/appearance/structured-data/organization),
[recrawl requests](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl),
[Schema.org Person](https://schema.org/Person), [founder](https://schema.org/founder).
