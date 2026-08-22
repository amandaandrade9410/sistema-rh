package com.example.rh.repository;

import com.example.rh.model.Funcionario;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository
public class FuncionarioRepository {
    private final List<Funcionario> funcionarios = new ArrayList<>();
    private Long proximoId = 1L;

    public FuncionarioRepository() {
        salvar(new Funcionario(null, "Ana Silva", "ana.silva@picpay.com", "11999998888", "Analista Sênior", "Empréstimos", 6500.0, "São Paulo", "EM_ANALISE"));
        salvar(new Funcionario(null, "Rafael Souza", "rafael.souza@picpay.com", "11977776666", "Analista", "RH", 4500.0, "Osasco", "APROVADO"));
    }

    public List<Funcionario> buscarTodos() {
        return funcionarios;
    }

    public Funcionario buscarPorId(Long id) {
    for (Funcionario f : funcionarios) {
        if (f.getId().equals(id)) {
            return f; 
        }
    }
        return null; 
    }

    public Funcionario salvar(Funcionario funcionario) {
        if (funcionario.getId() == null) {

            funcionario.setId(proximoId++);
            funcionarios.add(funcionario);

        } else {
            for (int i = 0; i < funcionarios.size(); i++) {

                if (funcionarios.get(i).getId().equals(funcionario.getId())) {

                    funcionarios.set(i, funcionario);
                    break;
                }
            }
        }
        return funcionario;
    }

    public boolean deletarPorId(Long id) {
    for (int i = 0; i < funcionarios.size(); i++) {

        if (funcionarios.get(i).getId().equals(id)) {
            
            funcionarios.remove(i); 
            return true;            
        }
    }
        return false;                   
    }
}