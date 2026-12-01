const state = {
  films: [],
  searchTerm: "",
};

function createFilmTitle(film) {
  const filmTitle = document
    .getElementById("film-card")
    .content.cloneNode(true);

  filmTitle.querySelector("h3").textContent = film.title;
  filmTitle.querySelector("p").textContent = film.director;

  return filmTitle;
}

function render() {
  const filteredFilms = state.films.filter(function (film) {
    return film.title.includes(state.searchTerm);
  });
  const filmTitle = filteredFilms.map(createFilmTitle);

  document.getElementById("film-container").append(...filmTitle);
}

render();

const input = document.querySelector("input");
input.addEventListener("keyup", function () {
  state.searchTerm = input.value;
  document.getElementById("film-container").innerHTML = "";

  render();
});
