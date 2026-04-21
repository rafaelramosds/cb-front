export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  summary: string | null;
  coverUrl: string | null;
  createdAt: string;
}

export interface PaginatedBooks {
  data: Book[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
