const apiKey = "e1924f80aa824920a08175626250911";
const cityInput = document.getElementById("cityInput");
const cityName = document.getElementById("cityName");
const cityTemp = document.getElementById("cityTemp");
const cityCon = document.getElementById("cityCon");
const cityConI = document.getElementById("cityConI");


cityInput.addEventListener("input", function () {
  const query = cityInput.value.trim();
  if (!query) return;

  fetch(`https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${query}`)
    .then(res => res.json())
    .then(results => {
      if (results.length === 0) return;

      const city = results[0].name;

      return fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)
        .then(res => res.json())
        .then(data => {
          cityName.textContent = `${data.location.name}, ${data.location.country}`;
          cityTemp.textContent = `${data.current.temp_c}°C`;
          cityCon.src = `https:${data.current.condition.icon}`;
          cityCon.alt = data.current.condition.text;
          cityConI.textContent = data.current.condition.text;
        });
    })
});
