"use client";

type Props = {
  title: string;
  formula: string;
  description: string;
  color: string;
};

export default function FormulaCard({
  title,
  formula,
  description,
  color,
}: Props) {
  const copyFormula = () => {
    navigator.clipboard.writeText(formula);
    alert("Formula copied!");
  };

  return (
    <div
      className={`rounded-3xl p-[1px] bg-gradient-to-r ${color} hover:scale-[1.02] transition-all duration-300`}
    >
      <div className="h-full rounded-3xl bg-[#0B1120] p-6 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            {title}
          </h2>

          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
        </div>

        <div className="mt-6">
          <p className="text-3xl font-black text-cyan-300">
            {formula}
          </p>

          <p className="text-gray-400 mt-3">
            {description}
          </p>
        </div>

        <button
          onClick={copyFormula}
          className={`mt-6 w-full py-3 rounded-2xl bg-gradient-to-r ${color} text-white font-bold`}
        >
          Copy Formula
        </button>
      </div>
    </div>
  );
}