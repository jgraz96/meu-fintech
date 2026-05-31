import { atualizarConta } from '@/app/dashboard/actions';
import { Conta } from '@/interfaces/conta.interface';

const API_URL = process.env.API_URL ?? 'http://127.0.0.1:8080';

async function getConta(id: string): Promise<Conta | null> {
  try {
    const response = await fetch(`${API_URL}/api/conta/${id}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch (error) {
    console.error('Erro ao buscar conta:', error);
    return null;
  }
}

export default async function EditarContaPage(props: PageProps<'/dashboard/conta/[id]'>) {
  const { id } = await props.params;
  const conta = await getConta(id);

  if (!conta) {
    return <p className="mt-6">Conta nao encontrada.</p>;
  }

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Editar Conta</h1>

      <form action={atualizarConta} className="max-w-md mx-auto space-y-4 bg-white p-6 rounded shadow">
        <div>
          <label className="block text-sm font-medium" htmlFor="cdConta">
            Codigo da Conta
          </label>
          <input
            id="cdConta"
            name="cdConta"
            value={conta.cdConta}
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
            defaultValue={conta.cdUsuario}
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