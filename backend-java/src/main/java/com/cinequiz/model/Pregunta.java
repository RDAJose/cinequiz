package com.cinequiz.model;

import java.util.List;

public class Pregunta {

    private Long id;
    private String categoria;
    private String pregunta;
    private String imagen;
    private List<String> opciones;
    private int correcta;

    public Pregunta() {
    }

    public Pregunta(Long id, String categoria, String pregunta, String imagen, List<String> opciones, int correcta) {
        this.id = id;
        this.categoria = categoria;
        this.pregunta = pregunta;
        this.imagen = imagen;
        this.opciones = opciones;
        this.correcta = correcta;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public String getPregunta() {
        return pregunta;
    }

    public void setPregunta(String pregunta) {
        this.pregunta = pregunta;
    }

    public String getImagen() {
        return imagen;
    }

    public void setImagen(String imagen) {
        this.imagen = imagen;
    }

    public List<String> getOpciones() {
        return opciones;
    }

    public void setOpciones(List<String> opciones) {
        this.opciones = opciones;
    }

    public int getCorrecta() {
        return correcta;
    }

    public void setCorrecta(int correcta) {
        this.correcta = correcta;
    }
}
