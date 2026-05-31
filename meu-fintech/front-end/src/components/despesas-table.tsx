import Link from 'next/link';
import { excluirDespesa } from '@/app/dashboard/actions';
import { Despesa } from '@/interfaces/despesa.interface';

type DespesasTableProps = {
  initialDespesas: Despesa[];
};

export default function DespesasTable({ initialDespesas }: DespesasTableProps) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="min-w-full bg-white border">
        <thead>
          <tr>
            <th className="px-6 py-3 border-b">Código da Despesa</th>
            <th className="px-6 py-3 border-b">Código do Usuário</th>
            <th className="px-6 py-3 border-b">Ações</th>
          </tr>
        </thead>

        <tbody>
          {initialDespesas.length === 0 && (
            <tr>
              <td colSpan={3} className="text-center py-4">
                Nenhuma despesa cadastrada.
              </td>
            </tr>
          )}

          {initialDespesas
            .filter((d) => d != null)
            .map((despesa, index) => (
              <tr key={`despesa-${despesa.cdDespesa}-${index}`} className="text-sm">
                <td className="px-6 py-4 border-b">
                  {despesa.cdDespesa}
                </td>

                <td className="px-6 py-4 border-b">
                  {despesa.cdUsuario}
                </td>

                <td className="px-6 py-4 flex gap-2">
                  <Link
                    href={`/dashboard/despesas/${despesa.cdDespesa}`}
                    className="px-3 py-1 bg-yellow-500 text-white rounded flex"
                  >
                    Editar
                  </Link>

                  <form action={excluirDespesa}>
                    <input
                      type="hidden"
                      name="id"
                      value={despesa.cdDespesa ?? ''}
                    />

                    <button
                      type="submit"
                      className="px-3 py-1 bg-red-600 text-white rounded flex"
                    >
                      Excluir
                    </button>
                  </form>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
``