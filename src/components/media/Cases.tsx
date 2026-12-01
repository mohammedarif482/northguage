import { SHOW_SAMPLES } from "@/lib/content";
import { R, SectionHead } from "../ui";

/* ---------------- The report behind every case ---------------- */

const report: { line: string; means: React.ReactNode; india: string; global: string }[] = [
  { line: "Ad spend", means: "All channels, from the invoices", india: "₹10,00,000", global: "$100,000" },
  { line: "Blended revenue", means: "All website revenue, from Shopify, not from the ad platforms", india: "₹31,00,000", global: "$310,000" },
  {
    line: "Kept-order revenue",
    means: (
      <>
        Blended revenue minus returns
        <span className="r-inr"> and RTO</span>
      </>
    ),
    india: "₹27,00,000",
    global: "$270,000",
  },
  { line: "Contribution margin", means: "Kept revenue minus product, shipping, payment fees and ad spend", india: "₹4,20,000", global: "$42,000" },
  { line: "New customers", means: "First-time buyers this month", india: "1,150", global: "3,570" },
  { line: "Cost per new customer", means: "Ad spend divided by new customers", india: "₹870", global: "$28" },
  { line: "Attribution window", means: "Stated every month, so nothing moves quietly", india: "7-day click, 1-day view", global: "7-day click, 1-day view" },
];

export function ReportTable() {
  return (
    <section id="report" data-marker className="relative bg-ng-cream text-ng-charcoal py-24 sm:py-32 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow={SHOW_SAMPLES ? "The report behind every case" : "The monthly report"}
          title={
            <>
              One page. The numbers that pay bills.
            </>
          }
          body={`This is the monthly report every client gets${SHOW_SAMPLES ? ", and the format behind every case above" : ""}. Numbers below are illustrative.`}
          className="mb-12"
        />
        <div className="rounded-card bg-ng-offwhite text-ng-charcoal p-5 sm:p-8 shadow-raised">
          <div className="flex items-center justify-between pb-4 hairline-b">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-ng-charcoal/65">Monthly P&amp;L report · Sample month</span>
            <span className="ng-sticker bg-ng-cream text-ng-charcoal text-xs">Illustrative</span>
          </div>
          <table className="w-full text-sm sm:text-base">
            <tbody className="divide-y divide-ng-charcoal/10">
              {report.map((r) => (
                <tr key={r.line} className={r.line === "Contribution margin" ? "bg-ng-orange/8" : ""}>
                  <th scope="row" className="py-4 pr-4 text-left font-extrabold align-top w-[34%]">
                    {r.line}
                  </th>
                  <td className="py-4 pr-4 text-ng-charcoal/70 align-top hidden sm:table-cell">{r.means}</td>
                  <td
                    className={`py-4 text-right align-top font-display font-extrabold tabular-nums whitespace-nowrap ${
                      r.line === "Contribution margin" ? "text-ng-orange text-xl sm:text-2xl" : "text-lg sm:text-xl"
                    }`}
                  >
                    <R india={r.india} global={r.global} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
