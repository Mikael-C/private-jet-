import Reveal from "./Reveal";
import DeskChat from "./DeskChat";

export default function Enquire() {
  return (
    <section id="enquire" className="oa-dark oa-dots oa-section">
      <div className="oa-wrap oa-enquire-grid">
        <Reveal style={{ minWidth: 0 }}>
          <p className="oa-eyebrow">Begin a journey</p>
          <h2 className="oa-h2" style={{ marginBottom: 22 }}>
            Tell us where. <span className="oa-em">A person takes it from there.</span>
          </h2>
          <p className="oa-lede" style={{ maxWidth: 480 }}>
            Bookings are never completed online. Answer a few quick questions and we connect you to a person — our desk, or the Curator who introduced you — whose first reply already carries real options.
          </p>
          <ul className="oa-ticks">
            <li>About a minute — only what we need to plan your flight</li>
            <li>An indicative price range before you share any details</li>
            <li>A person from our desk takes over — we aim to reply within 30 minutes</li>
          </ul>
        </Reveal>
        <DeskChat />
      </div>
    </section>
  );
}
