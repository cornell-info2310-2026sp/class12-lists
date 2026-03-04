import { useState } from "react"
import AccordionItem from "./AccordionItem"

export default function Accordion() {
  const [expandedItem, setExpandedItem] = useState(0)

  return (
    <div id="accordionGroup" className="accordion">
      <AccordionItem title="What is a galaxy?"
        isExpanded={expandedItem === 0}
        onExpand={() => setExpandedItem(0)}
      >
        <p>
          A galaxy is a huge collection of stars, gas, and dust held together by gravity.
          Our solar system is part of the Milky Way galaxy.
        </p>
      </AccordionItem>

      <AccordionItem title="How do black holes work?"
        isExpanded={expandedItem === 1}
        onExpand={() => setExpandedItem(1)}
      >
        <p>
          A black hole is a region of space where gravity is so strong that nothing,
          not even light, can escape once it crosses the event horizon.
        </p>
      </AccordionItem>

      <AccordionItem title="What is a pulsar?"
        isExpanded={expandedItem === 2}
        onExpand={() => setExpandedItem(2)}
      >
        <p>
          A pulsar is a rapidly rotating neutron star that emits beams of radiation.
          As it spins, those beams sweep across space like a lighthouse signal.
        </p>
      </AccordionItem>
    </div>
  )
}
