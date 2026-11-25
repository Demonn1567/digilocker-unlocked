# Sources

Every external fact used in the report, deck, landing page or prototype copy must appear here with an access date and a grade. A fact that is not in this file must not be published.

**Grades:** **P** = primary official text read by us · **S** = secondary (news / agency copy of an official statement) · **U** = unverified, do not publish until upgraded.

| ID | Fact as we may state it | Grade | Source | Accessed |
|---|---|---|---|---|
| S1 | DigiLocker has "more than 72.43 crore registered users" and about 72.86 crore document-access transactions in the last three years (Minister of Electronics & IT, reply in Rajya Sabha). | S | IANS copy in Free Press Journal, "DigiLocker Crosses 72.43 Crore Users…", updated 12 Aug 2026 — https://www.freepressjournal.in/business/digilocker-crosses-7243-crore-users-umang-records-1166-crore-registrations-govt-informs-rajya-sabha | 25 Nov 2026 |
| S2 | As on 31 July 2026, "5,437 document types/services (Central Government: 661; State Government: 4,776) are available on DigiLocker platform". | S | Same as S1 | 25 Nov 2026 |
| S3 | DigiLocker home page shows "70+ Crore Registered Users" and "900+ Crore Issued Documents" (page footer: last updated 23 Nov 2026). | P | https://www.digilocker.gov.in/ | 25 Nov 2026 |
| S4 | Rule 9A (inserted 8 Feb 2017, G.S.R. 111(E)): "Issuers may start issuing and Requesters may start accepting digitally (or electronically) signed certificates or documents shared from subscribers' Digital Locker accounts at par with the physical documents…". Sub-rule (2): a document issued/pushed by an issuer and "accessed or accepted by a requester through the URI" is deemed shared by the issuer directly in electronic form. Principal rules: G.S.R. 711(E), 21 July 2016. | P | Gazette notification reproduced in NeGD letter No. NeGD/P&CEO/01/2018 dated 22 Jan 2018 — https://cdn.digilocker.gov.in/assets/img/circulars/Letter-to-All-State-Governments-UTs.pdf | 25 Nov 2026 |
| S5 | DigiLocker platform launched 1 July 2015 by the Prime Minister; built by MeitY through NeGD (now part of Digital India Corporation). | P | Same letter as S4 | 25 Nov 2026 |
| S6 | DPDP Rules, 2025 notified on 14 Nov 2025; 18-month phased compliance; every Data Fiduciary must issue a separate, clear consent notice explaining the specific purpose; a Consent Manager is "an entity that provides a single, transparent and interoperable platform through which a Data Principal may give, manage, review or withdraw consent". | P | PIB backgrounder "DPDP Rules, 2025 Notified", 17 Nov 2025 — https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf | 25 Nov 2026 |
| S7 | UIDAI: a masked Aadhaar replaces the first 8 digits with "xxxx-xxxx"; only the last 4 digits are visible. | S | UIDAI FAQ "What is Masked Aadhaar?" (URL returned connection reset to our fetcher; wording seen in search snippet only) — https://www.uidai.gov.in/283-faqs/aadhaar-online-services/e-aadhaar/1887-what-is-masked-aadhaar.html | 25 Nov 2026 |
| S8 | DigiLocker's partner API uses OAuth 2.0 authorisation and supports PKCE for mobile clients; issued documents are addressed by a URI (format IssuerId-DocType-DocId in the repository spec); issuers expose Pull URI / Pull Doc APIs. | S | Search-index text of the official PDFs (direct fetch returned 403): Authorized Partner API Spec v1.11 — https://img1.digitallocker.gov.in/assets/img/Digital%20Locker%20Authorized%20Partner%20API%20Specification%20v1.11.pdf ; API Setu issuer workflow — https://cdn.apisetu.gov.in/portal/assets/workflow_issuer.pdf | 25 Nov 2026 |
| S9 | APAAR is a 12-digit student ID ("One Nation, One Student ID") linked to the Academic Bank of Credits; after generation it is pushed to the student's DigiLocker as an issued document. | S | PIB factsheet 4 Jul 2026 (direct fetch 403) — https://pib.gov.in/FactsheetDetails.aspx?Id=150693 ; APAAR portal — https://apaar.education.gov.in/ | 25 Nov 2026 |
| S10 | Average SUS score is 68 (≈50th percentile). | S | Sauro, J. "Measuring Usability with the System Usability Scale (SUS)", MeasuringU, 2011 — https://measuringu.com/sus/ | to verify |
| S11 | Testing with 5 users uncovers most usability problems in a round. | S | Nielsen, J. "Why You Only Need to Test with 5 Users", NN/g, 2000 — https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ (cited by the course brief) | to verify |
| S12 | Nielsen's 10 usability heuristics; severity scale 0–4. | S | NN/g — https://www.nngroup.com/articles/ten-usability-heuristics/ ; https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/ | to verify |
| S13 | Single Ease Question (SEQ), 7-point. | S | Sauro, J. MeasuringU — https://measuringu.com/seq10/ | to verify |

## Rules of use

- Prefer the primary figure (S3, "70+ crore") on public-facing material, and quote S1/S2 with "MeitY reply in Rajya Sabha, Aug 2026 (as reported by IANS)".
- **Team task (DATA_NEEDED D-SRC-1):** find the PIB release or sansad.in answer for the Aug 2026 Rajya Sabha reply and upgrade S1/S2 to P.
- Never say "Aadhaar masking is mandatory for X" — we only cite what masking *is* (S7).
- Statements about the current app's behaviour are not sources; they come from our own audit screenshots (`research/current-app/`).
