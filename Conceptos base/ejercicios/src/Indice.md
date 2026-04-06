# Índice de componentes

Listado de componentes del proyecto con una breve explicación y enlaces a sus archivos.

---

## app
**Descripción:** Componente base de la aplicación (estructura mínima).
**Funcionalidades clave:** plantilla simple de prueba.
- HTML: [components/app/app.html](components/app/app.html)
- TS: [components/app/app.ts](components/app/app.ts)

---

## contadorpalabras
**Descripción:** Contador en tiempo real de palabras y letras con límite de 200 caracteres.
**Funcionalidades clave:** formulario con `ngModel`, validación visual cuando llega al límite, botón de reset.
- HTML: [components/contadorpalabras/contadorpalabras.html](components/contadorpalabras/contadorpalabras.html)
- TS: [components/contadorpalabras/contadorpalabras.ts](components/contadorpalabras/contadorpalabras.ts)

---

## conversor-moneda
**Descripción:** Conversor de monedas en tiempo real que convierte euros a otras divisas (Dólar, Rublo, Yen).
**Funcionalidades clave:** input con `ngModel`, selector de monedas, validación de números con `isNaN()`, cálculo automático, botón de reset.
- HTML: [components/conversor-moneda/conversor-moneda.html](components/conversor-moneda/conversor-moneda.html)
- TS: [components/conversor-moneda/conversor-moneda.ts](components/conversor-moneda/conversor-moneda.ts)

---

## desplegable-opciones
**Descripción:** Selector desplegable con múltiples categorías (Países, Frutas, Colores, Animales) y validación visual.
**Funcionalidades clave:** selector con `ngModel`, enlace bidireccional, validación con `ngIf`, botón de reset, datos dinámicos con `Object.values()`.
- HTML: [components/desplegable-opciones/desplegable-opciones.html](components/desplegable-opciones/desplegable-opciones.html)
- TS: [components/desplegable-opciones/desplegable-opciones.ts](components/desplegable-opciones/desplegable-opciones.ts)

---

## ej1
**Descripción:** Contador interactivo con incrementos, decrementos y reset.
**Funcionalidades clave:** botones, eventos `(click)`, estilos según valor positivo/negativo.
- HTML: [components/ej1/ej1.html](components/ej1/ej1.html)
- TS: [components/ej1/ej1.ts](components/ej1/ej1.ts)

---

## ej2
**Descripción:** Componente básico de prueba.
**Funcionalidades clave:** plantilla simple sin lógica.
- HTML: [components/ej2/ej2.html](components/ej2/ej2.html)
- TS: [components/ej2/ej2.ts](components/ej2/ej2.ts)

---

## ej3
**Descripción:** Filtro de lista en tiempo real.
**Funcionalidades clave:** input con `ngModel`, lista dinámica con `*ngFor`, mensaje cuando no hay resultados.
- HTML: [components/ej3/ej3.html](components/ej3/ej3.html)
- TS: [components/ej3/ej3.ts](components/ej3/ej3.ts)

---

## ej5
**Descripción:** Formulario de registro con validaciones.
**Funcionalidades clave:** `ngForm`, validaciones en campos (required, email, min), envío y reset del formulario.
- HTML: [components/ej5/ej5.html](components/ej5/ej5.html)
- TS: [components/ej5/ej5.ts](components/ej5/ej5.ts)

---

## temperature
**Descripción:** Conversor de temperaturas en tiempo real entre Fahrenheit y Celsius.
**Funcionalidades clave:** `ngModel`, eventos de cambio, fórmula de conversión, botón de reset.
- HTML: [components/temperature/temperature.html](components/temperature/temperature.html)
- TS: [components/temperature/temperature.ts](components/temperature/temperature.ts)
