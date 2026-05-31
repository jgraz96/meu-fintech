import { atualizarReceita } from '@/app/dashboard/actions';
import { Receita } from '@/interfaces/receita.interface';

const API_URL = process.env.API_URL ?? 'http://127.0.0.1:8080';

async function getReceita(id: string): Promise<Receita | null> {
  try {
    const response = await fetch(`${API_URL}/api/receitas/${id}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch (error) {
    console.error('Erro ao buscar receita:', error);
    return null;
  }
}

export default async function EditarReceitaPage(props: PageProps<'/dashboard/receita/[id]'>) {
  const { id } = await props.params;
  const receita = await getReceita(id);

  if (!receita) {
    return <p className="mt-6">Receita nao encontrada.</p>;
  }

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Editar Receita</h1>
      <form action={atualizarReceita} className="max-w-md mx-auto space-y-4 bg-white p-6 rounded shadow">
        <div>
          <label className="block text-sm font-medium" htmlFor="cdReceita">
            Codigo da Receita
          </label>
          <input
            id="cdReceita"
            name="cdReceita"
            value={receita.cdReceita}
            type="number"
            readOnly
            className="mt-1 w-full p-2 border rounded bg-gray-100"
          />
        </div>
        <div>
          <label className="block text-sm font-medium" htmlFor="cdUsuario">
            Codigo do Usuario
          </label>
          <input
            id="cdUsuario"
            name="cdUsuario"
            defaultValue={receita.cdUsuario}
            type="number"
            min="1"
            required
            className="mt-1 w-full p-2 border rounded"
          />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
          Salvar Alteracoes
        </button>
      </form>
    </main>
  );
}
