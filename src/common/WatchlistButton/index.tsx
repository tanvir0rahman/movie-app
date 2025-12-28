import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { useWatchlist } from "@/context/watchlistContext";
import { cn } from "@/utils/helper";

interface WatchlistButtonProps {
  id: number;
  title: string;
  poster_path: string;
  category: "movie" | "tv";
  className?: string;
}

const WatchlistButton = ({
  id,
  title,
  poster_path,
  category,
  className,
}: WatchlistButtonProps) => {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const isAdded = isInWatchlist(id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isAdded) {
      removeFromWatchlist(id);
    } else {
      addToWatchlist({ id, title, poster_path, category });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "p-2 rounded-full bg-black/60 hover:bg-black/80 transition-all duration-200",
        "text-white hover:scale-110 active:scale-95",
        className
      )}
      aria-label={isAdded ? "Remove from watchlist" : "Add to watchlist"}
    >
      {isAdded ? (
        <AiFillHeart className="w-5 h-5 text-red-500" />
      ) : (
        <AiOutlineHeart className="w-5 h-5" />
      )}
    </button>
  );
};

export default WatchlistButton;

