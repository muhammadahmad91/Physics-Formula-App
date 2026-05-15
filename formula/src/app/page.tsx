import { formulas } from "@/data/formulas";
import FormulaCard from "@/components/FormulaCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050816] text-white p-6 md:p-10">
      <div className="text-center mb-14">
        <h1 className="text-6xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
          Physics Formula App
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Modern Physics Formula Collection
        </p>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
        {formulas.map((formula) => (
          <FormulaCard
            key={formula.title}
            title={formula.title}
            formula={formula.formula}
            description={formula.description}
            color={formula.color}
          />
        ))}
      </div>
    </main>
  );
}