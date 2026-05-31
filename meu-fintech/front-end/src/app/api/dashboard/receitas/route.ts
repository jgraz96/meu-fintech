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

export async function GET() {
  try {
    const response = await fetch(`${API_URL}/api/receitas`);
    const data = await readResponseBody(response);

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Erro ao buscar receitas:', error);
    return NextResponse.json({ message: 'Erro ao buscar receitas' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const response = await fetch(`${API_URL}/api/receitas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await readResponseBody(response);

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Erro ao criar receita:', error);
    return NextResponse.json({ message: 'Erro ao criar receita' }, { status: 500 });
  }
}
