# Dream Alive

Dream Alive is a Next.js opportunity platform with a corporate navy, sapphire and gold visual system, the official `/public/image.png` logo, a responsive multi-tier navigation, three-slide hero carousel, compact and horizontal opportunity cards, grid/list views, pagination, saved shortlists, FAQs, contact drawer and light/dark/system themes. Reading controls offer larger text, high contrast and reduced motion. Native dialogs provide modal keyboard focus and Escape handling. Desktop dropdowns open on hover and support keyboard controls. Scroll reveals and click/hover transitions respect reduced motion preferences. These features support accessibility; this is not a formal WCAG AAA certification.

## Development and verification

Run `npm run dev`, `npm run build` and `npm run test:e2e`. The browser suite checks the public catalogue, filtering, pagination, local persistence, carousel controls, keyboard FAQ and mobile navigation, contact error feedback and detail pages. Contact requests are mocked in the browser feedback test; it does not assert real message delivery. `node --test tests/catalogue.test.cjs tests/catalogue-storage.test.cjs tests/site-url.test.mjs` validates catalogue identity, application status, safe inputs, override persistence, unpublishing/deletion, authorization and deployment URL configuration. Storage tests use a memory-backed database substitute and do not modify MongoDB.

The build, TypeScript checks, nine browser tests and fourteen catalogue/storage/configuration tests pass. Authenticated browser checks cover the sidebar, post search, appearance, system theme, mobile navigation and editor interactions. Browser publishing/deletion requests are intercepted so the checks do not insert records into MongoDB. The storage tests exercise mutation routes against a database substitute. Real administrator sign-in and workspace loading were also verified.

## Identity, publishing and enquiries

The main account continues to use `ADMIN_EMAIL` and `ADMIN_PASSWORD`. `AUTH_SECRET` must have at least 32 characters. `MONGODB_URI` is required for authentication, editing and enquiries. `MONGODB_DB` selects the database; the default is `dream_alive`. Existing installations can retain their configured database through `MONGODB_DB`. Credentials remain server-side. Never commit environment files.

Run `npm run db:bootstrap` to initialize indexes and synchronize the main administrator. It preserves existing data and does not insert fabricated listings. Open `/admin/login` to sign in. The main administrator manages account managers, platform settings and the support inbox. Managers can create, edit, publish, unpublish and delete opportunities. Disabling a manager blocks their access on the next request. Passwords use salted scrypt hashes; sessions expire after eight hours.

The studio has a responsive left sidebar, overview metrics, paginated post tables, post search, category/visibility filters and a dedicated editor. Appearance settings support light, dark and device/system themes across the public platform, login and workspace. Posts support an official application link, optional image upload or URL, study levels, funding, application status, deadline and detailed timeline notes. Date-only deadlines are interpreted through the end of that day in UTC; exact provider cutoffs belong in timeline notes. Public application status is separate from draft/published visibility. Records without a confirmed window are labelled `Check dates` rather than automatically called open. Closed records remain useful for research and future-cycle preparation.

Cloudinary uploads use `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`. Local catalogue images and external image URLs are also supported. Contact submissions are saved in MongoDB and displayed in the main administrator's support inbox; no email notification or automatic email reply is implied. The interface reports database failures without a false success message.

## Catalogue and availability

The packaged catalogue contains **421 distinct source-linked records**: 371 funding records retrieved through the University of Cambridge's official postgraduate funding directory and 50 global programme references. It includes Mandela Rhodes, Rhodes, Mastercard Foundation, Chevening, Erasmus Mundus and many other programmes. It contains no generated, fictional scholarship names or fabricated deadlines. Full details, award availability and eligibility must always be checked with each official provider.

See [catalogue provenance](catalogue-provenance.md) and [source reachability checks](scholarship-source-checks.json). Reachability does not establish that a programme is open. The directory snapshot is 6 November 2026. Publication and application statuses are independent. Dated application windows expire automatically; undated records retain their documented status until an editor updates them.

The source catalogue is deployed with the application and does not require MongoDB to browse. Database records override catalogue defaults, including drafts and deletion markers. While MongoDB is healthy, unpublishing/deleting an imported entry suppresses its default entry. If the database cannot respond quickly, the public homepage and imported detail pages show the packaged reference snapshot, which may not include recent editorial changes. Live posts and changes need the database to be reachable. This fallback is labelled on the public page when the connection wait exceeds the quick-render limit.

Visitor bookmarks and reading preferences stay in local storage on the same browser; no third account role is introduced. Public social icons intentionally have no links, as requested. Saved social settings are retained for future use but are not attached to those public placeholders.

Contact details are `ndreamalive@gmail.com`, `+211 926 000 165` and `+256 777 500 775`. Set `NEXT_PUBLIC_SITE_URL` to the final public domain before deployment so canonical links, sharing and the sitemap use the right address. This work updates the local checkout; it does not publish a deployment.

## Repository hygiene

Unused pages, routes, assets, styles and tests from the previous site have been removed, including the CV and personal photo collections. Public content uses Dream Alive branding. Environment files, build caches and browser artifacts are excluded from Git. The development indicator is disabled. Browser-delivered HTML and JavaScript remain inspectable, as they are for any web application. No authoring-service branding or promotional metadata is included.
