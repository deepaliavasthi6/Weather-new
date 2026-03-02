const API_KEY = "d5119af5f2d478cafbfb783752b63bef"; // 🔥 Put your real key here

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== "200") {
            alert("City not found!");
            return;
        }

        displayForecast(data);

    } catch (error) {
        alert("Error fetching data");
    }
}

function displayForecast(data) {

    const container = document.getElementById("forecastContainer");
    container.innerHTML = "";

    const dailyData = data.list.filter(item =>
        item.dt_txt.includes("12:00:00")
    ).slice(0, 5);

    const labels = [];
    const temps = [];

    dailyData.forEach(day => {

        const date = new Date(day.dt_txt).toDateString();
        const temp = day.main.temp;
        const humidity = day.main.humidity;
        const wind = day.wind.speed;
        const icon = day.weather[0].icon;

        let tempClass = "mild";
        if (temp > 30) tempClass = "hot";
        else if (temp < 15) tempClass = "cold";

        labels.push(date);
        temps.push(temp);

        container.innerHTML += `
            <div class="forecast-card">
                <h3>${date}</h3>
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
                <p class="${tempClass}">🌡 ${temp}°C</p>
                <p>💧 ${humidity}%</p>
                <p>🌬 ${wind} m/s</p>
            </div>
        `;
    });

    createChart(labels, temps);
}

function createChart(labels, temps) {

    const ctx = document.getElementById("weatherChart").getContext("2d");

    if (window.weatherChartInstance) {
        window.weatherChartInstance.destroy();
    }

    window.weatherChartInstance = new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Temperature °C",
                data: temps,
                borderColor: "#00c6ff",
                backgroundColor: "rgba(0,198,255,0.2)",
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: { color: "white" }
                }
            },
            scales: {
                x: { ticks: { color: "white" } },
                y: { ticks: { color: "white" } }
            }
        }
    });
}