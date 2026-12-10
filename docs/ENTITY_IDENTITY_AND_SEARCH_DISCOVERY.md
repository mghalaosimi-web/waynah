# WAYNAH — Entity Identity, Structured Data & Google Search Discovery
# هوية الكيان والبيانات المنظمة والظهور في بحث Google

**Project entity:** WAYNAH / وَيْنَه؟  
**Parent engineering identity:** M.GH.AL  
**Project developer:** Mohammed Ghaleb Alaosimi  
**Primary domain:** https://waynah.vercel.app  
**Repository:** https://github.com/mghalaosimi-web/waynah  
**Target handover:** 7 May 2027

> This document defines an SEO and entity-identity strategy. It does not claim that WAYNAH is already connected to Google's Knowledge Graph, has a Knowledge Panel, is indexed for all queries, or ranks first. Search engines decide crawling, indexing, entity reconciliation, rich-result eligibility, and ranking.

![WAYNAH proposed entity identity graph](diagrams/entity-identity-graph.svg)

## 1. What “connecting the project to Google's entity graph” means

The practical objective is to make the relationships between the developer, the M.GH.AL engineering identity, the WAYNAH product, its official website, and its authoritative profiles consistent and machine-readable.

The intended relationship is:

**Mohammed Ghaleb Alaosimi (Person)**  
→ creator / lead developer of  
**M.GH.AL (Engineering identity / Organization or Brand)**  
→ develops and maintains  
**WAYNAH / وَيْنَه؟ (SoftwareApplication / WebApplication)**  
→ official website: **https://waynah.vercel.app**  
→ source repository: **https://github.com/mghalaosimi-web/waynah**

This is an entity-identity model for consistent public information. It is not a literal API connection to Google's internal Knowledge Graph. Google may use public information and structured data to understand entities, but there is no guaranteed submission that forces a Knowledge Panel or a first-place ranking.

## 2. Canonical entity record

The same canonical names, descriptions, URLs, and relationships should be used consistently across the website, GitHub, professional profiles, documentation, and any official project announcements.

### WAYNAH

- Canonical name: WAYNAH
- Arabic name: وَيْنَه؟
- Alternate written form: وينه؟
- Entity type: SoftwareApplication; WebApplication where appropriate.
- Category: geographic discovery and local-information platform.
- Primary language: Arabic; English supported.
- Geographic focus: Yemen; initial pilot focus Hajjah Governorate.
- Official URL: https://waynah.vercel.app
- Source repository: https://github.com/mghalaosimi-web/waynah
- Parent engineering identity: M.GH.AL
- Developer/creator: Mohammed Ghaleb Alaosimi
- Public promise: “Your Trusted Guide, Wherever You Are in Yemen.”
- Arabic promise: «دليلك الموثوق أينما كنت في اليمن.»

### Developer identity

Use the same public name and profile URLs in all relevant project attribution:
- Name: Mohammed Ghaleb Alaosimi
- GitHub: https://github.com/mghalaosimi-web
- LinkedIn: https://www.linkedin.com/in/mohammed-alaosimi-038155443/
- ORCID: https://orcid.org/0009-0000-6007-3170
- Credly: https://www.credly.com/users/mohammed-ghaleb-al-aosimi
- Portfolio: https://mghalaosimi-web.vercel.app

### M.GH.AL identity

M.GH.AL is the engineering identity under which the project is developed. Do not invent a legal company name, registration number, postal address, or corporate status. Use the official public GitHub organization and the developer's verified public profiles as identity references.

## 3. Schema.org structured-data plan

The website should implement JSON-LD using Schema.org types where they accurately describe the visible page and the real entity. Candidate graph nodes:

- Person: Mohammed Ghaleb Alaosimi.
- Organization or Brand: M.GH.AL, only with properties that can be verified publicly.
- SoftwareApplication / WebApplication: WAYNAH.
- WebSite: the official WAYNAH website.
- WebPage: individual public pages.
- Place / more specific place types: only for public place pages with verified, accurate attributes.
- LocalBusiness and relevant subtypes: only for business pages that meet the type's criteria and expose accurate, current information.

Use stable canonical identifiers such as:
- https://waynah.vercel.app/#website
- https://waynah.vercel.app/#software
- https://mghalaosimi-web.vercel.app/#person
- A stable M.GH.AL organization identifier on its canonical public profile page, once established.

The identifiers above are proposed URI conventions. They become authoritative only after the corresponding canonical pages and structured data are actually published.

### Relationship properties

Use only truthful, supported properties:
- creator / author: connect WAYNAH to the named developer when the public project attribution supports it.
- publisher: use M.GH.AL only if the project visibly identifies it as publisher/maintainer.
- sameAs: link only to profiles that unambiguously represent the same person, organization, or product.
- url: canonical official page.
- codeRepository: the official GitHub repository for the software application.
- inLanguage: languages actually supported by the page.
- areaServed: describe Yemen/Hajjah as geographic focus only with wording that does not imply complete coverage.
- applicationCategory: use a defensible software category, not a promotional or unsupported label.

Do not put a developer's LinkedIn or ORCID URL in the product's sameAs array. Those links identify the Person entity, not the WAYNAH product entity. Connect them through creator and the Person node.

## 4. Illustrative JSON-LD graph

The following is an implementation example for review. It is not currently asserted to be deployed. Update URLs, page identifiers, and visible page facts before publishing it.

~~~json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://mghalaosimi-web.vercel.app/#person",
      "name": "Mohammed Ghaleb Alaosimi",
      "url": "https://mghalaosimi-web.vercel.app",
      "sameAs": [
        "https://www.linkedin.com/in/mohammed-alaosimi-038155443/",
        "https://orcid.org/0009-0000-6007-3170",
        "https://www.credly.com/users/mohammed-ghaleb-al-aosimi",
        "https://github.com/mghalaosimi-web"
      ]
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://waynah.vercel.app/#software",
      "name": "WAYNAH",
      "alternateName": ["وَيْنَه؟", "وينه؟"],
      "url": "https://waynah.vercel.app",
      "description": "A Yemen-focused geographic discovery and local-information platform, beginning with a Hajjah pilot.",
      "applicationCategory": "TravelApplication",
      "operatingSystem": "Web",
      "codeRepository": "https://github.com/mghalaosimi-web/waynah",
      "creator": {
        "@id": "https://mghalaosimi-web.vercel.app/#person"
      },
      "inLanguage": ["ar", "en"]
    },
    {
      "@type": "WebSite",
      "@id": "https://waynah.vercel.app/#website",
      "url": "https://waynah.vercel.app",
      "name": "WAYNAH | وَيْنَه؟",
      "inLanguage": ["ar", "en"],
      "about": {
        "@id": "https://waynah.vercel.app/#software"
      }
    }
  ]
}
~~~

Implementation notes:
- Add an Organization/Brand node for M.GH.AL only after selecting and publishing its canonical public identity page.
- If the project category does not fit TravelApplication, select a more accurate Schema.org category; do not force a type to obtain a rich result.
- Add sameAs for the WAYNAH product only if official product profiles exist (not the developer's personal accounts).
- Avoid fabricated ratings, reviews, downloads, prices, operating-system support, or application-store links.
- Do not publish LocalBusiness markup for a place that is not actually a business.
- Structured data must match visible page content and must not contain hidden promotional claims.

## 5. Search-engine technical foundations

The public site should be reviewed and implemented against this checklist:

### Crawlability and index control
- One canonical HTTPS host and consistent trailing-slash policy.
- Valid robots.txt and XML sitemap containing only canonical, indexable public URLs.
- Authenticated, private, admin, preview, and utility pages excluded from public indexing where appropriate.
- No accidental noindex on public landing, category, place, or business pages.
- Correct 404/410 behavior for removed or unavailable pages.
- Stable internal links and breadcrumb hierarchy.

### Metadata and sharing
- Unique Arabic and English title/description for each indexable page.
- Canonical URL for each public page.
- Open Graph and social-card metadata with accurate, project-owned imagery.
- Correct lang, dir, and alternate-language relationships where bilingual page equivalents exist.
- Descriptive image alt text and optimized image formats.
- Do not put private user data, precise private addresses, or sensitive location history into metadata.

### Structured data
- JSON-LD graph for Person, M.GH.AL identity, WAYNAH software, and the website.
- Breadcrumb markup on pages with a real breadcrumb hierarchy.
- Place and LocalBusiness markup only when the page content and data qualify.
- Validate JSON-LD syntax and Schema.org properties; test with Google's Rich Results Test where applicable.
- Monitor Search Console enhancements and structured-data reports; eligibility is not a guarantee of display.

### Content and information architecture
- Stable, descriptive public URLs for places and businesses.
- High-quality, unique descriptions based on verified source data.
- Clear geographic hierarchy and links between governorate, district, place, and business pages.
- Public methodology page explaining verification, source attribution, corrections, and freshness.
- Research and project documentation linked from the official project site where appropriate.
- Avoid thin, duplicated, automatically generated location pages with no useful verified information.

## 6. Google Search Console and indexing operations

The domain owner should verify the canonical property in Google Search Console, submit the XML sitemap, and monitor:
- Indexed versus excluded URLs.
- Crawled/discovered but not indexed pages.
- Duplicate/canonical conflicts.
- Sitemap processing.
- Page experience and Core Web Vitals where available.
- Structured-data or enhancement issues.
- Search queries and impressions by page, without treating impressions as proof of product usage.

For each important release, record the deployed revision and sitemap state. Requesting indexing is not a guarantee that a URL will be indexed or rank for a particular query.

Bing Webmaster Tools and other search engines may be configured separately. Do not imply that one submission automatically registers the site with every search engine.

## 7. Brand and entity consistency

Use the same spelling and relationships everywhere:
- Product: WAYNAH / وَيْنَه؟
- Developer: Mohammed Ghaleb Alaosimi
- Engineering identity: M.GH.AL
- Official website: https://waynah.vercel.app
- Official repository: https://github.com/mghalaosimi-web/waynah

The product should be described consistently as a Yemen-focused geographic discovery and local-information platform, beginning with Hajjah. Avoid switching between unrelated product categories or presenting future marketplace/delivery ideas as current core features.

## 8. Recommended public page structure

The following is the target content architecture; it is not a claim that all routes currently exist:

1. Project homepage: product identity, purpose, coverage status, and main discovery entry.
2. About WAYNAH: origin, mission, scope, and M.GH.AL attribution.
3. How verification works: sources, confidence, corrections, and reporting.
4. Geographic coverage: governorate/district coverage with explicit data freshness.
5. Public place pages: useful verified place details and geographic context.
6. Public business pages: accurate identity, branches, categories, contact, and verification status.
7. Research and methodology: data provenance, privacy, and limitations.
8. Developer and project attribution: links to M.GH.AL and the creator's professional profiles.
9. Documentation and API reference: technical material intended for developers and partners.

Do not create indexable pages for empty categories or locations simply to increase URL count.

## 9. Acceptance checklist

- [ ] Canonical product name and URLs are consistent across website and repository.
- [ ] Developer profile links resolve to the intended public profiles.
- [ ] M.GH.AL identity is described without inventing legal or institutional status.
- [ ] JSON-LD is implemented on the canonical production website, not only in documentation.
- [ ] Person, software, and website nodes use stable IDs and correct relationships.
- [ ] sameAs links refer to the same entity, not a different entity.
- [ ] Titles, descriptions, canonicals, and social metadata are unique and accurate.
- [ ] XML sitemap and robots rules are verified against actual public routes.
- [ ] Arabic/English language relationships are correct.
- [ ] Search Console ownership and sitemap processing are verified.
- [ ] Structured data passes syntax and applicable rich-result validation.
- [ ] No claim of Knowledge Panel, first ranking, or complete indexing is made without evidence.
- [ ] No thin, duplicate, fabricated, or unverified location pages are indexed.

## 10. Governance

This document is a strategy and implementation specification. Adding it to GitHub does not deploy metadata, create a Google Knowledge Panel, submit a sitemap, or change search rankings. Production implementation requires a separately reviewed application-code change, deployment, and validation in Google Search Console.

The owner of the public website controls Google Search Console and domain verification. Never request or store passwords, OAuth secrets, verification tokens, or private account credentials in this repository.
