import { Component, input } from '@angular/core';
import { books } from '../livro/mock-books';
import { Book, LiteraryGenre } from '../livro/book';
import { BookComponent } from '../livro/book.component';

@Component({
  selector: 'app-genre',
  imports: [BookComponent],
  templateUrl: './genre.component.html',
  styleUrl: './genre.component.scss',
})
export class GenreComponent {
  genre = input.required<LiteraryGenre>();
}
