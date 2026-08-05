function gradeFor(score, max) {
  const pct = score / max;
  if (pct >= 0.9) return "A";
  if (pct >= 0.8) return "B";
  if (pct >= 0.7) return "C";
  if (pct >= 0.6) return "D";
  if (pct >= 0.5) return "E";
  return "F";
}

function setupGradeForm(subjects, totalMax) {
  const form = document.getElementById("grade-form");
  const resultsBox = document.getElementById("results");

  if (!form || !resultsBox) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;
    const rows = [];
    let totalScore = 0;

    subjects.forEach((s) => {
      const input = document.getElementById(s.key);
      const errorEl = document.getElementById(s.key + "-error");
      
      if (!input || !errorEl) return;

      const raw = input.value.trim();
      const val = Number(raw);

      if (raw === "" || isNaN(val) || val < 0 || val > s.max) {
        errorEl.textContent = `Enter 0-${s.max}`;
        valid = false;
      } else {
        errorEl.textContent = "";
        totalScore += val;
        rows.push({ label: s.label, score: val, max: s.max, grade: gradeFor(val, s.max) });
      }
    });

    if (!valid) {
      resultsBox.classList.remove("show");
      return;
    }

    const totalGrade = gradeFor(totalScore, totalMax);

    let html = "<table><thead><tr><th>Subject</th><th>Score</th><th>Grade</th></tr></thead><tbody>";
    rows.forEach((r) => {
      html += `<tr><td>${r.label}</td><td>${r.score}/${r.max}</td><td class="grade-${r.grade}">${r.grade}</td></tr>`;
    });
    html += `<tr class="total-row"><td>Total</td><td>${totalScore}/${totalMax}</td><td class="grade-${totalGrade}">${totalGrade}</td></tr>`;
    html += "</tbody></table>";

    resultsBox.innerHTML = html;
    resultsBox.classList.add("show");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const isSocialScience = window.location.pathname.includes("Social-Science");

  if (isSocialScience) {
    setupGradeForm(
      [
        { key: "khmer", label: "Khmer", max: 125 },
        { key: "math", label: "Math", max: 75 },
        { key: "environment", label: "Environmental Science", max: 50 },
        { key: "history", label: "History", max: 75 },
        { key: "geography", label: "Geography", max: 75 },
        { key: "moralcivics", label: "Moral Civics", max: 75 },
        { key: "english", label: "English", max: 50 },
      ],
      525
    );
  } else {
    setupGradeForm(
      [
        { key: "khmer", label: "Khmer", max: 75 },
        { key: "math", label: "Math", max: 125 },
        { key: "biology", label: "Biology", max: 75 },
        { key: "history", label: "History", max: 50 },
        { key: "chemistry", label: "Chemistry", max: 75 },
        { key: "physics", label: "Physics", max: 75 },
        { key: "english", label: "English", max: 50 },
      ],
      525
    );
  }
});