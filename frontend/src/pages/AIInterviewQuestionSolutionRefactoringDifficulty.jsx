import React, { useState } from "react";
import {
  Brain,
  Code2,
  CheckCircle2,
  AlertTriangle,
  Target,
  RefreshCw,
  ArrowRight,
} from "lucide-react";

const issues = [
  {
    title: "Redundant Loop",
    severity: "High",
    description: "The solution performs an unnecessary second traversal.",
  },
  {
    title: "Unclear Variable Names",
    severity: "Medium",
    description: "Several variables do not clearly communicate their purpose.",
  },
  {
    title: "Nested Condition",
    severity: "Medium",
    description: "The conditional structure can be simplified for readability.",
  },
];

export default function AIInterviewQuestionSolutionRefactoringDifficulty() {
  const [showIssues, setShowIssues] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [refreshed, setRefreshed] = useState(false);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">

      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-indigo-100 text-indigo-600">
          <Brain size={28} />
        </div>

        <div>
          <h1 className="text-2xl font-bold">
            AI Solution Refactoring Practice
          </h1>

          <p className="text-gray-500">
            Practice improving existing technical solutions for clarity,
            efficiency, and maintainability.
          </p>
        </div>
      </div>

      {/* Challenge */}
      <div className="bg-indigo-50 rounded-2xl p-6">

        <div className="flex items-center gap-5">

          <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">
            <Code2 className="text-indigo-600" size={32} />
          </div>

          <div>
            <p className="text-xs font-bold text-indigo-600">
              REFACTORING CHALLENGE
            </p>

            <h2 className="text-2xl font-black text-indigo-800 mt-1">
              Improve an existing solution
            </h2>

            <p className="text-gray-600 mt-2">
              Identify unnecessary complexity, improve readability, reduce
              redundant work, and explain why your changes are better.
            </p>
          </div>

        </div>

      </div>

      {/* Metrics */}
      <div className="bg-white rounded-2xl shadow p-6">

        <div className="grid md:grid-cols-5 gap-4">

          <div className="bg-indigo-50 rounded-xl p-5">
            <Code2 className="text-indigo-600" size={22} />
            <p className="text-sm text-gray-500 mt-3">
              Complexity
            </p>
            <p className="text-3xl font-black text-indigo-600">
              High
            </p>
          </div>

          <div className="bg-red-50 rounded-xl p-5">
            <AlertTriangle className="text-red-600" size={22} />
            <p className="text-sm text-gray-500 mt-3">
              Issues Found
            </p>
            <p className="text-3xl font-black text-red-600">
              3
            </p>
          </div>

          <div className="bg-orange-50 rounded-xl p-5">
            <Target className="text-orange-600" size={22} />
            <p className="text-sm text-gray-500 mt-3">
              Refactoring Score
            </p>
            <p className="text-3xl font-black text-orange-600">
              78%
            </p>
          </div>

          <div className="bg-green-50 rounded-xl p-5">
            <CheckCircle2 className="text-green-600" size={22} />
            <p className="text-sm text-gray-500 mt-3">
              Maintainability
            </p>
            <p className="text-3xl font-black text-green-600">
              84%
            </p>
          </div>

          <div className="bg-purple-50 rounded-xl p-5">
            <Target className="text-purple-600" size={22} />
            <p className="text-sm text-gray-500 mt-3">
              Difficulty
            </p>
            <p className="text-3xl font-black text-purple-600">
              7/10
            </p>
          </div>

        </div>
      </div>

      {/* Existing Solution */}
      <div className="bg-white rounded-2xl shadow p-6">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="font-bold text-lg">
              Existing Solution
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Review the implementation before making your improvements.
            </p>
          </div>

          <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold">
            Needs Refactoring
          </span>

        </div>

        <div className="bg-gray-900 rounded-2xl p-5 mt-5 overflow-x-auto">

          <pre className="text-sm text-gray-100">
{`function findDuplicates(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        if (!result.includes(arr[i])) {
          result.push(arr[i]);
        }
      }
    }
  }

  for (let i = 0; i < result.length; i++) {
    console.log(result[i]);
  }

  return result;
}`}
          </pre>

        </div>

      </div>

      {/* Refactoring Tasks */}
      <div className="bg-white rounded-2xl shadow p-6">

        <h2 className="font-bold text-lg">
          Refactoring Tasks
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Improve the solution without changing its expected behavior.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mt-6">

          {[
            "Identify unnecessary complexity",
            "Improve variable and function naming",
            "Reduce redundant operations",
            "Improve code structure",
            "Preserve expected behavior",
            "Explain each major change",
          ].map((task, index) => (

            <div
              key={task}
              className="border rounded-xl p-4 flex items-center gap-3"
            >

              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                {index + 1}
              </div>

              <span className="font-semibold">
                {task}
              </span>

            </div>
          ))}

        </div>

      </div>

      {/* Detected Issues */}
      <div className="bg-white rounded-2xl shadow p-6">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="font-bold text-lg">
              AI Detected Refactoring Opportunities
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Review areas where the existing solution can be improved.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowIssues(!showIssues)}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
          >
            {showIssues ? "Hide Issues" : "Show Issues"}
          </button>

        </div>

        {showIssues && (
          <div className="space-y-4 mt-6">

            {issues.map((issue) => (

              <div
                key={issue.title}
                className="border rounded-2xl p-5"
              >

                <div className="flex items-center justify-between">

                  <h3 className="font-bold">
                    {issue.title}
                  </h3>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      issue.severity === "High"
                        ? "bg-red-100 text-red-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {issue.severity}
                  </span>

                </div>

                <p className="text-gray-600 mt-2">
                  {issue.description}
                </p>

              </div>
            ))}

          </div>
        )}

      </div>

      {/* Suggested Refactoring */}
      <div className="bg-green-50 rounded-2xl p-6">

        <div className="flex gap-4">

          <CheckCircle2
            className="text-green-600 shrink-0"
            size={30}
          />

          <div>

            <p className="text-xs font-bold text-green-600">
              AI REFACTORING GUIDANCE
            </p>

            <h2 className="text-xl font-bold text-green-800 mt-1">
              Replace repeated searching with a Set.
            </h2>

            <p className="text-gray-600 mt-2">
              A Set can track already-seen values and avoid repeatedly scanning
              the result array. This can simplify the implementation and reduce
              unnecessary work.
            </p>

            <div className="bg-white rounded-xl p-5 mt-5">

              <p className="text-xs font-bold text-gray-500">
                EXPECTED IMPROVEMENT
              </p>

              <div className="grid md:grid-cols-3 gap-4 mt-4">

                <div>
                  <p className="text-xs text-gray-500">
                    ORIGINAL
                  </p>
                  <p className="font-black text-red-600">
                    O(n²)
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    REFACTORED
                  </p>
                  <p className="font-black text-green-600">
                    O(n)
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    READABILITY
                  </p>
                  <p className="font-black text-indigo-600">
                    Improved
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Explanation Practice */}
      <div className="bg-orange-50 rounded-2xl p-6">

        <div className="flex gap-4">

          <Brain
            className="text-orange-600 shrink-0"
            size={30}
          />

          <div>

            <p className="text-xs font-bold text-orange-600">
              INTERVIEW PRACTICE
            </p>

            <h2 className="text-xl font-bold text-orange-800 mt-1">
              Explain why your refactoring is better.
            </h2>

            <p className="text-gray-600 mt-2">
              Don't only show the new code. Explain what was changed, why it
              was necessary, and how it affects complexity, readability, and
              maintainability.
            </p>

            <div className="bg-white rounded-xl p-5 mt-5">

              <p className="text-xs font-bold text-gray-500">
                INTERVIEWER FOLLOW-UP
              </p>

              <p className="font-semibold text-orange-700 mt-2">
                "What trade-offs did you introduce with your refactoring?"
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Evaluation */}
      <div className="bg-white rounded-2xl shadow p-6">

        <h2 className="font-bold text-lg">
          Refactoring Evaluation
        </h2>

        <div className="grid md:grid-cols-4 gap-4 mt-6">

          <div className="bg-indigo-50 rounded-xl p-5">
            <p className="text-xs text-gray-500">
              READABILITY
            </p>
            <p className="text-3xl font-black text-indigo-600 mt-1">
              88%
            </p>
          </div>

          <div className="bg-green-50 rounded-xl p-5">
            <p className="text-xs text-gray-500">
              EFFICIENCY
            </p>
            <p className="text-3xl font-black text-green-600 mt-1">
              92%
            </p>
          </div>

          <div className="bg-purple-50 rounded-xl p-5">
            <p className="text-xs text-gray-500">
              STRUCTURE
            </p>
            <p className="text-3xl font-black text-purple-600 mt-1">
              84%
            </p>
          </div>

          <div className="bg-orange-50 rounded-xl p-5">
            <p className="text-xs text-gray-500">
              EXPLANATION
            </p>
            <p className="text-3xl font-black text-orange-600 mt-1">
              79%
            </p>
          </div>

        </div>

      </div>

      {/* Analyze */}
      <div className="bg-white rounded-2xl shadow p-6">

        <div className="flex gap-4">

          <Brain
            className="text-indigo-600"
            size={30}
          />

          <div className="flex-1">

            <h2 className="font-bold text-lg">
              Analyze Refactoring
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Evaluate the candidate's improvements against the original
              implementation.
            </p>

            <button
              type="button"
              onClick={() => setAnalyzed(true)}
              className="mt-4 px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold flex items-center gap-2"
            >
              Run Refactoring Analysis
              <ArrowRight size={18} />
            </button>

            {analyzed && (
              <div className="bg-green-100 text-green-800 rounded-xl p-4 mt-4 font-semibold">
                Refactoring analysis completed successfully.
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Refresh */}
      <div className="bg-white rounded-2xl shadow p-6">

        <div className="flex gap-4">

          <RefreshCw
            className="text-indigo-600"
            size={30}
          />

          <div className="flex-1">

            <h2 className="font-bold text-lg">
              Generate New Refactoring Challenge
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Practice improving another existing interview solution.
            </p>

            <button
              type="button"
              onClick={() => setRefreshed(true)}
              className="mt-4 px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold flex items-center gap-2"
            >
              Generate Challenge
              <ArrowRight size={18} />
            </button>

            {refreshed && (
              <div className="bg-green-100 text-green-800 rounded-xl p-4 mt-4 font-semibold">
                New refactoring challenge generated successfully.
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Final Guidance */}
      <div className="bg-indigo-50 rounded-2xl p-6">

        <div className="flex gap-4">

          <CheckCircle2
            className="text-indigo-600"
            size={30}
          />

          <div>

            <p className="text-xs font-bold text-indigo-600">
              AI INTERVIEW PRINCIPLE
            </p>

            <h2 className="text-xl font-bold text-indigo-800 mt-1">
              Good engineers improve existing code, not just write new code.
            </h2>

            <p className="text-gray-600 mt-2">
              A strong refactoring answer should preserve behavior while
              improving readability, reducing unnecessary work, simplifying
              structure, and clearly explaining the trade-offs behind each
              change.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}