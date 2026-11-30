import Image from "next/image";
import Link from "next/link";
import AclMatrix from "@/components/AclMatrix";
import Benchmarks from "@/components/Benchmarks";
import BrowserFrame from "@/components/BrowserFrame";
import ProjectActions from "@/components/ProjectActions";
import CoachingModules from "@/components/CoachingModules";
import CopyEmail from "@/components/CopyEmail";
import DuplicateDemo from "@/components/DuplicateDemo";
import FlowWalkthrough from "@/components/FlowWalkthrough";
import HeroStack from "@/components/HeroStack";
import LatencyPanel from "@/components/LatencyPanel";
import ProofStrip from "@/components/ProofStrip";
import SortScrubber from "@/components/SortScrubber";
import TicketStates from "@/components/TicketStates";
import { capabilities, experience, site } from "@/data/site";

const STACK = ["Node.js", "FastAPI", "RabbitMQ", "Redis", "Elasticsearch", "MongoDB", "PostgreSQL", "pgvector", "Qdrant", "Gemini", "OpenTelemetry", "Prometheus", "Grafana", "k6", "Docker", "React", "Next.js", "TypeScript"];

const external = { target: "_blank", rel: "noopener noreferrer" };

function SectionHead({ index, label, id, title, side }) {
  return (
    <div className="sec-h">
      <div>
        <div className="sec-index"><span>{index}</span>{label}</div>
        <h2 className="sec-t" id={id}>{title}</h2>
      </div>
      {side && <p className="sec-side">{side}</p>}
    </div>
  );
}

function Tags({ items }) {
  return <div className="tags">{items.map((t) => <span className="tag" key={t}>{t}</span>)}</div>;
}

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-top fade-in" style={{ animationDelay: "0s" }}>
              <Image className="avatar" src="/images/abhinav-avatar.webp" alt="" width={96} height={96} priority />
              <div className="status">
                <span className="pulse" aria-hidden="true" />
                <span>Open to SDE &amp; backend roles · 2026 graduate</span>
              </div>
            </div>
            <h1 className="display" id="hero-title">
              <span className="line"><span>I build backends</span></span>
              <span className="line"><span style={{ animationDelay: ".12s" }}>that hold up,</span></span>
              <span className="line"><span style={{ animationDelay: ".24s" }}><em className="underline-draw">then prove it.</em></span></span>
            </h1>
            <p className="lede fade-in">
              I&apos;m <b>Abhinav Kumar</b>, a full-stack and backend engineer. I build event-driven systems with queues, caches and search, then load-test them until I have numbers I can stand behind. Most recently at <b>Innovaccer</b>, on a healthcare data platform.
            </p>
            <div className="ctas fade-in">
              <Link className="btn btn-solid" href="/#work">See the work <span className="arr" aria-hidden="true">→</span></Link>
              <a className="btn btn-ghost" href={site.resumePdf} {...external}>Résumé (PDF) <span className="arr" aria-hidden="true">↓</span></a>
            </div>
            <ul className="meta fade-in">
              <li><span className="k">Based in</span><span>{site.location}</span></li>
              <li><span className="k">Previously</span><span>Innovaccer · Xebia</span></li>
              <li><span className="k">Focus</span><span>Distributed systems · Applied AI (RAG)</span></li>
            </ul>
          </div>
          <HeroStack />
        </div>
        <ProofStrip />
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="mq-track">
          {[...STACK, ...STACK].map((s, i) => <span key={i}>{s}</span>)}
        </div>
      </div>

      <section className="sec" id="work" aria-labelledby="work-title">
        <SectionHead index="01" label="Selected work" id="work-title" title={<>Systems, with <em>receipts.</em></>} side="Where a number appears on this page, the load test, eval set or repo behind it is one click away." />

        <article className="case case-feature spot reveal" aria-labelledby="learnify-t">
          <div className="feature-top">
            <div className="feature-copy">
              <div className="idx"><b>01</b><span>Flagship · 2025 to now</span></div>
              <h3 className="case-t" id="learnify-t">Learnify</h3>
              <p>A production-grade e-learning platform. It started as my internship MVP at Xebia, then I rebuilt it as an event-driven system: an API, a worker and an AI microservice, coordinated through RabbitMQ.</p>
              <ul className="bullets">
                <li>Transactional outbox + RabbitMQ with retries, dead-letter queues, idempotent consumers and a refund saga</li>
                <li>RAG study assistant on Gemini embeddings + Qdrant, tuned on an eval set to 12/12 hit@6, with cited answers</li>
                <li>Rotating refresh tokens, TOTP 2FA, RBAC, HMAC-signed webhooks and an append-only audit log</li>
              </ul>
              <Tags items={["MERN", "Redis", "RabbitMQ", "Elasticsearch", "Qdrant", "OpenTelemetry", "Docker"]} />
              <ProjectActions title="Learnify" live={site.links.learnifyLive} demo="learnify" repo={site.links.learnify} caseStudy="/work/learnify" />
            </div>
            <BrowserFrame src="/images/projects/learnify-player.webp" alt="Learnify lecture player with notes and course progress" url="learnify · lecture player" sizes="(max-width: 1000px) 100vw, 620px" className="tilt" demo="learnify" title="Learnify" />
          </div>
          <div className="feature-metrics">
            <LatencyPanel />
            <div className="bench-card">
              <div className="kicker" style={{ marginBottom: 20 }}>Load tests · before → after</div>
              <Benchmarks />
            </div>
          </div>
          <FlowWalkthrough />
        </article>

        <article className="case spot reveal" aria-labelledby="coach-t">
          <div className="case-coach">
            <div>
              <div className="idx"><b>02</b><span>Real client · Purnea</span><span className="live">in progress</span></div>
              <h3 className="case-t" id="coach-t">Coaching Institute Platform</h3>
              <p>A complete digital platform for my teacher&apos;s coaching institute, built from scratch. It replaces a broken site and will support up to 500 students, with an admin panel he runs himself.</p>
              <ul className="bullets">
                <li>Public website, plus student and parent logins</li>
                <li>Recorded lectures, notes and timetables in one place</li>
                <li>Fee tracking the institute manages without a developer</li>
              </ul>
            </div>
            <CoachingModules />
          </div>
        </article>

        <div className="two">
          <article className="case spot reveal" aria-labelledby="sc-t">
            <div className="idx"><b>03</b><span>Applied AI · Jan 2025 to now</span></div>
            <h3 className="case-t" id="sc-t">Sense-Cluster</h3>
            <p>A semantic Q&amp;A platform that catches duplicate questions before they&apos;re posted. Questions are embedded with all-mpnet-base-v2 and matched by cosine similarity in PostgreSQL + pgvector.</p>
            <BrowserFrame src="/images/projects/sensecluster.webp" alt="Sense-Cluster showing an existing answer for a reworded question, 90% similar" url="sense-cluster · duplicate found" className="card-shot" demo="sense-cluster" title="Sense-Cluster" />
            <DuplicateDemo />
            <Tags items={["FastAPI", "PostgreSQL", "pgvector", "Sentence-Transformers", "React"]} />
            <ProjectActions title="Sense-Cluster" demo="sense-cluster" repo={site.links.senseCluster} caseStudy="/work/sense-cluster" />
          </article>

          <article className="case spot reveal" aria-labelledby="inv-t">
            <div className="idx"><b>04</b><span>Industry · Jan to Aug 2026</span></div>
            <h3 className="case-t" id="inv-t">Innovaccer</h3>
            <p>Application Engineering Intern on a healthcare data platform. I resolved ~30 production bugs across FastAPI services and the React frontend, and shipped features in Rule Engine, Consent Management, Patient Search and Clinical Cards.</p>
            <div className="demo" role="img" aria-label="Illustration: a stale search record is brought back in line with the MongoDB source">
              <div className="kicker" style={{ marginBottom: 14 }}>ProfileSyncJob · fixing drift</div>
              <div className="sync">
                <div className="store">
                  <div className="store-h">MongoDB · source</div>
                  <div className="rec"><span>record A</span><span>v12</span></div>
                  <div className="rec"><span>record B</span><span>v7</span></div>
                  <div className="rec"><span>record C</span><span>v3</span></div>
                </div>
                <div className="pipe" />
                <div className="store">
                  <div className="store-h">Elasticsearch · search</div>
                  <div className="rec"><span>record A</span><span className="ver"><span className="old">v11</span><span className="new">v12</span></span></div>
                  <div className="rec"><span>record B</span><span>v7</span></div>
                  <div className="rec"><span>record C</span><span>v3</span></div>
                </div>
              </div>
              <div className="sync-cap">Illustration only, no real data. Search stays consistent with the source of truth.</div>
            </div>
            <ul className="bullets">
              <li>Traced each production bug to its root cause and shipped tested fixes</li>
              <li>Fixed MongoDB ↔ Elasticsearch sync drift in patient search</li>
              <li>Worked in an Agile/Scrum pod with QA and product</li>
            </ul>
            <Tags items={["FastAPI", "React", "MongoDB", "Elasticsearch", "Agile / Scrum"]} />
            <div className="actions">
              <a className="act act-ghost" href={site.certificate} {...external}>View certificate <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        </div>

        <div className="more-h">
          <h3 className="kicker">More builds</h3>
        </div>
        <div className="bento">
          <article className="case spot reveal bento-wide" aria-labelledby="algo-t">
            <div className="bento-wide-grid">
              <div>
                <div className="idx"><b>05</b><span>Visualization</span><span className="live">in progress</span></div>
                <h3 className="case-t" id="algo-t">AlgoVerse</h3>
                <p>An interactive algorithm visualizer where every topic is a short book: definition, a scrubbable visualizer, a clickable dry run, code and complexity. It has 65 topics so far, with C++, Java and Python code tested against the same vectors.</p>
                <BrowserFrame src="/images/projects/algoverse.webp" alt="AlgoVerse visualizing Quick Sort with the matching pseudocode" url="algoverse · quick sort" className="card-shot" demo="algoverse" title="AlgoVerse" />
                <ProjectActions title="AlgoVerse" demo="algoverse" />
                <Tags items={["Next.js", "TypeScript", "Turborepo", "SVG", "Vitest"]} />
              </div>
              <SortScrubber />
            </div>
          </article>

          <article className="case spot reveal" aria-labelledby="ajaia-t">
            <div className="idx"><b>06</b><span>Full stack · Nov 2026</span></div>
            <h3 className="case-t" id="ajaia-t">Ajaia Docs</h3>
            <p>A collaborative document editor with rich text, debounced autosave, .docx and Markdown import, and sharing as editor or viewer. Access is enforced on the server, backed by 22 unit tests and 19 HTTP access-control checks.</p>
            <BrowserFrame src="/images/projects/ajaia-docs.webp" alt="Ajaia Docs editor with the share panel open" url="ajaia-docs · share" className="card-shot" demo="ajaia-docs" title="Ajaia Docs" />
            <AclMatrix />
            <Tags items={["Next.js", "TypeScript", "TipTap", "Prisma", "PostgreSQL"]} />
            <ProjectActions title="Ajaia Docs" live={site.links.ajaiaLive} demo="ajaia-docs" repo={site.links.ajaia} />
          </article>

          <article className="case spot reveal" aria-labelledby="desk-t">
            <div className="idx"><b>07</b><span>Full stack · Nov 2026</span></div>
            <h3 className="case-t" id="desk-t">HelpDesk</h3>
            <p>A support ticket system where users raise tickets and admins triage and resolve them. Seven domain events drive the activity log and notifications, with an analytics dashboard and 43 integration tests against real MongoDB.</p>
            <BrowserFrame src="/images/projects/helpdesk.webp" alt="HelpDesk admin dashboard with ticket KPIs and charts" url="helpdesk · admin dashboard" className="card-shot" demo="helpdesk" title="HelpDesk" />
            <TicketStates />
            <Tags items={["Node.js", "Express", "MongoDB", "React", "Docker"]} />
            <ProjectActions title="HelpDesk" live={site.links.helpdeskLive} demo="helpdesk" repo={site.links.helpdesk} />
          </article>
        </div>
      </section>

      <section className="sec" id="experience" aria-labelledby="exp-title">
        <SectionHead index="02" label="Experience" id="exp-title" title={<>Where I&apos;ve <em>shipped.</em></>} />
        <ol className="timeline">
          {experience.map((e) => (
            <li className="tl-item spot reveal" key={e.company}>
              <span className="tl-dot" aria-hidden="true" />
              <div className="tl-date">{e.dates}</div>
              <div className="tl-body">
                <div className="tl-head">
                  <h3 className="exp-co">{e.company}</h3>
                  {e.certificate && <a className="link-arrow" style={{ fontSize: 14 }} href={site.certificate} {...external}>Certificate <span aria-hidden="true">↗</span></a>}
                </div>
                <div className="exp-role">{e.role}</div>
                <ul className="exp-list">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec" id="stack" aria-labelledby="stack-title">
        <SectionHead index="03" label="Capabilities" id="stack-title" title={<>Tools, with <em>evidence.</em></>} side="No skill bars. Each group points to the work that uses it." />
        <div className="cap-grid">
          {capabilities.map((c) => (
            <div className="cap-card spot reveal" key={c.name}>
              <h3 className="cap-name">{c.name}</h3>
              <div className="cap-tools">{c.tools.map((t) => <span key={t}>{t}</span>)}</div>
              <div className="cap-ev">used in <Link href={c.href}>{c.evidence}</Link></div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" id="about" aria-labelledby="about-title">
        <SectionHead index="04" label="About" id="about-title" title={<>The person behind <em>the p95.</em></>} />
        <div className="about">
          <figure className="photo reveal">
            <Image
              src="/images/abhinav-portrait.webp"
              alt="Abhinav Kumar in a black shirt and glasses, standing with hands in pockets against a dark grey wall"
              fill
              sizes="(max-width: 1000px) 420px, 400px"
              style={{ objectFit: "cover" }}
            />
            <figcaption>{site.location}</figcaption>
          </figure>
          <div className="reveal">
            <p className="about-t">With a handful of demo courses, nobody noticed the bug. At nine thousand, it <em>took 8 seconds.</em></p>
            <p className="about-p">That&apos;s the kind of problem I go looking for. A k6 run showed Learnify&apos;s catalog returning a 3.5 MB response, and paginating it took the journey p95 from 8.27 s to 25 ms. At Innovaccer it meant tracing production bugs to their root cause, and fixing the drift between MongoDB and the search index.</p>
            <p className="about-p">I studied Computer Science at UPES Dehradun on a full merit scholarship. Right now I&apos;m building the digital platform for my teacher&apos;s coaching institute in Purnea, which replaces a broken site and will support up to 500 students.</p>
          </div>
          <div className="facts reveal">
            <div className="fact"><div className="fact-k">Education</div><div className="fact-v"><b>B.Tech CS</b>Full Stack AI · UPES · CGPA 8.29</div></div>
            <div className="fact"><div className="fact-k">Scholarship</div><div className="fact-v"><b>100% merit</b>top 50 students</div></div>
            <div className="fact"><div className="fact-k">Problem solving</div><div className="fact-v"><b>1000+</b>problems · Codeforces 1200+</div></div>
          </div>
        </div>
      </section>

      <section className="contact reveal" id="contact" aria-labelledby="contact-title">
        <div className="contact-glow" aria-hidden="true" />
        <div className="kicker">05 · Contact</div>
        <h2 className="contact-t" id="contact-title">Let&apos;s build something<br />that <em>holds up.</em></h2>
        <div className="c-row">
          <CopyEmail />
          <div className="c-links">
            <a href={site.links.linkedin} {...external}>LinkedIn ↗</a>
            <a href={site.links.github} {...external}>GitHub ↗</a>
            <a href={site.links.codeforces} {...external}>Codeforces ↗</a>
            <a href={site.links.leetcode} {...external}>LeetCode ↗</a>
          </div>
        </div>
      </section>
    </>
  );
}
