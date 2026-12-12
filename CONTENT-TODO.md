# Content to supply or confirm

One line per item. Each needs information only Keith can give. The site shows none of these as placeholders.

## Approvals and people

- [ ] Facility names: once written approval exists for the Q3 2024 validation facility or the next pilot facility, the names can go back in these places (both names are in this repository's git history before this branch): `index.html` (the "Next pilot site" row and the Zimbabwe line under the map), `about.html` (2026 timeline entry), `impact.html` ("Facilities in active pilot" row), `case-studies.html` ("Next: our first measured pilot" card and the paragraph starting "When the pilot goes live"), `for-investors.html` (hero subtitle and the founding paragraph), `solutions/hospital-management.html` ("Confirmed next pilot" and "Q3 2024 proof of concept" cards), `blog/ai-healthcare-africa.html` ("Proof of concept in Zimbabwe" section), `resources/guides.html` (the validation note card).
- [ ] Next pilot wording: the brief said "a district hospital in Zimbabwe"; the site says "a public hospital in Zimbabwe". Confirm or correct.
- [ ] Dr Farisai Mawere: title confirmed as Chief Medical Officer (12 November 2026). Still to supply: registration body, specialty and institutional affiliation for her About page bio.
- [ ] Advisors: names, roles and written consent for each, to restore the Advisory Network section on the About page.
- [ ] Team photographs: the About page now serves the six cut-out portraits as small WebP files made from the old 0.6 to 1.4 MB SVG wrappers. Confirm each person is happy for their photo to be published, and send the original photos if you want sharper versions.
- [ ] Old logo file: `SelNexa Health Logo Full 2.JPG` was a different, older logo (red heart, serif type) with a ® mark. It has been removed from the repository (recoverable from git history). Confirm whether the trade mark is registered before using ® anywhere, and send a full logo (mark plus name) in the current design for the press kit.
- [x] Pitch deck: back on the site as a download on the investor page (`assets/selnexa-health-pitch-deck.pdf`, Sequoia structure, December 2026), at Keith's request on 12 December 2026. Slide 11 still shows the Ministry of Health emblem among sponsors and collaborators; Keith chose to publish with it. Confirm the Ministry is content to be shown there.
- [ ] Git history: decide whether to rewrite history to remove the two facility names from past commits (needs a force push; the repository is public).

## Messaging decisions

- [x] Homepage headline (23 November 2026): the hero now leads with what the Platform does ("Run registration, records, stock and billing in one system.") and gives the reliability promise in the subtitle. The tagline stays approved for applications, decks and social posts. Offline first is the proof point on Features and Security, not the headline.
  3. Patient records and stock control that hold up through power cuts and dropped networks.
  The supporting line stays the same for all three: "The SelNexa Health Platform runs registration, records, procurement, billing and reporting for health institutions. It keeps working offline and syncs when the connection comes back."
- [ ] Pricing plan "Community Clinic" was renamed "Health Centre" (rule 5). Confirm the name.

## Claims to confirm or remove

- [ ] Savings calculator: removed from the Platform page. Confirm it stays removed, or supply measured admin-time figures to rebuild it with every input editable.
- [ ] Homepage pilot terms: confirm "30-day guided pilot", "no upfront commitment" and "local implementation support".
- [ ] Telemedicine: confirm a telemedicine beta exists and which of its listed features are built (low-bandwidth video, AI-assisted triage, remote monitoring for chronic conditions, Shona and Ndebele interfaces). If not, remove `telemedicine.html`, its pricing mention, `blog/selnexa-telemedicine-zimbabwe.html`, the footer link and the "Access to the telemedicine beta" option in `includes/demo-form.html`.
- [ ] Mental Health Detection project on the Projects page: confirm it is a real research project (the brief lists only the Platform, ContraWise and maternal health).
- [ ] "Independent feasibility assessment" on the Impact page ("How We Compare"): who carried it out, and can it be named?
- [ ] Security and Compliance page: confirm the status shown for each row, especially cross-border transfer checks (shown as in progress) and data residency (shown as built).
- [ ] Module features beyond the platform description: analytics (readmission risk, disease progression, mortality and infection tracking, Tableau and Power BI export), procurement (automatic purchase orders, supplier portals), administration (AI time-slot suggestions, automatic record filing). Confirm each is built, or remove it.
- [ ] Investor page: confirm "AI procurement engine tuned to African disease burden and seasonality".
- [ ] Platform page: the "Africa CDC 5Cs" section lists four Cs. Confirm the framework's name and the fifth.
- [ ] Pricing page: confirm "outcome-linked discounts for public-sector facilities", "local currency billing in Kenya (KES)" and "we price on outcomes". The "quote within 48 hours" promise was dropped when the quote links moved to the demo form; add a response time back only if you can keep it.
- [x] Use of funds (12 December 2026): the raise is USD 130K, split 53% product hardening, 30% compliance and pilot operations, 17% evaluation and working capital, on both the investor page and the deck.
- [ ] Pricing model (12 December 2026): the FAQ and investor FAQ now say free Starter plan, a monthly fee per module set by facility size and features (not per user), and district or network licences, to match the December deck. Two gaps remain: the deck's Business Model slide still says module plans are "based on users and features" (change it to "set by facility size and features" in Canva and re-export the PDF), and it names patient recall, mobile money and SMS reminder fees, which no product page on the site describes yet. Confirm those are built or planned before they appear on the site.
- [ ] Financial model: the 2026 projection (3 live facilities, USD 52.3K) was removed from the investor page on 12 December 2026. The 2030 figures (USD 654.8K from 60 facilities, break-even 2030, 3.6x MOIC, 37% IRR) still come from the May 2026 model, which was built on a USD 150K raise. Supply an updated model for USD 130K.
- [ ] Market data: the "2-3x growth by 2028 (Gartner, 2024)" claim was removed because I could not find it. Supply the source if it exists.
- [ ] Whitepapers on `resources/whitepapers.html` dated January to March 2024: confirm they exist and can be sent on request, or remove them.
- [ ] Implementation guides on `resources/guides.html` ("available by request", "pilot-ready draft"): confirm they exist.

## Data protection compliance service page (`/services/data-protection`)

- [x] Inspection date: the page says inspections "will begin" on 1 September 2026, as Keith decided on 25 October 2026. Source: Veritas Bill Watch 27/2026 (28 July 2026), reporting POTRAZ Regulatory Notice 2 of 2026. If you have the notice itself, it can replace or join the Veritas link.
- [x] "The practical risk is an order to stop processing until compliant" stays as a risk assessment, not a legal claim, as Keith decided on 25 October 2026. No source is cited for it.
- [ ] Every other legal claim on the page was checked against the SI 155 text: licence for anyone who determines purposes and means (s 4(1)); tiers from 50 data subjects (s 6); six months from promulgation on 13 September 2024 (s 4(5)); 12-month validity and renewal at least 3 months before expiry (s 5); Form DP2 (s 12(2)); certification course (s 13(2)); 24 and 72 hour breach notification (s 17); level 11 or seven years for processing without a licence (s 4(6)); level 7 or two years for not appointing a DPO (s 12(6)). POTRAZ as the authority is shown on the SI's own forms. No action needed unless the law changes; update the "as at" date when you next review.
- [ ] Analytics: both "Book a readiness call" links send a `dp_readiness_call` event and the "See what inspectors check" link sends `dp_inspector_checks`, but the site has no analytics installed, so nothing is recorded yet. Enquiries are still distinguishable without it: the contact form arrives with the topic "Data protection compliance" and the subject "Message from the website: Data protection compliance".
- [ ] Positioning (the open question in the build spec): the page sits under its own Services menu item and the Platform stays the lead story everywhere else. The About page, homepage and investor page are unchanged and do not mention the service. Decide whether the About page and investor page should say SelNexa runs a compliance service, and how.
- [ ] SelNexa's own status: the page does not say SelNexa is licensed, certified or acting as anyone's data protection officer. Tell me when any of those becomes true and whether it should appear.

## Site brief of 3 November 2026: decisions needed

- [ ] Hosting, for cache headers, security headers and Brotli (brief items 2, 3 and 10): GitHub Pages cannot set any of them. Two ways to get them: put Cloudflare (free plan) in front of GitHub Pages, which keeps this repository and its deploys as they are and lets response headers and Brotli be set there; or move the site to a host that reads a headers file (Netlify `_headers`, Cloudflare Pages `_headers`, Vercel `vercel.json`). Either needs your DNS account. The header set to apply is in `AUDIT-FINDINGS.md`, Phase 4.5.
- [ ] Floating buttons on phones (brief item 8): the brief assumed a sticky "Book a demo" bar, which the site does not have. What overlaps content is the WhatsApp button (left) and the module finder (right). Pick one: hide WhatsApp below 768px, drop the module finder, or keep both.
- [ ] Module finder: the brief asks it to earn its place or go. It asks the visitor's institution type and links to the matching module. Keep or cut?
- [x] AI assistance, forecasting, predictive procurement, real-time analytics and the telemedicine beta: Keith confirmed on 12 November 2026 that all of them are in the Platform, so they stay as current capabilities.
- [x] SDG icons checked against the UN's guidelines (September 2023) and its SDG communications page, 3 November 2026. Companies may use the icons without permission when the use is "primarily illustrative", to communicate their SDG-related activities. Every page that shows them (homepage, About, Platform, Investors, Impact, Projects) now shows each icon whole and square, with no cropping or rounded corners, plus the link to the UN's SDG site and the statement the UN asks for.
- [ ] Investor page SDG icons: the guidelines need prior UN permission and a licence for fundraising use ("intended to raise resources"), and they rule out use "for the purpose of self-promotion". The icons sit in the investor page's "Investment alignment" strip, next to the funding ask. Remove them from that page, or ask the UN through its permission request form (sdgpermissions@un.org).

## Design direction of 3 November 2026

The Offline First article follows the direction in full, and the radius and shadow tokens apply site-wide. The items below were decided on 3 November 2026; only the photographs remain open.

- [x] Connection trace as a section divider at major breaks only (your decision, 3 November 2026): 38 dividers on 25 pages, where a page moves from one part to the next (for example from what is built to what is planned on the Security page) and before each closing call to action. The list is in AUDIT-FINDINGS.md. To move or add one, place `<!-- sx:trace-divider --><!-- /sx:trace-divider -->` between two sections and run `npm run build:site`.
- [x] Dark blocks (your decision, 3 November 2026: "pick the best"): every page with a hero now opens on the article's dark band, navy with one teal radial, holding the page's headline. The homepage's second dark block is the mission statement ("An infrastructure problem, not a knowledge problem"). The closing call-to-action bands and the sign-up band moved to cream: they held invitations rather than each page's key sentence, and sat directly above the dark footer. If a page needs a different sentence in its dark block, say which.
- [x] Body text site-wide: running text is now dark (#1f2937) at regular weight and at least 16px on phones (your decision, 3 November 2026: "pick what's best"). The muted grey stays only for dates, sources, notes and captions.
- [x] The four older blog posts: retired (your decision, 3 November 2026). Each address now redirects to the blog, the way `blog/telemedicine-zimbabwe.html` already did; they are out of the sitemap, the blog index and the Resources page. If a post comes back later, it uses the Offline First template and needs a named author.
- [ ] Photographs of Zimbabwean health institutions (records rooms, paper registers, a health worker at a terminal), with permission from each place and person shown. None exist on the site yet. Left for now (3 November 2026).

## Contact and operations

- [ ] Digital Health Week logo on the blog card (added 3 November 2026 from the file you supplied): confirm the event's terms allow contributors to show it, since a logo can read as endorsement. Transform Health convenes the event.
- [x] Email addresses (6 November 2026): contact@selnexahealth.com and sales@selnexahealth.com are set up. contact@ is the general address (footer, contact form, privacy requests, structured data); sales@ takes demo and quote requests (the demo form, the Pricing quote and the Contact page); Keith's own address, keith@selnexahealth.com, appears only on the Offline First article. Send a test from each form once the changes are live.
- [ ] Forms: to receive submissions without relying on the visitor's email app, deploy `tools/cloudflare-wishlist-relay.js` as a Cloudflare Worker (it needs a Resend API key and a FORM_TO_EMAIL address), then put its URL in `js/form-endpoints.js`. Instructions are at the top of the relay file.
- [x] Company address (confirmed by Keith, 12 November 2026): 2157 Clifton Close, Gulliver Road, New Marlborough, Harare, Zimbabwe. Used in the footer, the Contact page, the press kit and the Organization structured data.
- [ ] About page: LinkedIn blocks automated link checks, so open the four team members' LinkedIn links by hand.
- [ ] Demo booking calendar: `cal.com/selnexahealth` does not exist. Set one up if you want a calendar on the booking page; the form works without it.
- [ ] Demo videos: the published copies now mask the two real hospitals used as demo facilities and two mobile numbers shown for the demo patient and her emergency contact. Before recording new demos, change the Platform's seed data to fictional facility names and `+263 77 000 0000`-style numbers. The unmasked originals are still in `SelNexa Website/` and in git history, both visible on GitHub because the repository is public.
- [ ] Before adding any outside service (analytics, an embedded calendar or video, a chat widget), add its host to `includes/csp.html` and rebuild, or the browser will block it.
- [ ] Privacy policy: have it reviewed against the Cyber and Data Protection Act, and name the form processor once forms are connected.
- [ ] Terms of service: add governing law and have them reviewed.

## Site structure

- [ ] Two pairs of pages overlap: `impact.html` ("Results Matrix") with `case-studies.html` (the Impact page in the menu), and `solutions/index.html` ("All modules") with `features.html` (Platform). Both pairs are linked from the footer for now. Merge them or keep both?
- [ ] The language selector (French, Shona, Ndebele) was removed because it translated only menu labels. Translated pages would need full translations.
- [ ] The phone-only bottom bar (Home, Platform, Impact, Contact, Demo) was removed because it duplicated the header menu. Say if you want it back.

## Wider reach, 23 November 2026: still open

- [ ] Footer line "Outside Zimbabwe, we review each deployment against that country's data protection law before go live" is a commitment. Keep it only if every deployment outside Zimbabwe will get that review.
- [ ] Hosting outside Zimbabwe: the hosted service keeps data in Zimbabwe. For an institution in another country, say whether you will offer in-country hosting or only the LAN kit, then update the Security page and the Features data residency row.
- [ ] Map on the homepage shows Africa only. Keep it while the pipeline is African, or replace it with a world map once there is a conversation outside Africa.
- [ ] French and Portuguese versions of the home, Platform and contact pages would open Francophone and Lusophone markets. Needs full translations (see the language selector note above).
- [ ] Not changed on purpose: the founding story, team bios, the For investors page (its African market thesis is the investment case) and the Pachena page.

## Site credibility fixes of 12 November 2026: still open

- [ ] ContraWise and Maternal Health: send a one-line status for each. Both are hidden from the footer and the Projects page until then; the cards can be restored from git history (commit before "D3").
- [ ] POTRAZ licence number: when it is issued, the Security page (/security) gets an "Our POTRAZ licence" block. Nothing is shown until then.
- [ ] Demo recording: neither demo video shows the network being switched off mid-task, so the site no longer claims they do. Record one that does. The provider video also shows support@selnexa.health and the phrase "clinic session" on screen; fix both in the demo environment before recording.
- [ ] Search Console: the domain is verified by a DNS record (google-site-verification). Submit https://www.selnexahealth.com/sitemap.xml and request indexing of the homepage there, and add the site to Bing Webmaster Tools (it can import from Search Console), since Bing's index feeds several AI assistants.
- [ ] Mail bounces: SPF, DKIM (IONOS s1/s2) and DMARC records all exist and are valid for mail sent through IONOS. Check the bounce message itself; mail sent through another service (for example Gmail "send as") is not covered by SPF. Consider adding rua=mailto:... to the DMARC record to receive reports, and moving from p=none to p=quarantine once reports are clean.
- [x] Performance (12 November 2026): the homepage no longer repaints continuously, and sections below the first screen are laid out only when reached; details in AUDIT-FINDINGS.md ("Speed"). Measure the live site with PageSpeed Insights (pagespeed.web.dev) after merging: scores taken on a busy Windows laptop varied too much to compare.

## Repository

- [ ] Deleted files are still in the public git history. The repository is public, and earlier commits still hold the files removed during this work, among them the project proposal PDFs, the original demo videos (which show two real hospitals and two mobile numbers), the React demo app and the old internal reports. Removing them from history means rewriting it and force-pushing, which this work did not do. Decide whether that is needed, or whether the repository should be made private (GitHub Pages on a private repository needs a paid plan).
