// Product illustrations, built in HTML so they stay sharp and are easy to edit.
// All names and amounts are examples, and the figures add up.
import type { ReactNode } from "react";
import type { Visual } from "@/content/products";

/* ---------- shared pieces ---------- */

function Window({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`overflow-hidden rounded-xl bg-white text-ink shadow-[0_0_0_1px_rgba(14,21,18,0.08),0_2px_4px_rgba(14,21,18,0.04),0_24px_48px_-16px_rgba(14,21,18,0.16)] ${className}`}
    >
      <div aria-hidden="true" className="text-[0.8125rem] leading-snug">
        {children}
      </div>
    </div>
  );
}

type Pay = "paid" | "part" | "overdue";
const pill: Record<Pay, [string, string]> = {
  paid: ["Paid", "bg-emerald-50 text-emerald-700 ring-emerald-600/15"],
  part: ["Part paid", "bg-amber-50 text-amber-800 ring-amber-600/20"],
  overdue: ["Overdue", "bg-red-50 text-red-700 ring-red-600/15"],
};

function Pill({ s }: { s: Pay }) {
  return (
    <span className={`inline-flex rounded-md px-1.5 py-0.5 text-[0.72rem] font-medium whitespace-nowrap ring-1 ring-inset ${pill[s][1]}`}>
      {pill[s][0]}
    </span>
  );
}

function CheckGlyph({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className}>
      <path d="m2.5 6.3 2.3 2.2 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const tenants: { unit: string; name: string; rent: string; balance: string; s: Pay; last: string }[] = [
  { unit: "A1", name: "Sarah Nakato", rent: "450,000", balance: "0", s: "paid", last: "Receipt sent, 1 Dec" },
  { unit: "A2", name: "Joseph Okello", rent: "450,000", balance: "250,000", s: "part", last: "Reminder sent, 28 Nov" },
  { unit: "A3", name: "Grace Atim", rent: "600,000", balance: "0", s: "paid", last: "Receipt sent, 30 Nov" },
  { unit: "B1", name: "Brian Ssemanda", rent: "380,000", balance: "380,000", s: "overdue", last: "Reminder sent, 28 Nov" },
  { unit: "B2", name: "Aisha Namutebi", rent: "380,000", balance: "160,000", s: "part", last: "Receipt sent, 25 Nov" },
];

/* ---------- hero: the portfolio dashboard ---------- */

export function DashboardMock() {
  const nav = ["Overview", "Tenants", "Payments", "Utilities", "Repairs", "Reports"];
  const props = ["Kololo Heights", "Ntinda Court", "Bukoto Flats"];
  const stats = [
    { k: "Collected", v: "UGX 4,830,000", sub: "86% of UGX 5,620,000", bar: true },
    { k: "Outstanding", v: "UGX 790,000", sub: "3 tenants" },
    { k: "Water billed", v: "UGX 184,500", sub: "4 units, sent 30 Nov" },
    { k: "Occupancy", v: "11 of 12", sub: "1 unit vacant" },
  ];
  return (
    <Window label="Example HomeLink dashboard for a building, showing rent collected in November, amounts outstanding, water billed, occupancy and each tenant's balance">
      <div className="grid grid-cols-[13rem_1fr] max-md:grid-cols-1">
        <aside className="border-r border-line bg-[#fafbfa] p-3 max-md:hidden">
          <div className="flex items-center gap-2 rounded-md px-2 py-1.5">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-ink text-[0.65rem] font-semibold text-white">MN</span>
            <span className="font-medium">Mrs. Nalwoga</span>
          </div>
          <ul className="mt-3 space-y-px">
            {nav.map((n, i) => (
              <li key={n} className={`rounded-md px-2 py-1.5 ${i === 0 ? "bg-white font-medium shadow-[0_0_0_1px_rgba(14,21,18,0.07)]" : "text-ink-2"}`}>
                {n}
              </li>
            ))}
          </ul>
          <p className="mt-5 px-2 text-[0.72rem] text-faint">Properties</p>
          <ul className="mt-1 space-y-px">
            {props.map((p, i) => (
              <li key={p} className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${i === 0 ? "font-medium" : "text-ink-2"}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-brand" : "bg-line-strong"}`} />
                {p}
              </li>
            ))}
          </ul>
        </aside>

        <div className="min-w-0">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
            <p className="text-ink-2">
              Kololo Heights <span className="text-faint">/</span> <span className="font-medium text-ink">Overview</span>
            </p>
            <div className="flex items-center gap-2">
              <span className="rounded-md px-2.5 py-1 text-muted ring-1 ring-line max-sm:hidden">Search tenants and units</span>
              <span className="rounded-md bg-ink px-2.5 py-1 font-medium text-white">Record payment</span>
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-[1.05rem] font-semibold tracking-[-0.01em]">November 2026</p>
              <div className="flex rounded-md p-0.5 text-[0.75rem] ring-1 ring-line">
                <span className="rounded bg-surface px-2 py-0.5 font-medium">This month</span>
                <span className="px-2 py-0.5 text-muted">Last month</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3 max-lg:grid-cols-2">
              {stats.map((s) => (
                <div key={s.k} className="rounded-lg p-3 ring-1 ring-line">
                  <p className="text-[0.75rem] text-muted">{s.k}</p>
                  <p className="mt-1 text-[1.05rem] font-semibold tracking-[-0.01em]">{s.v}</p>
                  {s.bar ? (
                    <div className="mt-2 h-1 rounded-full bg-surface">
                      <div className="h-full w-[86%] rounded-full bg-brand" />
                    </div>
                  ) : null}
                  <p className={`text-[0.72rem] text-muted ${s.bar ? "mt-1.5" : "mt-1"}`}>{s.sub}</p>
                </div>
              ))}
            </div>

            <table className="mt-5 w-full text-left">
              <thead>
                <tr className="text-[0.72rem] text-muted">
                  <th className="pb-2 font-normal">Unit</th>
                  <th className="pb-2 font-normal">Tenant</th>
                  <th className="pb-2 text-right font-normal max-sm:hidden">Rent</th>
                  <th className="pb-2 text-right font-normal">Balance</th>
                  <th className="pb-2 pl-4 font-normal">Status</th>
                  <th className="pb-2 font-normal max-lg:hidden">Last message</th>
                </tr>
              </thead>
              <tbody>
                {tenants.map((t) => (
                  <tr key={t.unit} className="border-t border-line">
                    <td className="py-2.5 text-muted">{t.unit}</td>
                    <td className="py-2.5 font-medium">{t.name}</td>
                    <td className="py-2.5 text-right text-ink-2 max-sm:hidden">{t.rent}</td>
                    <td className="py-2.5 text-right font-medium">{t.balance}</td>
                    <td className="py-2.5 pl-4">
                      <Pill s={t.s} />
                    </td>
                    <td className="py-2.5 text-muted max-lg:hidden">{t.last}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Window>
  );
}

/* ---------- phone with SMS ---------- */

function Bubble({ children, time }: { children: ReactNode; time?: string }) {
  return (
    <div>
      {time && <p className="mb-1.5 text-center text-[0.65rem] text-faint">{time}</p>}
      <p className="max-w-[88%] rounded-[1.1rem] rounded-bl-md bg-[#e9e9eb] px-3 py-2 text-[0.78rem] leading-snug text-ink">
        {children}
      </p>
    </div>
  );
}

export function TenantPhoneMock({ className = "" }: { className?: string }) {
  return (
    <div role="img" aria-label="Example SMS messages a tenant receives: a rent reminder, a water bill and a payment receipt" className={className}>
      <div aria-hidden="true" className="rounded-[2.4rem] bg-ink p-2.5 shadow-[0_30px_60px_-24px_rgba(14,21,18,0.45)]">
        <div className="overflow-hidden rounded-[1.9rem] bg-white">
          <div className="border-b border-line px-4 pt-4 pb-3 text-center">
            <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-surface text-[0.7rem] font-semibold text-ink-2">KH</span>
            <p className="mt-1 text-[0.72rem] font-medium">KOLOLO HTS</p>
            <p className="text-[0.62rem] text-faint">Text message</p>
          </div>
          <div className="space-y-3 px-3 pt-3 pb-5">
            <Bubble time="Thu 28 Nov, 09:00">
              Hi Sarah, your December rent of UGX 450,000 for unit A1 is due on 1 Dec.
            </Bubble>
            <Bubble time="Sat 30 Nov, 09:00">
              Water bill for A1: 9 units (1,275 to 1,284). Amount due: UGX 40,500.
            </Bubble>
            <Bubble time="Sun 1 Dec, 14:12">
              Payment received: UGX 490,500 for A1, rent and water. Balance: UGX 0. Thank you.
            </Bubble>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- product visuals ---------- */

function LedgerMock() {
  return (
    <Window label="Example tenant list with each tenant's balance and payment status">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <p className="font-semibold">Tenants</p>
        <span className="rounded-md bg-ink px-2.5 py-1 font-medium text-white">Record payment</span>
      </div>
      <ul className="divide-y divide-line">
        {tenants.map((t) => (
          <li key={t.unit} className="flex items-center gap-3 px-4 py-2.5">
            <span className="w-6 text-muted">{t.unit}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{t.name}</span>
              <span className="block text-[0.72rem] text-muted">{t.last}</span>
            </span>
            <span className="text-right">
              <span className="block font-medium">{t.balance === "0" ? "UGX 0" : `UGX ${t.balance}`}</span>
            </span>
            <span className="w-[4.6rem] text-right">
              <Pill s={t.s} />
            </span>
          </li>
        ))}
      </ul>
    </Window>
  );
}

function BillMock() {
  const rows = [
    ["A1", "1,275", "1,284", "9", "40,500"],
    ["A2", "2,031", "2,043", "12", "54,000"],
    ["A3", "877", "884", "7", "31,500"],
    ["B1", "1,502", "1,515", "13", "58,500"],
  ];
  return (
    <Window label="Example water billing screen with last and current meter readings and the amount for each unit">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <p className="font-semibold">Water, November</p>
          <p className="text-[0.72rem] text-muted">UGX 4,500 per unit</p>
        </div>
        <span className="rounded-md bg-ink px-2.5 py-1 font-medium text-white">Send 4 bills</span>
      </div>
      <table className="w-full text-left">
        <thead className="text-[0.72rem] text-muted">
          <tr>
            <th className="px-4 py-2 font-normal">Unit</th>
            <th className="py-2 text-right font-normal">Last</th>
            <th className="py-2 text-right font-normal">Now</th>
            <th className="py-2 text-right font-normal">Used</th>
            <th className="px-4 py-2 text-right font-normal">Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-t border-line">
              <td className="px-4 py-2.5 font-medium">{r[0]}</td>
              <td className="py-2.5 text-right text-muted">{r[1]}</td>
              <td className="py-2.5 text-right">{r[2]}</td>
              <td className="py-2.5 text-right">{r[3]}</td>
              <td className="px-4 py-2.5 text-right font-medium">{r[4]}</td>
            </tr>
          ))}
          <tr className="border-t border-line bg-[#fafbfa]">
            <td className="px-4 py-2.5 font-medium" colSpan={4}>
              Total
            </td>
            <td className="px-4 py-2.5 text-right font-semibold">184,500</td>
          </tr>
        </tbody>
      </table>
    </Window>
  );
}

function PaymentMock() {
  return (
    <div role="img" aria-label="Example mobile money rent payment, matched automatically to the right tenant" className="relative mx-auto max-w-[26rem]">
      <div aria-hidden="true" className="text-[0.8125rem]">
        <div className="mx-auto w-[15rem] rounded-[2.2rem] bg-ink p-2.5 shadow-[0_30px_60px_-24px_rgba(14,21,18,0.45)]">
          <div className="rounded-[1.75rem] bg-white px-4 pt-6 pb-5">
            <p className="text-[0.72rem] text-muted">Pay rent</p>
            <p className="mt-0.5 font-semibold">Kololo Heights, A2</p>
            <dl className="mt-4 space-y-2 border-t border-line pt-3">
              <div className="flex justify-between"><dt className="text-muted">Balance</dt><dd className="font-medium">UGX 250,000</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Paying</dt><dd className="font-medium">UGX 250,000</dd></div>
              <div className="flex justify-between"><dt className="text-muted">From</dt><dd className="font-medium">0772 *** 418</dd></div>
            </dl>
            <p className="mt-5 rounded-lg bg-ink py-2 text-center font-medium text-white">Confirm with PIN</p>
          </div>
        </div>
        <div className="relative z-10 mx-auto -mt-10 w-[19rem] rounded-xl bg-white p-3 shadow-[0_0_0_1px_rgba(14,21,18,0.08),0_16px_32px_-12px_rgba(14,21,18,0.25)]">
          <p className="flex items-center gap-2 font-medium">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-brand text-white">
              <CheckGlyph />
            </span>
            Matched to Joseph Okello, A2
          </p>
          <p className="mt-0.5 pl-7 text-[0.75rem] text-muted">Balance now UGX 0. Receipt sent by SMS.</p>
        </div>
      </div>
    </div>
  );
}

function TicketMock() {
  const jobs: { t: string; where: string; who: string; s: string; c: string }[] = [
    { t: "Kitchen tap leaking", where: "A3", who: "Musa, plumber", s: "In progress", c: "bg-amber-50 text-amber-800 ring-amber-600/20" },
    { t: "Corridor light out", where: "Block B", who: "Not assigned", s: "New", c: "bg-sky-50 text-sky-800 ring-sky-600/20" },
    { t: "Gate lock stiff", where: "Compound", who: "Peter, fundi", s: "Fixed", c: "bg-emerald-50 text-emerald-700 ring-emerald-600/15" },
  ];
  return (
    <Window label="Example list of repair jobs with who is handling each and its status">
      <div className="border-b border-line px-4 py-3">
        <p className="font-semibold">Repairs</p>
        <p className="text-[0.72rem] text-muted">2 open, 1 fixed this week</p>
      </div>
      <ul className="divide-y divide-line">
        {jobs.map((j) => (
          <li key={j.t} className="flex items-start justify-between gap-3 px-4 py-3">
            <span>
              <span className="block font-medium">{j.t}</span>
              <span className="block text-[0.72rem] text-muted">
                {j.where}, {j.who}
              </span>
            </span>
            <span className={`rounded-md px-1.5 py-0.5 text-[0.72rem] font-medium whitespace-nowrap ring-1 ring-inset ${j.c}`}>{j.s}</span>
          </li>
        ))}
      </ul>
      <div className="border-t border-line bg-[#fafbfa] px-4 py-3 text-[0.75rem] text-ink-2">
        New from Grace Atim, A3, by WhatsApp: &ldquo;The kitchen tap is leaking again.&rdquo; 1 photo
      </div>
    </Window>
  );
}

function ListingMock() {
  return (
    <Window label="Example vacancy listing with rent, availability and the number of enquiries" className="mx-auto max-w-[24rem]">
      <svg viewBox="0 0 320 150" className="block h-auto w-full bg-[#e8eeea]">
        <rect x="0" y="122" width="320" height="28" fill="#d5e0d9" />
        <rect x="74" y="38" width="172" height="86" fill="#fff" />
        <path d="M64 42 160 8l96 34z" fill="#36413c" />
        {[94, 144, 194].map((x) => (
          <g key={x} fill="#c9d6e0">
            <rect x={x} y="54" width="30" height="24" />
            <rect x={x} y="90" width="30" height="24" />
          </g>
        ))}
      </svg>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-semibold">2-bedroom flat, Ntinda</p>
            <p className="text-[0.72rem] text-muted">Ntinda Court, unit B3, available 1 Jan</p>
          </div>
          <p className="text-right font-semibold whitespace-nowrap">
            UGX 380,000
            <span className="block text-[0.7rem] font-normal text-muted">a month</span>
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[0.75rem]">
          <span className="text-ink-2">7 enquiries this week</span>
          <span className="rounded-md px-2 py-1 font-medium ring-1 ring-line">Copy link</span>
        </div>
      </div>
    </Window>
  );
}

function LeaseMock() {
  return (
    <Window label="Example tenancy agreement ready for the tenant to accept on a phone" className="mx-auto max-w-[24rem]">
      <div className="p-5">
        <p className="text-[0.72rem] text-muted">Tenancy agreement</p>
        <p className="mt-0.5 font-semibold">Ntinda Court, unit B3</p>
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4">
          <div><dt className="text-[0.72rem] text-muted">Tenant</dt><dd className="font-medium">Aisha Namutebi</dd></div>
          <div><dt className="text-[0.72rem] text-muted">Starts</dt><dd className="font-medium">1 January 2027</dd></div>
          <div><dt className="text-[0.72rem] text-muted">Rent</dt><dd className="font-medium">UGX 380,000</dd></div>
          <div><dt className="text-[0.72rem] text-muted">Deposit</dt><dd className="font-medium">UGX 380,000</dd></div>
        </dl>
        <div className="mt-4 space-y-1.5">
          <div className="h-1.5 w-full rounded bg-surface" />
          <div className="h-1.5 w-11/12 rounded bg-surface" />
          <div className="h-1.5 w-4/5 rounded bg-surface" />
        </div>
        <div className="mt-5 flex gap-2">
          <span className="flex-1 rounded-lg bg-ink py-2 text-center font-medium text-white">Accept agreement</span>
          <span className="rounded-lg px-3 py-2 font-medium ring-1 ring-line">Read in full</span>
        </div>
      </div>
    </Window>
  );
}

function StatementMock() {
  // UGX millions per month; the totals below are the sums of these.
  const months = [
    { m: "Jul", i: 4.6, e: 1.1 },
    { m: "Aug", i: 4.9, e: 1.4 },
    { m: "Sep", i: 4.7, e: 0.6 },
    { m: "Oct", i: 5.0, e: 1.2 },
    { m: "Nov", i: 4.8, e: 0.8 },
  ];
  const max = 5.5;
  return (
    <Window label="Example owner statement with income and expenses for July to November">
      <div className="flex items-start justify-between border-b border-line px-4 py-3">
        <div>
          <p className="font-semibold">Owner statement</p>
          <p className="text-[0.72rem] text-muted">Kololo Heights, July to November</p>
        </div>
        <span className="rounded-md px-2.5 py-1 font-medium ring-1 ring-line">Export</span>
      </div>
      <div className="flex h-36 items-end gap-5 px-5 pt-5">
        {months.map((x) => (
          <div key={x.m} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex h-28 w-full items-end justify-center gap-1">
              <div className="w-3 rounded-t-sm bg-brand" style={{ height: `${(x.i / max) * 100}%` }} />
              <div className="w-3 rounded-t-sm bg-line-strong" style={{ height: `${(x.e / max) * 100}%` }} />
            </div>
            <span className="text-[0.7rem] text-muted">{x.m}</span>
          </div>
        ))}
      </div>
      <dl className="mt-4 grid grid-cols-3 border-t border-line text-[0.75rem]">
        <div className="px-4 py-3"><dt className="flex items-center gap-1.5 text-muted"><span className="h-2 w-2 rounded-sm bg-brand" />Income</dt><dd className="mt-0.5 font-semibold">UGX 24.0M</dd></div>
        <div className="border-x border-line px-4 py-3"><dt className="flex items-center gap-1.5 text-muted"><span className="h-2 w-2 rounded-sm bg-line-strong" />Expenses</dt><dd className="mt-0.5 font-semibold">UGX 5.1M</dd></div>
        <div className="px-4 py-3"><dt className="text-muted">Net to owner</dt><dd className="mt-0.5 font-semibold">UGX 18.9M</dd></div>
      </dl>
    </Window>
  );
}

function AssistantMock() {
  return (
    <Window label="Example conversation with the HomeLink Assistant about tenants who are behind on rent">
      <div className="space-y-3 p-4">
        <p className="ml-auto w-fit max-w-[80%] rounded-xl bg-surface px-3 py-2">Who is behind on rent?</p>
        <div className="max-w-[92%]">
          <p className="text-ink-2">Three tenants owe UGX 790,000 in total:</p>
          <ul className="mt-2 divide-y divide-line rounded-lg ring-1 ring-line">
            <li className="flex justify-between gap-4 px-3 py-2"><span className="font-medium">Brian Ssemanda, B1</span><span>UGX 380,000</span></li>
            <li className="flex justify-between gap-4 px-3 py-2"><span className="font-medium">Joseph Okello, A2</span><span>UGX 250,000</span></li>
            <li className="flex justify-between gap-4 px-3 py-2"><span className="font-medium">Aisha Namutebi, B2</span><span>UGX 160,000</span></li>
          </ul>
          <p className="mt-2 text-ink-2">Brian&apos;s payment is 12 days late. Want me to draft a reminder?</p>
        </div>
      </div>
      <div className="m-3 mt-1 flex items-center justify-between rounded-lg px-3 py-2 ring-1 ring-line">
        <span className="text-faint">Ask about your properties</span>
        <span className="grid h-6 w-6 place-items-center rounded-md bg-ink text-white">
          <svg viewBox="0 0 12 12" className="h-3 w-3">
            <path d="M6 9.5v-7M3 5.5l3-3 3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Window>
  );
}

export function ProductVisual({ visual }: { visual: Visual }) {
  switch (visual) {
    case "ledger":
      return <LedgerMock />;
    case "bill":
      return <BillMock />;
    case "payment":
      return <PaymentMock />;
    case "ticket":
      return <TicketMock />;
    case "listing":
      return <ListingMock />;
    case "lease":
      return <LeaseMock />;
    case "statement":
      return <StatementMock />;
    case "assistant":
      return <AssistantMock />;
  }
}

/** A product visual on a quiet surface, the way product pages present screenshots. */
export function Showcase({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-surface p-4 ring-1 ring-line sm:p-8 lg:p-10 ${className}`}>{children}</div>
  );
}
