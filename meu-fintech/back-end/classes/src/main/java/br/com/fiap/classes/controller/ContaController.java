package br.com.fiap.classes.controller;

import br.com.fiap.classes.model.Conta1;
import br.com.fiap.classes.service.ContaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/conta")
public class ContaController {

    @Autowired
    private ContaService contaService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Conta1 salvar(@RequestBody Conta1 conta) {

        System.out.println("CD CONTA: " + conta.getCdConta());
        System.out.println("CD USUARIO: " + conta.getCdUsuario());

        return contaService.salvar(conta);
    }

    @GetMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public Conta1 buscarPorId(@PathVariable Long id) {
        return contaService.buscarPorId(id);
    }

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<Conta1> buscarTodos() {
        return contaService.buscarTodos();

    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        contaService.excluir(id);
    }


    @PutMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public Conta1 atualizar(@PathVariable Long id, @RequestBody Conta1 conta) {
        return contaService.atualizar(id, conta);
    }
}

