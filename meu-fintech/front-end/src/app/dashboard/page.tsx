import Link from 'next/link';

import ReceitasTable from '@/components/receitas-table';
import ContasTable from '@/components/conta-table';
import DespesasTable from '@/components/despesas-table';

import { Receita } from '@/interfaces/receita.interface';
import { Conta } from '@/interfaces/conta.interface';
import { Despesa } from '@/interfaces/despesa.interface';

export const dynamic = 'force-dynamic';

const API_URL = process.env.API_URL ?? 'http://127.0.0.1:8080';

async function getReceitas(): Promise<Receita[]> {
  try {
    const res = await fetch(`${API_URL}/api/receitas`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error('Erro ao buscar receita');
    }

    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

async function getContas(): Promise<Conta[]> {
  try {
    const res = await fetch(`${API_URL}/api/conta`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error('Erro ao buscar contas');
    }

    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

async function getDespesas(): Promise<Despesa[]> {
  try {
    const res = await fetch(`${API_URL}/api/despesas`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error('Erro ao buscar despesa');
    }

    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function DashboardPage() {
  const receitas = await getReceitas();
  const contas = await getContas();
  const despesas = await getDespesas();

  return (
    <main className="container mx-auto p-8">

      <h1 className="text-4xl font-bold mb-10">
        Dashboard Financeiro
      </h1>

      {/* RECEITAS */}
      <section className="mb-16">

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">
            Receitas
          </h2>

          <Link
            href="/dashboard/receita/novo"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Nova Receita
          </Link>
        </div>

        <ReceitasTable initialReceitas={receitas} />
      </section>

      {/* CONTAS */}
      <section className="mb-16">

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">
            Contas
          </h2>

          <Link
            href="/dashboard/conta/novo"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Nova Conta
          </Link>
        </div>

        <ContasTable initialContas={contas} />
      </section>

      {/* DESPESAS */}
      <section className="mb-16">

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">
            Despesas
          </h2>

          <Link
            href="/dashboard/despesas/novo"
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Nova Despesa
          </Link>
        </div>

        <DespesasTable initialDespesas={despesas} />
      </section>

    </main>
  );
}