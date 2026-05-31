import { NextResponse } from 'next/server';

const API_URL = process.env.API_URL ?? 'http://127.0.0.1:8080';

async function readResponseBody(response: Response) {
  const text = await response.text();

  if (!text) {
    return { message: response.ok ? 'Operacao realizada com sucesso' : response.statusText };
  }

  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

export async function GET(_request: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await props.params;
    const response = await fetch(`${API_URL}/api/receitas/${id}`);
    const data = await readResponseBody(response);

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Erro ao buscar receita:', error);
    return NextResponse.json({ message: 'Erro ao buscar receita' }, { status: 500 });
  }
}

export async function PUT(request: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await props.params;
    const body = await request.json();
    const response = await fetch(`${API_URL}/api/receitas/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await readResponseBody(response);

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Erro ao atualizar receita:', error);
    return NextResponse.json({ message: 'Erro ao atualizar receita' }, { status: 500 });
  }
}

export async function DELETE(_request: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await props.params;
    const response = await fetch(`${API_URL}/api/receitas/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Erro ao deletar receita');
    }

    return NextResponse.json({ message: 'Receita deletada com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar receita:', error);
    return NextResponse.json({ message: 'Erro ao deletar receita' }, { status: 500 });
  }
}
