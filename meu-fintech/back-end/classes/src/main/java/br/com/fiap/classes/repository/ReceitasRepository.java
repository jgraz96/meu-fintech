package br.com.fiap.classes.repository;

import br.com.fiap.classes.model.Receitas1;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReceitasRepository extends JpaRepository<Receitas1, Long> {
}
