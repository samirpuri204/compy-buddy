import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Unit } from "@/data/cfaQuestions";
import QuestionCard from "./QuestionCard";
import { Button } from "./ui/button";

interface UnitSectionProps {
  unit: Unit;
}

const UnitSection = ({ unit }: UnitSectionProps) => {
  const [showAll, setShowAll] = useState(false);
  const [expandAll, setExpandAll] = useState(false);

  const visibleQuestions = showAll ? unit.questions : unit.questions.slice(0, 5);

  return (
    <section id={unit.id} className="scroll-mt-24">
      <div className="flex items-center gap-4 mb-6">
        <span className="text-3xl">{unit.icon}</span>
        <div>
          <h2 className="text-2xl font-bold text-foreground">{unit.title}</h2>
          <p className="text-sm text-muted-foreground">{unit.questions.length} Questions</p>
        </div>
      </div>

      <div className="space-y-3">
        {visibleQuestions.map((q) => (
          <QuestionCard
            key={q.id}
            number={q.id}
            question={q.question}
            answer={q.answer}
            unitColor={unit.color}
          />
        ))}
      </div>

      {unit.questions.length > 5 && (
        <div className="flex justify-center mt-4">
          <Button
            variant="ghost"
            onClick={() => setShowAll(!showAll)}
            className="text-primary gap-2"
          >
            {showAll ? (
              <>Show Less <ChevronUp className="w-4 h-4" /></>
            ) : (
              <>Show All {unit.questions.length} Questions <ChevronDown className="w-4 h-4" /></>
            )}
          </Button>
        </div>
      )}
    </section>
  );
};

export default UnitSection;
