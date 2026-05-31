// src/app/dashboard/receita/novo/page.tsx
import { redirect } from 'next/navigation';

const API_URL = process.env.API_URL ?? 'http://127.0.0.1:8080';

async function criarReceita(formData: FormData) {
  'use server';

  const cdUsuario = Number(formData.get('cdUsuario'));

  const response = await fetch(`${API_URL}/api/receitas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cdUsuario }),
  });

  if (!response.ok) {
    throw new Error('Falha ao criar receita');
  }

  redirect('/dashboard');
}

export default function NovaReceitaPage() {
  return (
    <main className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Nova Receita</h1>
      <form action={criarReceita} className="max-w-md mx-auto space-y-4 bg-white p-6 rounded shadow">
        <div>
          <label className="block text-sm font-medium" htmlFor="cdUsuario">
            Codigo do Usuario
          </label>
          <input
            id="cdUsuario"
            name="cdUsuario"
            type="number"
            min="1"
            required
            className="mt-1 w-full p-2 border rounded"
          />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
          Salvar Receita
        </button>
      </form>
    </main>
  );
}
