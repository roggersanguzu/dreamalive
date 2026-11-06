# Catalogue provenance and imagery

Snapshot date: 6 November 2026. Application dates are not inferred from the design brief. Programmes not individually confirmed to have a dated open window are shown with a `Check dates` status. The catalogue is a discovery aid rather than a guarantee of an award or admission.

## 371 Cambridge records

Source: https://www.student-funding.cam.ac.uk/

The names, providers, fund URLs, displayed award values and displayed timelines in `src/data/cambridge-awards.json` were collected from the official site's public list using its ordinary 50-item pagination. There are 371 distinct fund URLs, with no generated variants or duplicate IDs. Descriptive and eligibility text in the platform is original guidance; applicants are referred to the specific official fund record for the full criteria. The pool includes funding restricted by course, college, nationality, residency or current-student status; it should not be represented as 371 awards available to every visitor. Names that identify PhD/doctoral or master's awards inform study-level filters; less specific titles remain `Postgraduate`.

## 50 global programme references

Stored in `src/data/flagship-scholarships.ts`. The source check artifact records HTTP status and redirects, not full eligibility verification. Some providers block automated requests. No record is declared open simply because its page responds.

Key status sources:

- Mandela Rhodes: https://www.mandelarhodes.org/scholarship/apply/ - the 2027 intake is closed; the provider lists 9 March-14 April 2027 for the Class of 2028 application window.
- Rhodes: https://www.rhodeshouse.ox.ac.uk/scholarships/applications/ - applications are currently closed, with reopening in 2027 for 2028 entry.
- Edinburgh Mastercard: https://edinburgh-global.ed.ac.uk/mastercard-foundation-scholars-program/apply-for-a-scholarship/application-timelines - main application deadline 19 November 2026, 17:00 UK time. Mandatory sessions and earlier eligibility stages apply; the listing explicitly includes that qualification.
- Chevening: https://www.chevening.org/scholarships/application-timeline/ - the 2027/28 cycle closes in October 2026; the displayed record is closed.
- Erasmus Mundus: https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en - individual consortium dates and funding vary. The directory cautions that not all listed programmes currently have scholarships.
- Mastercard Foundation: https://mastercardfdn.org/en/what-we-do/our-programs/mastercard-foundation-scholars-program/ - applications are institution-specific; no universal open window is asserted.
- Nuffic: https://www.nuffic.nl/en/international/international-programmes - Orange Tulip is retained as a historical programme reference, not an advertised active call.

Additional references link directly to the official foundation, government, university or national education service. Funding labels should always be read alongside provider terms and exclusions. Review and refresh records each application cycle; there is no automatic source synchronization.

## Photography

Context photographs were downloaded from Unsplash and are served locally from `public/images/opportunities`. They illustrate education and student life; they do not identify scholarship recipients, prove a partnership, or imply provider endorsement. Programme names in the recognition strip are discovery references, not claims of affiliation.

- Graduates on campus, Olu Famule: https://unsplash.com/photos/people-in-academic-dress-standing-near-green-trees-during-daytime-Up7a7Lr59Mw - image https://images.unsplash.com/photo-1622604662729-7d3517729f66
- Graduation celebration: https://images.unsplash.com/photo-1541339907198-e08756dedf3f
- Library: https://images.unsplash.com/photo-1507842217343-583bb7270b66
- Students collaborating: https://images.unsplash.com/photo-1523240795612-9a054b0db644

The official logo is the owner-supplied `public/image.png`, used with its aspect ratio preserved in the header, footer and loading spinner.
