const dateInput = document.getElementById("planner-date");
const container = document.getElementById("planner-container");

function getDateKey() {
  return dateInput.value || new Date().toISOString().split("T")[0];
}

function saveTasks() {
  const data = [];
  document.querySelectorAll(".time-block").forEach((block) => {
    const label = block.querySelector("span").innerText;
    const checkbox = block.querySelector("input[type=checkbox]").checked;
    const text = block.querySelector("input[type=text]").value;
    data.push({ label, checkbox, text });
  });
  localStorage.setItem("planner-" + getDateKey(), JSON.stringify(data));
  alert("Saved for " + getDateKey());
}

function loadTasks() {
  const data = JSON.parse(localStorage.getItem("planner-" + getDateKey())) || [];
  document.querySelectorAll(".time-block").forEach((block, i) => {
    if (data[i]) {
      block.querySelector("input[type=checkbox]").checked = data[i].checkbox;
      block.querySelector("input[type=text]").value = data[i].text;
    }
  });
}

function exportPDF() {
  html2pdf().from(container).save(`planner-${getDateKey()}.pdf`);
}

function addTask() {
  const time = prompt("Enter time label (e.g. 9 AM):");
  const task = prompt("Enter task description:");
  if (!time || !task) return; 

  const grid = document.getElementById("planner-grid");
  const block = document.createElement("div");
  block.className = "time-block";
  block.innerHTML = `
    <span>${time}</span>
    <input type="checkbox">
    <input type="text" value="${task}">
    <button onclick="this.previousElementSibling.focus()">Edit</button>
  `;
  grid.appendChild(block);
}

dateInput.addEventListener("change", () => {
  loadTasks();
});

window.onload = () => {
  dateInput.value = new Date().toISOString().split("T")[0];
  loadTasks();
};
