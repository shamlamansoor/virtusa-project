import { useState } from "react";
import { useNavigate } from "react-router-dom";

const STYLE_OPTIONS = ["Casual", "Formal", "Sporty"];
const COLOR_OPTIONS = ["Black", "White", "Blue", "Red"];
const CATEGORY_OPTIONS = ["Men", "Women", "Accessories"];

function QuizPage({ user }) {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState({
    style: "",
    color: "",
    category: ""
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSelect(field, value) {
    setAnswers((previous) => ({
      ...previous,
      [field]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!user?.uid) {
      setError("User session not found. Please login again.");
      return;
    }

    if (!answers.style || !answers.color || !answers.category) {
      setError("Please answer all quiz questions.");
      return;
    }

    console.log("Quiz selection:", answers);

    try {
      setSaving(true);
      const payload = {
        userId: user.uid,
        style: answers.style,
        color: answers.color,
        category: answers.category
      };

      const endpoints = [
        "http://localhost:5000/save-preferences",
        "http://localhost:5000/api/save-preferences"
      ];

      let response = null;
      let lastError = null;

      for (const endpoint of endpoints) {
        // Retry once per endpoint to handle temporary backend/DB hiccups.
        for (let attempt = 0; attempt < 2; attempt += 1) {
          response = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
          });

          if (response.ok) {
            break;
          }

          let errorBody = null;
          try {
            errorBody = await response.json();
          } catch {
            // Ignore JSON parse errors for non-JSON responses.
          }

          lastError = errorBody?.error
            ? `${errorBody.error} (${response.status})`
            : `Failed to save preferences (${response.status})`;

          // Endpoint doesn't exist, try next one immediately.
          if (response.status === 404) {
            break;
          }

          // Non-404 error on first attempt: retry same endpoint once.
          if (attempt === 0) {
            await new Promise((resolve) => setTimeout(resolve, 300));
            continue;
          }
        }

        if (response?.ok) {
          break;
        }
      }

      if (!response?.ok) {
        throw new Error(lastError || "Failed to save preferences.");
      }

      const responseBody = await response.json();
      console.log("Save preferences response:", responseBody);

      localStorage.setItem("quizResult", JSON.stringify(answers));

      setMessage("Preferences saved. Opening your result...");
      setTimeout(() => {
        navigate("/profile", { state: { quizCompleted: true, quizResult: answers } });
      }, 1000);
    } catch (saveError) {
      setError(saveError.message || "Failed to save preferences.");
    } finally {
      setSaving(false);
    }
  }

  function renderOptionButtons(field, options) {
    return (
      <div className="mt-3 flex flex-wrap gap-3">
        {options.map((option) => {
          const isSelected = answers[field] === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => handleSelect(field, option)}
              className={[
                "rounded-xl border px-4 py-2 text-sm font-medium transition",
                isSelected
                  ? "border-emerald-600 bg-emerald-600 text-white shadow"
                  : "border-slate-300 bg-white text-slate-700 hover:border-emerald-400"
              ].join(" ")}
            >
              {option}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-slate-100 px-4 py-10">
      <div className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <h1 className="text-3xl font-bold text-slate-900">Style Quiz</h1>
        <p className="mt-2 text-slate-600">Tell us your preferences to personalize recommendations.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-7">
          <section>
            <h2 className="text-base font-semibold text-slate-800">1. Preferred style</h2>
            {renderOptionButtons("style", STYLE_OPTIONS)}
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-800">2. Favorite color</h2>
            {renderOptionButtons("color", COLOR_OPTIONS)}
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-800">3. Category</h2>
            {renderOptionButtons("category", CATEGORY_OPTIONS)}
          </section>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {saving ? "Saving..." : "Submit"}
          </button>

          {message ? <p className="text-sm text-emerald-700">{message}</p> : null}
          {error ? <p className="text-sm text-rose-600">{error}</p> : null}
        </form>
      </div>
    </div>
  );
}

export default QuizPage;
