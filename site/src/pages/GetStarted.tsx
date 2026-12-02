import { motion } from "motion/react";
import { Check, Info, TriangleAlert } from "lucide-react";
import { usePageMeta } from "../lib/seo";
import { ROUTE_META } from "../lib/route-meta";
import { Chip } from "../components/Chip";
import { SectionHeading } from "../components/SectionHeading";
import { AddressChip } from "../components/AddressChip";
import { MCP_ADDRESS } from "../components/AddressChip";
import { ConnectSection } from "../components/ConnectSection";
import { StepFlow } from "../components/StepFlow";
import { CopyButton } from "../components/CopyButton";
import { AskPrompt } from "../components/AskPrompt";
import { CtaBand } from "../components/CtaBand";
import { ConnectButton } from "../components/ConnectButton";
import { ThemeImage } from "../components/ThemeImage";

const SETUP_GUIDE_URL =
  "https://support.xbert.io/en/articles/14492922-how-to-set-up-the-xbert-mcp";

/**
 * Deep links, every one taken from the vendor's own documentation.
 *
 * Claude's two "?modal=add-custom-connector" links follow Anthropic's published
 * install-link template (claude.com/docs/connectors/building/directory-vs-custom)
 * and pre-fill the name and address. They degrade safely: drop the parameters and
 * the visitor still lands on the connectors screen they were going to.
 *
 * There is deliberately no one-click button for assistants that run on the user's
 * own machine (Cursor, VS Code, Zed and friends). Their sign-in comes back on a
 * loopback port the gateway rejects in production — the button would install the
 * server and then fail at sign-in, which is worse than no button at all.
 */
const SUPPORT_EMAIL_URL = `mailto:support@xbert.io?subject=${encodeURIComponent(
  "XBert MCP — connecting my assistant",
)}`;
const CLIENT_ACCESS_GUIDE_URL =
  "https://support.xbert.io/en/articles/4725009-invited-users-client-access-permissions";
const CLAUDE_CONNECTORS_URL = "https://claude.ai/customize/connectors";
const CLAUDE_ADD_CONNECTOR_URL = `${CLAUDE_CONNECTORS_URL}?modal=add-custom-connector&connectorName=XBert&connectorUrl=${encodeURIComponent(
  MCP_ADDRESS,
)}`;
const CLAUDE_ADMIN_ADD_CONNECTOR_URL = `https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=XBert&connectorUrl=${encodeURIComponent(
  MCP_ADDRESS,
)}`;
const ANTHROPIC_CONNECTOR_GUIDE =
  "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp";
const CLAUDE_CODE_DOCS = "https://code.claude.com/docs/en/mcp";
const CHATGPT_PLUGINS_URL = "https://chatgpt.com/plugins";
const OPENAI_CUSTOM_MCP_GUIDE =
  "https://developers.openai.com/api/docs/guides/custom-mcp-server";
const OPENAI_HELP_MCP =
  "https://help.openai.com/en/articles/12584461-developer-mode-and-mcp-apps-in-chatgpt";

/** Codex (CLI, IDE extension and the ChatGPT desktop app share one config). Its
 *  sign-in comes back on 127.0.0.1, and `mcp_oauth_callback_port` pins the port. */
const CODEX_ADD_COMMAND = `codex mcp add xbert --url ${MCP_ADDRESS}`;
const CODEX_CONFIG_LINE = "mcp_oauth_callback_port = 6274";
const CODEX_LOGIN_COMMAND = "codex mcp login xbert";

/**
 * Microsoft. Copilot Studio is the ONE mainstream client where our fixed
 * loopback port is a non-issue: Power Platform signs in through a Microsoft
 * hosted redirect, never a callback on the user's own machine.
 *
 * Microsoft documents NO install link for adding a tool or an MCP server —
 * no equivalent of Anthropic's ?modal=add-custom-connector. That is a checked
 * negative, not an oversight, so this vendor gets click steps and plain
 * navigation links rather than a one-click button.
 */
const COPILOT_STUDIO_URL = "https://copilotstudio.microsoft.com";
const COPILOT_STUDIO_CLASSIC_DOCS =
  "https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/switch-experiences";
const COPILOT_STUDIO_NEW_MCP_DOCS =
  "https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/tools-add-mcp-server";
const POWER_PLATFORM_ADMIN_URL = "https://admin.powerplatform.microsoft.com/";
const COPILOT_STUDIO_MCP_DOCS =
  "https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent";
const COPILOT_STUDIO_LICENSING =
  "https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-licensing";
const COPILOT_STUDIO_DLP_DOCS =
  "https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention";
const M365_AGENT_STORE_DOCS =
  "https://learn.microsoft.com/en-us/copilot/manage/copilot-agent-store";

/** Connector Central: a hosted MCP client for accounting teams, on the gateway's
 *  allowed sign-in hosts since #2982, so no port to set. */
const CONNECTOR_CENTRAL_URL = "https://connectorcentral.com";

/**
 * Goose and Codex are the desktop assistants besides Claude Code that can finish our
 * sign-in: Block documents GOOSE_OAUTH_CALLBACK_PORT expressly for servers that
 * "only allow a pre-registered redirect URI with a fixed port". The port step is
 * mandatory, so the link never ships as a bare button.
 */
const GOOSE_INSTALL_URL = `goose://extension?url=${encodeURIComponent(
  MCP_ADDRESS,
)}&type=streamable_http&id=xbert&name=XBert&description=${encodeURIComponent(
  "Your practice's clients, books and worklist",
)}`;
const GOOSE_OAUTH_DOCS = "https://goose-docs.ai/docs/getting-started/using-extensions";

/**
 * --callback-port 6274 is load-bearing: the gateway rejects every other loopback
 * port in production, and Claude Code otherwise picks one at random.
 */
const CLAUDE_CODE_COMMAND = `claude mcp add --transport http --callback-port 6274 --scope user xbert ${MCP_ADDRESS}`;
/** Adds XBert as a claude.ai connector from the terminal (Claude Code 2.1.330+); sign-in
 *  then runs on claude.ai, so no loopback port is involved. */
const CLAUDE_CODE_WEB_COMMAND = `claude mcp add --web xbert ${MCP_ADDRESS}`;

const STRONG = "font-semibold text-neutral-900 dark:text-white";
const MONO = "font-mono text-neutral-900 dark:text-neutral-100";
const LINK =
  "text-xbert-indigo dark:text-xbert-cyan hover:underline focus-visible:underline";

const CHECKLIST = [
  {
    n: "01",
    title: "An XBert account",
    body: (
      <>
        With your clients' files connected as usual — Xero, QuickBooks, MYOB or FreeAgent,
        plus Xero Practice Manager if you use it: XPM is what powers the practice-side
        questions about jobs, timesheets and WIP. The MCP works with what's already in
        XBert. One thing worth knowing: questions across all your clients cover the ones on
        an AI-enabled plan — Financial AI or Workflow AI — and the assistant tells you which
        it left out. Questions about the books need the client's ledger connected, and a
        client on hold for an unpaid invoice can't be read at all. Not on XBert yet?{" "}
        <a
          href="https://app.xbert.io/account/sign-up"
          target="_blank"
          rel="noopener noreferrer"
          className={LINK}
        >
          Sign up for XBert
        </a>
        .
      </>
    ),
  },
  {
    n: "02",
    title: "Claude, or another AI that speaks MCP",
    body: (
      <>
        Claude is the straightforward path — web, Desktop or Claude Code, and you paste one
        address. ChatGPT takes more setting up: custom MCP servers are added on the web only,
        and on a Business, Enterprise or Edu workspace an admin has to allow them and publish
        XBert before anyone else can use it. Microsoft
        Copilot is a different shape again — you reach XBert by building a small agent in
        Copilot Studio, and someone in IT approves it before the rest of the practice sees
        it. Each one has its own steps below.
      </>
    ),
  },
  {
    n: "03",
    title: "Your normal login",
    body: (
      <>
        That's the security model in one line: the assistant signs in as you and can only
        reach the clients you can reach in XBert — your{" "}
        <a href={CLIENT_ACCESS_GUIDE_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          client access permissions
        </a>
        . If you can't see a client in XBert, your assistant can't either. Access isn't the only
        gate, though — the client's plan decides what it can answer, and your practice can narrow
        what assistants reach under Settings › Assistants in XBert. On a workspace plan, connector
        settings are usually an admin's to switch on — ChatGPT in particular needs one to
        allow custom MCP servers before you can add anything.
      </>
    ),
  },
];

/**
 * What "Copilot" means, because a practice saying it could mean any of five
 * Microsoft products and only one of them is a route to XBert today.
 */
const COPILOT_PRODUCTS = [
  {
    name: "Copilot Studio",
    what: "Microsoft's agent builder.",
    xbert: "yes",
    note: "The one documented route. You add XBert as a tool on an agent, and it recognises our sign-in on its own.",
  },
  {
    name: "Microsoft 365 Copilot",
    what: "Copilot Chat in Teams, Word, Outlook and on the web.",
    xbert: "indirect",
    note: "You can't paste our address in here. Microsoft now supports MCP servers through a packaged plugin or declarative agent, but that needs a package XBert hasn't published yet — so today you reach it through a Copilot Studio agent published to the Microsoft Copilot and Microsoft Teams channel.",
  },
  {
    name: "Create agent / Agent Builder",
    what: "The lightweight builder inside Microsoft 365 Copilot.",
    xbert: "no",
    note: "Takes knowledge sources only. Microsoft's own advice is to use Copilot Studio when you need to reach an outside service.",
  },
  {
    name: "Microsoft Copilot (consumer)",
    what: "copilot.microsoft.com, and the Copilot mobile app.",
    xbert: "no",
    note: "Offers a fixed list of connectors — OneDrive, Outlook, Gmail and the like. There is no way to add your own.",
  },
  {
    name: "GitHub Copilot",
    what: "The coding assistant in VS Code and Visual Studio.",
    xbert: "no",
    note: "A different product entirely — and not the same thing as the “GitHub Copilot harness” that runs Copilot Studio's newer experience. Listed only so nobody goes looking for XBert in the wrong place.",
  },
];

/**
 * Assistants we deliberately do NOT give a button. Every row is a vendor-
 * documented callback port that isn't the one our gateway accepts, or a vendor
 * that documents no sign-in flow for remote servers at all. A button here would
 * install cleanly and then dead-end at the sign-in screen, which is worse than
 * no button.
 */
const NOT_YET_CLIENTS = [
  {
    name: "Visual Studio Code",
    reason: "Signs in on a fixed port of its own (33418), with no way to change it.",
  },
  {
    name: "Cursor",
    reason: "The desktop app signs in on a fixed port of its own (8787); its web and Agents sign-in uses a Cursor address we don't accept yet.",
  },
  {
    name: "Devin Desktop (formerly Windsurf)",
    reason: "Supports sign-in, but doesn't document which port it comes back on, so we can't say it will finish.",
  },
  {
    name: "Zed",
    reason: "Signs in on a different port each time, with no way to fix it.",
  },
  {
    name: "JetBrains IDEs",
    reason: "AI Assistant has no sign-in flow for remote servers yet, and Junie doesn't document the port it signs in on.",
  },
  {
    name: "LM Studio",
    reason: "Signs in on a fixed port of its own (33389), with no way to change it.",
  },
  {
    name: "Cline",
    reason: "Signs in on fixed ports of its own (1456 to 1461), with no way to change them.",
  },
  {
    name: "Gemini CLI",
    reason: "Lets you name the sign-in address, but doesn't document that it listens there, so we can't say it will finish.",
  },
  {
    name: "Perplexity",
    reason: "Its custom connectors sign in through a Perplexity address we don't accept yet.",
  },
];

const FIRST_PROMPTS = [
  "What can you do with my XBert account?",
  "Which of my clients can you see in XBert?",
  "Summarise this week's XBert alerts for [client].",
  "Show me aged receivables for [client] — who should I chase first?",
  "What's on my worklist today, and which jobs are running behind?",
];

const ACCESS_BLOCKS = [
  {
    title: "Turn it off in one place.",
    body: "Remove or disable the XBert connector in your assistant's settings and it stops connecting. Reconnect any time by signing in again. To end someone's access for certain — a lost laptop, someone leaving — remove them in XBert: every call is checked against XBert, so their assistant loses access with them.",
  },
  {
    title: "Access follows your client access.",
    body: "The assistant only ever holds the permissions of the person signed in. Change someone's client access in XBert and their assistant's reach changes with it — nothing is granted beyond that. An administrator can narrow it further under Settings › Assistants: switch a person's assistants off, keep assistants to selected clients, stop them reading the ledger, or switch Ledger write on (it starts off).",
  },
  {
    title: "Everything leaves a trail.",
    body: "Every change the assistant can make is marked as a change to confirm, so your assistant stops and asks before it submits, and a change to a client's Xero or XPM goes through its own separate step. That approval prompt belongs to the assistant rather than to XBert — what XBert guarantees is your permissions, the validation and an audit-log entry on every action.",
  },
];

const BEST_PRACTICES = [
  {
    lead: "Start with questions, not changes.",
    body: "Spend your first week asking — balances, alerts, worklists. Move to creating and updating tasks once the answers have earned your trust.",
  },
  {
    lead: "Be specific.",
    body: "Client, period, and what good looks like. Specific asks get specific answers.",
  },
  {
    lead: "One client before twenty.",
    body: "Prove a routine on a single file, then let the assistant repeat it across the portfolio.",
  },
  {
    lead: "Review anything client-facing yourself.",
    body: "Always. The assistant drafts; you decide what leaves the practice.",
  },
  {
    lead: "Treat it like a bright new hire.",
    body: "Clear instructions, check the work early on. Trust builds the same way it does with people — quickly, when the work keeps standing up.",
  },
];

export default function GetStartedPage() {
  usePageMeta(ROUTE_META.getStarted);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-grid pointer-events-none" aria-hidden />
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-14 md:pt-32 md:pb-28">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-8"
              >
                <Chip>Works with Claude · Claude Code · ChatGPT · Microsoft Copilot</Chip>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]"
              >
                Connected to Claude in about five minutes.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="mt-6 text-lg md:text-xl text-neutral-700 dark:text-neutral-300 max-w-2xl leading-relaxed"
              >
                No code, no API keys, nothing to install on a server. You paste one address
                into Claude, sign in with your XBert account, and start asking — about a
                client's books, or about how the practice itself is tracking. ChatGPT and
                Microsoft Copilot take more setting up, and what your plan and your IT admin
                have to allow is below. On Claude, most people get their first real answer
                before the kettle's boiled.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="mt-6 space-y-1.5 text-sm text-neutral-600 dark:text-neutral-400"
              >
                <p>Under the hood: a remote MCP server with OAuth. That's the whole trick.</p>
                <p>
                  Full illustrated guide with screenshots:{" "}
                  <a
                    href={SETUP_GUIDE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK}
                  >
                    the XBert setup guide →
                  </a>
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hidden lg:block"
            >
              {/* Deliberate dark accent panel: the SVG has an opaque near-black
                  background; the light theme gets its own light-canvas
                  variant rather than a dark slab on white. */}
              <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-xbert-canvas dark:bg-xbert-ink p-4 md:p-6 overflow-hidden">
                <ThemeImage
                  lightSrc="/illustrations/get-started-path-light.svg"
                  darkSrc="/illustrations/get-started-path.svg"
                  width={1216}
                  height={896}
                  loading="eager"
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BEFORE YOU BEGIN */}
      <section className="max-w-6xl mx-auto px-6 py-14 md:py-20">
        <SectionHeading title="Before you begin, you need three things." />
        <div className="mt-10 grid md:grid-cols-3 gap-4">
          {CHECKLIST.map((item, i) => (
            <motion.div
              key={item.n}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
              className="rounded-2xl border border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02] p-6"
            >
              <div className="text-xs font-mono font-semibold text-xbert-indigo dark:text-xbert-cyan">
                {item.n}
              </div>
              <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONNECT YOUR ASSISTANT */}
      <section className="max-w-6xl mx-auto px-6 py-14 md:py-20">
        <SectionHeading
          id="connect"
          title="Connect your assistant."
          lead="One address, whichever assistant you use. Pick yours below — each set of steps has its own link, so you can send a colleague straight to the right one."
        />
        <div className="mt-8 max-w-3xl">
          <div className="mb-8">
            <AddressChip label="XBert MCP address" />
          </div>

          <nav aria-label="Jump to an assistant" className="mb-8">
            <ul className="flex flex-wrap gap-2">
              {[
                { id: "claude", label: "Claude" },
                { id: "claude-code", label: "Claude Code" },
                { id: "chatgpt", label: "ChatGPT" },
                { id: "copilot", label: "Microsoft Copilot" },
                { id: "codex", label: "Codex" },
                { id: "other-assistants", label: "Other assistants" },
              ].map((j) => (
                <li key={j.id}>
                  <a
                    href={`#${j.id}`}
                    className="inline-flex items-center rounded-lg border border-black/10 bg-black/[0.03] px-3 py-2 text-sm text-neutral-700 hover:bg-black/[0.06] hover:text-neutral-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300 dark:hover:bg-white/[0.08] dark:hover:text-white transition"
                  >
                    {j.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-6">
            {/* ---------------------------------------------------------- CLAUDE */}
            <ConnectSection
              id="claude"
              title="Claude — web, Desktop and mobile"
              badge="One-click"
              lead="The straightforward path. Add it once and XBert is there everywhere you use Claude — web, Desktop, mobile, Cowork, Claude Code and Claude in Excel, Word, PowerPoint and Outlook — with no extra setup on your other devices."
            >
              <div className="flex flex-wrap items-center gap-3">
                <ConnectButton href={CLAUDE_ADD_CONNECTOR_URL}>Add XBert to Claude</ConnectButton>
                <ConnectButton href={CLAUDE_CONNECTORS_URL} variant="secondary">
                  Open Claude connectors
                </ConnectButton>
              </div>
              <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                The first button opens Claude&rsquo;s{" "}
                <strong className={STRONG}>Add custom connector</strong> box with the name and address
                already filled in — sign in to Claude first and it lands ready to add. Both buttons end
                up on the same screen, so use the second if you would rather type it in yourself.
              </p>
              <div className="mt-8">
                <StepFlow
                  variant="list"
                  steps={[
                    {
                      title: "",
                      body: (
                        <>
                          Select <strong className={STRONG}>Customize</strong> in Claude&rsquo;s left
                          sidebar (some accounts show <strong className={STRONG}>Plugins</strong>), then
                          the <strong className={STRONG}>Connectors</strong> tab.
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: (
                        <>
                          Select <strong className={STRONG}>+ Add</strong>, then{" "}
                          <strong className={STRONG}>Add custom connector</strong>.
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: (
                        <>
                          Name it <strong className={STRONG}>XBert</strong>, paste the address above as
                          the server URL, and select <strong className={STRONG}>Continue</strong>. Keep
                          what Claude picks for the OAuth client —{" "}
                          <strong className={STRONG}>Register automatically</strong>, marked{" "}
                          <strong className={STRONG}>Detected</strong> (on some accounts it sits under{" "}
                          <strong className={STRONG}>Advanced</strong>) — and select{" "}
                          <strong className={STRONG}>Add</strong>. Don&rsquo;t switch it to Claude&rsquo;s
                          published identity or your own OAuth client: XBert registers itself, so there is
                          no client ID or secret to fetch from us.
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: (
                        <>
                          Sign in with your XBert account in the window that opens. If it doesn&rsquo;t
                          open, select <strong className={STRONG}>Connect</strong> next to XBert.
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: (
                        <>
                          Back in the chat, XBert now appears in your tools menu. If Claude isn&rsquo;t
                          using it, open <strong className={STRONG}>+</strong> in the chat, choose{" "}
                          <strong className={STRONG}>Connectors</strong> and turn XBert on. Ask away.
                        </>
                      ),
                    },
                  ]}
                />
              </div>

              <div className="mt-8 rounded-xl border border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02] p-5">
                <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">
                  On a Team or Enterprise plan? An Owner goes first.
                </h4>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
                  Members can&rsquo;t add a custom connector on those plans. An Owner or Primary
                  Owner — on Enterprise, also anyone whose custom role includes{" "}
                  <strong className={STRONG}>Manage access to Libraries</strong> — adds XBert once for
                  the whole firm under{" "}
                  <strong className={STRONG}>Organization settings → Connectors → Add → Custom → Web</strong>,
                  and everyone else then finds XBert under{" "}
                  <strong className={STRONG}>Customize → Connectors</strong> and selects{" "}
                  <strong className={STRONG}>Connect</strong>. On Free, Pro, Max and Ultra you add it
                  yourself, with no admin involved — though Free allows only one custom connector at a
                  time.
                </p>
                <div className="mt-4">
                  <ConnectButton href={CLAUDE_ADMIN_ADD_CONNECTOR_URL} variant="secondary">
                    Owners: add XBert for the firm
                  </ConnectButton>
                </div>
              </div>

              <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-400">
                Step-by-step with screenshots in{" "}
                <a href={SETUP_GUIDE_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
                  the XBert setup guide →
                </a>
                . Claude&rsquo;s own version:{" "}
                <a
                  href={ANTHROPIC_CONNECTOR_GUIDE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK}
                >
                  adding a custom connector →
                </a>
              </p>
            </ConnectSection>

            {/* ----------------------------------------------------- CLAUDE CODE */}
            <ConnectSection
              id="claude-code"
              title="Claude Code"
              badge="Command line"
              lead="If you have already added XBert on claude.ai, you may have nothing left to do."
            >
              <div className="flex items-start gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] px-4 py-3 text-sm text-neutral-700 dark:border-emerald-400/20 dark:bg-emerald-400/[0.05] dark:text-neutral-300">
                <Check
                  size={16}
                  aria-hidden
                  className="mt-0.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0"
                />
                <p>
                  <strong className={STRONG}>Try this first.</strong> Connectors you have added on
                  claude.ai load automatically in Claude Code when you are signed in with that same
                  Claude account. Run <span className={MONO}>/mcp</span> and look for XBert before you
                  add anything. This only applies to a Claude subscription login — not an API key.
                </p>
              </div>

              <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-400">
                If it isn&rsquo;t there, or you would rather register it locally, run:
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.04] p-3">
                <code className="font-mono text-[13px] text-neutral-900 dark:text-neutral-100 break-all">
                  {CLAUDE_CODE_COMMAND}
                </code>
                <CopyButton text={CLAUDE_CODE_COMMAND} />
              </div>
              <div className="mt-4">
                <StepFlow
                  variant="list"
                  steps={[
                    {
                      title: "",
                      body: (
                        <>
                          In your next session, run <span className={MONO}>/mcp</span> and complete the
                          XBert sign-in when prompted.
                        </>
                      ),
                    },
                    { title: "", body: <>Ask in plain English.</> },
                  ]}
                />
              </div>
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-xbert-indigo/25 bg-xbert-indigo/[0.06] dark:border-xbert-cyan/20 dark:bg-xbert-cyan/[0.05] px-4 py-3 text-sm text-neutral-700 dark:text-neutral-300">
                <Info
                  size={16}
                  aria-hidden
                  className="mt-0.5 text-xbert-indigo dark:text-xbert-cyan flex-shrink-0"
                />
                <p>
                  <span className={MONO}>--callback-port 6274</span> is not optional. XBert registers a
                  fixed port to finish the sign-in, and Claude Code otherwise picks one at random —
                  leave the flag out and the sign-in fails. <span className={MONO}>--scope user</span>{" "}
                  makes XBert available from any folder rather than only the one you ran the command in.
                </p>
              </div>
              <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-400">
                Or add it to your Claude account from the terminal, so it reaches claude.ai and your
                other devices too, and sign in on claude.ai:
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.04] p-3">
                <code className="font-mono text-[13px] text-neutral-900 dark:text-neutral-100 break-all">
                  {CLAUDE_CODE_WEB_COMMAND}
                </code>
                <CopyButton text={CLAUDE_CODE_WEB_COMMAND} />
              </div>
              <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-400">
                If your Claude Code doesn&rsquo;t recognise{" "}
                <span className={MONO}>--callback-port</span> or <span className={MONO}>--web</span>,
                update it first — both flags are only in recent versions. Full syntax in{" "}
                <a href={CLAUDE_CODE_DOCS} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Claude Code&rsquo;s MCP documentation →
                </a>
              </p>
            </ConnectSection>

            {/* --------------------------------------------------------- CHATGPT */}
            <ConnectSection
              id="chatgpt"
              title="ChatGPT"
              badge="Web only"
              lead="ChatGPT adds custom MCP servers on the web, not in the mobile apps. On a Business, Enterprise or Edu workspace an admin has to allow them first."
            >
              <div className="flex flex-wrap items-center gap-3">
                <ConnectButton href={CHATGPT_PLUGINS_URL}>Open ChatGPT plugins</ConnectButton>
                <ConnectButton href={OPENAI_CUSTOM_MCP_GUIDE} variant="secondary">
                  OpenAI: add a custom MCP server
                </ConnectButton>
              </div>
              <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                ChatGPT has no one-click install, so the first button only opens the page where you add
                the connection — you still paste the address yourself.
              </p>

              <div className="mt-8 rounded-xl border border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02] p-5">
                <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">
                  On a Business, Enterprise or Edu workspace, an admin goes first
                </h4>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
                  An admin or owner opens <strong className={STRONG}>Workspace settings</strong> and,
                  under <strong className={STRONG}>Permissions &amp; roles</strong>, turns on{" "}
                  <strong className={STRONG}>Create plugins with MCPs</strong> (older workspaces show
                  this under <strong className={STRONG}>Connected Data</strong>). On Business, only an
                  admin or owner can add XBert, and they then publish it for everyone else.
                </p>
              </div>

              <div className="mt-8">
                <StepFlow
                  variant="list"
                  steps={[
                    {
                      title: "",
                      body: (
                        <>
                          Go to <strong className={STRONG}>Plugins</strong>, select{" "}
                          <strong className={STRONG}>+</strong>, then{" "}
                          <strong className={STRONG}>Add custom MCP server</strong>.
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: (
                        <>
                          Name it <strong className={STRONG}>XBert</strong> with a short description,
                          and under <strong className={STRONG}>Connection</strong> paste the address
                          above as the server URL — keep the <span className={MONO}>/mcp</span> on the
                          end.
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: (
                        <>
                          Choose <strong className={STRONG}>OAuth</strong> for authentication, read the
                          risk warning and select{" "}
                          <strong className={STRONG}>I understand and want to continue</strong>, then{" "}
                          <strong className={STRONG}>Create as a plugin</strong>. Sign in with your XBert
                          account when the window opens.
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: (
                        <>
                          On a workspace, an admin or owner shares it with everyone else from the{" "}
                          <strong className={STRONG}>Admin Console → Plugins → Manage Legacy Apps</strong>
                          , under <strong className={STRONG}>Drafts</strong>, with{" "}
                          <strong className={STRONG}>Publish</strong>.
                        </>
                      ),
                    },
                  ]}
                />
              </div>

              <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-400">
                <strong className={STRONG}>No Add custom MCP server option?</strong> You no longer
                need Developer mode for this. On a workspace, it usually means an admin hasn&rsquo;t
                allowed custom MCP servers yet, or (on Business) that only admins and owners can add
                them.
              </p>
              <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                <strong className={STRONG}>Check what your own plan allows.</strong> OpenAI documents
                full access for Business, Enterprise and Edu, and read-only access on Pro — there,
                XBert can answer questions but not take action. Plus and Free aren&rsquo;t documented.
                OpenAI has called this area Connectors, Apps and now Plugins, so if the wording differs,
                look for wherever custom MCP servers are added.{" "}
                <a href={OPENAI_HELP_MCP} target="_blank" rel="noopener noreferrer" className={LINK}>
                  OpenAI: connecting custom MCP servers in ChatGPT →
                </a>
              </p>
            </ConnectSection>

            {/* --------------------------------------------------------- COPILOT */}
            <ConnectSection
              id="copilot"
              title="Microsoft Copilot"
              badge="Via Copilot Studio"
              lead="Copilot Studio recognises XBert's sign-in on its own — there is no client ID or secret to copy from us. But “Copilot” means five different Microsoft products, and only one of them is a route to XBert."
            >
              <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">
                    Which Microsoft Copilot products can reach XBert
                  </caption>
                  <thead className="bg-black/[0.03] dark:bg-white/[0.04]">
                    <tr>
                      <th scope="col" className="px-4 py-2.5 font-semibold">
                        Product
                      </th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">
                        Can it reach XBert?
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COPILOT_PRODUCTS.map((p) => (
                      <tr
                        key={p.name}
                        className="border-t border-black/10 dark:border-white/10 align-top"
                      >
                        <th scope="row" className="px-4 py-3 font-medium whitespace-nowrap">
                          {p.name}
                          <span className="block font-normal text-xs text-neutral-500 dark:text-neutral-400 whitespace-normal">
                            {p.what}
                          </span>
                        </th>
                        <td className="px-4 py-3 text-neutral-700 dark:text-neutral-400">
                          <span
                            className={`mr-2 font-semibold ${
                              p.xbert === "yes"
                                ? "text-emerald-600 dark:text-emerald-400"
                                : p.xbert === "indirect"
                                  ? "text-amber-600 dark:text-amber-400"
                                  : "text-neutral-500 dark:text-neutral-500"
                            }`}
                          >
                            {p.xbert === "yes" ? "Yes" : p.xbert === "indirect" ? "Indirectly" : "No"}
                          </span>
                          {p.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ConnectButton href={COPILOT_STUDIO_URL}>Open Copilot Studio</ConnectButton>
                <ConnectButton href={COPILOT_STUDIO_NEW_MCP_DOCS} variant="secondary">
                  Microsoft: add an MCP server
                </ConnectButton>
                <ConnectButton href={COPILOT_STUDIO_MCP_DOCS} variant="secondary">
                  Microsoft: classic experience
                </ConnectButton>
              </div>
              <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                Microsoft publishes no one-click install link for adding a tool, so this one is
                click-steps rather than a button. Copilot Studio now opens in its new experience (in
                preview; Microsoft also calls it the Microsoft Copilot harness). If your agent has a{" "}
                <strong className={STRONG}>Build</strong> tab, you&rsquo;re in it: follow the steps
                below. The classic experience (now the standard harness) is still there — select{" "}
                <strong className={STRONG}>…</strong> at the bottom of the home page&rsquo;s side bar
                and then <strong className={STRONG}>Open classic experience</strong>, or choose{" "}
                <strong className={STRONG}>Other ways to build</strong> when you create the agent.{" "}
                <a
                  href={COPILOT_STUDIO_CLASSIC_DOCS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK}
                >
                  Microsoft on switching →
                </a>
              </p>

              <div className="mt-8 rounded-xl border border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02] p-5">
                <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">
                  Three things to sort out first.
                </h4>
                <ul className="mt-3 space-y-3 text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
                  <li>
                    <strong className={STRONG}>Generative orchestration must be on</strong> (classic
                    agents). In the agent, that is{" "}
                    <strong className={STRONG}>Settings → Generative AI</strong>. New agents have it on
                    already. Without it, MCP tools don&rsquo;t run at all.
                  </li>
                  <li>
                    <strong className={STRONG}>Your IT administrator may need to act.</strong> MCP
                    servers in Copilot Studio run over Power Platform connectors, so a data policy that
                    blocks those also blocks XBert — quietly. Send your admin to the{" "}
                    <a
                      href={POWER_PLATFORM_ADMIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={LINK}
                    >
                      Power Platform admin centre
                    </a>{" "}
                    (<strong className={STRONG}>Security → Data and privacy → Data policy</strong>), or
                    to{" "}
                    <a
                      href={COPILOT_STUDIO_DLP_DOCS}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={LINK}
                    >
                      Microsoft&rsquo;s write-up →
                    </a>
                  </li>
                  <li>
                    <strong className={STRONG}>Licences.</strong> A standard Microsoft 365
                    subscription on its own isn&rsquo;t enough. Whoever builds the agent needs a
                    Copilot Studio or Microsoft 365 Copilot licence, and your organisation needs
                    Copilot Credits — a prepaid pack or pay-as-you-go. People who only use the finished
                    agent don&rsquo;t need a licence. Worth knowing: the free trial can build and test an
                    agent but <strong className={STRONG}>cannot publish it</strong>.{" "}
                    <a
                      href={COPILOT_STUDIO_LICENSING}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={LINK}
                    >
                      Microsoft&rsquo;s licensing guide →
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <StepFlow
                  variant="list"
                  steps={[
                    {
                      title: "",
                      body: (
                        <>
                          Open or create your agent at{" "}
                          <a
                            href={COPILOT_STUDIO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={LINK}
                          >
                            copilotstudio.microsoft.com
                          </a>
                          , select the <strong className={STRONG}>Build</strong> tab, then{" "}
                          <strong className={STRONG}>Tools</strong>. (Classic experience: the
                          agent&rsquo;s <strong className={STRONG}>Tools</strong> page.)
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: (
                        <>
                          In the <strong className={STRONG}>Add a tool</strong> dialog, select{" "}
                          <strong className={STRONG}>Add</strong> next to the search bar, then{" "}
                          <strong className={STRONG}>Model Context Protocol (MCP)</strong>. (Classic:{" "}
                          <strong className={STRONG}>Add a tool → New tool → Model Context Protocol</strong>.)
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: (
                        <>
                          <strong className={STRONG}>Name</strong>: XBert.{" "}
                          <strong className={STRONG}>Description</strong>: a sentence or two on what
                          XBert does — Copilot reads this to decide when to call XBert, so it is worth
                          writing properly. <strong className={STRONG}>Server URL</strong>: the address
                          above.
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: (
                        <>
                          For authentication choose <strong className={STRONG}>OAuth 2.0</strong>, then{" "}
                          <strong className={STRONG}>Dynamic discovery</strong>.{" "}
                          <strong className={STRONG}>
                            You do not need a client ID, a client secret, or any URLs from XBert
                          </strong>{" "}
                          — that is the whole point of this option. Don&rsquo;t choose Manual: we
                          don&rsquo;t issue the credentials it asks for. If Dynamic discovery
                          isn&rsquo;t offered, build the agent in the classic experience, where it is.
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: (
                        <>
                          Select <strong className={STRONG}>Add</strong> (classic:{" "}
                          <strong className={STRONG}>Create</strong>, then{" "}
                          <strong className={STRONG}>Create a new connection</strong> and{" "}
                          <strong className={STRONG}>Add to agent</strong>), and sign in with your XBert
                          account. The first time the agent uses XBert in a chat, a{" "}
                          <strong className={STRONG}>Connection required</strong> card appears: select it
                          and sign in again — connections are saved per agent and per channel.
                        </>
                      ),
                    },
                  ]}
                />
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/[0.07] px-4 py-3 text-sm text-neutral-700 dark:border-amber-400/25 dark:bg-amber-400/[0.06] dark:text-neutral-300">
                <TriangleAlert
                  size={16}
                  aria-hidden
                  className="mt-0.5 text-amber-600 dark:text-amber-400 flex-shrink-0"
                />
                <p>
                  <strong className={STRONG}>Leave all eight tools on.</strong> XBert shows Copilot
                  Studio just eight tools: four that find and run the rest of XBert on demand — one of
                  them only for ledger and XPM changes — and four for signing in and choosing your
                  business. That keeps you well inside Microsoft&rsquo;s limit, and new XBert
                  capabilities reach your agent without you doing anything. Leave every tool switched
                  on (classic: leave <strong className={STRONG}>Allow all</strong> on) — switch any of
                  the eight off and the agent can lose its way into XBert. Questions?{" "}
                  <a href={SUPPORT_EMAIL_URL} className={LINK}>
                    Email us
                  </a>
                  .
                </p>
              </div>

              <div className="mt-8 rounded-xl border border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02] p-5">
                <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">
                  Getting it in front of the rest of the practice.
                </h4>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
                  Publish the agent and add the{" "}
                  <strong className={STRONG}>Microsoft Copilot and Microsoft Teams</strong> channel,
                  with <strong className={STRONG}>Make agent available in Microsoft Copilot</strong>{" "}
                  ticked. People then type <strong className={STRONG}>@</strong> in Microsoft 365
                  Copilot or Teams and choose it. You can install it yourself and share its install
                  link with named colleagues;{" "}
                  <strong className={STRONG}>
                    listing it for the whole practice needs an administrator&rsquo;s approval
                  </strong>
                  . Test it in the <strong className={STRONG}>Preview</strong> tab (classic:{" "}
                  <strong className={STRONG}>Test agent</strong> panel) or in Teams — sign-in
                  doesn&rsquo;t work on the Demo Website channel, so that one will look broken when it
                  isn&rsquo;t.{" "}
                  <a
                    href={M365_AGENT_STORE_DOCS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK}
                  >
                    Microsoft on agent approval →
                  </a>
                </p>
              </div>
            </ConnectSection>

            {/* ----------------------------------------------------------- OTHER */}
            <ConnectSection
              id="other-assistants"
              title="Other MCP-aware assistants"
              lead="Anything that speaks MCP can point at the same address. Whether it can finish signing in is the part worth checking first."
            >
              <div
                id="connector-central"
                className="scroll-mt-24 rounded-xl border border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02] p-5"
              >
                <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">
                  Connector Central
                </h4>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
                  A hosted service for controlling which systems your firm&rsquo;s AI can reach. It
                  runs in the cloud, so there is no port to set: add XBert with the address above and
                  sign in with your XBert account.{" "}
                  <a
                    href={CONNECTOR_CENTRAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK}
                  >
                    connectorcentral.com →
                  </a>
                </p>
              </div>

              <div
                id="codex"
                className="scroll-mt-24 mt-6 rounded-xl border border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02] p-5"
              >
                <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">
                  Codex (CLI, IDE extension and ChatGPT desktop app)
                </h4>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
                  Codex can complete our sign-in because it lets you set the port it comes back on.{" "}
                  <strong className={STRONG}>
                    Add <span className={MONO}>{CODEX_CONFIG_LINE}</span> at the top of{" "}
                    <span className={MONO}>~/.codex/config.toml</span> first
                  </strong>{" "}
                  — the sign-in will not finish without it. Then run these two commands:
                </p>
                {[CODEX_ADD_COMMAND, CODEX_LOGIN_COMMAND].map((cmd) => (
                  <div
                    key={cmd}
                    className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.04] p-3"
                  >
                    <code className="font-mono text-[13px] text-neutral-900 dark:text-neutral-100 break-all">
                      {cmd}
                    </code>
                    <CopyButton text={cmd} />
                  </div>
                ))}
              </div>

              <div
                id="goose"
                className="scroll-mt-24 mt-6 rounded-xl border border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02] p-5"
              >
                <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">Goose</h4>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
                  Goose can complete our sign-in too, because it lets you set the port it comes back
                  on.{" "}
                  <strong className={STRONG}>
                    Set <span className={MONO}>GOOSE_OAUTH_CALLBACK_PORT</span> to{" "}
                    <span className={MONO}>6274</span> first
                  </strong>{" "}
                  — the sign-in will not finish without it.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <ConnectButton href={GOOSE_INSTALL_URL} variant="secondary">
                    Add XBert to Goose
                  </ConnectButton>
                  <a
                    href={GOOSE_OAUTH_DOCS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-sm ${LINK}`}
                  >
                    Goose&rsquo;s sign-in documentation →
                  </a>
                </div>
              </div>

              <div className="mt-6">
                <StepFlow
                  variant="list"
                  steps={[
                    {
                      title: "",
                      body: (
                        <>
                          For anything else: find where your assistant manages connectors or MCP
                          servers, and add a remote MCP server with the address above.
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: (
                        <>
                          If it asks for a transport type, choose{" "}
                          <strong className={STRONG}>HTTP</strong> (sometimes shown as &ldquo;streamable
                          HTTP&rdquo;). If it asks for an OAuth client ID, leave it empty — XBert
                          registers itself.
                        </>
                      ),
                    },
                    {
                      title: "",
                      body: <>Complete the XBert sign-in when your browser opens, then start asking.</>,
                    },
                  ]}
                />
              </div>

              <h4 className="mt-8 text-sm font-semibold text-neutral-900 dark:text-white">
                Assistants we can&rsquo;t connect yet, and why.
              </h4>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                We only publish a button where we have checked the whole journey — install, sign in,
                first answer. These ones install fine and then can&rsquo;t finish signing in, so
                we&rsquo;d rather tell you than let you find out.
              </p>
              <div className="mt-4 overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">
                    Assistants that cannot complete XBert sign-in today
                  </caption>
                  <tbody>
                    {NOT_YET_CLIENTS.map((c, i) => (
                      <tr
                        key={c.name}
                        className={`align-top ${
                          i > 0 ? "border-t border-black/10 dark:border-white/10" : ""
                        }`}
                      >
                        <th scope="row" className="px-4 py-3 font-medium whitespace-nowrap">
                          {c.name}
                        </th>
                        <td className="px-4 py-3 text-neutral-700 dark:text-neutral-400">{c.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                Using one of these?{" "}
                <a href={SUPPORT_EMAIL_URL} className={LINK}>
                  Tell us which
                </a>{" "}
                — it helps us decide what to support next.
              </p>
            </ConnectSection>
          </div>
        </div>
      </section>

      {/* FIRST PROMPTS */}
      <section className="max-w-6xl mx-auto px-6 py-14 md:py-20">
        <SectionHeading
          title="Your first five prompts."
          lead="Start read-only — a couple about a client's books, a couple about the practice itself. Get a feel for how it answers before you ask it to do anything."
        />
        <div className="mt-8 space-y-2 max-w-3xl">
          {FIRST_PROMPTS.map((text, i) => (
            <AskPrompt key={text} text={text} index={i} />
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="mt-6 flex items-start gap-3 rounded-xl border border-xbert-indigo/25 bg-xbert-indigo/[0.06] dark:border-xbert-cyan/20 dark:bg-xbert-cyan/[0.05] px-4 py-3 text-sm text-neutral-700 dark:text-neutral-300 max-w-3xl"
        >
          <Info
            size={16}
            aria-hidden
            className="mt-0.5 text-xbert-indigo dark:text-xbert-cyan flex-shrink-0"
          />
          <p>
            Name the client and the period — or the person and the week. &ldquo;Bayside Cafe,
            last quarter&rdquo; beats &ldquo;that cafe file&rdquo; every time.
          </p>
        </motion.div>
      </section>

      {/* MANAGING ACCESS */}
      <section className="max-w-6xl mx-auto px-6 py-14 md:py-20">
        <SectionHeading id="manage-access" title="Managing and removing access." />
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {ACCESS_BLOCKS.map((block, i) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
              className="rounded-2xl border border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02] p-6"
            >
              <h3 className="text-base font-semibold italic">{block.title}</h3>
              <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
                {block.body}
              </p>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 text-xs text-neutral-500 dark:text-neutral-400">
          Sign-in uses OAuth. Your credentials stay with XBert — the assistant never sees
          your password.
        </p>
      </section>

      {/* TECHNICAL DETAILS + LIMITS */}
      <section className="max-w-6xl mx-auto px-6 py-14 md:py-20">
        <SectionHeading
          id="technical-details"
          title="The technical bit, for whoever asks."
          lead="Most people never need this. Your IT team might, and it saves a round trip if it's written down."
        />
        <div className="mt-8 grid md:grid-cols-2 gap-4 max-w-4xl">
          <div className="rounded-2xl border border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02] p-6">
            <h3 className="text-base font-semibold">How the connection works</h3>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                ["Address", MCP_ADDRESS],
                ["Transport", "Streamable HTTP"],
                ["Sign-in", "OAuth 2.1 authorisation code, PKCE (S256) required"],
                ["Client registration", "Dynamic — nothing to obtain from XBert"],
                ["Scopes", "openid, profile, email, offline_access"],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col sm:flex-row sm:gap-3">
                  <dt className="sm:w-40 flex-shrink-0 text-neutral-500 dark:text-neutral-400">{k}</dt>
                  <dd className="font-mono text-[13px] text-neutral-900 dark:text-neutral-100 break-words">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
              XBert is reached over the public internet, so there is no firewall change to make for
              the assistants that run in the cloud. If your firm manages your devices and filters
              outbound traffic, ask IT to allow <span className={MONO}>mcp-gateway.xbert.io</span>,{" "}
              <span className={MONO}>auth.xbert.io</span> and{" "}
              <span className={MONO}>cdn.auth0.com</span> — the sign-in page loads from the last
              two. If you sign in to XBert with Google, Xero or QuickBooks, their sign-in pages
              need to be reachable too.
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02] p-6">
            <h3 className="text-base font-semibold">Known limits, stated plainly</h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
              <li>
                <strong className={STRONG}>Assistants on your own machine sign in on one fixed port.</strong>{" "}
                XBert accepts <span className={MONO}>6274</span> and nothing else. Claude Code, Codex
                and Goose let you set it; several others don&rsquo;t, which is why they&rsquo;re on
                the list above rather than behind a button.
              </li>
              <li>
                <strong className={STRONG}>A client&rsquo;s plan decides what can be answered.</strong>{" "}
                Questions across all your clients cover the ones on an AI-enabled plan — Financial
                AI or Workflow AI — and the assistant says which it left out. Questions about the
                books need the client&rsquo;s ledger connected. A client on hold for an unpaid
                invoice can&rsquo;t be read at all.
              </li>
              <li>
                <strong className={STRONG}>
                  It doesn&rsquo;t post to the ledger unless you switch that on.
                </strong>{" "}
                Out of the box your assistant reads your clients&rsquo; books and works on the
                practice side — tasks, notes, comments, schedules. A practice administrator can switch
                on <strong className={STRONG}>Ledger write</strong> under Settings › Assistants;
                then it can make changes in a client&rsquo;s Xero file, each through its own
                ledger-change step. QuickBooks, MYOB and FreeAgent files stay read-only.
              </li>
              <li>
                <strong className={STRONG}>Your assistant does the asking, not us.</strong> The prompt
                you see before a change is submitted belongs to the assistant. What XBert guarantees is
                your permissions, the validation, and an audit-log entry on every action.
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-6 text-xs text-neutral-500 dark:text-neutral-400 max-w-4xl">
          Assistant menus move constantly. The steps above were checked against each vendor&rsquo;s own
          documentation on 2 December 2026 — if a menu name has changed since, look for the nearest
          equivalent, and{" "}
          <a href={SUPPORT_EMAIL_URL} className={LINK}>
            tell us
          </a>{" "}
          so we can correct this page.
        </p>
      </section>

      {/* BEST PRACTICES */}
      <section className="max-w-6xl mx-auto px-6 py-14 md:py-20">
        <SectionHeading title="How to work with it well." />
        <ul className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-6">
          {BEST_PRACTICES.map((item, i) => (
            <motion.li
              key={item.lead}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
              className="flex items-start gap-3 list-none"
            >
              <Check
                size={16}
                aria-hidden
                className="mt-0.5 text-emerald-500 dark:text-emerald-400 flex-shrink-0"
              />
              <div>
                <div className="text-sm font-semibold text-neutral-900 dark:text-white">
                  {item.lead}
                </div>
                <p className="mt-1 text-sm text-neutral-700 dark:text-neutral-400 leading-relaxed">
                  {item.body}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </section>

      {/* NEXT STEPS */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-20 md:pt-20 md:pb-24">
        <CtaBand
          heading="Connected? Here's where it gets fun."
          primary={{ label: "See everything you can ask", to: "/features" }}
        />
      </section>
    </div>
  );
}
