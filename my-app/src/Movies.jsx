import { Movie } from "./Movie";
import { StarRating } from "./StarRating";
import leo from "./assets/leo.jpg";
import puspha from "./assets/puspha.jpg";
import goat from "./assets/goat.jpg";
import amaran from "./assets/amaran.jpg";
import kgf from "./assets/kgf.jpg";

const movies = [
  {
    id: 1,
    name: "Leo",
    language: "Tamil",
    verdict: "Block buster",
    image: leo,
  },
  {
    id: 2,
    name: "Puspha",
    language: "Telugu",
    verdict: "Blockbuster",
    image: puspha,
  },
  {
    id: 3,
    name: "GOAT",
    language: "Tamil",
    verdict: "Blockbuster",
    image: goat,
  },
  {
    id: 4,
    name: "Amaran",
    language: "Tamil",
    verdict: "Blockbuster",
    image: amaran,
  },
  {
    id: 5,
    name: "KGF",
    language: "Kannada",
    verdict: "Blockbuster",
    image: kgf,
  },
];

export function Movies() {
  return (
    <>
      <div className="movies-container">
        {movies.map((movie) => (
          <Movie movie={movie} key={movie.id}>
            <StarRating 
            maxRating={5} 
            color='orange' 
             size={18} 
             messages={['very Bad','Bad','Okay','Better','Amazing']}
             defaultRating={3}/>
          </Movie>
        ))}
      </div>
    </>
  );
}
