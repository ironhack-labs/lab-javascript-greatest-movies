const movies = require("./data.js");

// Iteration 1: All directors? - Get the array of all directors.
// _Bonus_: It seems some of the directors had directed multiple movies so they will pop up multiple times in the array of directors.
// How could you "clean" a bit this array and make it unified (without duplicates)?
function getAllDirectors(moviesArray) {
    return moviesArray.map((movie) => movie.director);
    //return [...new Set(directors)];
    //return directors;
   
}
// Clean the array of directors to remove duplicates
function getUniqueDirectors(moviesArray) {
    const directors = getAllDirectors(moviesArray);
    return directors.filter((director, index)=> directors.indexOf(director) === index);
}
// Iteration 2: Steven Spielberg. The best? - How many drama movies did STEVEN SPIELBERG direct?
function howManyMovies(moviesArray) {
    if(!moviesArray.length) return 0;
    return moviesArray.filter(
(movie) => movie.director === "Steven Spielberg" && movie.genre.includes("Drama")
    ).length;       
}

// Iteration 3: All scores average - Get the average of all scores with 2 decimals
function scoresAverage(moviesArray) {
    if(!moviesArray.length) return 0;
    const totalScore = moviesArray.reduce((acc, movie) => {
        if (typeof movie.score === "number") {
            return acc + movie.score;
        }
        return acc;
    }, 0);
    const averageScore = totalScore / moviesArray.length;
    return Number(averageScore.toFixed(2)); 
}

// Iteration 4: Drama movies - Get the average of Drama Movies
function dramaMoviesScore(moviesArray) {
    const dramaMovies = moviesArray.filter((movie) => movie.genre.includes("Drama"));
    return scoresAverage(dramaMovies);
}

// Iteration 5: Ordering by year - Order by year, ascending (in growing order)
function orderByYear(moviesArray) {
      return moviesArray.slice().sort((a, b) => {
    if (a.year !== b.year) {
      return a.year - b.year;
    }
    return a.title.localeCompare(b.title);
  });
}
// Iteration 6: Alphabetic Order - Order by title and print the first 20 titles
function orderAlphabetically(moviesArray) {
   
  return moviesArray
    .map((movie) => movie.title)
    .sort((a, b) => a.localeCompare(b))
    .slice(0, 20);
}

// BONUS - Iteration 7: Time Format - Turn duration of the movies from hours to minutes
function turnHoursToMinutes(moviesArray) {
    return moviesArray.map((movie) => {
        const [hours, minutes] = movie.duration.split('h ');
        const totalMinutes = parseInt(hours) * 60 + parseInt(minutes);
        return { ...movie, duration: totalMinutes };
    }); 

}

// BONUS - Iteration 8: Best yearly score average - Best yearly score average
function bestYearAvg(moviesArray) {}


 console.log(getAllDirectors(movies));
 console.log("Moyenne des scores :", scoresAverage(movies));
 console.log("Moyenne des films de drame :", dramaMoviesScore(movies));
 console.log("Films triés par année :", orderByYear(movies));
 console.log(turnHoursToMinutes(movies));