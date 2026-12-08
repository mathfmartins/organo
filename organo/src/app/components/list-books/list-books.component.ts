import { Component, OnInit } from '@angular/core';
import { Book, LiteraryGenre } from '../livro/book';
import { books } from '../livro/mock-books';
import { GenreComponent } from '../genre/genre.component';

@Component({
  selector: 'app-list-books',
  imports: [GenreComponent],
  templateUrl: './list-books.component.html',
  styleUrl: './list-books.component.scss',
})
export class ListBooksComponent implements OnInit {
  public genres: LiteraryGenre[] = [];
  booksByGenre: Map<string, Book[]> = new Map();

  ngOnInit(): void {
    books.forEach((book) => {
      if (!this.booksByGenre.has(book.genre.id)) {
        this.booksByGenre.set(book.genre.id, []);
      }
      this.booksByGenre.get(book.genre.id)?.push(book);
    });

    this.genres = Array.from(this.booksByGenre.keys()).map((genreId) => {
      const genreBooks = this.booksByGenre.get(genreId) || [];
      return {
        id: genreId,
        value: genreBooks[0]?.genre.value || '',
        books: genreBooks,
      };
    });
  }
}
