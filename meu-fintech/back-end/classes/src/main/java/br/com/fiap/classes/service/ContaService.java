package br.com.fiap.classes.service;

import br.com.fiap.classes.model.Conta1;
import br.com.fiap.classes.repository.ContaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ContaService {

    @Autowired
    private ContaRepository contaRepository;

    public Conta1 salvar(Conta1 conta) {
        return contaRepository.save(conta);  //salvar uma conta nova no banco de dados

    }

    public Conta1 buscarPorId(Long id) {
        Optional<Conta1> conta = contaRepository.findById(id);

        if (conta.isPresent()) {
            return conta.get();
        } else {
            throw new RuntimeException("Dados não encontrados");
        }
    }

    public List<Conta1> buscarTodos() {
        return contaRepository.findAll();
    }

    public void excluir(Long id) {
        Optional<Conta1> conta = contaRepository.findById(id);
        if(conta.isPresent()){
            contaRepository.deleteById(id);
        } else {
            throw new RuntimeException(("Dados não encontrados"));
        }
    }

    public Conta1 atualizar(Long id, Conta1 conta) {
        Optional<Conta1> contaAtual = contaRepository.findById(id);
        if(contaAtual.isPresent()) {
            return contaRepository.save(conta);
        } else {
            throw new RuntimeException("Dados não encontrados");
        }
    }

}
