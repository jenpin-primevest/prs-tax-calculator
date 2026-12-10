# Tax Relief — Year of Assessment 2026 (PROVISIONAL)

**Not an LHDN extract.** LHDN had not published its YA 2026 relief table when this was written.
`relief-ya2026.csv` is the LHDN YA 2025 table (`../../ya2025/source/`) with the Budget 2026 changes
reported by CIMB applied:
https://www.cimb.com.my/en/personal/life-goals/money-basics/malaysia-personal-tax-relief-ya2026-what-you-can-still-tick-off-before-year-end.html

English for the changed lines is based on CIMB's summary. The BM text for those lines is our own translation.
When LHDN publishes the YA 2026 table, replace the CSV with a word-for-word extract (same columns)
and update `../text.*.js` and `../reliefs.js` until `npm test` passes.

| Row | Change vs YA 2025 |
|---|---|
| 6 (3) | Vaccination: any vaccine registered with NPRA |
| 8 | Learning disability (child ≤ 18): RM6,000 → RM10,000 (still within the RM10,000 shared by rows 6–8) |
| 12 | Child care: also JKM-registered daily care / after-school transit centres, child ≤ 12; one parent only |
| 13 | SSPN note: year 2025 → 2026 |
| 17 (2) | Life insurance / family takaful: also covers child |
| 21 | Adds household food waste grinder and home CCTV (claimable once, YA 2026–2027) |
| 23 | **New:** entrance fees to tourist attractions, arts and cultural programmes, RM1,000, YA 2026 only |

To confirm against LHDN / Finance Act 2025:
- Row 8: whether the RM10,000 still counts toward the RM10,000 shared by rows 6–8.
- Row 23: whether it is a separate RM1,000 relief (as CIMB lists it) or part of the lifestyle relief.

## Portal wording (Dec 2026 review)

The labels shown in the portal (`../text.*.js`) were then edited to plain language from the reviewer's
comments, so they are **not** the wording in this CSV. This CSV stays the source for limits and claim types.
Changes: "(Restricted to RM…)" removed from labels (the "up to RM…" tag shows it); row 17 heading removed;
shorter lifestyle, sports, child care, child-in-higher-education and EV notes; "(self / spouse / children)"
added to row 19.
