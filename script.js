//http://api.weatherapi.com/v1/current.json?key=cfabc4579fea45b0818134639261305&q=Moscow&aqi=no

const temperatureField = document.querySelector(".temp");
const locationField = document.querySelector(".time_location p");
const dateandTimeField = document.querySelector(".time_location span");
const conditionField = document.querySelector(".condition p");
const searchField = document.querySelector(".search_area");
const form = document.querySelector("form");
const weatherContainer = document.querySelector(".weather_container");

form.addEventListener("submit", searchForLocation);

let target = "Moscow";

const fetchResult = async (targetLocation) => {
  let url = `https://api.weatherapi.com/v1/current.json?key=cfabc4579fea45b0818134639261305&q=${targetLocation}&aqi=no`;
  const res = await fetch(url);

  const data = await res.json();
  console.log(data);

  let locationName = data.location.name;
  let time = data.location.localtime;
  let temp = data.current.temp_c;
  let condition = data.current.condition.text;

  updateDetails(temp, locationName, time, condition);
};

function updateDetails(temp, locationName, time, condition) {
  let splitDate = time.split(" ")[0];
  let splitTime = time.split(" ")[1];

  let currentDay = getDayName(new Date(splitDate).getDay());

  temperatureField.innerText = temp;
  locationField.innerText = locationName;
  dateandTimeField.innerText = `${splitDate} ${currentDay} ${splitTime}`;
  conditionField.innerText = condition;

  weatherContainer.style.visibility = "visible";
}

function searchForLocation(e) {
  e.preventDefault();

  target = searchField.value;
  fetchResult(target);
}

fetchResult(target);

function getDayName(number) {
  switch (number) {
    case 0:
      return "Sunday";
    case 1:
      return "Monday";
    case 2:
      return "Tuesday";
    case 3:
      return "Wednesday";
    case 4:
      return "Thursday";
    case 5:
      return "Friday";
    case 6:
      return "Saturday";
  }
}
