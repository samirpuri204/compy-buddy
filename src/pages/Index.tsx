import { useState } from "react";
import { Search, BookOpen, GraduationCap } from "lucide-react";
import { units } from "@/data/cfaQuestions";
import UnitSection from "@/components/UnitSection";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import QuestionCard from "@/components/QuestionCard";

const Index = () => {
  const [search, setSearch] = useState("");
  const [activeUnit, setActiveUnit] = useState<string | null>(null);

  const filteredUnits = units.map((unit) => ({
    ...unit,
    questions: unit.questions.filter(
      (q) =>
        q.question.toLowerCase().includes(search.toLowerCase()) ||
        q.answer.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((u) => u.questions.length > 0);

  const totalQuestions = units.reduce((sum, u) => sum + u.questions.length, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="relative max-w-5xl mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <GraduationCap className="w-4 h-4" />
            CFA Assignment — Complete Answers
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
            Computer Fundamentals
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              & Applications
            </span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            All {totalQuestions} questions answered in easy English — covering software, DBMS, networking, security & modern technology.
          </p>

          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search any question or topic..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-12 rounded-xl bg-card border-border text-base"
            />
          </div>
        </div>
      </header>

      {/* Nav pills */}
      <nav className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-3 flex gap-2 overflow-x-auto scrollbar-hide">
          {units.map((unit) => (
            <a
              key={unit.id}
              href={`#${unit.id}`}
              onClick={() => setActiveUnit(unit.id)}
              className={cn(
                "flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeUnit === unit.id
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <span>{unit.icon}</span>
              <span className="hidden sm:inline">{unit.title}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 py-10 space-y-16">
        {search ? (
          // Search results
          filteredUnits.length > 0 ? (
            filteredUnits.map((unit) => (
              <div key={unit.id}>
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span>{unit.icon}</span> {unit.title}
                  <span className="text-sm font-normal text-muted-foreground">
                    ({unit.questions.length} result{unit.questions.length > 1 ? "s" : ""})
                  </span>
                </h3>
                <div className="space-y-3">
                  {unit.questions.map((q) => (
                    <QuestionCard
                      key={q.id}
                      number={q.id}
                      question={q.question}
                      answer={q.answer}
                      unitColor={unit.color}
                    />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No questions found for "{search}"</p>
            </div>
          )
        ) : (
          // All units
          units.map((unit) => <UnitSection key={unit.id} unit={unit} />)
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        CFA Assignment — {totalQuestions} Questions & Answers • Computer Fundamentals & Applications
      </footer>
    </div>
  );
};

export default Index;
