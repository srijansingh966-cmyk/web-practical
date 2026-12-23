// Practical 4 – Unit 4: Interactive Student Marks Calculator

const subjects = [
  { id: "sub1", label: "Mathematics" },
  { id: "sub2", label: "Data Structures" },
  { id: "sub3", label: "Web Development" },
  { id: "sub4", label: "Computer Networks" },
  { id: "sub5", label: "Operating Systems" }
];

const studentNameInput = document.getElementById("student-name");
const calculateBtn = document.getElementById("calculate-btn");
const resetBtn = document.getElementById("reset-btn");
const errorBox = document.getElementById("error-box");
const resultCard = document.getElementById("result-card");

const outName = document.getElementById("out-name");
const outTotal = document.getElementById("out-total");
const outPercentage = document.getElementById("out-percentage");
const outGrade = document.getElementById("out-grade");
const outStatus = document.getElementById("out-status");
const outGradeBadge = document.getElementById("out-grade-badge");
const outRemark = document.getElementById("out-remark");

/**
 * Calculates total marks and percentage from an array of subject marks.
 * @param {number[]} marks
 * @returns {{ total: number, percentage: number }}
 */
function calculateTotalAndPercentage(marks) {
  let total = 0;
  for (let i = 0; i < marks.length; i++) {
    total += marks[i];
  }
  const maxTotal = marks.length * 100;
  const percentage = (total / maxTotal) * 100;
  return { total, percentage };
}

/**
 * Assigns grade, pass/fail status, and remark using conditional statements.
 * @param {number} percentage
 * @param {boolean} hasFailedSubject
 * @returns {{ grade: string, status: string, remark: string, badgeClass: string }}
 */
function determineGrade(percentage, hasFailedSubject) {
  if (hasFailedSubject) {
    return {
      grade: "F",
      status: "Fail",
      remark: "Scored below 33 in one or more subjects. Please focus on those subjects and try again.",
      badgeClass: "badge-fail"
    };
  }

  if (percentage >= 90) {
    return {
      grade: "A+",
      status: "Pass",
      remark: "Outstanding performance! Keep up the excellent work.",
      badgeClass: "badge-pass"
    };
  } else if (percentage >= 80) {
    return {
      grade: "A",
      status: "Pass",
      remark: "Excellent result with strong command across all subjects.",
      badgeClass: "badge-pass"
    };
  } else if (percentage >= 70) {
    return {
      grade: "B+",
      status: "Pass",
      remark: "Very good performance. A little more polish can take you to Grade A.",
      badgeClass: "badge-pass"
    };
  } else if (percentage >= 60) {
    return {
      grade: "B",
      status: "Pass",
      remark: "Good work! Consistent revision will help boost your score.",
      badgeClass: "badge-average"
    };
  } else if (percentage >= 50) {
    return {
      grade: "C",
      status: "Pass",
      remark: "Fair result. Aim higher by strengthening core concepts.",
      badgeClass: "badge-average"
    };
  } else if (percentage >= 33) {
    return {
      grade: "D",
      status: "Pass",
      remark: "Passed. Additional practice is recommended in weaker areas.",
      badgeClass: "badge-average"
    };
  } else {
    return {
      grade: "F",
      status: "Fail",
      remark: "Overall percentage is below the passing mark of 33%.",
      badgeClass: "badge-fail"
    };
  }
}

function clearValidationErrors() {
  errorBox.hidden = true;
  errorBox.textContent = "";
  studentNameInput.classList.remove("input-error");
  subjects.forEach((subject) => {
    document.getElementById(subject.id).classList.remove("input-error");
  });
}

function showError(message, invalidElement) {
  errorBox.textContent = message;
  errorBox.hidden = false;
  resultCard.hidden = true;
  if (invalidElement) {
    invalidElement.classList.add("input-error");
    invalidElement.focus();
  }
}

function handleCalculateClick() {
  clearValidationErrors();

  const studentName = studentNameInput.value.trim();
  if (!studentName) {
    showError("Please enter the student's name before calculating.", studentNameInput);
    return;
  }

  const marks = [];
  for (let i = 0; i < subjects.length; i++) {
    const inputEl = document.getElementById(subjects[i].id);
    const rawValue = inputEl.value.trim();

    if (rawValue === "") {
      showError(`Please enter marks for ${subjects[i].label}.`, inputEl);
      return;
    }

    const numericValue = Number(rawValue);
    if (!Number.isFinite(numericValue) || numericValue < 0 || numericValue > 100) {
      showError(
        `Invalid marks for ${subjects[i].label}. Please enter a number between 0 and 100.`,
        inputEl
      );
      return;
    }

    marks.push(numericValue);
  }

  const { total, percentage } = calculateTotalAndPercentage(marks);
  const hasFailedSubject = marks.some((mark) => mark < 33);
  const gradeInfo = determineGrade(percentage, hasFailedSubject);

  // Dynamically update DOM with results
  outName.textContent = studentName;
  outTotal.textContent = `${total % 1 === 0 ? total : total.toFixed(1)} / 500`;
  outPercentage.textContent = `${percentage.toFixed(2)}%`;
  outGrade.textContent = gradeInfo.grade;
  outStatus.textContent = gradeInfo.status;
  outRemark.textContent = gradeInfo.remark;

  outGradeBadge.textContent = `Grade ${gradeInfo.grade}`;
  outGradeBadge.className = `grade-badge ${gradeInfo.badgeClass}`;

  resultCard.hidden = false;
  resultCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function handleResetClick() {
  document.getElementById("marks-form").reset();
  clearValidationErrors();
  resultCard.hidden = true;
}

calculateBtn.addEventListener("click", handleCalculateClick);
resetBtn.addEventListener("click", handleResetClick);
