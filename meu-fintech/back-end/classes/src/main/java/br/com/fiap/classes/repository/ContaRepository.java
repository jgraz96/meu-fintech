package br.com.fiap.classes.repository;

import br.com.fiap.classes.model.Conta1;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContaRepository extends JpaRepository<Conta1, Long> {
}
