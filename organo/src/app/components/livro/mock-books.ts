import { Book } from './book';

export const books: Book[] = [
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: {
      id: 'technology',
      value: 'Tecnologia',
      books: [],
    },
    image:
      'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1436202607i/3735293.jpg',
    isFavorite: true,
  },
  {
    title: 'O Hobbit',
    author: 'J. R. R. Tolkien',
    genre: {
      id: 'fantasy',
      value: 'Fantasia',
      books: [],
    },
    image:
      'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1546071216i/5907.jpg',
    isFavorite: true,
  },
  {
    title: 'Dom Casmurro',
    author: 'Machado de Assis',
    genre: {
      id: 'classic',
      value: 'Clássicos',
      books: [],
    },
    image:
      'https://images.tcdn.com.br/img/img_prod/1271663/dom_casmurro_edicao_de_luxo_almofadada_89_1_038fb70c564eb50f71ea49f6027e827a.jpg',
    isFavorite: false,
  },
  {
    title: 'Não Me Faça Pensar',
    author: 'Steve Krug',
    genre: {
      id: 'ux-design',
      value: 'UX e Design',
      books: [],
    },
    image:
      'https://m.media-amazon.com/images/I/41kB7A6tSHL._SY445_SX342_ML2_.jpg',
    isFavorite: true,
  },
];
