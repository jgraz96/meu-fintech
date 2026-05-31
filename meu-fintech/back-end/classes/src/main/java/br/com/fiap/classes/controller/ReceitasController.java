package br.com.fiap.classes.controller;

import br.com.fiap.classes.model.Receitas1;
import br.com.fiap.classes.service.ReceitasService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/receitas")
public class ReceitasController {

    @Autowired
    private ReceitasService receitaService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED) //http 201
    public Receitas1 salvar(@RequestBody Receitas1 receita) { //no corpo da requisição irá extrair uma conta em json
        return receitaService.salvar(receita); //chama o service para salvar
    }

    @GetMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public Receitas1 buscarPorId(@PathVariable Long id) {
        return receitaService.buscarPorId(id);
    }

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<Receitas1> buscarTodos() {
        return receitaService.buscarTodos();

    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        receitaService.excluir(id);
    }


    @PutMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public Receitas1 atualizar(@PathVariable Long id, @RequestBody Receitas1 receita) {
        return receitaService.atualizar(id, receita);
    }
}
