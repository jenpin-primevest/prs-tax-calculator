# Tax relief mapping: LHDN YA 2025 (CSV) → calculator

Source: `src/prs-tax-calculator/rules/ya2025/source/lhdn-tax-relief-ya2025.csv` (extracted word for word from the LHDN Tax Relief page).
Checked against the calculator's code and text, not by eye.

## 1. Every CSV row → where it is in the calculator

| CSV No. | Relief (CSV, English) | CSV limit | Calculator group | How it is claimed | Calculator limit | Limit match | English wording | BM wording |
|---|---|---|---|---|---|---|---|---|
| 1 | Individual and dependent relatives | 9,000 | Individual | Given automatically | 9,000 | ✓ | ✓ word for word | ✓ word for word |
| 2 | Expenses for parents and grandparents: | 8,000 (Restricted) | Medical | 2 amount boxes (one per item)<br><small>row total up to 8,000; item 1 up to 8,000, item 2 up to 1,000</small> | 8,000 | ✓ | ✓ word for word | ✓ word for word |
| 3 | Purchase of basic supporting equipment for disabled self, spouse, child or parent | 6,000 (Restricted) | Medical | Amount box | 6,000 | ✓ | ✓ word for word | ✓ word for word |
| 4 | Disabled individual | 7,000 | Individual | Tick box | 7,000 | ✓ | ✓ word for word | ✓ word for word |
| 5 | Education fees (Self): | 7,000 (Restricted) | Individual | 3 amount boxes (one per item)<br><small>row total up to 7,000; item 1 up to 7,000, item 2 up to 7,000, item 3 up to 2,000</small> | 7,000 | ✓ | ✓ word for word | ✓ word for word |
| 6 | Medical expenses on: | 10,000 (Restricted) | Medical | 4 amount boxes (one per item)<br><small>row total up to 10,000; item 1 up to 10,000, item 2 up to 10,000, item 3 up to 1,000, item 4 up to 1,000; rows 6–8 share 10,000</small> | 10,000 | ✓ | ✓ word for word | ✓ word for word |
| 7 | Expenses (Restricted to RM1,000) on: | 10,000 (Restricted) | Medical | Amount box<br><small>this row up to 1,000; rows 6–8 share 10,000</small> | 10,000 | ✓ | ✓ word for word | ✓ word for word |
| 8 | Expenses (Restricted to RM6,000) for child aged 18 and below: | 10,000 (Restricted) | Medical | Amount box<br><small>this row up to 6,000; rows 6–8 share 10,000</small> | 10,000 | ✓ | ✓ word for word | ✓ word for word |
| 9 | Lifestyle | 2,500 (Restricted) | Lifestyle | Amount box | 2,500 | ✓ | ✓ word for word | ✓ word for word |
| 10 | Lifestyle | 1,000 (Restricted) | Lifestyle | Amount box | 1,000 | ✓ | ✓ word for word | ✓ word for word |
| 11 | Purchase of breastfeeding equipment for own use for a child aged 2 years and below (Deduction allowed once in every TWO (2) years of assessment | 1,000 (Restricted) | Lifestyle | Amount box | 1,000 | ✓ | ✓ word for word | ✓ word for word |
| 12 | Child care fees to a registered child care centre / kindergarten for a child aged 6 years and below | 3,000 (Restricted) | Family | Amount box | 3,000 | ✓ | ✓ word for word | ✓ word for word |
| 13 | Net deposit in Skim Simpanan Pendidikan Nasional (SSPN) | 8,000 (Restricted) | Family | Amount box | 8,000 | ✓ | ✓ word for word | ✓ word for word |
| 14 | Husband / wife / payment of alimony to former wife | 4,000 (Restricted) | Family | Amount box | 4,000 | ✓ | ✓ word for word | ✓ word for word |
| 15 | Disabled husband / wife | 6,000 | Family | Tick box | 6,000 | ✓ | ✓ word for word | ✓ word for word |
| 16a | Each unmarried child and under the age of 18 years old | 2,000 | Family | Count of children (+/−)<br><small>2,000 per child</small> | 2,000 | ✓ | ✓ word for word | ✓ word for word |
| 16b | Each unmarried child of 18 years and above who is receiving full-time education ("A-Level", certificate, matriculation or preparatory courses). | 2,000 | Family | Count of children (+/−)<br><small>2,000 per child</small> | 2,000 | ✓ | ✓ word for word | ✓ word for word |
| 16b (cont.) | Each unmarried child of 18 years and above that: | 8,000 | Family | Count of children (+/−)<br><small>8,000 per child</small> | 8,000 | ✓ | ✓ word for word | ✓ word for word |
| 16c | Disabled child | 8,000 | Family | Count of children (+/−)<br><small>8,000 per child</small> | 8,000 | ✓ | ✓ word for word | ✓ word for word |
| 16c (cont.) | Additional exemption of RM8,000 disable child age 18 years old and above, not married and pursuing diplomas or above qualification in Malaysia @ bachelor degree or above outside Malaysia in program and in Higher Education Institute that is accredited by related Government authorities | 8,000 | Family | Count of children (+/−)<br><small>8,000 per child</small> | 8,000 | ✓ | ✓ word for word | ✓ word for word |
| 17 | Life insurance and EPF | 7,000 (Restricted) | EPF, PRS & insurance | Two amount boxes<br><small>EPF box up to 4,000; life insurance box up to 3,000</small> | 7,000 | ✓ | ✓ word for word | ✓ word for word |
| 18 | Deferred Annuity and Private Retirement Scheme (PRS) | 3,000 (Restricted) | EPF, PRS & insurance | Amount box (pre-filled 3,000) | 3,000 | ✓ | ✓ word for word | ✓ word for word |
| 19 | Insurance premium for education or medical benefit | 4,000 (Restricted) | EPF, PRS & insurance | Amount box | 4,000 | ✓ | ✓ word for word | ✓ word for word |
| 20 | Contribution to the Social Security Organization (SOCSO) | 350 (Restricted) | EPF, PRS & insurance | Amount box<br><small>has auto-fill button</small> | 350 | ✓ | ✓ word for word | ✓ word for word |
| 21 | Expenses on charging facilities for Electric Vehicle and domestic food waste composting machine (Not for business use) | 2,500 (Restricted) | Home | Amount box | 2,500 | ✓ | ✓ word for word | ✓ word for word |
| 22 | Payment of housing loan interest for first home ownership | 7,000<br>or<br>5,000 | Home | Choose price band + amount box<br><small>up to 7,000 or 5,000 by band</small> | 7,000 or 5,000 | ✓ | ✓ word for word | ✓ word for word |

**Result:** 26 CSV rows, 26 fully covered (limit + English + BM wording), 0 with a problem.
Calculator relief fields not linked to any CSV row: none.

## 2. In the calculator but NOT in the CSV

Found by reading every piece of visible text in the calculator's tax relief section (English and BM) and every rule in the code, and comparing with the CSV.

### 2a. Text on screen

| # | Where | English | BM |
|---|---|---|---|
| 1 | Relief switch | Add my tax reliefs | Masukkan pelepasan cukai saya |
| 2 | Relief switch | EPF, insurance, children and more, for a more accurate result. | KWSP, insurans, anak dan lain-lain, untuk keputusan yang lebih tepat. |
| 3 | Summary boxes | Annual Total Income · Tax reliefs · Chargeable income | Jumlah Pendapatan Tahunan · Pelepasan cukai · Pendapatan bercukai |
| 4 | Note under summary | Based on LHDN YA 2025 relief limits. PRS is set to the RM3,000 maximum by default. | Berdasarkan had pelepasan LHDN TT 2025. PRS ditetapkan pada had maksimum RM3,000 secara lalai. |
| 5 | Link under note | View LHDN tax relief list | Lihat senarai pelepasan cukai LHDN |
| 6 | Group names | Individual · Medical · Lifestyle · Family · EPF, PRS & insurance · Home | Individu · Perubatan · Gaya hidup · Keluarga · KWSP, PRS & insurans · Kediaman |
| 7 | Group status | Applies to everyone · None added · {n} added | Untuk semua · Belum dimasukkan · {n} dimasukkan |
| 8 | Limit tag on each box / option | up to RM{amount} | maks RM{amount} |
| 9 | Limit tag on row 1 | Automatic | Automatik |
| 10 | Child section heading | Child | Anak |
| 11 | Under each child row | RM{amount} each | RM{amount} seorang |
| 12 | Auto-fill button (row 17 EPF) | Use 11% of my income | Guna 11% pendapatan saya |
| 13 | Auto-fill button (row 20 SOCSO) | Work it out for me | Kira untuk saya |
| 14 | Reset button | Clear all | Kosongkan semua |
| 15 | Numbers and controls | RM prefix, 0 placeholder, − / + counters, calculated RM totals | same |

Note: "Lifestyle" / "Gaya hidup" is both a group name and LHDN's own title for rows 9 and 10.

### 2b. Rules in the calculator that the CSV does not state

| # | Rule | Where it comes from | Conflicts with the link? | Decision |
|---|---|---|---|---|
| 1 | Rows 6, 7 and 8 share one 10,000 limit in total | The link: each of rows 6–8 shows "10,000 (Restricted)" while their own text caps rows 7 and 8 at 1,000 and 6,000, so the 10,000 can only be a shared total | No | Keep |
| 2 | Row 18 (PRS) is pre-filled with 3,000 | Your copy ("PRS is set to the RM3,000 maximum by default") | No | Keep (UX) |
| 3 | Auto-fill: EPF = 11% of income (max 4,000); SOCSO ≈ 0.7% of wages up to RM6,000 a month (max 350) | Calculator design | No (stays within the link's limits) | Keep (UX) |
| 4 | Child counters go from 0 to 20 per row | Calculator design | No | Keep (UI) |
| 5 | RM400 spouse rebate only when row 14 is the full 4,000 | LHDN Excel calculator (cell D2) | No — the link has no rebate rules | Keep |
| 6 | Tax rates and the RM400 individual rebate (chargeable income up to 35,000) | LHDN Excel calculator | No — the link has no tax rates or rebates | Keep |

Excel items that did conflict with the link were removed earlier: disabled child 6,000 / 14,000 (link: 8,000 + 8,000), grandparents under medical expenses (link: row 2), approved donations (not on the link), the 50% child claim column (not on the link), and the medical rows as one box (link: rows 6–8 with their own limits).
