package com.cinequiz.service;

import com.cinequiz.model.Pregunta;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
public class PreguntaService {

    private final List<Pregunta> preguntas = List.of(
            new Pregunta(
                    1L,
                    "Cine",
                    "Prueba Java:¿Qué director realizó Death Proof?",
                    "img/death-proof.jpg",
                    List.of("Quentin Tarantino", "Robert Rodriguez", "Eli Roth", "Guy Ritchie"),
                    0
            ),
            new Pregunta(
                    2L,
                    "Cine",
                    "¿Qué película de Lars von Trier empieza con una atmósfera de boda y termina con el posible fin del mundo?",
                    "img/melancholia.jpg",
                    List.of("Melancholia", "Dogville", "Antichrist", "Nymphomaniac"),
                    0
            ),
            new Pregunta(
                    3L,
                    "Cine",
                    "¿Qué película de Gaspar Noé gira alrededor de un grupo de bailarines y una fiesta que se convierte en pesadilla?",
                    "img/climax.jpg",
                    List.of("Irreversible", "Enter the Void", "Climax", "Love"),
                    2
            ),
            new Pregunta(
                    4L,
                    "Cine",
                    "¿Qué película dirigida por Sean Baker ganó gran atención por retratar a una joven trabajadora sexual que se casa con el hijo de un oligarca ruso?",
                    "img/anora.jpg",
                    List.of("Anora", "Tangerine", "The Florida Project", "Red Rocket"),
                    0
            ),
            new Pregunta(
                    5L,
                    "Cine",
                    "¿Qué actor interpreta al conde Drácula en Bram Stoker’s Dracula, dirigida por Francis Ford Coppola?",
                    "img/bram-stokers-dracula.jpg",
                    List.of("Gary Oldman", "Anthony Hopkins", "Keanu Reeves", "Tom Cruise"),
                    0
            ),
            new Pregunta(
                    6L,
                    "Cine",
                    "¿Qué director realizó Eyes Wide Shut?",
                    "img/eyes-wide-shut.jpg",
                    List.of("Stanley Kubrick", "David Lynch", "Martin Scorsese", "Roman Polanski"),
                    0
            ),
            new Pregunta(
                    7L,
                    "Cine",
                    "¿Qué actor protagoniza Drive interpretando a un conductor silencioso y misterioso?",
                    "img/drive.jpg",
                    List.of("Ryan Gosling", "Jake Gyllenhaal", "Brad Pitt", "Oscar Isaac"),
                    0
            ),
            new Pregunta(
                    8L,
                    "Cine",
                    "¿Qué película de 2024 protagonizada por Demi Moore habla de juventud, cuerpo, fama y transformación física extrema?",
                    "img/the-substance.jpg",
                    List.of("The Substance", "Titane", "Raw", "Possessor"),
                    0
            ),
            new Pregunta(
                    9L,
                    "Cine",
                    "¿Qué película de Quentin Tarantino está protagonizada por una azafata llamada Jackie Brown?",
                    "img/jackie-brown.jpg",
                    List.of("Pulp Fiction", "Jackie Brown", "Kill Bill: Vol. 1", "Death Proof"),
                    1
            ),
            new Pregunta(
                    10L,
                    "Cine",
                    "¿Qué película surcoreana dirigida por Bong Joon-ho ganó el Óscar a mejor película?",
                    "img/parasite.jpg",
                    List.of("Oldboy", "Memories of Murder", "Parasite", "Burning"),
                    2
            )
    );

    public List<Pregunta> obtenerTodas() {
        return preguntas;
    }

    public List<Pregunta> obtenerPorCategoria(String categoria) {
        return preguntas.stream()
                .filter(pregunta -> pregunta.getCategoria().equalsIgnoreCase(categoria))
                .toList();
    }

    public List<Pregunta> obtenerAleatorias() {
        List<Pregunta> preguntasAleatorias = new ArrayList<>(preguntas);
        Collections.shuffle(preguntasAleatorias);
        return preguntasAleatorias;
    }
}
