import { useState } from "react";

export default function ResourceAdditionsAccordion() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "▼ Resource additions" : "► Resource additions"}
      </button>
      {isOpen && <p>This is where additional equipment for resource recorded.</p>}
    </div>
  );}