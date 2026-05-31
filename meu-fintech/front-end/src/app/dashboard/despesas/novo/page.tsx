import { criarDespesa } from '@/app/dashboard/actions';

export default function NovaDespesaPage() {
  return (
    <main className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Nova Despesa</h1>

      <form
        action={criarDespesa}
        className="max-w-md mx-auto space-y-4 bg-white p-6 rounded shadow"
      >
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

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          Criar Despesa
        </button>
      </form>
    </main>
  );
}