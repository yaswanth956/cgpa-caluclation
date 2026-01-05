let subjects = [];

async function loadSubjects() {
  const branch = document.getElementById("branch").value;
  const sem = document.getElementById("semester").value;

  if (!branch || !sem) {
    alert("Please select branch and semester");
    return;
  }

  const res = await fetch(`${branch}.json`);
  const data = await res.json();

  subjects = data.semesters[sem] || [];

  const tbody = document.querySelector("#subjectsTable tbody");
  tbody.innerHTML = "";

  subjects.forEach((sub, i) => {
    tbody.innerHTML += `
      <tr>
      <td><strong>${sub.name}</strong></td>

        <td>${sub.credits}</td>
        <td>
          <select id="g${i}">
            <option value="">Grade</option>
            <option value="10">A+</option>
            <option value="9">A</option>
            <option value="8">B</option>
            <option value="7">C</option>
            <option value="6">D</option>
            <option value="5">E</option>
            <option value="0">F</option>
          </select>
        </td>
      </tr>
    `;
  });
}

function calculateSGPA() {
  let totalCredits = 0;
  let weightedSum = 0;

  subjects.forEach((sub, i) => {
    const grade = document.getElementById(`g${i}`).value;
    if (grade === "") return;

    totalCredits += sub.credits;
    weightedSum += sub.credits * grade;
  });

  if (totalCredits === 0) {
    alert("Please select grades");
    return;
  }

  const sgpa = (weightedSum / totalCredits).toFixed(2);
  document.getElementById("result").innerText = `SGPA = ${sgpa}`;
}
function toggleDark() {
    document.body.classList.toggle("dark");
  }
  