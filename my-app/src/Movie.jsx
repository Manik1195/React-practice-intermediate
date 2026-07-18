

export function Movie({ movie, children }) {
  console.log(movie.image);
  return (
    <>
      <div className="movie-container">
        <div className="movie-name">
          <div className="image">
            <img src={movie.image} />
          </div>
          <div className="movie-content">
            <span>Movie :</span>
            <p>{movie.name}</p>
          </div>
        </div>
        <div className="movie-lang">
          <span>Language:</span>
          <p>{movie.language}</p>
        </div>
        <div className="movie-verdict">
          <span>Verdict:</span>
          <p>{movie.verdict}</p>
        </div>
        <div className="rating">{children}</div>
      </div>
    </>
  );
}
