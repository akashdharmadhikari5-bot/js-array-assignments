let marks = [];

const markInput = document.getElementById("markInput");

function addMark() {
  const mark = Number(markInput.value);

  if (markInput.value === "" || isNaN(mark)) {
    alert("Please enter a valid mark.");
    return;
  }

  marks.push(mark);
  markInput.value = "";
}

function calculateMarks() {
  if (marks.length === 0) {
    alert("Please add at least one mark first.");
    return;
  }

  let total = 0;
  let highest = marks[0];
  let lowest = marks[0];

  for (let i = 0; i < marks.length; i++) {
    total += marks[i];
    if (marks[i] > highest) highest = marks[i];
    if (marks[i] < lowest) lowest = marks[i];
  }

  const average = (total / marks.length).toFixed(2);

  document.getElementById("total").textContent = total;
  document.getElementById("average").textContent = average;
  document.getElementById("highest").textContent = highest;
  document.getElementById("lowest").textContent = lowest;
}

function resetMarks() {
  marks = [];
  markInput.value = "";
  document.getElementById("total").textContent = "-";
  document.getElementById("average").textContent = "-";
  document.getElementById("highest").textContent = "-";
  document.getElementById("lowest").textContent = "-";
}
