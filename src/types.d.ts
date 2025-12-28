export interface ITheme {
  title: string;
  icon: IconType;
}

export interface INavLink extends ITheme {
  path: string;
}

export interface IMovie {
  id: string;
  poster_path: string;
  original_title: string;
  title?: string;
  name: string;
  overview: string;
  backdrop_path: string
}

export interface IWatchlistItem {
  id: number;
  title: string;
  poster_path: string;
  category: 'movie' | 'tv';
  added_at: number;
}

