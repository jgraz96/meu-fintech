package br.com.fiap.classes.model;

import jakarta.persistence.*;

@Entity
@Table(name = "T_RECEITAS1")
public class Receitas1 {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE,
            generator = "SEQ_RECEITAS1") //nome da sequência no oracle
    @SequenceGenerator(name = "SEQ_RECEITAS1",
            sequenceName = "SEQ_RECEITAS1",  //mesmo nome da sequência no oracle
            allocationSize = 1)
    @Column(name = "cd_receita")
    private Long cdReceita;

    @Column(name = "cd_usuario", length = 100, nullable = false)
    private Long cdUsuario;

    public Long getCdReceita() {
        return cdReceita;
    }

    public void setCdReceita(Long cdReceita) {
        this.cdReceita = cdReceita;
    }

    public Long getCdUsuario() {
        return cdUsuario;
    }

    public void setCdUsuario(Long cdUsuario) {
        this.cdUsuario = cdUsuario;
    }
}
