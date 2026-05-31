package br.com.fiap.classes.model;

import jakarta.persistence.*;

@Entity
@Table(name = "T_CONTA1")
public class Conta1 {

    @Id
    @GeneratedValue(
            strategy = GenerationType.SEQUENCE,
            generator = "SEQ_CONTA1"
    )
    @SequenceGenerator(
            name = "SEQ_CONTA1",
            sequenceName = "SEQ_CONTA1",
            allocationSize = 1
    )
    @Column(name = "cd_conta")
    private Long cdConta;

    @Column(name = "cd_usuario", nullable = false)
    private Long cdUsuario;

    public Long getCdConta() {
        return cdConta;
    }

    public void setCdConta(Long cdConta) {
        this.cdConta = cdConta;
    }

    public Long getCdUsuario() {
        return cdUsuario;
    }

    public void setCdUsuario(Long cdUsuario) {
        this.cdUsuario = cdUsuario;
    }
}