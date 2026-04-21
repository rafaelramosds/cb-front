import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { PaginatedBooks } from '@/types/book';

interface BooksParams {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
}

export function useBooks(params: BooksParams = {}) {
  return useQuery({
    queryKey: ['books', params],
    queryFn: () =>
      api.get<PaginatedBooks>('/books', {
        search: params.search,
        category: params.category,
        page: params.page ?? 1,
        limit: params.limit ?? 10,
      }),
  });
}
