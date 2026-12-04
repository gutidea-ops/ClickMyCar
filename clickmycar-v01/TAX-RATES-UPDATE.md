# Road tax (VED) rates: yearly update routine

All road tax figures live in `public/tax.js`, in `RATE_SETS`. Each set has a `from` date. The app
uses the newest set whose `from` date has been reached (UK time), so a new year's rates can be
added as soon as they're announced and they switch on automatically on 1 April.

Each rate set also holds two rules that can change from year to year:

- `historic`: the historic vehicle tax class (£0). Normally `{ years: 40 }`, a rolling exemption:
  from 1 April, vehicles built before 1 January 40 years earlier qualify (if the build date is unknown,
  first registered before 8 January). If the government changes the age, change `years`. If it
  freezes the rolling date, use `{ fixedCutoff: YYYY }` (built before 1 January YYYY).
- `imports`: imported vehicles are taxed on the date they were **first registered anywhere in the
  world**, not the date they were registered in the UK (`{ useFirstRegistrationAnywhere: true }`).
  Imports use the same rate tables as UK vehicles, and imports with no CO2 figure are taxed by
  engine size (the `engine` rates).

Two checks a year keep all of this right. Both are scheduled tasks.

## 1. After the autumn Budget (mid-December): add next year's rates

New VED rates are announced at the autumn Budget and take effect the following **1 April**.

1. Find the latest Budget's **"Overview of tax legislation and rates (OOTLAR)" – Annex A** on GOV.UK
   (for example `https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances`).
   It lists Vehicle Excise Duty for the current and the next tax year.
2. If `RATE_SETS` already has a set for the coming 1 April, check its numbers against Annex A and stop.
3. Otherwise add a new set at the end of `RATE_SETS`, copying the newest one:
   - `from: 'YYYY-04-01'`, `label: 'YYYY–YY'`, `note` saying it's from HMRC's Budget Annex A and the date you checked, `source` = the Annex A link.
   - Use `ved(rate)` with the **12-month single payment** figure from Annex A. It works out the other
     four payment options the same way DVLA does (monthly Direct Debit +5%, 6 months 55%, 6 months by DD 52.5%).
     Use `ved(rate, false)` where 6-month payments aren't available (bands A–C, motorcycles and
     tricycles up to 150cc).
   - **First-year rates (cars from April 2017):** Annex A gives one column. The "other diesel"
     column (diesels that don't meet RDE2) is the **next band up**; for the top band it's the same figure.
   - **Expensive car supplement:** `expensive: ved(standard + supplement)`. Check the list-price
     thresholds (currently £40,000, or £50,000 for zero-emission cars).
   - **Private HGV / motorhomes over 3,500kg** (`motorhomeHeavy`) isn't in Annex A. It has
     matched the trade licence rate; check GOV.UK in April.
   - Look for **rule changes**, not just new prices: new bands, new thresholds, new vehicle types,
     or Electric Vehicle Excise Duty (pay-per-mile for electric and plug-in hybrid cars, from 1 April 2028).
     A rule change needs code changes in `baseTax()`, not just numbers.
   - **Historic vehicles:** check the Budget documents and https://www.gov.uk/historic-vehicles for
     any change to the 40-year rolling exemption (age, freeze, abolition, new conditions). Set the new
     set's `historic` rule accordingly; if nothing changed, copy `{ years: 40 }`.
   - **Imports:** check for any change to how imported vehicles are taxed (which registration date
     counts, rules for vehicles with no CO2 figure). If nothing changed, copy the `imports` rule.
4. Test before and after the switch date by opening the app with `?reg=DEMO` and
   `?reg=DEMO&taxdate=YYYY-04-01`. Also run `roadTax()` with test vehicles: a car built in the
   year that becomes historic that April (should go to £0 on 1 April), an imported car (first
   registered abroad years before its UK date), and an import with no CO2 figure.
5. In `public/sw.js`, bump the cache name. Commit and push to `main`; Render deploys automatically.

## 2. Early April: confirm the new rates are live

1. Open https://www.gov.uk/vehicle-tax-rate-tables (DVLA updates it around 1 April).
2. Compare **every** table with the set now in force in `public/tax.js`, including the 6-month and
   Direct Debit figures and the private HGV rate. Fix any differences and update the set's `note`
   to say it was checked against the GOV.UK tables.
3. Check https://www.gov.uk/historic-vehicles shows the build date this set's `historic` rule gives
   (for `{ years: 40 }` in April 2027: built before 1 January 1987, or first registered before 8 January 1987).
   Check GOV.UK's guidance for imported vehicles hasn't changed which registration date sets the tax.
4. Check the live site: https://clickmycar-4.onrender.com/?reg=DEMO should show the new standard rate.
5. Make sure a set exists for the year that has just started. If it doesn't, the December step was
   missed: add it now from the GOV.UK tables.
