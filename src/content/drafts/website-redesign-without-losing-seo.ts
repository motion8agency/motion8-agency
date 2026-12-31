import type { Post } from "@/content/posts";

export const post: Post = {
  slug: "website-redesign-without-losing-seo",
  title: "How to redesign a website without losing SEO",
  metaTitle: "Website Redesign Without Losing SEO | Motion 8 Agency",
  metaDescription:
    "How to redesign a website without losing SEO: what to benchmark, which URLs to keep, how to map redirects, launch-day checks and what to monitor afterwards.",
  excerpt:
    "Most redesign traffic losses trace back to a handful of avoidable decisions made before launch day. Here is what to protect, how to map redirects and what to check when the new site goes live.",
  published: "2026-12-31",
  readingMinutes: 10,
  category: "Search",
  intro: [
    "To redesign a website without losing SEO, record what earns traffic today, keep existing URLs wherever you can, redirect every changed URL to its closest equivalent with a permanent redirect, carry over the content that ranks, and test the new site before launch. Then watch Search Console closely for the first few months.",
    "This guide is for owners, marketing leads and product teams planning a new design, a new CMS or a full rebuild. It covers what to put in the brief, what to ask your developers, and how to tell normal movement after launch from a real problem. The Google-specific points come from Google’s own Search documentation, checked in December 2026.",
  ],
  sections: [
    {
      heading: "Why do website redesigns lose search traffic?",
      body: [
        "Redesigns lose traffic when they change things search engines rely on without anyone deciding to: URLs that vanish, copy that gets cut, internal links that disappear from the navigation, or a staging setting that blocks the live site. The visual design itself is rarely the cause.",
        "It helps to separate four kinds of change, because each carries a different risk. A visual refresh keeps the same URLs, content and platform, and is the safest. A content restructure merges, removes or rewrites pages. A platform change moves the site to a new CMS or framework, which often alters URLs and templates. A domain change moves everything to a new address.",
        "Many projects do several at once because it feels efficient. Google’s advice points the other way: change one thing at a time, so moving domain, switching CMS and launching a new layout should be separate steps. Its Change of Address documentation adds that if you combine a site move with a redesign of content and URL structure, you will probably see some traffic loss while pages are reassessed.",
        "You may have good commercial reasons to combine them anyway. If so, do it knowingly, tell stakeholders what to expect, and avoid launching just before your busiest season.",
      ],
    },
    {
      heading: "What should you record before the redesign starts?",
      body: [
        "Record which pages earn search traffic, enquiries and links today, and save a full crawl of the current site. Without that baseline you cannot tell which pages need protecting, and after launch you cannot prove whether anything has gone wrong.",
        "Start with a URL inventory. Combine a crawl of the live site, your XML sitemap, a CMS export, the pages report in Search Console, landing pages from your analytics and the Links report in Search Console. No single source is complete: crawls miss orphaned pages, and sitemaps miss old pages that still attract links. Include PDFs, images and videos that people find through search.",
        "For each URL, note clicks, main queries, conversions and whether other sites link to it. Compare a full year if you can, so that a seasonal page does not look worthless because you checked in the wrong month. Export the data rather than relying on reports staying available.",
        "Then give every page one of four labels: keep, improve, merge or remove. This is the most valuable hour of the project, because it turns a vague worry about SEO into a specific list. Usually a small share of pages carries most of the search value, and those pages deserve individual attention from design, copy and development.",
      ],
    },
    {
      heading: "Should you change your URLs during a redesign?",
      body: [
        "Keep existing URLs unless you have a strong reason to change them. A URL that stays the same needs no redirect and no reassessment as a new address. Tidier-looking paths are not a strong enough reason on their own to touch pages that already rank.",
        "Good reasons do exist: the new platform cannot reproduce the old paths, several thin pages are being merged into one better page, or the current structure is genuinely confusing to people. In those cases, change what you need and leave the rest alone.",
        "Ask this question before choosing a platform, not after. Some systems fix part of the path. Shopify, for example, uses set patterns for products, collections and pages, so a move from another store platform changes most addresses. Our Shopify Plus migration checklist covers that case in detail.",
        "If the design team proposes a new navigation, check it against the inventory. Renaming a menu item does not require renaming the URL behind it, and separating those two decisions removes a surprising amount of risk.",
      ],
    },
    {
      heading: "How do you map redirects for a website redesign?",
      body: [
        "List every old URL that is changing, decide its closest equivalent on the new site, and set up a server-side permanent redirect (301 or 308) from one to the other. Google states that permanent redirects do not cause a loss in PageRank, so a careful map preserves the value of existing links.",
        "Match by intent, not by convenience. An old service page should go to the matching new service page. Google warns against sending many old URLs to one irrelevant destination such as the home page, because it confuses visitors and may be treated as a soft 404. Redirecting several old pages to one new page is fine when that page really does consolidate their content.",
        "If a page has gone and nothing replaces it, let it return a 404 or 410. That is an honest answer, and better than a redirect to something unrelated.",
        "Avoid chains. Googlebot can follow up to 10 hops, but Google advises redirecting straight to the final destination. If your site already has redirects from an earlier redesign, update them to point at the new address rather than stacking another layer on top.",
        "Plan to keep redirects for as long as possible. Google suggests at least one year in general, and keeping them indefinitely is kinder to people with old bookmarks. Put someone in charge of them, because redirects are easily lost when hosting changes. Finally, update your own menus, body links and canonical tags to the new URLs so the site does not depend on redirects to reach its own pages.",
      ],
    },
    {
      heading: "What content and technical elements must carry over?",
      body: [
        "Carry over the parts of each important page that explain why it ranks: the main copy, headings, title tag, meta description, images with alt text, structured data and the internal links pointing to it. If any of these change on a high-value page, it should be a deliberate decision.",
        "Copy is the most common casualty. A new layout arrives with room for two sentences where the old page had a thorough explanation, and the detail that answered people’s questions disappears. Design important templates with real content from day one, not placeholder text, so the conflict surfaces early while it is still cheap to fix.",
        "Internal links are the quiet one. Simplified navigation, a shorter footer or a removed related-articles block can leave good pages with few links pointing at them. Compare internal link counts between the old crawl and the new one for your most important pages.",
        "Check how the new site renders. Google can only discover links that are proper HTML anchor elements with an href attribute, so buttons that navigate through scripts alone are a risk. Google also describes server-side rendering or pre-rendering as a great idea, partly because not all bots can run JavaScript. That matters more now that you also want AI assistants to read your pages; our guide to getting cited by ChatGPT and Perplexity goes further.",
        "Last, make sure analytics, consent settings, conversion events and Search Console verification exist on the new templates. A tracking gap on launch day looks exactly like a traffic loss.",
      ],
    },
    {
      heading: "What should you check on launch day?",
      body: [
        "Check that search engines are allowed in, that redirects work, and that your most important pages load with the right content. Do it in the first hour, from a written list, with one named person who can decide to roll back.",
        "Indexing controls come first. Staging sites are often blocked with robots.txt rules or noindex tags, and those settings can travel to production. Confirm that robots.txt is the live version and that no page you want in search carries a noindex tag or header. Password protection is a cleaner way to keep staging private, because it cannot quietly follow the site into production in the page code.",
        "Next, run the whole list of old URLs through a crawler. Each should return a single permanent redirect to a working page, a normal page if its address has not changed, or a deliberate 404 or 410. Spot checks miss patterns, such as one folder where the rule never applied.",
        "Then check canonical tags point to live URLs rather than the staging domain, confirm the XML sitemap lists only new addresses, and submit it in Search Console. Use the URL Inspection tool on a handful of key pages. Test forms, checkout, phone links and tracking on a real phone.",
        "If you are also changing domain or subdomain, submit a Change of Address request in Search Console once redirects are live. You do not need it for changes to paths within the same domain, for a move from HTTP to HTTPS, or for switching between www and non-www.",
      ],
    },
    {
      heading: "What should you monitor after launch, and when should you worry?",
      body: [
        "Watch indexing, errors and traffic by page for the first few months, comparing against your baseline. Some fluctuation is normal: Google says a small to medium-sized site can take a few weeks for most pages to move, and larger sites take longer. A steep drop on specific pages needs investigating straight away.",
        "In the first week, look at the page indexing report and your server logs or analytics for not-found errors, and add any redirects you missed. Over the following weeks, compare clicks by page and by query with the same period last year as well as the weeks before launch, so that seasonality does not mislead you.",
        "Read the pattern before you react. If the whole site falls at once, suspect indexing controls, tracking or the server. If one section falls, suspect its template or redirect rule. If individual pages fall, compare the old and new versions side by side: missing copy, a changed title or lost internal links are the usual explanations.",
        "Resist rewriting everything in week two. Fix clear faults quickly, then give search engines time to recrawl before you judge the result.",
        "Motion 8 Agency handles design, development and search under one team, so the redirect map and the content plan sit in the same project as the new templates. If you have a redesign coming up, contact us before the sitemap is signed off; that is when protecting your traffic costs the least.",
      ],
    },
  ],
  faqs: [
    {
      question: "How long does SEO take to recover after a website redesign?",
      answer:
        "It depends on how much changed and how large the site is. Google says most pages on a small to medium-sized site can take a few weeks to move when URLs change, with larger sites taking longer. A visual refresh on the same URLs may barely register. If key pages are still well down after a couple of months, look for a specific fault rather than waiting.",
    },
    {
      question: "Can we redesign the site in stages instead of launching all at once?",
      answer:
        "Yes, and for larger sites it often makes problems easier to find. Google recommends moving small and medium sites in one go when URLs are changing, while larger sites can move one section at a time. If you stage it, start with a section that changes rarely and is not your main source of revenue, then apply what you learn to the rest.",
    },
    {
      question: "Who should own SEO during a website redesign project?",
      answer:
        "One named person, involved from the first planning session rather than brought in the week before launch. They do not have to be a full-time specialist, but they need the authority to question a deleted page or a changed URL. Write their sign-off into the project plan at three points: site structure, finished templates and the pre-launch crawl.",
    },
    {
      question: "Should we delete old blog posts when we redesign?",
      answer:
        "Not automatically. Check each post for search clicks, links from other sites and enquiries before deciding. Keep the ones that still earn attention, improve those that are out of date, and merge overlapping posts into one stronger page with redirects. Posts with no traffic, no links and no use to customers can be removed and left to return a 404 or 410.",
    },
    {
      question: "What should we ask a web agency about SEO before signing a redesign contract?",
      answer:
        "Ask who builds the redirect map and whether it is included in the price, which URLs they expect to change and why, how the new site renders content, and what is tested before launch. Ask how long they monitor results afterwards. Also confirm you will hold admin access to the domain, hosting, analytics and Search Console throughout.",
    },
  ],
  related: [
    { name: "SEO & Content Strategy", href: "/digital-marketing/seo-content-strategy" },
    { name: "Shopify Plus migration checklist", href: "/blog/shopify-plus-migration-checklist" },
    { name: "How to get cited by ChatGPT and Perplexity", href: "/blog/get-cited-by-chatgpt-perplexity" },
    { name: "UI/UX Design", href: "/software-development/ui-ux-design" },
  ],
};
