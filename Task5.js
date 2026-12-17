let names = [];

const nameInput = document.getElementById("nameInput");
const nameList = document.getElementById("nameList");

function renderNames() {
  nameList.innerHTML = "";

  for (let i = 0; i < names.length; i++) {
    const span = document.createElement("span");
    const suffix = i < names.length - 1 ? ", " : "";
    span.textContent = names[i] + suffix;
    nameList.appendChild(span);
  }
}

function addName() {
  const name = nameInput.value.trim();
  if (name === "") return;

  names.push(name);
  nameInput.value = "";
  renderNames();
}

function sortNames() {
  names.sort(function (a, b) {
    return a.localeCompare(b, undefined, { sensitivity: "base" });
  });
  renderNames();
}

function resetNames() {
  names = [];
  nameInput.value = "";
  nameList.innerHTML = "";
}
