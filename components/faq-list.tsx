import { Minus, Plus } from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
};

export function FaqList({
  items,
  className = "",
}: {
  items: FaqItem[];
  className?: string;
}) {
  return (
    <div className={`faq-list${className ? ` ${className}` : ""}`}>
      {items.map((item, index) => (
        <details
          key={item.question}
          className="faq-item"
          open={index === 0}
          id={`faq-${index + 1}`}
        >
          <summary>
            <span>
              <span className="faq-item__number">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.question}
            </span>
            <span className="faq-item__toggle" aria-hidden="true">
              <Plus className="faq-item__plus" size={17} />
              <Minus className="faq-item__minus" size={17} />
            </span>
          </summary>
          <div className="faq-item__answer">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
