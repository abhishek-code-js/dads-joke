const url = "https://icanhazdadjoke.com/";

const btn = document.querySelector(".btn");
const result = document.querySelector(".result");

const fetchDadJoke = async () => {
  result.textContent = "Loading...";

  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "learning-app",
      },
    });
    if (!res.ok) {
      throw new Error("There was an error");
    }
    const data = await res.json();
    result.textContent = data.joke;
  } catch (error) {
    result.textContent = "There was an error...";
  }
};

btn.addEventListener("click", fetchDadJoke);

fetchDadJoke();
