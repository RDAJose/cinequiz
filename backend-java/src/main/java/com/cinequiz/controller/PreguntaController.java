package com.cinequiz.controller;

import com.cinequiz.model.Pregunta;
import com.cinequiz.service.PreguntaService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/preguntas")
@CrossOrigin(origins = {
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:3000"
})
public class PreguntaController {

    private final PreguntaService preguntaService;

    public PreguntaController(PreguntaService preguntaService) {
        this.preguntaService = preguntaService;
    }

    @GetMapping
    public List<Pregunta> obtenerTodas() {
        return preguntaService.obtenerTodas();
    }

    @GetMapping("/categoria/{categoria}")
    public List<Pregunta> obtenerPorCategoria(@PathVariable String categoria) {
        return preguntaService.obtenerPorCategoria(categoria);
    }

    @GetMapping("/aleatorias")
    public List<Pregunta> obtenerAleatorias() {
        return preguntaService.obtenerAleatorias();
    }
}
