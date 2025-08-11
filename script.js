const container = document.getElementById("countries-container");

// Function to display countries
function displayCountries(countriesList) {
  container.innerHTML = ""; // clear the container before displaying new data

  countriesList.forEach(country => {
    const card = document.createElement("div");
    card.className = "country-card";

    card.innerHTML = `
      <img src="${country.flag}" alt="${country.name} flag" width="100" />
      <h3>${country.name}</h3>
      <p><strong>Capital:</strong> ${country.capital}</p>
      <p><strong>Languages:</strong> ${country.languages.join(", ")}</p>
      <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
    `;

    container.appendChild(card);
  });
}

// Initial display of all countries
displayCountries(countries);




const resultMsg = document.getElementById("result-msg");
const searchInput = document.getElementById("search");

const nameBtn = document.getElementById("sort-name");
const capitalBtn = document.getElementById("sort-capital");
const populationBtn = document.getElementById("sort-population");

// Reset display when input is cleared
searchInput.addEventListener("input", () => {
  if (searchInput.value.trim() === "") {
    resultMsg.textContent = "";
    displayCountries(countries); // your existing function
  }
});

// Name Button
nameBtn.addEventListener("click", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = countries.filter(c =>
    c.name.toLowerCase().includes(keyword)
  );
  resultMsg.textContent = `${filtered.length} countries matched by name`;
  displayCountries(filtered);
});

// Capital Button
capitalBtn.addEventListener("click", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = countries.filter(c =>
    c.capital && c.capital.toLowerCase().includes(keyword)
  );
  resultMsg.textContent = `${filtered.length} countries matched by capital`;
  displayCountries(filtered);
});

// Population Button
populationBtn.addEventListener("click", () => {
  const number = Number(searchInput.value.trim());

  if (!number) {
    resultMsg.textContent = "❌ Please enter a valid number to filter by population";
    return;
  }

  const filtered = countries.filter(c => c.population >= number);
  resultMsg.textContent = `${filtered.length} countries with population ≥ ${number.toLocaleString()}`;
  displayCountries(filtered);
});












  
