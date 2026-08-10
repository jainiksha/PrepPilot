import React, { useMemo, useState } from "react";
import {
  Brain,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  TrendingUp,
  Target,
  RefreshCw,
  ArrowRight,
  Award,
  Lightbulb,
  ShieldCheck,
  Search,
  GitCompare,
  CircleAlert,
  BookOpen,
  Mic,
  BarChart3,
} from "lucide-react";

const AIInterviewAnswerContradictionExplainer = () => {
  const [selectedAnswer, setSelectedAnswer] = useState(0);
  const [activeTab, setActiveTab] = useState("analysis");
  const [analyzing, setAnalyzing] = useState(false);
  const [practicing, setPracticing] = useState(false);

  const answerSets = [
    {
      question:
        "What is the time complexity of searching in a binary search tree?",
      type: "Data Structures",
      contradictionLevel: "Moderate",
      consistencyScore: 68,

      answerOne: {
        label: "Earlier Answer",
        text:
          "Searching in a binary search tree takes O(log n) time because each comparison eliminates half of the remaining nodes.",
      },

      answerTwo: {
        label: "Later Answer",
        text:
          "Searching in a binary search tree takes O(n) time because we may need to visit every node in the tree.",
      },

      conflictingStatements: [
        {
          statementOne: "BST search takes O(log n) time.",
          statementTwo: "BST search takes O(n) time.",
          issue:
            "Both statements can be correct depending on whether the tree is balanced or skewed.",
        },
      ],

      explanation:
        "The two answers appear contradictory because the first answer describes the average or balanced-tree case, while the second describes the worst-case scenario. A binary search tree only guarantees O(log n) search when its height is logarithmic. In a highly unbalanced tree, the height can become O(n), making search O(n).",

      concept:
        "BST height and tree balance",

      corrected:
        "Searching in a binary search tree takes O(h), where h is the height of the tree. For a balanced BST, this is O(log n), while in the worst case of a skewed tree, it becomes O(n).",

      practiceQuestion:
        "Can you explain the difference between average and worst-case BST search complexity?",

      strengths: [
        "Understands the relationship between comparisons and tree traversal.",
        "Recognizes both logarithmic and linear complexity.",
        "Identifies that every node may need to be visited in some cases.",
      ],

      recommendations: [
        "Use O(h) as the general complexity first.",
        "Clearly distinguish balanced and skewed trees.",
        "Mention average-case and worst-case behavior separately.",
      ],
    },

    {
      question:
        "Is an API responsible for storing application data?",
      type: "General Technical",
      contradictionLevel: "High",
      consistencyScore: 54,

      answerOne: {
        label: "Earlier Answer",
        text:
          "An API is an interface that allows applications to access data and functionality from a backend system.",
      },

      answerTwo: {
        label: "Later Answer",
        text:
          "The API stores the application's data and manages the database directly.",
      },

      conflictingStatements: [
        {
          statementOne:
            "An API provides access to data and functionality.",
          statementTwo:
            "An API stores application data.",
          issue:
            "An API exposes an interface, while data storage is normally handled by backend services and databases.",
        },
      ],

      explanation:
        "The statements mix up the responsibilities of an API with those of the backend and database. An API defines how software communicates with a service. The backend may process requests and interact with a database, while the database stores persistent data. An API can expose data without being responsible for storing that data itself.",

      concept:
        "API, backend, and database responsibilities",

      corrected:
        "An API provides a defined interface for communicating with a backend service. The backend handles application logic and may interact with a database, while the database is responsible for persistent data storage.",

      practiceQuestion:
        "Explain the roles of an API, backend service, and database in a web application.",

      strengths: [
        "Understands that APIs allow systems to communicate.",
        "Recognizes that APIs can expose application data.",
        "Understands that backend systems process API requests.",
      ],

      recommendations: [
        "Separate interface responsibilities from storage responsibilities.",
        "Learn the relationship between API, backend, and database layers.",
        "Use a simple request-response example when explaining APIs.",
      ],
    },

    {
      question:
        "When should you use an array instead of a linked list?",
      type: "Data Structures",
      contradictionLevel: "Low",
      consistencyScore: 82,

      answerOne: {
        label: "Earlier Answer",
        text:
          "Arrays are usually better when we need frequent random access because indexed access is O(1).",
      },

      answerTwo: {
        label: "Later Answer",
        text:
          "Linked lists are always faster than arrays because inserting elements is O(1).",
      },

      conflictingStatements: [
        {
          statementOne:
            "Arrays are preferable for frequent random access.",
          statementTwo:
            "Linked lists are always faster than arrays.",
          issue:
            "The second statement is too broad because linked-list insertion is only O(1) when the insertion position or node is already known.",
        },
      ],

      explanation:
        "The statements conflict because the later answer treats linked lists as universally faster. Linked lists can provide efficient insertion and deletion when the relevant node is already available, but they have slower random access and additional pointer overhead. Arrays are often preferable when indexed access and cache locality are important.",

      concept:
        "Data structure trade-offs",

      corrected:
        "Arrays are generally preferable when frequent indexed access is required. Linked lists can be useful when frequent insertions or deletions occur at known positions, but they do not provide O(1) random access.",

      practiceQuestion:
        "Compare arrays and linked lists based on access, insertion, memory, and practical performance.",

      strengths: [
        "Correctly identifies O(1) indexed array access.",
        "Understands that data structures should be selected based on usage.",
        "Recognizes insertion as an important comparison factor.",
      ],

      recommendations: [
        "Avoid absolute statements such as 'always faster'.",
        "Consider the position of insertion when discussing complexity.",
        "Include memory overhead and cache locality in comparisons.",
      ],
    },
  ];

  const selected = answerSets[selectedAnswer];

  const overallScore = useMemo(() => {
    return Math.round(
      answerSets.reduce(
        (sum, answer) => sum + answer.consistencyScore,
        0
      ) / answerSets.length
    );
  }, []);

  const handleAnalyze = () => {
    setAnalyzing(true);

    setTimeout(() => {
      setAnalyzing(false);
      setActiveTab("analysis");
    }, 800);
  };

  const handlePractice = () => {
    setPracticing(true);

    setTimeout(() => {
      setPracticing(false);
      setActiveTab("practice");
    }, 500);
  };

  const getScoreColor = (score) => {
    if (score >= 85) return "text-green-600";
    if (score >= 70) return "text-orange-500";
    return "text-red-600";
  };

  const getLevelColor = (level) => {
    if (level === "Low") {
      return "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400";
    }

    if (level === "Moderate") {
      return "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400";
    }

    return "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400";
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] px-4 sm:px-6 py-10">
      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-10">

          <div className="w-16 h-16 rounded-2xl bg-violet-100 dark:bg-violet-900/20 flex items-center justify-center shrink-0">
            <GitCompare
              size={34}
              className="text-violet-600"
            />
          </div>

          <div>

            <h1 className="text-3xl font-bold">
              AI Interview Answer Contradiction Explainer
            </h1>

            <p className="text-gray-500 mt-2 leading-6">
              Detect inconsistent interview answers, understand why they
              conflict, and practice clearer and more consistent explanations.
            </p>

          </div>

        </div>

        {/* Overview Cards */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white dark:bg-[#111827] rounded-3xl shadow p-6 text-center">

            <MessageSquare
              className="mx-auto text-blue-600"
              size={30}
            />

            <p className="text-gray-500 mt-4">
              Answer Pairs Analyzed
            </p>

            <p className="text-5xl font-black mt-3">
              28
            </p>

          </div>

          <div className="bg-white dark:bg-[#111827] rounded-3xl shadow p-6 text-center">

            <AlertTriangle
              className="mx-auto text-orange-500"
              size={30}
            />

            <p className="text-gray-500 mt-4">
              Contradictions Found
            </p>

            <p className="text-5xl font-black mt-3">
              9
            </p>

          </div>

          <div className="bg-white dark:bg-[#111827] rounded-3xl shadow p-6 text-center">

            <ShieldCheck
              className="mx-auto text-green-600"
              size={30}
            />

            <p className="text-gray-500 mt-4">
              Consistency Score
            </p>

            <p className="text-5xl font-black mt-3">
              {overallScore}%
            </p>

          </div>

          <div className="bg-white dark:bg-[#111827] rounded-3xl shadow p-6 text-center">

            <TrendingUp
              className="mx-auto text-violet-600"
              size={30}
            />

            <p className="text-gray-500 mt-4">
              Improvement
            </p>

            <p className="text-5xl font-black mt-3">
              +21%
            </p>

          </div>

        </div>

        {/* AI Banner */}

        <div className="mt-10 bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 rounded-3xl p-8 sm:p-10 text-white">

          <div className="flex items-center gap-3 mb-5">

            <Brain size={32} />

            <h2 className="text-2xl sm:text-3xl font-bold">
              AI Contradiction Analysis Engine
            </h2>

          </div>

          <p className="leading-8 text-white/90 max-w-5xl">
            AI compares answers given across an interview to identify
            potentially conflicting statements. Instead of simply showing
            a warning, it explains the underlying concept, identifies why
            the answers appear inconsistent, and suggests a technically
            consistent response.
          </p>

        </div>

        {/* Answer Selector */}

        <div className="mt-10 bg-white dark:bg-[#111827] rounded-3xl shadow p-6 sm:p-8">

          <div className="flex items-center gap-3 mb-8">

            <Search className="text-violet-600" />

            <h2 className="text-2xl font-bold">
              Select Answer Pair
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {answerSets.map((answer, index) => (

              <button
                key={index}
                type="button"
                onClick={() => setSelectedAnswer(index)}
                className={`text-left rounded-2xl border p-6 transition hover:-translate-y-1 ${
                  selectedAnswer === index
                    ? "border-violet-500 bg-violet-50 dark:bg-violet-900/10"
                    : "border-gray-200 dark:border-white/10"
                }`}
              >

                <div className="flex items-center justify-between gap-3">

                  <span className="inline-block px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300 text-sm">
                    {answer.type}
                  </span>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${getLevelColor(
                      answer.contradictionLevel
                    )}`}
                  >
                    {answer.contradictionLevel}
                  </span>

                </div>

                <h3 className="font-bold text-lg mt-5 leading-7">
                  {answer.question}
                </h3>

                <div className="flex items-center gap-2 mt-5">

                  <span
                    className={`font-bold ${getScoreColor(
                      answer.consistencyScore
                    )}`}
                  >
                    {answer.consistencyScore}%
                  </span>

                  <span className="text-sm text-gray-500">
                    consistency
                  </span>

                </div>

              </button>

            ))}

          </div>

        </div>

        {/* Selected Question */}

        <div className="mt-10 bg-white dark:bg-[#111827] rounded-3xl shadow p-6 sm:p-8">

          <p className="text-sm text-gray-500">
            Interview Question
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold mt-3">
            {selected.question}
          </h2>

          <span className="inline-block mt-5 px-4 py-2 rounded-full bg-violet-100 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300">
            {selected.type}
          </span>

        </div>

        {/* Analyze */}

        <div className="mt-8 flex justify-center">

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={analyzing}
            className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-violet-600 text-white font-bold text-lg hover:bg-violet-700 transition disabled:opacity-60"
          >

            {analyzing ? (
              <>
                <RefreshCw
                  size={22}
                  className="animate-spin"
                />

                Analyzing Contradictions...
              </>
            ) : (
              <>
                <Sparkles size={22} />

                Analyze Answer Consistency
              </>
            )}

          </button>

        </div>

        {/* Tabs */}

        <div className="mt-10 flex flex-wrap gap-3">

          {[
            ["analysis", "Contradiction Analysis"],
            ["comparison", "Compare Answers"],
            ["explanation", "AI Explanation"],
            ["corrected", "Consistent Answer"],
            ["practice", "Practice Response"],
          ].map(([value, label]) => (

            <button
              key={value}
              type="button"
              onClick={() => setActiveTab(value)}
              className={`px-5 py-3 rounded-xl font-semibold ${
                activeTab === value
                  ? "bg-violet-600 text-white"
                  : "bg-white dark:bg-[#111827] shadow text-gray-600 dark:text-gray-300"
              }`}
            >
              {label}
            </button>

          ))}

        </div>

        {/* Analysis */}

        {activeTab === "analysis" && (

          <div className="mt-6 grid lg:grid-cols-2 gap-8">

            <div className="bg-white dark:bg-[#111827] rounded-3xl shadow p-7">

              <div className="flex items-center gap-3 mb-7">

                <BarChart3 className="text-violet-600" />

                <h2 className="text-2xl font-bold">
                  Answer Consistency Score
                </h2>

              </div>

              <div className="flex items-center justify-center py-6">

                <div className="relative w-48 h-48 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">

                  <div className="text-center">

                    <p
                      className={`text-5xl font-black ${getScoreColor(
                        selected.consistencyScore
                      )}`}
                    >
                      {selected.consistencyScore}%
                    </p>

                    <p className="text-gray-500 mt-2">
                      Consistency
                    </p>

                  </div>

                </div>

              </div>

              <div className="w-full h-4 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">

                <div
                  className="h-full bg-gradient-to-r from-red-500 to-violet-600"
                  style={{
                    width: `${selected.consistencyScore}%`,
                  }}
                />

              </div>

              <p className="text-gray-500 mt-5 leading-6">
                The consistency score indicates how well the user's
                explanations remain aligned across different points in
                the interview.
              </p>

            </div>

            <div className="bg-white dark:bg-[#111827] rounded-3xl shadow p-7">

              <div className="flex items-center gap-3 mb-7">

                <CircleAlert className="text-orange-500" />

                <h2 className="text-2xl font-bold">
                  Contradiction Summary
                </h2>

              </div>

              <div className="text-center py-4">

                <span
                  className={`inline-block px-5 py-2 rounded-full font-bold ${getLevelColor(
                    selected.contradictionLevel
                  )}`}
                >
                  {selected.contradictionLevel} Contradiction Risk
                </span>

              </div>

              <div className="space-y-4 mt-5">

                {selected.conflictingStatements.map(
                  (item, index) => (

                    <div
                      key={index}
                      className="rounded-2xl bg-orange-50 dark:bg-orange-900/10 p-5"
                    >

                      <p className="text-sm text-gray-500">
                        Conflict {index + 1}
                      </p>

                      <div className="mt-3 space-y-3">

                        <div className="rounded-xl bg-white dark:bg-gray-800 p-4">

                          <p className="font-semibold text-red-600">
                            "{item.statementOne}"
                          </p>

                        </div>

                        <div className="flex justify-center">

                          <ArrowRight
                            size={20}
                            className="text-gray-400 rotate-90"
                          />

                        </div>

                        <div className="rounded-xl bg-white dark:bg-gray-800 p-4">

                          <p className="font-semibold text-orange-600">
                            "{item.statementTwo}"
                          </p>

                        </div>

                      </div>

                      <p className="text-gray-500 mt-4 leading-6">
                        {item.issue}
                      </p>

                    </div>

                  )
                )}

              </div>

            </div>

          </div>
        )}

        {/* Comparison */}

        {activeTab === "comparison" && (

          <div className="mt-6 bg-white dark:bg-[#111827] rounded-3xl shadow p-7">

            <div className="flex items-center gap-3 mb-8">

              <GitCompare className="text-violet-600" />

              <h2 className="text-2xl font-bold">
                Related Answers
              </h2>

            </div>

            <div className="grid lg:grid-cols-2 gap-7">

              <div className="rounded-2xl border border-orange-200 dark:border-orange-900/30 bg-orange-50 dark:bg-orange-900/10 p-6">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center">

                    <span className="font-black text-orange-600">
                      01
                    </span>

                  </div>

                  <div>

                    <p className="text-sm text-gray-500">
                      Earlier in Interview
                    </p>

                    <h3 className="font-bold text-lg">
                      {selected.answerOne.label}
                    </h3>

                  </div>

                </div>

                <p className="text-lg leading-8 mt-6">
                  {selected.answerOne.text}
                </p>

              </div>

              <div className="rounded-2xl border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 p-6">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/20 flex items-center justify-center">

                    <span className="font-black text-red-600">
                      02
                    </span>

                  </div>

                  <div>

                    <p className="text-sm text-gray-500">
                      Later in Interview
                    </p>

                    <h3 className="font-bold text-lg">
                      {selected.answerTwo.label}
                    </h3>

                  </div>

                </div>

                <p className="text-lg leading-8 mt-6">
                  {selected.answerTwo.text}
                </p>

              </div>

            </div>

            <div className="mt-8 flex items-center justify-center">

              <div className="px-5 py-3 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 font-bold">
                Potential Inconsistency Detected
              </div>

            </div>

          </div>
        )}

        {/* Explanation */}

        {activeTab === "explanation" && (

          <div className="mt-6 grid lg:grid-cols-2 gap-8">

            <div className="bg-white dark:bg-[#111827] rounded-3xl shadow p-7">

              <div className="flex items-center gap-3 mb-7">

                <Brain className="text-violet-600" />

                <h2 className="text-2xl font-bold">
                  Why Do These Answers Conflict?
                </h2>

              </div>

              <div className="rounded-2xl bg-violet-50 dark:bg-violet-900/10 border border-violet-200 dark:border-violet-900/30 p-6">

                <p className="text-lg leading-8">
                  {selected.explanation}
                </p>

              </div>

            </div>

            <div className="bg-white dark:bg-[#111827] rounded-3xl shadow p-7">

              <div className="flex items-center gap-3 mb-7">

                <Target className="text-blue-600" />

                <h2 className="text-2xl font-bold">
                  Concept Requiring Clarification
                </h2>

              </div>

              <div className="rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-900/30 p-7">

                <p className="text-sm text-gray-500">
                  Focus Area
                </p>

                <h3 className="text-2xl font-bold mt-3">
                  {selected.concept}
                </h3>

                <p className="text-gray-500 mt-4 leading-7">
                  Understanding this concept will help you keep your
                  explanations consistent when the interviewer asks
                  follow-up questions.
                </p>

              </div>

              <button
                type="button"
                className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
              >
                <BookOpen size={18} />
                Review Concept
              </button>

            </div>

          </div>
        )}

        {/* Corrected Answer */}

        {activeTab === "corrected" && (

          <div className="mt-6 bg-white dark:bg-[#111827] rounded-3xl shadow p-7">

            <div className="flex items-center justify-between gap-5 mb-7">

              <div className="flex items-center gap-3">

                <ShieldCheck className="text-green-600" />

                <h2 className="text-2xl font-bold">
                  Suggested Consistent Explanation
                </h2>

              </div>

              <span className="px-4 py-2 rounded-full bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400 font-semibold">
                AI Suggested
              </span>

            </div>

            <div className="rounded-2xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/30 p-7">

              <p className="text-lg leading-8">
                {selected.corrected}
              </p>

            </div>

            <div className="mt-8 grid md:grid-cols-3 gap-5">

              <div className="rounded-2xl bg-gray-50 dark:bg-gray-800 p-5">

                <p className="text-sm text-gray-500">
                  Consistency
                </p>

                <p className="text-3xl font-black text-green-600 mt-2">
                  94%
                </p>

              </div>

              <div className="rounded-2xl bg-gray-50 dark:bg-gray-800 p-5">

                <p className="text-sm text-gray-500">
                  Concept Clarity
                </p>

                <p className="text-3xl font-black text-violet-600 mt-2">
                  91%
                </p>

              </div>

              <div className="rounded-2xl bg-gray-50 dark:bg-gray-800 p-5">

                <p className="text-sm text-gray-500">
                  Follow-up Readiness
                </p>

                <p className="text-3xl font-black text-blue-600 mt-2">
                  88%
                </p>

              </div>

            </div>

          </div>
        )}

        {/* Practice */}

        {activeTab === "practice" && (

          <div className="mt-6 grid lg:grid-cols-2 gap-8">

            <div className="bg-white dark:bg-[#111827] rounded-3xl shadow p-7">

              <div className="flex items-center gap-3 mb-7">

                <Mic className="text-violet-600" />

                <h2 className="text-2xl font-bold">
                  Practice Corrected Response
                </h2>

              </div>

              <div className="rounded-2xl bg-violet-50 dark:bg-violet-900/10 border border-violet-200 dark:border-violet-900/30 p-6">

                <p className="text-sm text-gray-500">
                  Practice Question
                </p>

                <p className="text-xl font-bold mt-3 leading-8">
                  {selected.practiceQuestion}
                </p>

              </div>

              <button
                type="button"
                onClick={handlePractice}
                disabled={practicing}
                className="w-full mt-6 inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 disabled:opacity-60"
              >

                {practicing ? (
                  <>
                    <RefreshCw
                      size={20}
                      className="animate-spin"
                    />
                    Preparing Practice...
                  </>
                ) : (
                  <>
                    <Mic size={20} />
                    Start Practice Response
                  </>
                )}

              </button>

            </div>

            <div className="bg-white dark:bg-[#111827] rounded-3xl shadow p-7">

              <div className="flex items-center gap-3 mb-7">

                <Lightbulb className="text-yellow-500" />

                <h2 className="text-2xl font-bold">
                  Practice Tips
                </h2>

              </div>

              <div className="space-y-4">

                {selected.recommendations.map(
                  (recommendation, index) => (

                    <div
                      key={index}
                      className="flex gap-4 rounded-2xl bg-gray-50 dark:bg-gray-800 p-5"
                    >

                      <CheckCircle2
                        className="text-green-600 shrink-0"
                        size={22}
                      />

                      <p className="leading-6">
                        {recommendation}
                      </p>

                    </div>

                  )
                )}

              </div>

            </div>

          </div>
        )}

        {/* What Went Well */}

        <div className="mt-10 bg-white dark:bg-[#111827] rounded-3xl shadow p-6 sm:p-8">

          <div className="flex items-center gap-3 mb-8">

            <Award className="text-green-600" />

            <h2 className="text-2xl font-bold">
              What You Are Already Doing Well
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-5">

            {selected.strengths.map(
              (strength, index) => (

                <div
                  key={index}
                  className="rounded-2xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/30 p-6"
                >

                  <CheckCircle2
                    className="text-green-600"
                    size={24}
                  />

                  <p className="font-semibold mt-4 leading-6">
                    {strength}
                  </p>

                </div>

              )
            )}

          </div>

        </div>

        {/* Contradiction Categories */}

        <div className="mt-10 bg-white dark:bg-[#111827] rounded-3xl shadow p-6 sm:p-8">

          <div className="flex items-center gap-3 mb-8">

            <BarChart3 className="text-violet-600" />

            <h2 className="text-2xl font-bold">
              Answer Consistency Categories
            </h2>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              {
                title: "Concept Consistency",
                score: 88,
                example: "Same technical meaning",
                icon: "🧠",
              },
              {
                title: "Technical Precision",
                score: 84,
                example: "Accurate terminology",
                icon: "💻",
              },
              {
                title: "Reasoning Consistency",
                score: 71,
                example: "Consistent reasoning",
                icon: "🔗",
              },
              {
                title: "Follow-up Readiness",
                score: 79,
                example: "Can defend explanations",
                icon: "🎯",
              },
            ].map((item) => (

              <div
                key={item.title}
                className="rounded-2xl border border-gray-200 dark:border-white/10 p-6"
              >

                <div className="text-4xl">
                  {item.icon}
                </div>

                <h3 className="font-bold text-lg mt-4">
                  {item.title}
                </h3>

                <p className="text-3xl font-black text-violet-600 mt-3">
                  {item.score}%
                </p>

                <p className="text-sm text-gray-500 mt-2">
                  {item.example}
                </p>

                <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 mt-5 overflow-hidden">

                  <div
                    className="h-full bg-gradient-to-r from-violet-500 to-indigo-600"
                    style={{
                      width: `${item.score}%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* AI Principles */}

        <div className="mt-10 bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 rounded-3xl p-8 sm:p-10 text-white">

          <div className="flex items-center gap-3 mb-6">

            <Sparkles size={30} />

            <h2 className="text-3xl font-bold">
              AI Consistency Principles
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="rounded-2xl bg-white/10 p-6">

              <p className="text-4xl">
                🎯
              </p>

              <h3 className="text-xl font-bold mt-4">
                Define the Context
              </h3>

              <p className="text-white/80 mt-3 leading-6">
                Explain whether your statement refers to average,
                best-case, or worst-case behavior.
              </p>

            </div>

            <div className="rounded-2xl bg-white/10 p-6">

              <p className="text-4xl">
                🔗
              </p>

              <h3 className="text-xl font-bold mt-4">
                Keep Reasoning Aligned
              </h3>

              <p className="text-white/80 mt-3 leading-6">
                Make sure your reasoning supports the same technical
                concept throughout the interview.
              </p>

            </div>

            <div className="rounded-2xl bg-white/10 p-6">

              <p className="text-4xl">
                💡
              </p>

              <h3 className="text-xl font-bold mt-4">
                Correct Yourself Clearly
              </h3>

              <p className="text-white/80 mt-3 leading-6">
                If you realize an earlier statement was incomplete,
                clarify it openly instead of defending an inaccurate claim.
              </p>

            </div>

          </div>

        </div>

        {/* Progress Tracking */}

        <div className="mt-10 bg-white dark:bg-[#111827] rounded-3xl shadow p-6 sm:p-8">

          <div className="flex items-center gap-3 mb-8">

            <TrendingUp className="text-green-600" />

            <h2 className="text-2xl font-bold">
              Answer Consistency Progress
            </h2>

          </div>

          <div className="grid md:grid-cols-4 gap-6">

            {[
              {
                label: "Week 1",
                score: 62,
              },
              {
                label: "Week 2",
                score: 69,
              },
              {
                label: "Week 3",
                score: 76,
              },
              {
                label: "Current",
                score: overallScore,
              },
            ].map((item) => (

              <div
                key={item.label}
                className="rounded-2xl bg-gray-50 dark:bg-gray-800 p-6 text-center"
              >

                <p className="text-sm text-gray-500">
                  {item.label}
                </p>

                <p className="text-4xl font-black text-violet-600 mt-3">
                  {item.score}%
                </p>

                <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 mt-5">

                  <div
                    className="h-full bg-violet-600 rounded-full"
                    style={{
                      width: `${item.score}%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* AI Recommendation */}

        <div className="mt-10 bg-white dark:bg-[#111827] rounded-3xl shadow p-6 sm:p-8">

          <div className="flex items-center gap-3 mb-8">

            <Brain className="text-violet-600" />

            <h2 className="text-2xl font-bold">
              AI Personalized Recommendation
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="rounded-2xl border border-gray-200 dark:border-white/10 p-6">

              <p className="text-sm text-gray-500">
                Current Strength
              </p>

              <h3 className="text-xl font-bold mt-2">
                Technical Understanding
              </h3>

              <p className="text-gray-500 mt-3 leading-6">
                You understand the core concepts, but some answers use
                broad statements that can create apparent contradictions.
              </p>

            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-white/10 p-6">

              <p className="text-sm text-gray-500">
                Biggest Opportunity
              </p>

              <h3 className="text-xl font-bold mt-2">
                Clarify Conditions
              </h3>

              <p className="text-gray-500 mt-3 leading-6">
                Specify whether you are discussing average, best-case,
                worst-case, or context-specific behavior.
              </p>

            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-white/10 p-6">

              <p className="text-sm text-gray-500">
                Next Practice Goal
              </p>

              <h3 className="text-xl font-bold mt-2">
                Practice Consistent Explanations
              </h3>

              <p className="text-gray-500 mt-3 leading-6">
                Practice explaining the same concept using different
                questions while keeping the underlying explanation aligned.
              </p>

            </div>

          </div>

        </div>

        {/* Final Score */}

        <div className="mt-10 bg-white dark:bg-[#111827] rounded-3xl shadow p-6 sm:p-8">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

            <div>

              <h2 className="text-2xl font-bold">
                Overall Answer Consistency Score
              </h2>

              <p className="text-gray-500 mt-3 leading-7 max-w-2xl">
                Your answers show a developing level of consistency.
                Continue practicing precise explanations and clearly state
                the conditions behind technical claims.
              </p>

            </div>

            <div className="text-center">

              <p className="text-7xl font-black text-violet-600">
                {overallScore}%
              </p>

              <p className="text-gray-500 mt-2">
                Developing Consistency
              </p>

            </div>

          </div>

          <div className="mt-8 w-full h-5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">

            <div
              className="h-full bg-gradient-to-r from-violet-500 to-indigo-600"
              style={{
                width: `${overallScore}%`,
              }}
            />

          </div>

        </div>

        {/* Final AI Insight */}

        <div className="mt-10 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 rounded-3xl p-8 sm:p-10 text-white shadow-xl">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

            <div>

              <div className="flex items-center gap-3 mb-4">

                <Brain size={30} />

                <h2 className="text-3xl font-bold">
                  AI Final Insight
                </h2>

              </div>

              <p className="leading-8 text-white/90 max-w-3xl">
                Contradictory-looking answers do not always mean that you
                lack knowledge. Sometimes the difference comes from
                discussing different conditions, assumptions, or complexity
                cases. The best approach is to identify the exact context,
                explain the relevant cases, and give one consistent
                explanation that you can confidently defend during
                follow-up questions.
              </p>

            </div>

            <div className="text-center shrink-0">

              <div className="text-6xl">
                🔗
              </div>

              <h3 className="mt-4 text-2xl font-bold">
                Consistency
              </h3>

              <p className="text-5xl font-black">
                {overallScore}%
              </p>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default AIInterviewAnswerContradictionExplainer;