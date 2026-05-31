import Link from 'next/link';
import { excluirReceita } from '@/app/dashboard/actions';
import { Receita } from '@/interfaces/receita.interface';

type ReceitasTableProps = {
  initialReceitas: Receita[];
};

export default function ReceitasTable({ initialReceitas }: ReceitasTableProps) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="min-w-full bg-white border">
        <thead>
          <tr>
            <th className="px-6 py-3 border-b">Código da Receita</th>
            <th className="px-6 py-3 border-b">Código do Usuário</th>
            <th className="px-6 py-3 border-b">Ações</th>
          </tr>
        </thead>
        <tbody>
          {initialReceitas.length === 0 && (
            <tr>
              <td colSpan={3} className="text-center py-4">Nenhuma receita cadastrada.</td>
            </tr>
          )}
          {initialReceitas.map((receita, index) => (
            <tr
              key={`${receita.cdReceita}-${index}`}
              className="text-sm"
            >
              <td className="px-6 py-4 border-b">
                {receita.cdReceita}
              </td>

              <td className="px-6 py-4 border-b">
                {receita.cdUsuario}
              </td>

              <td className="px-6 py-4 border-b">
                <div className="flex gap-2 justify-center">

                  <Link
                    href={`/dashboard/receita/${receita.cdReceita}`}
                    className="px-3 py-1 bg-yellow-500 text-white rounded"
                  >
                    Editar
                  </Link>

                  <form action={excluirReceita}>
                    <input
                      type="hidden"
                      name="id"
                      value={receita.cdReceita}
                    />

                    <button
                      type="submit"
                      className="px-3 py-1 bg-red-600 text-white rounded"
                    >
                      Excluir
                    </button>
                  </form>

                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
