import Link from "next/link";
import DemoPlayer from "./DemoPlayer";

const external = { target: "_blank", rel: "noopener noreferrer" };

// One consistent row of project actions, each a distinct kind of button:
// the live app, the recorded demo, the source, and the write-up.
export default function ProjectActions({ title, live, demo, repo, caseStudy, liveLabel = "Live app" }) {
  return (
    <div className="actions">
      {live && (
        <a className="act act-live" href={live} {...external}>
          <span className="live-dot" aria-hidden="true" />
          {liveLabel} <span aria-hidden="true">↗</span>
        </a>
      )}
      {demo && <DemoPlayer slug={demo} title={title} />}
      {repo && (
        <a className="act act-ghost" href={repo} {...external}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" /></svg>
          GitHub
        </a>
      )}
      {caseStudy && (
        <Link className="link-arrow act-case" href={caseStudy}>Case study <span aria-hidden="true">→</span></Link>
      )}
    </div>
  );
}
