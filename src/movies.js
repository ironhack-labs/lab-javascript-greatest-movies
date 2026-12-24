
// Iteration 1: Get all directors
function getAllDirectors(moviesArray) {
  return moviesArray.map(movie => movie.director);
}

// Iteration 2: Count Steven Spielberg's Drama movies
function howManyMovies(moviesArray) {
  return moviesArray.filter(movie =>
    movie.director === "Steven Spielberg" &&
    movie.genre.includes("Drama")
  ).length;
}

// Iteration 3: Calculate the average score of all movies
function scoresAverage(moviesArray) {
  if (moviesArray.length === 0) return 0;

  const total = moviesArray.reduce((sum, movie) => {
    return sum + (Number(movie.score) || 0);
  }, 0);

  return Number((total / moviesArray.length).toFixed(2));
}

// Iteration 4: Calculate the average score of Drama movies
function dramaMoviesScore(moviesArray) {
  const dramaMovies = moviesArray.filter(movie =>
    movie.genre.includes("Drama")
  );

  if (dramaMovies.length === 0) return 0;

  const total = dramaMovies.reduce((sum, movie) => {
    return sum + (Number(movie.score) || 0);
  }, 0);

  return Number((total / dramaMovies.length).toFixed(2));
}

// Iteration 5: Order movies by year
function orderByYear(moviesArray) {
  return [...moviesArray].sort((a, b) => {
    if (a.year !== b.year) {
      return a.year - b.year;
    }

    return a.title.localeCompare(b.title);
  });
}

// Iteration 6: Return the first 20 movie titles alphabetically
function orderAlphabetically(moviesArray) {
  return [...moviesArray]
    .sort((a, b) => a.title.localeCompare(b.title))
    .slice(0, 20)
    .map(movie => movie.title);
}

// Iteration 7: Convert movie durations into minutes
function turnHoursToMinutes(moviesArray) {
  return moviesArray.map(movie => {
    const hoursMatch = movie.duration.match(/(\d+)\s*h/i);
    const minutesMatch = movie.duration.match(/(\d+)\s*min/i);

    const hours = hoursMatch ? Number(hoursMatch[1]) : 0;
    const minutes = minutesMatch ? Number(minutesMatch[1]) : 0;

    return {
      ...movie,
      duration: hours * 60 + minutes
    };
  });
}

// Iteration 8: Find the year with the best average score
function bestYearAvg(moviesArray) {
  if (moviesArray.length === 0) return null;

  const yearlyScores = moviesArray.reduce((acc, movie) => {
    if (!acc[movie.year]) {
      acc[movie.year] = {
        total: 0,
        count: 0
      };
    }

    acc[movie.year].total += movie.score;
    acc[movie.year].count++;

    return acc;
  }, {});

  const years = Object.keys(yearlyScores)
    .map(Number)
    .sort((a, b) => a - b);

  let bestYear = years[0];

  let bestAverage =
    yearlyScores[bestYear].total / yearlyScores[bestYear].count;

  for (const year of years) {
    const average =
      yearlyScores[year].total / yearlyScores[year].count;

    if (average > bestAverage) {
      bestAverage = average;
      bestYear = year;
    }
  }

  return `The best year was ${bestYear} with an average score of ${Number(bestAverage.toFixed(2))}`;
}
