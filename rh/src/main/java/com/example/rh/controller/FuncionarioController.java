package com.example.rh.controller;

import com.example.rh.model.Funcionario;
import com.example.rh.service.FuncionarioService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/funcionarios")
@CrossOrigin(origins = "*")
public class FuncionarioController {

    private final FuncionarioService funcionarioService;

    public FuncionarioController(FuncionarioService funcionarioService) {

        this.funcionarioService = funcionarioService;
    }

    @GetMapping
    public ResponseEntity<List<Funcionario>> listarTodos() {

        List<Funcionario> funcionarios = funcionarioService.listarTodos();

        return ResponseEntity.ok(funcionarios);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Funcionario> buscarPorId(@PathVariable Long id) {

        Funcionario funcionario = funcionarioService.buscarPorId(id);

        if (funcionario == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(funcionario);
    }

    @PostMapping
    public ResponseEntity<Funcionario> cadastrar(@RequestBody Funcionario funcionario) {

        Funcionario novoFuncionario = funcionarioService.cadastrar(funcionario);

        return ResponseEntity.status(HttpStatus.CREATED).body(novoFuncionario);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Funcionario> atualizarCompleto(@PathVariable Long id, @RequestBody Funcionario novosDados) {

        Funcionario funcionarioAtualizado = funcionarioService.atualizarCompleto(id, novosDados);

        return ResponseEntity.ok(funcionarioAtualizado);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Funcionario> atualizarParcial(@PathVariable Long id, @RequestBody Funcionario novosDados) {

        Funcionario funcionarioAtualizado = funcionarioService.atualizarParcial(id, novosDados);

        return ResponseEntity.ok(funcionarioAtualizado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {

        boolean deletado = funcionarioService.deletar(id);

        if (deletado) {
            return ResponseEntity.noContent().build();
        }
        
        return ResponseEntity.notFound().build();
    }
}