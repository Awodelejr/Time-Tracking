const buttons = document.querySelectorAll(".timeframe-btn");
let data = [];
function updateDashboard(timeframe) {
  data.forEach((item) => {
    const idName = item.title.toLowerCase().replace(" ", "-");

    const currentEl = document.getElementById(`${idName}-current-hour`);
    const previousEl = document.querySelector(`.${idName}-previous-hours`);

    const current = item.timeframes[timeframe].current;
    const previous = item.timeframes[timeframe].previous;

    currentEl.textContent = current;

    let label;
    if (timeframe === "daily") label = "Yesterday";
    if (timeframe === "weekly") label = "Last Week";
    if (timeframe === "monthly") label = "Last Month";

    previousEl.textContent = `${label} - ${previous} hrs`;
  });
}
fetch("data.json")
  .then((response) => response.json())
  .then((jsonData) => {
    data = jsonData;
    updateDashboard("weekly");
  })
  .catch((error) => console.error("Error fetching data:", error));
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const timeframe = button.getAttribute("data-timeframe");
    updateDashboard(timeframe);
  });
});
