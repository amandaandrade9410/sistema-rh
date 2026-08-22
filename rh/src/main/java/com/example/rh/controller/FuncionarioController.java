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

    private FuncionarioService service;

    public FuncionarioController(FuncionarioService service) {
        this.service = service;
    }

    @GetMapping
    public List<Funcionario> listarTodos() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> buscarPorId(@PathVariable Long id) {

        Funcionario f = service.buscarPorId(id);

        if (f != null) {
            return ResponseEntity.ok(f);
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Funcionário não encontrado.");
    }

    @PostMapping
    public ResponseEntity<?> cadastrar(@RequestBody Funcionario novo) {
        
        try {
            
            Funcionario criado = service.cadastrar(novo);

            return ResponseEntity.status(HttpStatus.CREATED).body(criado);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> atualizarCompleto(@PathVariable Long id, @RequestBody Funcionario dados) {

        try {
            
            Funcionario atualizado = service.atualizarCompleto(id, dados);

            return ResponseEntity.ok(atualizado);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @PatchMapping("/{id}")
    public ResponseEntity<?> atualizarParcial(@PathVariable Long id, @RequestBody Funcionario dados) {
       
        try {
            
            Funcionario atualizado = service.atualizarParcial(id, dados);
            
            return ResponseEntity.ok(atualizado);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(@PathVariable Long id) {
        
        if (service.deletar(id)) {
            
            return ResponseEntity.ok("Funcionário removido com sucesso.");
        }
        
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Funcionário não encontrado.");
    }
}