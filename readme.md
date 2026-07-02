# Veterinaria Dr. Alexis Salas - Landing Page

Sitio web oficial de la **Veterinaria Dr. Alexis Salas**, diseñado como una landing page premium, moderna y responsiva. Este sitio proporciona información sobre servicios clínicos para perros y gatos, servicios de baño y estética por tamaños de mascota, reseñas de clientes de Google Maps y un canal directo de contacto integrado con WhatsApp.

---

## 🚀 Características Principales

- **Diseño Premium y Responsivo**: Interfaz fluida adaptada a móviles, tablets y ordenadores de escritorio usando fuentes modernas de Google (*Outfit* y *Plus Jakarta Sans*) y una paleta de colores coherente.
- **Carrusel de Servicios Autocargable**: Muestra las especialidades de la clínica con reproducción automática y pausa interactiva al pasar el mouse.
- **Cotizador de Baños y Estética**: Tarjetas organizadas por peso de la mascota (Pequeña, Mediana, Grande) que permiten a los clientes cotizar un servicio de estética específico.
- **Carrusel de Reseñas**: Slider interactivo de testimonios integrados con enlaces a Google Maps.
- **Formulario de Citas Inteligente**: Un formulario interactivo que recoge los datos de la mascota y del dueño, genera un mensaje bien estructurado en texto y lo envía directamente a través del API de WhatsApp del doctor.
- **Ubicación con Google Maps**: Mapa dinámico embebido que muestra la ubicación exacta de la clínica.

---

## 📁 Archivos del Proyecto

- 📄 **[index.html](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/index.html)**: Estructura HTML de la página web.
- 🎨 **[style.css](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/style.css)**: Estilos responsivos y variables CSS.
- ⚡ **[script.js](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/script.js)**: Lógica interactiva del sitio y de carruseles.
- 📁 **[assets/](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/assets)**: Logotipo y variantes de diseño de la clínica.
- 📝 **[contexto.md](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/contexto.md)**: Información extendida y detallada sobre la arquitectura técnica y lógica del código.

---

## 🛠️ Instrucciones de Despliegue Local

Al ser un desarrollo frontend en vanilla (HTML, CSS y JS puro), no requiere de procesos de compilación o instalación de dependencias complejas:

### Opción 1: Apertura Directa
1. Descarga o clona el repositorio en tu computadora.
2. Haz doble clic sobre el archivo **[index.html](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/index.html)** para abrirlo directamente en tu navegador preferido.

### Opción 2: Servidor de Desarrollo Local (Recomendado)
Para visualizar correctamente las transiciones del DOM y probar simulaciones de carga:
1. Abre la carpeta del proyecto en **VS Code**.
2. Instala la extensión **Live Server**.
3. Haz clic en el botón `Go Live` en la barra inferior de tu editor para iniciar un servidor local en `http://127.0.0.1:5500`.

---

## 🔧 Personalización

### Configurar el número de WhatsApp
Por defecto, los mensajes se envían al número de demostración `51999999999`. Para cambiarlo por el número real del Dr. Alexis Salas:
1. Abre el archivo **[script.js](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/script.js)**.
2. Modifica la constante `WHATSAPP_NUMBER` en la línea 15:
   ```javascript
   // Reemplaza con el código de país y número real (ejemplo: '51987654321' para Perú)
   const WHATSAPP_NUMBER = '51999999999';
   ```

### Modificar Servicios o Reseñas
- Los servicios y precios de estética canina se pueden actualizar directamente editando el marcado semántico en el archivo **[index.html](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/index.html)** dentro de las secciones correspondientes (`id="servicios"` e `id="estetica"`).
- Para cambiar la dirección física, edita el iframe en la línea 1014 de **[index.html](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/index.html)**.

---

## ✒️ Licencia y Créditos

Desarrollado para la **Veterinaria Dr. Alexis Salas**. Todos los derechos de imágenes y logos pertenecen a sus respectivos autores.
