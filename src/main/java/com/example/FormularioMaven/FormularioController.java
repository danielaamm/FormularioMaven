package com.example.FormularioMaven;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController
public class FormularioController {
    @PostMapping(
            path = "/saludo",
            //enviar información en formato JSON
            consumes = MediaType.APPLICATION_JSON_VALUE,
            //devuelve la información en formato JSON
            produces = MediaType.APPLICATION_JSON_VALUE
    )

    public Map<String,String> saludar (@RequestBody Map<String,String> datos){
        String nombre = datos.get("nombre");
        String apellidoPaterno = datos.get("apellidoPaterno");
        String apellidoMaterno = datos.get("apellidoMaterno");
        String email = datos.get("email");
        String mensaje = "Bienvenid@ " + nombre +" "+ apellidoPaterno + " "+ apellidoMaterno;
        return Map.of("mensaje", mensaje );
    }
}
