# Contexto del Proyecto: Veterinaria Dr. Alexis Salas

Este documento contiene toda la información relevante sobre la estructura, diseño, datos comerciales y lógica de programación de la landing page para la **Veterinaria Dr. Alexis Salas**.

---

## 📂 Estructura del Proyecto

El proyecto está diseñado como una aplicación web de una sola página (Landing Page) interactiva y de alta calidad estética. La estructura de archivos es la siguiente:

- 📄 **[index.html](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/index.html)**: Estructura HTML5 de la landing page. Contiene la semántica y los bloques principales de contenido (Hero, Servicios, Estética, Testimonios, Contacto y Footer).
- 🎨 **[style.css](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/style.css)**: Archivo de estilos CSS personalizado. Implementa el sistema de diseño visual (tipografías, colores de marca, transiciones y adaptabilidad móvil).
- ⚡ **[script.js](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/script.js)**: Lógica en JavaScript nativo (ES6). Gestiona los carruseles interactivos, el menú responsive, el sticky navbar, el scrollspy y la integración automatizada con WhatsApp.
- 📁 **[assets/](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/assets)**: Directorio que contiene los recursos multimedia locales:
  - 🖼️ **[logo.png](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/assets/logo.png)**: Logotipo principal en alta resolución utilizado en el encabezado.
  - 🖼️ **[logo2.png](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/assets/logo2.png)**: Variante del logotipo utilizada en otros contextos de diseño.

---

## 🛠️ Pila Tecnológica

La landing page se ha desarrollado utilizando estándares web modernos:
1. **Core**: HTML5 semántico para una estructura sólida y accesible.
2. **Estilos**: Vanilla CSS con variables CSS `:root` para un diseño premium, fluido y sin dependencias de frameworks externos.
3. **Interactividad**: Vanilla JavaScript (ES6) para el control dinámico del DOM y optimización del rendimiento.
4. **Tipografía**: Fuentes importadas de Google Fonts:
   - **Outfit**: Utilizada para títulos (`h1`, `h2`, `h3`, etc.) debido a su estética moderna y geométrica.
   - **Plus Jakarta Sans**: Utilizada para el cuerpo del texto por su excelente legibilidad en pantallas digitales.
5. **Imágenes**: Recursos visuales dinámicos alojados en Unsplash con temáticas del sector veterinario.
6. **Geolocalización**: Mapa interactivo embebido a través de un `iframe` de Google Maps apuntando a la dirección física de la clínica.

---

## 🏥 Información y Datos de la Veterinaria

A continuación, se detallan los datos comerciales y de contacto integrados en el sitio:

| Concepto | Detalle |
| :--- | :--- |
| **Nombre** | Veterinaria Dr. Alexis Salas |
| **Especialidad** | Cuidado y Bienestar de Mascotas (Perros y Gatos) |
| **Ubicación** | Jr. Julio C. Tello 227, Urb. Covida, Los Olivos, Lima, Perú |
| **Teléfono Fijo** | (01) 456-7890 |
| **WhatsApp Principal** | +51 999 999 999 |
| **Horario Regular** | Lunes a Sábado: 8:00 AM - 8:00 PM |
| **Horario de Emergencia** | Domingos: 9:00 AM - 2:00 PM (Solo Emergencias) |
| **Reputación Google Maps** | 4.9 / 5 estrellas (Basado en reseñas del perfil de Google Business) |

---

## 🎨 Sistema de Diseño (Estilos en `style.css`)

El archivo **[style.css](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/style.css)** establece una estética elegante, limpia y profesional adaptada al sector salud de mascotas:

### Colores de Marca (`:root`)
- **Azul Primario**: `--color-primary-blue` `#0052A3` (Transmite confianza, profesionalismo y clínica médica).
- **Azul Oscuro**: `--color-primary-blue-dark` `#003F8C` (Para títulos y texto principal).
- **Naranja de Acento**: `--color-accent-orange` `#F47C00` (Para botones de llamada a la acción y elementos dinámicos que requieren atención).
- **Rojo de Alerta**: `--color-medical-red` `#D71920` (Para destacar horarios de urgencia médica).
- **Fondo Neutro**: `--color-bg-light` `#F8FAFC` (Para separar secciones visualmente).

### Características Visuales Premium
- **Sombras Suaves**: Efectos de elevación tridimensional al pasar el cursor sobre las tarjetas de servicio y estética (`--shadow-hover`).
- **Bordes Redondeados**: Uso de esquinas amables y modernas (`--radius-md: 16px` y `--radius-lg: 24px`).
- **Diseño Responsivo**: Diseñado con enfoque *Mobile First* utilizando Media Queries que adaptan la rejilla y los carruseles a dispositivos móviles, tablets y monitores de escritorio.

---

## ⚡ Lógica de Programación e Interactividad (`script.js`)

El archivo **[script.js](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/script.js)** maneja el comportamiento interactivo del sitio sin requerir librerías pesadas:

### Funcionalidades Clave

1. **Menú Responsive (Hamburguesa)**
   - Controla la apertura y cierre del menú de navegación en dispositivos móviles mediante los métodos [toggleMenu](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/script.js#L24-L28) y [closeMenu](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/script.js#L30-L34).
   - Añade la clase `.overflow-hidden` al cuerpo de la página para evitar que el usuario haga scroll de fondo mientras navega en el menú móvil.

2. **Sticky Header**
   - La función [handleScroll](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/script.js#L49-L55) detecta el desplazamiento de la página y añade la clase `.scrolled` al menú para hacerlo compacto, cambiar el fondo a color sólido y añadir una sombra de separación cuando el usuario baja en la página.

3. **Scrollspy (Secciones Activas)**
   - Utiliza la API `IntersectionObserver` mediante [scrollspyCallback](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/script.js#L72-L84) para detectar la sección visible actual en la pantalla y resaltar de manera dinámica el enlace correspondiente en la barra de navegación.

4. **Automatización de WhatsApp**
   - Configura de forma centralizada la constante `WHATSAPP_NUMBER` con el número de la clínica.
   - La función [getWhatsAppLink](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/script.js#L95-L97) genera URLs de redirección dinámicas pre-cargando mensajes personalizados.
   - Enlaza dinámicamente los botones de los 12 servicios y las 3 categorías de estética para que el cliente pregunte directamente sobre el servicio seleccionado por WhatsApp.

5. **Carruseles Dinámicos**
   - **Carrusel de Reseñas**: Permite navegar entre los comentarios de los clientes de manera fluida. Ajusta de forma automática la cantidad de tarjetas visibles según el ancho de la pantalla (1 en móviles, 2 en tablets y 3 en ordenadores) mediante [updateCarousel](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/script.js#L133-L142).
   - **Carrusel de Servicios**: Muestra las especialidades clínicas. Cuenta con reproducción automática mediante [startAutoPlay](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/script.js#L231-L243), se detiene al pasar el ratón por encima con `mouseenter` y se reanuda con `mouseleave`.

6. **Formulario de Contacto Inteligente**
   - Escucha el envío del formulario mediante la validación de campos obligatorios en el evento `submit`.
   - Si los datos son válidos, llama a [showFeedback](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/script.js#L348-L352) para dar un mensaje de éxito.
   - Transforma los datos del usuario (Nombre, Nombre de Mascota, Servicio y Síntomas) en un texto formateado con negritas y saltos de línea para enviarlo automáticamente a través del API de WhatsApp y abrir el chat del Dr. Alexis Salas.

---

## ⚙️ Configuración Adicional

El proyecto cuenta con un directorio de configuración opcional para el entorno de desarrollo:
- **[.vscode/](file:///C:/Users/Alessander/Desktop/ORDENAR/ALEXIS%20SALAS/.vscode)**: Ajustes específicos del editor para garantizar consistencia en la codificación del HTML, CSS y JavaScript.
