let numbers = [];

const numInput = document.getElementById("numInput");
const errorMsg = document.getElementById("errorMsg");
const originalBox = document.getElementById("originalBox");
const evenBox = document.getElementById("evenBox");
const oddBox = document.getElementById("oddBox");

function renderPills(container, arr) {
  container.innerHTML = "";
  for (let i = 0; i < arr.length; i++) {
    const pill = document.createElement("span");
    pill.className = "pill";
    pill.textContent = arr[i];
    container.appendChild(pill);
  }
}

function addNumber() {
  const raw = numInput.value.trim();
  const num = Number(raw);

  if (raw === "" || !Number.isInteger(num)) {
    errorMsg.textContent = "Please enter a valid whole number.";
    return;
  }

  errorMsg.textContent = "";
  numbers.push(num);
  numInput.value = "";
  renderPills(originalBox, numbers);
}

function showEven() {
  const evenNums = numbers.filter(function (n) {
    return n % 2 === 0;
  });
  renderPills(evenBox, evenNums);
}

function showOdd() {
  const oddNums = numbers.filter(function (n) {
    return n % 2 !== 0;
  });
  renderPills(oddBox, oddNums);
}

function clearAll() {
  numbers = [];
  numInput.value = "";
  errorMsg.textContent = "";
  originalBox.innerHTML = "";
  evenBox.innerHTML = "";
  oddBox.innerHTML = "";
}
