# Privacy, terms and legal checks

**This is careful drafting, not legal advice, and no document can promise that nobody will sue.** Shreya is responsible for what the site says. She should read every page before launch, and ask a solicitor or Trinity's student legal service about anything marked **Ask**.

The drafts are true only for the site described in DESIGN.md: a personal portfolio, run by an individual in Ireland, with an optional contact form, no analytics, no accounts, no payments and no adverts. **If any of those change, update these pages first.**

---

## 1. What applies

| Question | Answer for this site | Certainty |
|---|---|---|
| Is a privacy policy needed? | Yes. The contact form and server logs involve personal data, so GDPR and the Irish Data Protection Acts apply. | High |
| Is a cookie banner needed? | No, as designed. The site stores nothing at all on the visitor's device: no cookies, no local storage, no analytics. See section 4. | High, once the browser test in 4.3 passes |
| Is a refund policy needed? | No, as nothing is sold. A short page says so, because it was asked for. | High |
| Are terms needed? | Not required by law for a site like this. Useful for copyright and links. | High |
| Are business details needed? | This is not a business. Show name, that she is an individual, city and country, and email, in the footer and on `/terms/`. Irish e-commerce rules (S.I. 68/2003, Regulation 7) require name, geographic address, email and other details from a "relevant service provider". Regulation 3(1) ties that to an information society service, which is one normally provided for payment. A free personal portfolio is very likely outside it. | Good. **Ask** if she ever offers paid or freelance work here, because then full details become required |
| Does the European Accessibility Act apply? | Probably not. It covers certain consumer services, and Ireland's consumer authority says micro-businesses providing services are exempt. The site aims for WCAG 2.2 AA anyway. | Good |
| Other countries? | Visitors may come from anywhere. The UK has similar privacy rules. US state privacy laws mostly target larger businesses. | **Ask** only if the site starts selling or tracking |
| Copyright in pictures and art? | Yes. Copyright and Related Rights Act 2000. Use only her own work, her teammates' work with permission, and assets whose licence allows it. Do not copy Polecat's art. | High |
| Consumer law? | Consumer Rights Act 2022 and EU distance-selling rules apply only to selling. Nothing is sold. | High |
| Defamation? | Defamation Act 2009. Say nothing negative about named employers, teammates or companies. | High |
| Trade marks? | Company, college, product and artist names may be mentioned as plain text to describe facts. No logos, no suggestion of endorsement. | Good |

**What was checked on 2026-12-23.** The Irish Data Protection Commission's (DPC) guidance note on cookies was read directly. The texts of S.I. 336/2011 (ePrivacy, Regulation 5(3) to 5(5): consent is needed to store or read information on a device, except for transmission or what is strictly necessary for a service the user explicitly asked for) and S.I. 68/2003 (e-commerce, Regulations 3 and 7) were read from stored copies of the Irish Statute Book pages, because the live site blocks automated reading. Shreya should open the live pages once to confirm nothing has been amended. The DPC postal address and the accessibility exemption came from search results for the DPC and consumer authority sites. Links are in section 9.

---

## 2. Rules for the builder

1. Publish sections 3 to 6 as real pages. Use the plain page layout from DESIGN.md (`--night` background, `--text` text): no map, no animation, no drawings over text.
2. Do not add clauses copied from other sites, or badges such as "GDPR compliant" or "100% secure".
3. Replace every `[SHREYA: …]`. If the fact is unknown, stop and ask.
4. Do not add any of these without updating the policies and asking Shreya: analytics, YouTube or map embeds, social feeds, chat widgets, CAPTCHA, outside fonts, newsletter, comments, payments.
5. Use a plain link or a self-hosted file where an embed would normally go. Host project videos yourself.
6. "Last updated" is written by hand and changes only when the text does.
7. Link all policy pages in the footer of every page.

---

## 3. Privacy policy (`/privacy/`)

> # Privacy Policy
>
> Last updated: `[date of launch]`
>
> **In short:** you can look around without telling me who you are. If you write to me, I use your details to reply. I don't sell data, show adverts or track you across websites.
>
> ## Who is responsible
>
> This site is run by Shreya Setty, an individual in Dublin, Ireland. I am the data controller. Contact: `[SHREYA: long-term email]`.
>
> ## What I collect, and why
>
> | What | When | Why | Legal reason | Kept for |
> |---|---|---|---|---|
> | Your email address, your message, and your name if you give it | When you send the contact form | To read and answer your message | Your consent | Up to 12 months after our last message, then deleted |
> | The same details | When you email me directly | To read and answer your message | My legitimate interest in answering people who write to me | Up to 12 months after our last message, then deleted |
> | Technical details such as IP address, browser and the page requested | When any page loads | To deliver the site and protect it from attacks | My legitimate interest in running a secure site | Handled by Cloudflare under its own retention periods. I don't keep a copy |
>
> The contact form briefly uses your IP address to limit repeated messages. I don't store it with your message.
>
> You don't have to give me anything. Without an email address, I can't reply.
>
> Please don't send sensitive information, such as health details or ID numbers.
>
> ## Who else handles it
>
> - **Cloudflare** hosts this site, runs the contact form and delivers the message to my inbox.
> - **`[SHREYA: email provider]`** provides my email inbox.
>
> They may handle data outside the European Economic Area. `[SHREYA: confirm each provider's transfer safeguard, such as an adequacy decision or standard contractual clauses, and link to it]`
>
> I would share information if the law required it. I don't sell it or use it for advertising, and I don't use it to make automated decisions about you.
>
> ## Your rights
>
> You can ask me for a copy of your data, or ask me to correct it, delete it, limit how I use it, or give it to you in a portable form. You can object to uses based on legitimate interest. You can withdraw consent at any time, which doesn't affect what happened before. Email me, and I will answer within one month.
>
> You can also complain to the Data Protection Commission: [dataprotection.ie](https://www.dataprotection.ie/en/contact/how-contact-us), 6 Pembroke Row, Dublin 2, D02 X963, Ireland. If you live elsewhere in the EEA, you can contact your own authority.
>
> ## Children
>
> This site is meant for people looking at my work. It isn't aimed at children, and I don't knowingly collect their details.
>
> ## Links and changes
>
> Sites I link to have their own policies. If this policy changes, I will update this page and its date.

**Before publishing, make sure it is true:**
- [ ] Shreya has a yearly reminder to delete old messages, including from Sent and Bin.
- [ ] The Worker does not log names, emails or messages.
- [ ] Cloudflare's current data processing terms have been accepted and its log retention checked.
- [ ] If a Trinity address is used, check that college rules allow it. A separate address is better, because she could lose access to old messages and requests after she graduates.

---

## 4. Cookies

### 4.1 Why there is no banner

The DPC says that consent is needed to store or read information on someone's device, unless it is strictly necessary for a service the person has explicitly asked for (S.I. 336/2011, Regulation 5). It says the rules cover tracking technologies beyond cookies, so this site treats local storage, session storage and IndexedDB the same way. **This site stores nothing at all.** Visited pins, recently viewed items, the sound setting and rewards live in memory and disappear on reload (DESIGN.md 11.9). With nothing stored, there is nothing to consent to, so there is no banner.

The DPC also says that analytics cookies need consent. This site launches with **no analytics**. For visitor numbers, use Google Search Console and Bing Webmaster Tools, which put nothing on this site.

### 4.2 Page text (`/cookies/`)

> # Cookie Policy
>
> Last updated: `[date of launch]`
>
> **In short:** this site doesn't store anything on your device. No cookies, no local storage, no analytics, no advertising. That's why there is no cookie banner.
>
> Things like which places you've already opened on the map are remembered only while the page is open, and forgotten when you close or reload it.
>
> Cloudflare, which hosts the site, may set a security cookie if it needs to tell people from automated attacks. `[Builder: keep this sentence only if the test in 4.3 finds one or bot protection is on. Then add its name and duration to the table.]`
>
> If I ever want to use optional cookies, I will ask first, and saying no will be as easy as saying yes.

### 4.3 Test before launch

In a new private window, open DevTools, then Application. Visit every page, open every island and pin, try every easter egg, turn sound on and off, search, and send the form.

- [ ] Cookies, Local Storage, Session Storage, IndexedDB and Cache Storage are all empty at the end.
- [ ] No service worker is registered.
- [ ] In Network, every request goes to this site only (no fonts, scripts, images or beacons from anywhere else).
- [ ] A Playwright test repeats these checks automatically on every build (docs/QUALITY.md section 6).

### 4.4 If optional cookies are ever added

Follow all of these, taken from the DPC note: ask before setting anything. `Accept` and `Reject` have equal prominence. Nothing is switched on in advance. Ask separately for each purpose. Scrolling or carrying on is not consent. Make withdrawal as easy as agreeing, with a footer link. Ask again after 6 months at most. Keep a record of consent.

---

## 5. Contact form consent

Put this above the button, with an **unticked** box:

> ☐ I agree that Shreya Setty can use the details in this form to read and reply to my message. I can withdraw this at any time by emailing `[address]`. See the [Privacy Policy](/privacy/).

- Required, checked by the server as well as the browser.
- Used for replies only. Never add the person to a mailing list.
- The email Shreya receives includes the date, time and wording version, for example `consent: yes, wording v1, 2027-01-15T10:20Z`, as the record of consent.
- If the box is missed: "Tick this box so Shreya can reply to you."

---

## 6. Other pages

### 6.1 Terms (`/terms/`)

> # Terms and Conditions
>
> Last updated: `[date of launch]`
>
> **About this site.** This is the personal portfolio of Shreya Setty, an individual in Dublin, Ireland. It is not a shop or a company. Contact: `[SHREYA: long-term email]`.
>
> **Using it.** You're welcome to browse, share links and play. Please don't try to break it, overload it, or use the contact form for spam or anything unlawful.
>
> **Who owns what.** Unless the Credits page says otherwise, the writing, drawings and design here belong to me. Team projects also belong to the people who worked on them. Please ask before reusing anything beyond what the law allows. Open-source software keeps its own licence.
>
> **Other people's names.** Product, company and artist names belong to their owners. Mentioning them doesn't mean they are connected with this site or endorse it.
>
> **Accuracy.** I try to keep everything correct. Project results describe specific tests and may not repeat in other conditions. Nothing here is professional advice.
>
> **Links.** I don't control other websites and am not responsible for what they publish.
>
> **Availability.** The site is free and may change or go offline.
>
> **Your rights.** Nothing in these terms removes rights or limits responsibility where the law doesn't allow it.
>
> **Law.** Irish law applies. If you are a consumer in another country, you keep any protection its law gives you.

### 6.2 Refunds (`/refunds/`)

> # Refund Policy
>
> Last updated: `[date of launch]`
>
> Nothing is sold on this website, and it doesn't take payments, so there is nothing to refund. If someone has asked you for money in my name through this site, please don't pay, and tell me at `[SHREYA: long-term email]`.
>
> If I ever sell something here, I will publish full prices, delivery details, cancellation rights and refund terms before taking any order.

**If selling ever starts:** EU consumers usually have a 14-day right to cancel online purchases, with exceptions. Get proper advice and rewrite this page, the terms and the privacy policy first.

### 6.3 Accessibility (`/accessibility/`)

> # Accessibility
>
> Last updated: `[date of launch]`
>
> I want everyone to be able to use this site. It is designed to meet WCAG 2.2 level AA. It was tested with `[list what was really tested, for example keyboard, NVDA with Firefox, 200% text size]` on `[date]`.
>
> You can turn off movement in your device settings, and the site will follow. A plain version of everything is on the [Quick Version](/info/) page.
>
> **Known problems:** `[list them honestly, or "None that I know of."]`
>
> If something doesn't work for you, email `[SHREYA: long-term email]`. I will try to fix it, or send you the information another way.

### 6.4 Credits (`/credits/`)

List each font, library, sound, 3D model, photo and dataset with its author, source link and licence. List teammates who agreed to be named. Note that GSAP uses its own free "Standard License", not an open-source one. Follow the licence terms of the FSGS code and of every asset shown in project pictures.

---

## 7. Truth and ownership checks

**Claims**
- [ ] Every number appears in DESIGN.md section 13 and Shreya has evidence for it.
- [ ] No reviews, testimonials, ratings, client logos, "trusted by", visitor counts or awards from outside. There are none, so show none.
- [ ] Team projects say how many people worked on them and what Shreya did.
- [ ] The resume, LinkedIn and site agree on dates and titles.
- [ ] Nothing suggests endorsement by Trinity, an employer, Bandai or any artist.

**Pictures, sounds and models**
- [ ] A record exists for every asset: file, who made it, source, licence, date, whether credit is needed.
- [ ] No picture came from a search engine, Pinterest, a game, a film or an album.
- [ ] Unreal, OpenGL and other project assets shown in screenshots allow it.
- [ ] No screenshot, drawing or wording from polecat.agency is in the repository or the site. Its style is described in words only (DESIGN.md section 1).
- [ ] Every drawing is original, made by Fable from DESIGN.md or by Shreya and the builder, and listed in `src/data/assets.json`.
- [ ] The headset is not a copy of any real headset. The mech kit is not a copy of any real Gundam design (DESIGN.md section 14).

**People and confidentiality**
- [ ] Teammates agreed to be named or shown.
- [ ] Trinity's rules allow coursework and its code to be published.
- [ ] Nothing about employers goes beyond the resume. Check any confidentiality agreement.
- [ ] No faces, addresses, number plates or screens in photos. Location data is removed from every image.

**Resume.** The resume PDF was removed from the repository and its whole Git history on 2026-12-23, because it contained a **phone number**. Anything on a public site is copied by scrapers. Shreya adds a new version that shows only email and links as `public/Shreya_Setty_Resume.pdf`. Until then, the resume button shows `[SHREYA: resume PDF]` and the site must not launch. Never commit a file with a phone number or home address. Keep the repository private anyway.

---

## 8. Risks, most important first

| Risk | Why it matters | What to do |
|---|---|---|
| Phone number in resume | Spam and scams, hard to undo | Old PDF removed from history. New PDF without it before launch |
| Other people's characters and logos | Most likely source of a takedown request | Follow DESIGN.md section 14 |
| Team or coursework published without permission | Dispute with teammates or college | Ask in writing |
| Policy says one thing, site does another | Worse than having no policy | Run test 4.3 at every release |
| Someone adds storage later (for example to remember visited pins) | Would need consent, and the cookie page would become false | Read section 4.4 first; prefer memory only |
| Art looks too close to Polecat or a real product | Copyright or trade mark complaint | DESIGN.md sections 1, 5.6 and 14 |
| College email stops working | Lost messages and missed data requests | Long-term address |
| Third-party code added later | Brings tracking, consent duties and security holes | Section 2, rule 4 |
| Freelance work offered through the site | Business, tax and consumer rules begin to apply | **Ask** first |
| Old messages kept for ever | Breaks the stated 12 months | Yearly reminder |

---

## 9. Sources

- DPC, cookies: https://www.dataprotection.ie/en/dpc-guidance/guidance-cookies-and-other-tracking-technologies
- DPC, cookies guidance note (PDF, April 2020): https://www.dataprotection.ie/sites/default/files/uploads/2020-04/Guidance%20note%20on%20cookies%20and%20other%20tracking%20technologies.pdf
- DPC, contact: https://www.dataprotection.ie/en/contact/how-contact-us
- Consumer authority, accessibility rules for micro-businesses: https://www.ccpc.ie/business/enforcement/accessibility/european-accessibility-act-guidelines-for-microenterprises/
- S.I. 68/2003, e-commerce: https://www.irishstatutebook.ie/eli/2003/si/68 (read from a stored copy, see section 1)
- S.I. 336/2011, ePrivacy: https://www.irishstatutebook.ie/eli/2011/si/336 (read from a stored copy, see section 1)
- S.I. 636/2023, accessibility: https://www.irishstatutebook.ie/eli/2023/si/636/made/en/pdf (not read)
- Copyright and Related Rights Act 2000: https://www.irishstatutebook.ie/eli/2000/act/28/enacted/en/html (not read; general reference)
- Defamation Act 2009: https://www.irishstatutebook.ie/eli/2009/act/31/enacted/en/html (not read; general reference)
- Consumer Rights Act 2022: https://www.irishstatutebook.ie/eli/2022/act/37/enacted/en/html (not read; applies only if selling)
