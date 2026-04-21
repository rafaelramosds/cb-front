import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { User } from '@/types/user';
import { Review, MyReview } from '@/types/review';
import { useAuthStore } from '@/store/auth.store';
import { LoginDto, RegisterDto, UpdateProfileDto } from '@/lib/validators';

interface AuthResponse {
  access_token: string;
  user: User;
}

export function useLogin() {
  const login = useAuthStore((s) => s.login);
  return useMutation({
    mutationFn: (dto: LoginDto) => api.post<AuthResponse>('/auth/login', dto),
    onSuccess: ({ access_token, user }) => login(access_token, user),
  });
}

export function useRegister() {
  const login = useAuthStore((s) => s.login);
  return useMutation({
    mutationFn: (dto: RegisterDto) => api.post<AuthResponse>('/auth/register', dto),
    onSuccess: ({ access_token, user }) => login(access_token, user),
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (dto: { email: string }) => api.post<{ message: string }>('/auth/forgot-password', dto),
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (dto: { token: string; newPassword: string }) =>
      api.post<{ message: string }>('/auth/reset-password', dto),
  });
}

export function useMe() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return useQuery({
    queryKey: ['users', 'me'],
    queryFn: () => api.get<User>('/users/me'),
    enabled: isAuthenticated,
  });
}

export function useMyReviews() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return useQuery({
    queryKey: ['users', 'me', 'reviews'],
    queryFn: () => api.get<MyReview[]>('/users/me/reviews'),
    enabled: isAuthenticated,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: UpdateProfileDto) => api.patch<User>('/users/me', dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users', 'me'] });
    },
  });
}
