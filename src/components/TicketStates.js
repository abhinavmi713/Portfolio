"use client";

import { useState } from "react";

// The real state machine from the HelpDesk backend (STATUS_TRANSITIONS).
const TRANSITIONS = {
  open: ["in_progress", "resolved", "closed"],
  in_progress: ["open", "resolved", "closed"],
  resolved: ["in_progress", "closed"],
  closed: ["open"],
};
const LABEL = { open: "Open", in_progress: "In progress", resolved: "Resolved", closed: "Closed" };

export default function TicketStates() {
  const [status, setStatus] = useState("open");
  const [log, setLog] = useState([{ id: 0, text: "ticket.created" }]);

  const move = (to) => {
    const events = ["ticket.status_changed", ...(to === "resolved" ? ["ticket.resolved"] : [])];
    setLog((l) => [...events.map((text, i) => ({ id: l[0].id + i + 1, text })).reverse(), ...l].slice(0, 3));
    setStatus(to);
  };

  return (
    <div className="demo" role="group" aria-label="Ticket status workflow">
      <div className="kicker" style={{ marginBottom: 12 }}>Status machine · tap a lit state</div>
      <div className="states">
        {Object.keys(TRANSITIONS).map((s) => {
          const allowed = TRANSITIONS[status].includes(s);
          return (
            <button
              key={s}
              type="button"
              className="state"
              data-state={s === status ? "current" : allowed ? "next" : "blocked"}
              disabled={!allowed}
              aria-current={s === status ? "true" : undefined}
              onClick={() => move(s)}
            >
              {LABEL[s]}
            </button>
          );
        })}
      </div>
      <ul className="events" aria-live="polite">
        {log.map((e) => (
          <li key={e.id}><span className="sig">●</span> {e.text}</li>
        ))}
      </ul>
      <div className="sync-cap">Each event writes the activity log and sends in-app and email notifications.</div>
    </div>
  );
}
