---
title: "ADA Website Compliance: What Business Owners Actually Need to Know"
description: "Your website may have federal accessibility requirements — but whether it's urgent depends on your business. Here's an honest breakdown of who needs to act, what the deadlines are, and what doesn't work."
published: 2026-12-02
draft: false
---

There's a lot of noise out there about ADA website compliance. Some of it is legitimate. Some of it is companies trying to sell you a quick fix that doesn't actually work.

Here's what I know after building accessible websites and researching the legal landscape: whether this is urgent for you depends entirely on what kind of business you run. Let me break it down honestly.

## Who Actually Needs to Pay Attention

Not every business faces the same level of risk. Here's a realistic picture, tiered by what the law and enforcement history actually show.

### Healthcare Providers — You Have a Hard Deadline

If your practice accepts Medicare or Medicaid — and most do — this applies to you directly.

The U.S. Department of Health and Human Services (HHS) adopted [WCAG 2.1 Level AA](https://www.w3.org/WAI/WCAG21/Understanding/) as the binding accessibility standard under [Section 504 of the Rehabilitation Act](https://www.hhs.gov/civil-rights/for-individuals/disability/section-504-rehabilitation-act-of-1973/ocr-detailed-504-fact-sheet/index.html). The compliance deadlines are:

- **15 or more employees: May 11, 2027**
- **Fewer than 15 employees: May 10, 2028**

This isn't optional and it isn't theoretical. The DOJ already enforced against [Springfield Clinic](https://www.justice.gov/crt/disability-rights-cases) in 2024 — a healthcare provider that settled for having an inaccessible website. The settlement required WCAG 2.1 AA conformance, an accessibility coordinator, and staff training.

If you're a chiropractor, dentist, clinic, therapist, or any practice taking federal insurance — your website has a federal compliance deadline. May 2027 is 17 months away.

### Government Entities and Contractors — Already Required

Federal, state, and local government websites must already conform to WCAG 2.1 AA under [ADA Title II](https://www.federalregister.gov/documents/2024/04/24/2024-07758/nondiscrimination-on-the-basis-of-disability-accessibility-of-web-information-and-services-of-state) (final rule effective June 2024).

In Colorado specifically, [HB21-1110](https://leg.colorado.gov/bills/hb21-1110) mandates WCAG 2.1 AA for government entities with a $3,500 fine per violation. Individuals can bring civil actions. The deadline was July 2024.

If you contract with government entities, accessibility requirements may flow through to your deliverables as well.

### Large Companies with Physical Locations — Where Lawsuits Land

The major case law here is [Robles v. Domino's Pizza](https://cdn.ca9.uscourts.gov/datastore/opinions/2019/01/15/17-55504.pdf) (9th Circuit, 2019). A blind plaintiff couldn't order pizza using a screen reader. The court ruled that websites facilitating access to a physical business's goods and services are covered under ADA Title III. The Supreme Court declined to hear the appeal — the ruling stands.

This is binding in the 9th Circuit and persuasive authority in other circuits. But look at who's being sued: a national chain with 19,000+ locations. The enforcement pattern targets companies with significant revenue and customer-facing digital operations.

### Small Businesses Generally — Be Honest About the Risk

ADA Title III technically covers all "places of public accommodation" with no small business exemption and no minimum employee count. The [DOJ's position](https://www.ada.gov/resources/web-guidance/) is that covered entities' websites must be accessible.

But here's what the law actually provides in federal court: injunctive relief (fix the problem) and attorney's fees. **No money damages.** A plaintiff can't sue you and walk away with a cash payout under federal ADA.

The demand letter industry that targets small businesses over web accessibility operates primarily in states with statutory damage laws — California's Unruh Act ($4,000 per violation), New York, and Florida. **Colorado has no such law for private businesses.**

For a typical Colorado small business — a plumber, a restaurant, a landscaper — the practical risk of an accessibility lawsuit today is very low. That's just the honest math of how litigation economics work.

## The Trend Line

That said, the direction is clear. Colorado already legislated for government entities. Federal enforcement is expanding. The gap between "technically covered" and "actively enforced" is narrowing.

Getting ahead of it now is significantly cheaper than reacting to a complaint or a regulatory change later. And accessibility makes your website better for everyone — not just people with disabilities.

## Overlay Widgets Don't Work — Regardless of Your Risk Level

If you've seen ads for products like accessiBe, UserWay, or AudioEye that promise to "make your website ADA compliant" with a single line of JavaScript — don't buy it.

These are overlay widgets: JavaScript layers that sit on top of your existing website. They cannot fix structural accessibility problems:

- **Missing alt text** — the widget doesn't know what your images depict
- **Broken heading structure** — it can't restructure your page's HTML
- **Color contrast failures** — WCAG requires the default view to pass, not a toggle
- **Keyboard navigation** — it can't fix missing focus management or tab order
- **Form labels** — it can't guess what unlabeled input fields are for
- **Video captions** — it can't generate or inject them

The font-size and contrast toggles these widgets offer duplicate features that users who need them already have through their browser or operating system.

### What the authorities say

The [FTC fined accessiBe $1 million](https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-order-requires-online-marketer-pay-1-million-deceptive-claims-its-ai-product-could-make-websites) in January 2025 for deceptive compliance claims. Their product "failed in numerous instances to make basic and essential website components compliant." accessiBe is now permanently barred from claiming compliance without evidence.

The [W3C](https://lists.w3.org/Archives/Public/w3c-wai-ig/2025AprJun/0014.html) — the organization that writes the WCAG standard — has stated plainly that the claim to make a website WCAG compliant by adding JavaScript is "completely false."

The [National Federation of the Blind](https://nfb.org/images/nfb/publications/bm/bm21/bm2105/bm210510.htm) has noted that overlays can actually make sites harder to use for blind visitors.

If someone is selling you a widget that "makes your site ADA compliant," they're selling you a liability, not a solution.

## What "Accessible" Actually Means

WCAG 2.1 AA is the standard everyone references. It's organized around four principles — a website must be:

- **Perceivable** — content can be seen, heard, or read by everyone
- **Operable** — everything works with a keyboard, not just a mouse
- **Understandable** — text is readable, navigation is predictable, errors are explained
- **Robust** — content works with assistive technologies like screen readers

For a typical business website, the highest-impact items are:

- Every image has a text description (alt text)
- Every page works using only a keyboard
- Text has sufficient contrast against its background
- Form fields have visible labels
- Pages have descriptive titles
- The site works on mobile down to 320px wide
- Videos have captions

Conformance is technically all-or-nothing — a single failure means non-conformant. In practice, the DOJ evaluates whether the site is usable, whether known issues are being actively fixed, and whether you've published an accessibility policy with a way for people to report barriers.

## What to Actually Do

1. **Get your site audited by a person.** Automated scanning tools catch roughly 30% of accessibility issues. A manual audit by someone who understands WCAG catches the rest — heading structure, keyboard flow, screen reader behavior, focus management.

2. **Fix the issues in the actual code.** Not with an overlay. Not with a plugin. The HTML, CSS, and structure of the site itself need to be accessible.

3. **Publish an accessibility statement.** Include what standard you're targeting, what you've done, and a way for visitors to report barriers. ([Here's ours.](/accessibility/))

4. **Treat it as ongoing.** Accessibility isn't a one-time checkbox. New content, new features, and redesigns can all introduce issues. Build it into your process.

5. **If you're a healthcare provider, start now.** May 2027 is not far away. An audit and remediation cycle takes time — especially if your site was built without accessibility in mind.

---

Need to know where your website stands? I build accessible websites from the ground up — WCAG 2.1 AA compliant, no overlays, no shortcuts. [Get in touch.](/#contact)
