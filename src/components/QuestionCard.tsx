import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuestionCardProps {
  number: number;
  question: string;
  answer: string;
  unitColor: string;
}

const QuestionCard = ({ number, question, answer, unitColor }: QuestionCardProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={cn(
        "group rounded-xl border border-border bg-card overflow-hidden transition-all duration-300",
        isOpen && "shadow-lg shadow-primary/5"
      )}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-start gap-4 p-5 text-left hover:bg-muted/50 transition-colors"
      >
        <span
          className={cn(
            "flex-shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br flex items-center justify-center text-sm font-bold text-white",
            unitColor
          )}
        >
          {number}
        </span>
        <span className="flex-1 font-medium text-card-foreground leading-relaxed pt-1">
          {question}
        </span>
        <ChevronDown
          className={cn(
            "flex-shrink-0 w-5 h-5 text-muted-foreground transition-transform duration-300 mt-1.5",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 pl-[4.5rem]">
            <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed whitespace-pre-line">
              {answer}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
