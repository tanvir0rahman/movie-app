import { Link } from "react-router-dom";
import { AiOutlineHeart } from "react-icons/ai";

import { MovieCard } from "@/common";
import { useWatchlist } from "@/context/watchlistContext";
import { smallMaxWidth } from "@/styles";
import { IMovie } from "@/types";

const Watchlist = () => {
  const { items } = useWatchlist();

  // Convert watchlist items to IMovie format for MovieCard
  const movies: IMovie[] = items.map((item) => ({
    id: String(item.id),
    poster_path: item.poster_path,
    original_title: item.title,
    title: item.title,
    name: item.title,
    overview: "",
    backdrop_path: "",
  }));

  return (
    <>
      {/* Header */}
      <section className="w-full bg-gradient-to-b from-black/80 to-transparent pt-24 pb-8">
        <div className={`${smallMaxWidth}`}>
          <h1 className="text-3xl md:text-4xl font-bold text-white font-nunito flex items-center gap-3">
            <AiOutlineHeart className="text-red-500" />
            My Watchlist
          </h1>
          <p className="text-gray-400 mt-2">
            {items.length} {items.length === 1 ? "item" : "items"} saved
          </p>
        </div>
      </section>

      {/* Content */}
      <section className={`${smallMaxWidth} mt-6`}>
        {items.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 rounded-full bg-gray-800 flex items-center justify-center mb-6">
              <AiOutlineHeart className="w-12 h-12 text-gray-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-300 mb-2">
              Your watchlist is empty
            </h2>
            <p className="text-gray-500 mb-6 max-w-md">
              Start adding movies and TV shows to your watchlist by clicking the
              heart icon on any title.
            </p>
            <Link
              to="/"
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-medium transition-colors duration-200"
            >
              Browse Movies
            </Link>
          </div>
        ) : (
          /* Watchlist Grid */
          <div className="flex flex-wrap xs:gap-4 gap-[14px] justify-center">
            {items.map((item) => (
              <div
                key={`${item.category}-${item.id}`}
                className="flex flex-col xs:gap-4 gap-2 xs:max-w-[170px] max-w-[124px] rounded-lg lg:mb-6 md:mb-5 sm:mb-4 mb-[10px]"
              >
                <MovieCard
                  movie={movies.find((m) => m.id === String(item.id))!}
                  category={item.category}
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Watchlist;

