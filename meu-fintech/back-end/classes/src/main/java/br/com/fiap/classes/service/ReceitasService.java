package br.com.fiap.classes.service;

import br.com.fiap.classes.model.Receitas1;
import br.com.fiap.classes.repository.ReceitasRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ReceitasService {

    @Autowired
    private ReceitasRepository receitaRepository;

    public Receitas1 salvar(Receitas1 receita) {
        return receitaRepository.save(receita);  //salvar uma receita nova no banco de dados

    }

    public Receitas1 buscarPorId(Long id) {
        Optional<Receitas1> receita = receitaRepository.findById(id);

        if (receita.isPresent()) {
            return receita.get();
        } else {
            throw new RuntimeException("Dados não encontrados");
        }
    }

    public List<Receitas1> buscarTodos() {
        return receitaRepository.findAll();
    }

    public void excluir(Long id) {
        Optional<Receitas1> receita = receitaRepository.findById(id);
        if(receita.isPresent()){
            receitaRepository.deleteById(id);
        } else {
            throw new RuntimeException(("Dados não encontrados"));
        }
    }

    public Receitas1 atualizar(Long id, Receitas1 receita) {
        Optional<Receitas1> receitaAtual = receitaRepository.findById(id);
        if(receitaAtual.isPresent()) {
            return receitaRepository.save(receita);
        } else {
            throw new RuntimeException("Dados não encontrados");
        }
    }

}