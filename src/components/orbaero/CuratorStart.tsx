"use client";

/** "Start a conversation" for Curators: opens the desk chat on the Curator path and scrolls to it. */
export default function CuratorStart() {
  return (
    <a
      href="#enquire"
      className="oa-btn oa-btn-gold"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("oa-chat-start", { detail: "Become a Curator" }));
      }}
    >
      Start a conversation
    </a>
  );
}
