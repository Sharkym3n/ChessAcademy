# Academia del Mini Peón ♟

App web para aprender aperturas de ajedrez con un mini peón profe:

- **Biblioteca**: 89 aperturas y variantes clásicas, jugada por jugada, con su idea, el plan y cómo contrarrestarlas.
- **Entrenar**: juega la apertura de memoria con pistas progresivas y estrellas.
- **Jugar**: partidas contra un motor (4 niveles) con *modo entrenamiento*: amenazas del rival, mejores opciones y por qué.
- **Libre**: mueve los dos colores, arma situaciones y el Mini Peón te dice las jugadas más comunes (teoría) y las mejores (motor), con el porqué.
- **Trampas**: 16 trampas clásicas para practicar (Légal, Fried Liver, Stafford, Lasker…).
- **Quiz**: adivina la apertura o encuentra la jugada del libro.

## Uso
**En el celular:** https://sharkym3n.github.io/ChessAcademy/ → en Android toca *Instalar*, en iPhone *Compartir → Agregar a inicio*. Funciona sin señal.

Abre `index.html` en el navegador. Es un solo archivo, funciona sin servidor.
(El chat con IA del Mini Peón solo funciona dentro de Claude.)

## Desarrollo
El código fuente está en `src/`. Para regenerar `index.html`:

```bash
npm install chess.js@1.0.0
python3 build.py
```
Al publicar cambios, sube la versión en `web/sw.js` (`VERSION`) para que los teléfonos descarguen la nueva.

## Créditos
- Piezas: diseño de Luna.
- Reglas de ajedrez: [chess.js](https://github.com/jhlywa/chess.js) (BSD-2-Clause).
