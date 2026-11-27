import { useState } from "react";
import FaqItem from "./FaqItem";
import SectionHeader from "./SectionHeader";

const answer =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id, ultricies semper metus. Nunc dapibus laoreet dolor nec imperdiet.";

const faqs = [
  { id: 1, question: "What other services are you compatible with?", answer },
  { id: 2, question: "What other services are you compatible with?", answer },
  { id: 3, question: "What other services are you compatible with?", answer },
  { id: 4, question: "What other services are you compatible with?", answer },
];

export default function Faq() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section className="container-x py-16">
      <SectionHeader
        title="Frequently Asked Questions"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id."
      />

      <div className="mx-auto mt-10 max-w-3xl space-y-3">
        {faqs.map((f) => (
          <FaqItem
            key={f.id}
            question={f.question}
            answer={f.answer}
            open={openId === f.id}
            onToggle={() => setOpenId(openId === f.id ? null : f.id)}
          />
        ))}
      </div>
    </section>
  );
}