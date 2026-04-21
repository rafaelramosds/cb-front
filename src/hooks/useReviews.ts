import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Review } from '@/types/review';
import { ReviewDto } from '@/lib/validators';

export function useReviews(bookId: string) {
  return useQuery({
    queryKey: ['reviews', bookId],
    queryFn: () => api.get<Review[]>(`/books/${bookId}/reviews`),
    enabled: !!bookId,
  });
}

export function useCreateReview(bookId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: ReviewDto) => api.post<Review>(`/books/${bookId}/reviews`, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', bookId] });
    },
  });
}

export function useUpdateReview(bookId: string, reviewId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: Partial<ReviewDto>) =>
      api.patch<Review>(`/books/${bookId}/reviews/${reviewId}`, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', bookId] });
      queryClient.invalidateQueries({ queryKey: ['users', 'me', 'reviews'] });
    },
  });
}

export function useDeleteReview(bookId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (reviewId: string) =>
      api.delete<void>(`/books/${bookId}/reviews/${reviewId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', bookId] });
      queryClient.invalidateQueries({ queryKey: ['users', 'me', 'reviews'] });
    },
  });
}
