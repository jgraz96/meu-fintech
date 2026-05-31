package br.com.fiap.classes.service;

import br.com.fiap.classes.model.Despesas1;
import br.com.fiap.classes.repository.DespesasRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DespesasService {

    @Autowired
    private DespesasRepository despesaRepository;

    public Despesas1 salvar(Despesas1 despesa) {
        return despesaRepository.save(despesa);  //salvar uma despesa nova no banco de dados

    }

    public Despesas1 buscarPorId(Long id) {
        Optional<Despesas1> despesa = despesaRepository.findById(id);

        if (despesa.isPresent()) {
            return despesa.get();
        } else {
            throw new RuntimeException("Dados não encontrados");
        }
    }

    public List<Despesas1> buscarTodos() {
        return despesaRepository.findAll();
    }

    public void excluir(Long id) {
        Optional<Despesas1> despesa = despesaRepository.findById(id);
        if(despesa.isPresent()){
            despesaRepository.deleteById(id);
        } else {
            throw new RuntimeException(("Dados não encontrados"));
        }
    }

    public Despesas1 atualizar(Long id, Despesas1 despesa) {
        Optional<Despesas1> despesaAtual = despesaRepository.findById(id);
        if(despesaAtual.isPresent()) {
            return despesaRepository.save(despesa);
        } else {
            throw new RuntimeException("Dados não encontrados");
        }
    }

}