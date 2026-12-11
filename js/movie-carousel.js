
export function initMovieCarousel() {

    // MOVIE CAROUSEL
    const movieWrappers = document.querySelectorAll(".movie-wrapper");

    movieWrappers.forEach(wrapper => {

        const movieList = wrapper.querySelector(".movie-list");

        const prevButton = wrapper.querySelector(".prev");
        const nextButton = wrapper.querySelector(".next");

        nextButton.addEventListener("click", () => {

            movieList.scrollBy({
                left: movieList.clientWidth,
                behavior: "smooth"
            });

        });

        prevButton.addEventListener("click", () => {

            movieList.scrollBy({
                left: -movieList.clientWidth,
                behavior: "smooth"
            });

        });

    });

}
