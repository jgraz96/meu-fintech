import Link from 'next/link';
import { excluirConta } from '@/app/dashboard/actions';
import { Conta } from '@/interfaces/conta.interface';

type ContasTableProps = {
  initialContas: Conta[];
};

export default function ContasTable({ initialContas }: ContasTableProps) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="min-w-full bg-white border">
        <thead>
          <tr>
            <th className="px-6 py-3 border-b">Código da Conta</th>
            <th className="px-6 py-3 border-b">Código do Usuário</th>
            <th className="px-6 py-3 border-b">Ações</th>
          </tr>
        </thead>

        <tbody>
          {initialContas.length === 0 && (
            <tr>
              <td colSpan={3} className="text-center py-4">
                Nenhuma conta cadastrada.
              </td>
            </tr>
          )}



          {initialContas
            .filter((conta) => conta != null)
            .map((conta) => (
              <tr
                key={`conta-${conta.cdConta}`}
                className="text-sm"
              >
                <td className="px-6 py-4 border-b">
                  {conta.cdConta}
                </td>

                <td className="px-6 py-4 border-b">
                  {conta.cdUsuario}
                </td>

                <td className="px-6 py-4 flex gap-2">
                  <Link
                    href={`/dashboard/conta/${conta.cdConta}`}
                    className="px-3 py-1 bg-yellow-500 text-white rounded flex"
                  >
                    Editar
                  </Link>


                  <form action={excluirConta}>
                    <input
                      type="hidden"
                      name="id"
                      value={conta.cdConta ?? ''}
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