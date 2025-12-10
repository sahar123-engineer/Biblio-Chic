export interface Book {
  id?: number;
  title: string;
  author: string;
  genre: string;
  description: string;
  isbn: string;
  publicationYear: number;
  pageCount: number;
  coverImage: string;
  borrowed: boolean;
  borrowDate?: string;
  returnDate?: string;
  borrowerName?: string;
  borrowerEmail?: string;
  borrowerPhone?: string;
  rating: number;
  popularity: number; // 1-10 pour la directive de surligneur
}
