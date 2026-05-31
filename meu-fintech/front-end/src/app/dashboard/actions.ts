'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

const API_URL = process.env.API_URL ?? 'http://127.0.0.1:8080';

// ================= RECEITA =================

export async function excluirReceita(formData: FormData) {
  const id = Number(formData.get('id'));

  if (!id) {
    throw new Error('Codigo da receita invalido');
  }

  const response = await fetch(`${API_URL}/api/receitas/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(errorText);
    throw new Error('Falha ao excluir receita: ' + errorText);
  }

  revalidatePath('/dashboard');
}

export async function atualizarReceita(formData: FormData) {
  const cdReceita = Number(formData.get('cdReceita'));
  const cdUsuario = Number(formData.get('cdUsuario'));

  if (!cdReceita || !cdUsuario) {
    throw new Error('Dados da receita invalidos');
  }

  const response = await fetch(`${API_URL}/api/receitas/${cdReceita}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cdReceita, cdUsuario }),
  });

  if (!response.ok) {
    throw new Error('Falha ao atualizar receita');
  }

  revalidatePath('/dashboard');
  revalidatePath(`/dashboard/receita/${cdReceita}`);
  redirect('/dashboard');
}

// ================= CONTA =================

export async function excluirConta(formData: FormData) {
  const id = Number(formData.get('id'));

  if (!id) {
    throw new Error('Codigo da conta invalido');
  }

  const response = await fetch(`${API_URL}/api/conta/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Falha ao excluir conta');
  }

  revalidatePath('/dashboard');
}

export async function atualizarConta(formData: FormData) {
  const cdConta = Number(formData.get('cdConta'));
  const cdUsuario = Number(formData.get('cdUsuario'));

  if (!cdConta || !cdUsuario) {
    throw new Error('Dados da conta invalidos');
  }

  const response = await fetch(`${API_URL}/api/conta/${cdConta}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cdConta, cdUsuario }),
  });

  if (!response.ok) {
    throw new Error('Falha ao atualizar conta');
  }

  revalidatePath('/dashboard');
  revalidatePath(`/dashboard/conta/${cdConta}`);
  redirect('/dashboard');
}

// ================= DESPESA =================

export async function excluirDespesa(formData: FormData) {
  const id = Number(formData.get('id'));

  if (!id) {
    throw new Error('Codigo da despesa invalido');
  }

  const response = await fetch(`${API_URL}/api/despesas/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Falha ao excluir despesa');
  }

  revalidatePath('/dashboard');
}

export async function atualizarDespesa(formData: FormData) {
  const cdDespesa = Number(formData.get('cdDespesa'));
  const cdUsuario = Number(formData.get('cdUsuario'));

  if (!cdDespesa || !cdUsuario) {
    throw new Error('Dados da despesa invalidos');
  }

  const response = await fetch(`${API_URL}/api/despesas/${cdDespesa}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cdDespesa, cdUsuario }),
  });

  if (!response.ok) {
    throw new Error('Falha ao atualizar despesa');
  }

  revalidatePath('/dashboard');
  revalidatePath(`/dashboard/despesas/${cdDespesa}`); // ✅ corrigido plural
  redirect('/dashboard');
}

// ✅ NOVA FUNÇÃO (CRIAÇÃO DE DESPESA)

export async function criarDespesa(formData: FormData) {
  const cdUsuario = Number(formData.get('cdUsuario'));

  if (!cdUsuario) {
    throw new Error('Dados da despesa invalidos');
  }

  const response = await fetch(`${API_URL}/api/despesas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      cdUsuario,
    }),
  });

  if (!response.ok) {
    throw new Error('Falha ao criar despesa');
  }

  revalidatePath('/dashboard');
  redirect('/dashboard');
}