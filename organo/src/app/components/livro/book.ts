export interface LiteraryGenre {
  id: string;
  value: string;
  books: Book[];
}

export interface Book {
  title: string;
  author: string;
  image: string;
  isFavorite: boolean;
  genre: LiteraryGenre;
}
