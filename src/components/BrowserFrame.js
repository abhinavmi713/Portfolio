import Image from "next/image";
import DemoPlayer from "./DemoPlayer";

// A screenshot inside a minimal browser window. With `demo`, a play button over it opens the recorded demo.
export default function BrowserFrame({ src, alt, url, priority = false, sizes = "(max-width: 1000px) 100vw, 600px", className = "", demo, title }) {
  return (
    <figure className={`browser ${className}`}>
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dots"><i /><i /><i /></span>
        <span className="browser-url">{url}</span>
      </div>
      <div className="browser-shot">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover", objectPosition: "top" }} />
        {demo && <DemoPlayer slug={demo} title={title} variant="overlay" />}
      </div>
    </figure>
  );
}
