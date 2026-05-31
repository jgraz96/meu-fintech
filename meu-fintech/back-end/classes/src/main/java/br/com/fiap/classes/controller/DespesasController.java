package br.com.fiap.classes.controller;

import br.com.fiap.classes.model.Despesas1;
import br.com.fiap.classes.service.DespesasService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/despesas")
public class DespesasController {

    @Autowired
    private DespesasService despesaService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED) //http 201
    public Despesas1 salvar(@RequestBody Despesas1 despesa) { //no corpo da requisição irá extrair uma conta em json
        return despesaService.salvar(despesa); //chama o service para salvar
    }

    @GetMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public Despesas1 buscarPorId(@PathVariable Long id) {
        return despesaService.buscarPorId(id);
    }

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<Despesas1> buscarTodos() {
        return despesaService.buscarTodos();

    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        despesaService.excluir(id);
    }


    @PutMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public Despesas1 atualizar(@PathVariable Long id, @RequestBody Despesas1 despesa) {
        return despesaService.atualizar(id, despesa);
    }
}
