import { atualizarDespesa } from '@/app/dashboard/actions';
import { Despesa } from '@/interfaces/despesa.interface';

const API_URL = process.env.API_URL ?? 'http://127.0.0.1:8080';

async function getDespesa(id: string): Promise<Despesa | null> {
  try {
    const response = await fetch(`${API_URL}/api/despesas/${id}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch (error) {
    console.error('Erro ao buscar despesa:', error);
    return null;
  }
}

export default async function EditarDespesaPage(
  props: PageProps<'/dashboard/despesas/[id]'>
) {
  const { id } = await props.params;
  const despesa = await getDespesa(id);

  if (!despesa) {
    return <p className="mt-6">Despesa nao encontrada.</p>;
  }

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Editar Despesa</h1>

      <form
        action={atualizarDespesa}
        className="max-w-md mx-auto space-y-4 bg-white p-6 rounded shadow"
      >
        <div>
          <label className="block text-sm font-medium" htmlFor="cdDespesa">
            Codigo da Despesa
          </label>

          <input
            id="cdDespesa"
            name="cdDespesa"
            value={despesa.cdDespesa}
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
            defaultValue={despesa.cdUsuario}
            type="number"
            min="1"
            required
            className="mt-1 w-full p-2 border rounded"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Salvar Alteracoes
        </button>
      </form>
    </main>
  );
}
``