# Uso de IA

## Herramienta

Usé Claude durante todo el desarrollo.

## En qué la usé

Principalmente para revisar el código que iba escribiendo y para que me explicara cosas que no tenía claras, sobre todo de Vite, ya que antes había trabajado con Next. También le pedí ayuda con algunas partes puntuales, como la configuración inicial de Django, algunos componentes y utilidades del frontend, el diseño de los mockups y un primer borrador de la documentación.

## Ejemplos de prompts

- "Revisa mi serializer y dime qué errores puntuales existen y cómo puedo corregirlos."
- "¿Por qué no funcionó mi servicio para eliminar?"
- "Explícame este bloque de código paso a paso de manera clara, que yo lo pueda entender fácilmente."
- "Creo que para categoría y estado hay que crear tablas aparte, porque la empresa podría necesitar agregar nuevas opciones más adelante y quizá no tenga desarrolladores para cambiar el código. Quiero que seas objetivo y no tengas miedo en contradecirme."
- "Hazme un mockup limpio, profesional, agradable a la vista y sobre todo responsive para el sistema de solicitudes, que pueda usar como guía para el frontend."
- "En la carpeta ui/Input diséñame un componente Input reutilizable basándote en los componentes ui ya creados."
- "En el serializer veo varios mensajes de error repetidos. Crea una función que se pueda reutilizar en todos los campos."

## Qué tuve que corregir

No usé las respuestas tal como venían. Varias veces el código propuesto no funcionaba como se esperaba al probarlo, y tuve que revisar con la IA qué estaba fallando hasta entender el problema.

También cambié varias de sus propuestas. Por ejemplo, la primera forma de manejar los errores del backend traducía los mensajes en el frontend y me pareció difícil de mantener, así que preferí definir los mensajes directamente en el serializer. En otros casos le pedí versiones más simples o quité cosas que no consideré necesarias, para poder entender todo el código.

## Cómo validé las respuestas

En el backend, probando cada endpoint con Postman y revisando la terminal del servidor para ver los errores y las respuestas de Django.

En el frontend, revisando en la pestaña Network del navegador que las peticiones salieran con los datos correctos y que la respuesta fuera la esperada, y leyendo los errores en la consola.

Cuando no entendía algo que me proponía la IA, le pedía que me lo explicara antes de usarlo.
