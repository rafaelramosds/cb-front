'use client';

import { useRouter, useSearchParams } from 'next/navigation';

const CATEGORIES = ['Ficção', 'Não-Ficção', 'Tecnologia', 'Romance', 'Fantasia', 'Biografia', 'Terror', 'Mistério'];

export function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get('category') ?? '';

  function handleClick(cat: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (active === cat) {
      params.delete('category');
    } else {
      params.set('category', cat);
    }
    params.set('page', '1');
    router.push(`/?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => handleClick(cat)}
          aria-pressed={active === cat}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            active === cat
              ? 'bg-indigo-600 text-white'
              : 'bg-white border border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
