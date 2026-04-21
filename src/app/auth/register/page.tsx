'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { RegisterSchema, RegisterDto } from '@/lib/validators';
import { useRegister } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { useI18n } from '@/i18n';

export default function RegisterPage() {
  const router = useRouter();
  const reg = useRegister();
  const { t } = useI18n();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({ resolver: zodResolver(RegisterSchema) });

  async function onSubmit(data: RegisterDto) {
    await reg.mutateAsync(data);
    router.push('/');
  }

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12"
      style={{ background: 'var(--bb-bg)' }}>
      <div className="w-full max-w-md flex flex-col gap-6">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <Logo size="md" showTagline />
          </div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--bb-text)' }}>
            {t('auth.register.title')}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--bb-text-3)' }}>
            {t('auth.register.subtitle')}
          </p>
        </div>

        <div className="rounded-2xl p-8 flex flex-col gap-5"
          style={{ background: 'var(--bb-surface)', border: '1px solid var(--bb-border)', boxShadow: 'var(--bb-shadow)' }}>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            {(['username', 'email', 'password'] as const).map((field) => (
              <div key={field} className="flex flex-col gap-1.5">
                <label htmlFor={field} className="text-sm font-medium" style={{ color: 'var(--bb-text-2)' }}>
                  {t(`auth.register.${field === 'username' ? 'username' : field}`)}
                </label>
                <input
                  id={field}
                  type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
                  {...register(field)}
                  className="rounded-xl px-4 py-2.5 text-sm outline-none"
                  style={{ background: 'var(--bb-surface-2)', border: '1px solid var(--bb-border)', color: 'var(--bb-text)' }}
                  placeholder={field === 'email' ? 'seu@email.com' : field === 'password' ? '••••••••' : 'Seu nome de usuário'}
                />
                {errors[field] && <p className="text-xs" style={{ color: 'var(--bb-error)' }}>{errors[field]?.message}</p>}
              </div>
            ))}

            {reg.isError && (
              <p className="text-xs px-3 py-2 rounded-lg" style={{ background: 'var(--bb-surface-2)', color: 'var(--bb-error)' }}>
                {(reg.error as { message?: string })?.message ?? t('auth.register.error')}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting || reg.isPending}
              className="mt-1 py-3 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90 disabled:opacity-50"
              style={{ background: 'var(--bb-primary)', color: '#fff' }}
            >
              {reg.isPending ? t('auth.register.submitting') : t('auth.register.submit')}
            </button>
          </form>

          <p className="text-sm text-center" style={{ color: 'var(--bb-text-3)' }}>
            {t('auth.register.hasAccount')}{' '}
            <Link href="/auth/login" className="font-semibold hover:underline" style={{ color: 'var(--bb-primary)' }}>
              {t('auth.register.login')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
