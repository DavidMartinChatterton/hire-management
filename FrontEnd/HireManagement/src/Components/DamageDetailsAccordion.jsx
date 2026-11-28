import { useState } from "react";

export default function DamageDetailsAccordion() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "▼ Resource condition" : "► Resource condition"}
      </button>
      {isOpen && <p>This is where on and off hire machine damage is Recorder.</p>}
    </div>
  );}