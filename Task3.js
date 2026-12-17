const items = ["audi", "bmw", "mercedes", "toyota", "honda"];

function searchArray() {
  const query = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase();
  const resultDiv = document.getElementById("result");

  if (query === "") {
    resultDiv.textContent = "No matches found";
    return;
  }

  const foundItem = items.find(function (item) {
    return item.toLowerCase() === query;
  });

  if (foundItem) {
    const formatted = foundItem.charAt(0).toUpperCase() + foundItem.slice(1);
    resultDiv.innerHTML = `<span class="highlight">${formatted}</span>`;
  } else {
    resultDiv.textContent = "No matches found";
  }
}
