const apiBody = document.querySelector(".api_body");
const apiUrl = "https://icanhazdadjoke.com/";

const fetchData = async () => {
  apiBody.innerHTML = "🤣 Fetching a fresh dad joke...";
  try {
    const res = await fetch(apiUrl, {
      headers: { Accept: "application/json" },
    });
    const data = await res.json();
    apiBody.innerHTML = `"${data.joke}"`;
  } catch (error) {
    apiBody.innerHTML = "😅 Oops! Something went wrong.";
    console.error(error);
  }
};

document.getElementById("fetchJoke").addEventListener("click", fetchData);

fetchData();

