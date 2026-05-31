package br.com.fiap.classes.model;

import jakarta.persistence.*;

@Entity
@Table(name = "T_DESPESAS1")
public class Despesas1 {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE,
            generator = "SEQ_DESPESAS1") //nome da sequência no oracle
    @SequenceGenerator(name = "SEQ_DESPESAS1",
            sequenceName = "SEQ_DESPESAS1",  //mesmo nome da sequência no oracle
            allocationSize = 1)
    @Column(name = "cd_despesa")
    private Long cdDespesa;

    @Column(name = "cd_usuario", length = 100, nullable = false)
    private Long cdUsuario;

    public Long getCdDespesa() {
        return cdDespesa;
    }

    public void setCdDespesa(Long cdDespesa) {
        this.cdDespesa = cdDespesa;
    }

    public Long getCdUsuario() {
        return cdUsuario;
    }

    public void setCdUsuario(Long cdUsuario) {
        this.cdUsuario = cdUsuario;
    }
}
