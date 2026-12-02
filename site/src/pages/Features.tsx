import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { usePageMeta } from "../lib/seo";
import { ROUTE_META } from "../lib/route-meta";
import { Chip } from "../components/Chip";
import { SectionHeading } from "../components/SectionHeading";
import { StepFlow } from "../components/StepFlow";
import { CapabilityCard } from "../components/CapabilityCard";
import { CtaBand } from "../components/CtaBand";
import { ThemeImage } from "../components/ThemeImage";

interface Area {
  id: string;
  /** Area name — used for the eyebrow and the jump-row chip label. */
  name: string;
  eyebrow: string;
  title: string;
  body: string;
  prompts: string[];
  approveChip?: boolean;
}

const AREAS: Area[] = [
  {
    id: "receivables",
    name: "Invoices, quotes & receivables",
    eyebrow: "Area 01 — Invoices, quotes & receivables",
    title: "Get paid sooner.",
    body: "Every invoice, quote, credit note, overpayment and prepayment — quick totals first, then the full paper trail with line items when you want it. Aged receivables summaries show who owes what, and for how long.",
    prompts: [
      "Show me aged receivables for Harbour Landscaping — who's worst?",
      "List Bayside Cafe's unpaid invoices over 60 days, with amounts and due dates.",
      "Any credit notes raised for Kelly's Auto this quarter?",
    ],
  },
  {
    id: "payables",
    name: "Bills, POs & payables",
    eyebrow: "Area 02 — Bills, POs & payables",
    title: "Pay the right people, on time.",
    body: "Supplier bills, purchase orders, payments and batch payment runs, plus aged payables — so “what do we owe and when?” is a question, not an afternoon.",
    prompts: [
      "What's due to suppliers in the next fortnight for Glenview Homes?",
      "Walk me through last week's batch payment run — who got paid what?",
      "Which purchase orders are still open from March?",
    ],
  },
  {
    id: "bank",
    name: "Bank, cash & reconciliation",
    eyebrow: "Area 03 — Bank, cash & reconciliation",
    title: "Know the cash position.",
    body: "Bank transactions from quick aggregates down to individual records, a cash-flow summary, and month-by-month activity — the raw material of every rec, without the export.",
    prompts: [
      "How's cash looking for Bayside Cafe? Summarise the last 90 days.",
      "What were the ten biggest bank transactions in June?",
      "Show me monthly transaction activity for the year so far.",
    ],
  },
  {
    id: "xpm",
    name: "Practice management (Xero Practice Manager)",
    eyebrow: "Area 04 — Practice management (Xero Practice Manager)",
    title: "Run the firm like a business.",
    body: "If your practice runs Xero Practice Manager, this is where the assistant looks at you rather than your clients: XPM clients and jobs — tasks, milestones, staff — plus timesheets, WIP and recoverability. WIP comes through as time — hours, not dollars. The partner questions, answered before the partner asks. Changes in XPM — new clients, jobs, tasks and time — go through the same ledger-change step as Xero (see Area 14), and only while your practice leaves XPM switched on for assistants.",
    prompts: [
      "How many WIP hours are sitting on Fisher & Co, and how recoverable are they?",
      "Which timesheets were logged against Glenview Homes' year-end job last week?",
      "Show me the milestones and staff on Glenview Homes' year-end job.",
    ],
  },
  {
    id: "workflow",
    name: "Workflow, tasks & worklist",
    eyebrow: "Area 05 — Workflow, tasks & worklist",
    title: "Keep every job moving.",
    body: "The practice's own worklist: work item updates, client tasks (including from your own templates), assigning, snoozing, due dates and estimates, bulk subtasks, tags, workflow templates and recurring schedules — plus team capacity, each person's estimated work against the hours they have. All from XBert's own workflow, with no Xero Practice Manager needed. Delegate to the assistant the way you'd delegate to a coordinator — and review the same way too.",
    prompts: [
      "What's on my worklist today, across every client?",
      "Create a month-end task for Brightside Vet from our template and assign it to Priya.",
      "Who has capacity on Monday, and who's already over?",
    ],
    approveChip: true,
  },
  {
    id: "payroll",
    name: "Payroll, employees & super",
    eyebrow: "Area 06 — Payroll, employees & super",
    title: "Answer payroll questions in seconds.",
    body: "Employees with their leave, tax, bank and retirement-contribution details (superannuation in Australia), pay runs, payslips and leave applications. For Australian practices it goes further: payroll year-end finalisation totals (STP Phase 2) and workers-compensation wages (WorkCover — complete for Victoria, provisional for the other states for now). The questions that used to mean opening four screens now take one sentence.",
    prompts: [
      "Summarise the last pay run for Coastal Care — totals and who was paid.",
      "What leave applications are waiting, and what balances do those staff have?",
      "Give me this financial year's STP finalisation totals for Coastal Care.",
    ],
  },
  {
    id: "reports",
    name: "BI, ledger & financial reporting",
    eyebrow: "Area 07 — BI, ledger & financial reporting",
    title: "See the story behind the numbers.",
    body: "P&L and balance sheet, journals and manual journals, fixed assets with depreciation, budget versus actual, and — for Australian files — the activity statement figures for each BAS quarter. Plus a data-quality score for the file, so you know how much to trust what you're reading.",
    prompts: [
      "Run last quarter's P&L against budget and call out the misses.",
      "List the manual journals posted in June and what they touched.",
      "What are the activity statement figures for the September BAS quarter?",
    ],
  },
  {
    id: "notes",
    name: "Client notes & communication",
    eyebrow: "Area 08 — Client notes & communication",
    title: "Walk into every call prepared.",
    body: "Client notes with version history and topics, your XBert conversations and chat messages, and sharing notes into conversations. Three years of context, summarised before your 2pm.",
    prompts: [
      "Summarise every note we hold on Harbour Landscaping, newest first.",
      "What's changed in Harbour Landscaping's engagement note since last month?",
      "Share the March pricing note into their conversation.",
    ],
    approveChip: true,
  },
  {
    id: "alerts",
    name: "XBert alerts & exception review",
    eyebrow: "Area 09 — XBert alerts & exception review",
    title: "Let nothing slip through.",
    body: "XBert already watches your clients' books and raises alerts when something's off. Through the MCP your assistant reads them with you: what fired, exactly what needs fixing and how, the review state, each exception's action history, and notification summaries — plus alert configuration in bulk when a rule needs changing across many clients.",
    prompts: [
      "What fired across my clients this week? Group it by type.",
      "For this duplicate-payment alert, what exactly needs fixing, and how?",
      "Which review exceptions are still open on Bayside Cafe, and what's been done so far?",
    ],
    approveChip: true,
  },
  {
    id: "custom",
    name: "Custom XBert automation",
    eyebrow: "Area 10 — Custom XBert automation",
    title: "Invent your own alerts.",
    body: "Wish XBert watched for something specific to your practice? Describe the problem in plain English and a Custom XBert is created — then tested on real client data, tuned from your feedback, promoted when you're happy, and rolled back or switched off when you're not. The whole lifecycle, in conversation.",
    prompts: [
      "Create an alert for any suspense balance over $500 that sits for more than a week.",
      "Test it on Kelly's Auto before it goes live.",
      "Too noisy — tune it to ignore amounts under $100.",
    ],
    approveChip: true,
  },
  {
    id: "actions",
    name: "Task updates & documents",
    eyebrow: "Area 11 — Task updates & documents",
    title: "Close the loop on the task.",
    body: "Move a task along without opening it: change its status, add comments, and put a reminder on it that @mentions a colleague. Ask for the task's own email-in address and forward the client's documents straight to it — and from an assistant that can upload files, such as Claude Code, attach a file. Each change is marked for your assistant to confirm before it goes through. Nothing it does here reaches Xero, QuickBooks, MYOB or FreeAgent.",
    prompts: [
      "Mark the Bayside Cafe BAS task in progress and add a comment that the statements are in.",
      "Put a reminder on Kelly's Auto's year-end task for Priya — the fuel receipts are still missing.",
      "Give me the email-in address for Glenview Homes' onboarding task so I can forward the documents.",
    ],
    approveChip: true,
  },
  {
    id: "receipts",
    name: "Receipt Capture",
    eyebrow: "Area 12 — Receipt Capture",
    title: "See what's come in before it's posted.",
    body: "Receipts, bills and invoices captured into XBert — by upload, email, the mobile app or Connect — across every client, including the ones not yet published to the ledger. Ask what's arrived, what's waiting to be published, what's held for review or couldn't be read, and what XBert read off each document.",
    prompts: [
      "What receipts came in for Bayside Cafe this week, and what's still waiting to be published?",
      "Which captured documents are held for review across my clients, and why?",
      "Anything that couldn't be read this week?",
    ],
  },
  {
    id: "close",
    name: "Period close",
    eyebrow: "Area 13 — Period close",
    title: "Close the month with the blockers in view.",
    body: "Every client's period close: progress across the practice by month, what's blocking each close, the XBerts dated in the period behind a check, and a recheck once something's been fixed. When you ask, the assistant signs off a close as you, reopens a signed-off one, or verifies its ledger lock — showing you what it will write first and asking you to confirm.",
    prompts: [
      "Which October closes are still blocked, and on what?",
      "What's stopping Harbour Landscaping's September close from being signed off?",
      "I've fixed the bank feed — recheck Bayside Cafe's October close.",
    ],
    approveChip: true,
  },
  {
    id: "ledger-changes",
    name: "Ledger changes in Xero",
    eyebrow: "Area 14 — Ledger changes in Xero",
    title: "Make the Xero change, once you've allowed it.",
    body: "Off until a practice administrator switches on Ledger write under Settings › Assistants in XBert — and then only for the people and clients that page allows. With it on, the assistant can create and update records in a client's Xero file: invoices, bills, quotes and purchase orders, payments and allocations, bank transactions and transfers, contacts, manual journals, and payroll records. Every ledger change goes through its own step, apart from everything else the assistant does, so you can keep it asking before each one even when you let it get on with the rest. QuickBooks, MYOB and FreeAgent files stay read-only.",
    prompts: [
      "Draft a bill in Kelly's Auto's Xero for the attached supplier invoice, and show me before you post it.",
      "Allocate Bayside Cafe's open credit note to their oldest unpaid invoice.",
      "Raise the October invoice for Harbour Landscaping from last month's, with the new rate.",
    ],
    approveChip: true,
  },
];

const COMPOSE_STEPS = [
  {
    title: "Find.",
    body: "Name the client — or the staff member, or the job — and the assistant locates it across your whole portal.",
  },
  {
    title: "Sum up.",
    body: "Totals first. “How much is overdue?” “How many WIP hours are we carrying?”",
  },
  {
    title: "Drill in.",
    body: "Then the exact records behind the total, line by line.",
  },
  {
    title: "Act — with your review.",
    body: "Anything that changes your data is flagged for your approval first. You approve, amend or bin it.",
  },
];

export default function FeaturesPage() {
  usePageMeta(ROUTE_META.features);

  return (
    <div>
      {/* §1 HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-grid pointer-events-none" aria-hidden />
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-14 md:pt-32 md:pb-28">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] max-w-3xl"
          >
            Every job of the week. Plain English.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-7 text-lg md:text-xl text-neutral-700 dark:text-neutral-300 max-w-2xl leading-relaxed"
          >
            You'll never call a tool by name — you just ask Claude, ChatGPT or whichever AI you
            use, and it picks the right ones. The areas below run across both halves of
            the week: your clients' books, and how your own practice is tracking — workload and
            capacity from XBert's own workflow, plus jobs and WIP for firms on Xero Practice
            Manager. Each area is a job you
            already do; the prompts are the words that get it done.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/get-started"
              className="group inline-flex items-center gap-2 rounded-md bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 px-5 py-2.5 text-sm font-semibold shadow-lg shadow-xbert-indigo/20 ring-1 ring-black/10 dark:ring-white/40 hover:bg-neutral-800 dark:hover:bg-neutral-100 transition"
            >
              Connect your assistant
              <ArrowRight
                size={16}
                strokeWidth={2.5}
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>

          {/* 16:6, not 16:9 — the artwork sits in the middle ~45% of the frame,
              so the full aspect ratio ships ~250px of empty navy. */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
            className="mt-14 rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden aspect-[16/6]"
          >
            <ThemeImage
              lightSrc="/illustrations/features-banner-light.svg"
              darkSrc="/illustrations/features-banner.svg"
              width={1344}
              height={756}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* §2 HOW THE TOOLS COMPOSE */}
      <section className="max-w-6xl mx-auto px-6 py-14 md:py-20">
        <SectionHeading title="One question, four moves." />
        <StepFlow steps={COMPOSE_STEPS} className="mt-10" />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-10 max-w-3xl"
        >
          <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
            {`Here's the shape in the wild: “Who owes Harbour Landscaping the most?” gets a summary. “Show me Harbour Landscaping's overdue invoices” gets the records. “Create a chase task and assign it to Priya” gets an action flagged for your approval — which you approve, amend or bin. The same four moves answer “how many WIP hours are we carrying?” and “who's over next week?” just as readily. You'll fall into the rhythm without thinking about it.`}
          </p>
          <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
            Numbers first. Detail second. Changes flagged for your approval.
          </p>
        </motion.div>
      </section>

      {/* §3–13 THE CAPABILITY AREAS */}
      <section className="max-w-6xl mx-auto px-6 py-14 md:py-20">
        {/* Owning heading for the capability areas — without it every area h3 is
            attributed to the preceding "One question, four moves." h2. */}
        <h2 className="sr-only">Capability areas</h2>
        {/* Area index — jump row */}
        <nav aria-label="Capability areas">
          <ul className="flex flex-wrap gap-2 pb-2 list-none">
            {AREAS.map((a) => (
              <li key={a.id} className="flex-shrink-0">
                <a
                  href={`#${a.id}`}
                  className="inline-flex items-center rounded-full border border-black/10 bg-black/[0.04] text-neutral-700 hover:bg-black/[0.08] hover:text-neutral-900 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-white px-3 py-1 text-xs whitespace-nowrap transition"
                >
                  {a.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 space-y-6">
          {AREAS.slice(0, 5).map((a, i) => (
            <CapabilityCard
              key={a.id}
              id={a.id}
              eyebrow={a.eyebrow}
              title={a.title}
              body={a.body}
              prompts={a.prompts}
              approveChip={a.approveChip}
              index={i}
            />
          ))}


          {AREAS.slice(5).map((a, i) => (
            <CapabilityCard
              key={a.id}
              id={a.id}
              eyebrow={a.eyebrow}
              title={a.title}
              body={a.body}
              prompts={a.prompts}
              approveChip={a.approveChip}
              index={i + 5}
            />
          ))}
        </div>
      </section>

      {/* §14 TRUST REPRISE */}
      <section className="max-w-6xl mx-auto px-6 py-14 md:py-20">
        <SectionHeading
          title="The rules don't change as you go deeper."
          lead="Every area above runs under the same three rules: the assistant only reaches the clients you can reach in XBert; every change it can make is marked as a change to confirm, so your assistant stops and asks before it submits; and every action is written to the audit log. That approval prompt belongs to the assistant rather than to XBert. One thing worth knowing: questions across all your clients cover the ones on an AI-enabled plan — Financial AI or Workflow AI — and the assistant tells you which it left out. Questions about the books need the client's ledger connected, and a client on hold for an unpaid invoice can't be read at all. Depth of capability, not depth of risk."
        />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4, delay: 0.05, ease: "easeOut" }}
          className="mt-6 flex flex-wrap gap-2"
        >
          <Chip>Your role, exactly</Chip>
          <Chip>Flagged for your approval</Chip>
          <Chip>Audit trail on every action</Chip>
        </motion.div>
      </section>

      {/* §15 FINAL CTA */}
      <section className="max-w-6xl mx-auto px-6 py-14 md:py-20">
        <CtaBand
          heading="Stop reading. Start asking."
          body="Pick one client and ask one question — that's genuinely the best way in. Connect your assistant, ask about aged receivables or this week's WIP hours, and see what comes back."
          primary={{ label: "Get connected", to: "/get-started" }}
        />
      </section>
    </div>
  );
}
