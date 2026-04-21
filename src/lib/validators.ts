import { z } from 'zod';

export const RegisterSchema = z.object({
  username: z.string().min(3, 'Mínimo 3 caracteres').max(50),
  email: z.string().email('E-mail inválido'),
  password: z.string().min(8, 'Mínimo 8 caracteres'),
});

export const LoginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(1, 'Senha obrigatória'),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email('E-mail inválido'),
});

export const ResetPasswordSchema = z
  .object({
    newPassword: z.string().min(8, 'Mínimo 8 caracteres'),
    confirmPassword: z.string().min(8, 'Mínimo 8 caracteres'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

export const ReviewSchema = z.object({
  rating: z.number().int().min(1, 'Selecione uma nota').max(5),
  comment: z.string().min(10, 'Mínimo 10 caracteres').max(2000),
});

export const UpdateProfileSchema = z.object({
  username: z.string().min(3).max(50).optional(),
  avatarUrl: z.string().url('URL inválida').optional().or(z.literal('')),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;
export type LoginDto = z.infer<typeof LoginSchema>;
export type ForgotPasswordDto = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordDto = z.infer<typeof ResetPasswordSchema>;
export type ReviewDto = z.infer<typeof ReviewSchema>;
export type UpdateProfileDto = z.infer<typeof UpdateProfileSchema>;
