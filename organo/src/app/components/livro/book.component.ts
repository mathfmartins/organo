import { Component } from '@angular/core';
import { Book } from './book';

@Component({
  selector: 'app-book',
  imports: [],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss',
})
export class BookComponent {
  book: Book = {
    title: 'O Senhor dos Anéis',
    author: 'J.R.R. Tolkien',
    image:
      'https://stories.cnnbrasil.com.br/wp-content/uploads/sites/9/2024/05/Reclam-10-3.png',
    favorite: false,
    kind: 'Ficção',
  };

  toggleFavorite() {
    this.book.favorite = !this.book.favorite;
  }
}
