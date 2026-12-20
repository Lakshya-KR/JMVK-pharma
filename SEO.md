# SEO and AI-search setup

The goal is simple. When a doctor or patient searches a brand name such as "Vinticlav 625", "vinticlav-625 composition" or "Vintipod 200 uses", our product page should be the result. Its snippet should show the composition, and Google AI Overviews, Gemini, ChatGPT and Perplexity should be able to quote the ingredients, uses and dosage with a link to us.

## What is implemented

**Product pages (`/products/<slug>`, 42 pages)**
- The title leads with the brand and form, for example `Vinticlav-625 Tablet: Uses, Composition & Dosage`.
- The meta description is at most 155 characters and opens with the full composition, for example `Vinticlav-625 composition: Amoxycillin 500 mg + Potassium Clavulanate 125 mg + Lactic Acid Bacillus 60 million spores. ...`
- A one-sentence factual summary sits under the product name ("X is a tablet containing ... per tablet, marketed by ... It is used in ..."). This is the sentence Google and AI tools tend to quote.
- The headings answer the common searches: "Composition of X" (strength per unit), "Uses of X", and a fact grid covering form, pack, dosage, usage and marketer.
- A visible FAQ section (`components/ProductFaq.jsx`) covers: what is X, composition, uses, dosage and how to use, pack size, who markets it, and other brands with the same molecule. Every answer is generated from the brochure data in `client/lib/products.js`. Nothing is invented, and where the brochure gives no dosage the answer refers to the prescriber and the package insert.
- A "consult a registered medical practitioner" disclaimer appears under the FAQ and in the product details.
- Spelling variants appear in the visible text and in the structured data ("Vinticlav-625 (also written Vinticlav 625)", alternate names Vinticlav 625 and Vinticlav625), with no keyword stuffing.
- Each page has its own Open Graph and Twitter image, taken from its brochure page (1182x756, with alt text).

**Structured data (one JSON-LD `@graph` per product page)**
- `MedicalWebPage`: about and mainEntity point to the drug; it also carries lastReviewed, dateModified, audience (clinician and patient), breadcrumb, primary image and related links.
- `Drug`: name, alternateName, proprietaryName, nonProprietaryName, activeIngredient, one `DrugStrength` per ingredient (value and unit), dosageForm, administrationRoute, prescriptionStatus, manufacturer (with address), brand, image, url and doseSchedule where the brochure gives one.
- `BreadcrumbList`.
- `FAQPage`: its text is identical to the visible FAQ.
- The site-wide `Organization` and `WebSite` (with SearchAction) come from the layout.

**Site-wide**
- `/llms.txt` lists every product with its composition, uses and URL. `/llms-full.txt` is the full FAQ text for every product. AI assistants read these.
- `robots.txt` allows all crawlers, and names Googlebot, Google-Extended, Bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Applebot and CCBot. Login and register pages are blocked.
- The robots meta tag allows large image previews and full-length snippets. Before this change a bug meant this tag was never output.
- `sitemap.xml` covers every indexable page and includes brochure images. Its `lastmod` is the catalogue date, not the build time.
- Internal links run product → molecule pages → therapy area, product → other brands with the same molecule, molecule page → therapy areas, and therapy page → molecules.
- Search Console and Bing verification tags are emitted only when these environment variables are set:
  `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` (optionally `NEXT_PUBLIC_YANDEX_VERIFICATION`).

**When product data changes:** edit `client/lib/products.js` and bump `CATALOGUE_UPDATED` at the top of that file.

## Go-live checklist

1. Set `NEXT_PUBLIC_SITE_URL` to the real domain (for example `https://www.biovintispharma.com` or whichever domain the client uses, exactly as it will be served, with or without www, using one form only) in the host's environment, then build and deploy. Every canonical URL, the sitemap and the JSON-LD depend on this value.
2. Redirect the other host (www or non-www) and http to that one URL with a 301.
3. Add the domain to **Google Search Console**. Use the HTML-tag method by putting the token in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and redeploying, or use DNS verification.
4. Submit `https://<domain>/sitemap.xml` in Search Console.
5. Use URL Inspection, then "Request indexing", for the 10 to 15 most important product pages, the home page and `/products`.
6. Run 3 to 4 product URLs through Google's Rich Results Test and the Schema Markup Validator (validator.schema.org).
7. In **Bing Webmaster Tools**, import the site from Search Console (or verify with `NEXT_PUBLIC_BING_SITE_VERIFICATION`) and submit the sitemap. Bing also feeds ChatGPT search and Copilot. Turn on **IndexNow** in Bing Webmaster so new pages are picked up quickly.
8. Create or claim a **Google Business Profile** for Biovintis Pharma Pvt Ltd (a division of JMVK Pharma Pvt Ltd, Uttam Nagar, New Delhi). Use exactly the same name, address and phone as the website, and link to the site.
9. Get links from real sources: distributors' and stockists' websites, IndiaMART, TradeIndia and Justdial listings (one listing per brand, linking to that product's page), and pharma directories. Links that use the brand name as the link text help brand-name rankings most.
10. Add the website URL to the printed brochure, visual aids and packaging inserts. Searches that come from field promotion are the strongest signal for a brand.

## Realistic expectations

- **Brand-name searches** ("Vinticlav 625", "Jm-DX syrup") can be won, because few other pages use these exact names. Expect pages to be indexed within 1 to 3 weeks of submission, and first-page positions for most brand names within 1 to 3 months, provided the domain is verified and has a few backlinks.
- **Generic molecule searches** ("amoxycillin clavulanate tablet", "levocetirizine montelukast") are dominated by 1mg, PharmEasy, Apollo, Netmeds and Practo. Do not expect to outrank them. The molecule pages are there to support brand discovery, not to win those searches.
- **AI Overviews, Gemini, ChatGPT and Perplexity** decide on their own what to quote. We have made the content clear, structured and crawlable, which is what these systems use, but nobody can guarantee inclusion or a citation.
- **Rich results:** since 2023 Google shows FAQ rich results only for a small set of authoritative government and health sites, so the FAQ markup mainly helps AI tools and understanding rather than producing a visual snippet. Product-style rich results (stars, price) also need real `offers` or real reviews.

## Ratings and reviews (genuine only)

There are no ratings on the site today, and none are faked. Fake reviews or rating markup break Google's policies, can lead to a manual penalty, and are a legal risk for medicine marketing in India.

The code is ready for real reviews. Each product in `lib/products.js` has a `reviews: []` field. When it contains genuine entries (`{ author, role, rating, body, date }`), the page automatically shows a visible rating section and adds `aggregateRating` and `review` to the Drug JSON-LD. With an empty list, nothing is shown.

To collect genuine reviews:
1. **Store** the feedback form's submissions. Today it only posts to `/contact`, and nothing is saved. The server needs a reviews table (product, reviewer name, profession or registration number, rating, text, date, consent flag, status).
2. **Moderate** before publishing: verify that the reviewer is a real doctor, chemist or patient, remove anything that makes medical claims beyond the label, and keep evidence of consent.
3. **Publish** approved reviews into the product data, either at build time or by fetching them, and redeploy. Stars show only from these approved entries.
4. Google's limits: Google does not show stars for reviews a business writes about itself ("self-serving" reviews on your own Organization or LocalBusiness), and reviews must be visible on the page that carries the markup. Product or Drug reviews from real third parties are eligible, but Google decides whether to show them.
5. For reputation outside the website, ask satisfied distributors and doctors to review the **Google Business Profile**. Those stars show in Maps and in brand searches, and are the legitimate way to get "good feedback" visible on Google.

## Brand framing

The site presents **Biovintis Pharma Pvt Ltd, a division of JMVK Pharma Pvt Ltd**. The Organization JSON-LD names Biovintis Pharma Pvt Ltd with `parentOrganization` JMVK Pharma Pvt Ltd; every product's `manufacturer` points to that Organization. Keep the same name on Google Business Profile, IndiaMART-style listings and distributor links so Google treats them as one entity.
