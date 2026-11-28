# Registro de prompts e IA - Evaluación 3 (Interfaces de Usuario)

## 1. Herramientas utilizadas
| Herramienta  | Para qué la usamos  |
|--------------|---------------------|
| GitHub Copilot | Generar o editar los archivos dentro de VS Code  |
| Claude         | Refinar el prompt y revisar el código generado  |
| Gemini         | Definir prompts iniciales (borradores)  |

## 2. Método
Los prompts siguen el método RECETA (Clase 7):
- **R - Rol:** define la identidad o la profesión desde la cual la IA debe responder.
- **E - Enfoque:** explica la situación actual, los antecedentes o problema a resolver.
- **C - Claridad en la tarea:** detalla la acción exacta que la IA debe ejecutar.
- **E - Estructura:** especifica el formato de salida deseado.
- **T - Tono:** determina el estilo de comunicación y la personalidad del texto.
- **A - Audiencia:** indica a quién va dirigido el mensaje final.

Además de RECETA, cada prompt incluye una sección de razonamiento paso a paso donde la IA explica sus decisiones antes de entregar el código.

Cómo se aplica RECETA al desarrollo del código:
- E (Enfoque) incluye el stack, la estructura de archivos y los contratos entre módulos.
- C (Claridad) incluye las condiciones numeradas que se pueden verificar una por una.
- E (Estructura) define cómo se entregan los archivos (un bloque por archivo, con su ruta).

Reglas del equipo:

- Un prompt tiene solo una entrada. Un prompt que ya fue registrado no se editará, si se necesita repetir, se crea una entrada nueva (por ejemplo P1-b).
- Cada entrada tiene dos commits: uno con el código tal como lo generó la IA y otro con las correcciones manuales.
- Los resultados y las pruebas se escriben solo después de ejecutarlos de verdad.

## 3. Índice de prompts

| ID  | Hito  | RIU  | Descripción  | Estado | Ejecutado por  | 
|-----|-------|------|--------------|--------|----------------|
| P1  |   2   | 1    | Plantilla base HEAD/BODY/FOOT | Completado | Carlos |
| P2  |   2   | 2    | Login, bloqueo a 3 intentos y modales | Reemplazado por P2-b |Ivania|
| P2-b|   2   | 2    | Login, bloqueo a 3 intentos y modales| Completado | Carlos|
| P3  |   2   | 3, 8, 9, 10 | Perfiles, menús y bloqueo por URL directa | Reemplazado por P3-b | Matías|
| P3-b|   2   | 2, 3, 8, 9, 10| Perfiles, bienvenida por perfil y bloqueo por URL directa|Completado|Matías|
| P4  |   3   | 4, 5 | Base compartida: datos de prueba, validaciones y modal reutilizable|Completado| Carlos|
| P5  |   3   | 4    | Vista Pedidos: formulario de cliente, validaciones y modales| Completado| Carlos|
| P6  |   3   | 4, 6 | Vista Pedidos Detalle Pedido (buscador, cálculos en CLP, filas y total)| Completado| Carlos|
| P7  |   3   | 5, 9 | Vista Pedidos Ingresados: tabla, selección única y eliminar| Completado | Carlos|
| P8  |   3   | 4, 5 | Editar pedido desde Pedidos Ingresados|Completado|Carlos|
| P9  |   3   | 2    | Tarjetas del dashboard del perfil user | Completado |Carlos|
| P10 |   4   | 6, 7 | Base de datos del admin: ampliar window.Datos (CRUD de productos, producto en uso y estado de procesamiento del pedido)| Completado | Carlos|
| P11 |   4   | 6, 6.3 | Vista Productos: tabla, selección unica, botones Ingresar, Editar y Eliminar con modal | Completado | Carlos|
| P12 |   4   | 6, 6.1, 6.2| Formulario de Producto (ingresar y editar): validaciones, reglas de estado, valor y stock, y modales Borrar y Volver| Completado |Carlos|
| P13 |   4   | 7    | Vista Procesamiento de Pedido: Paso 1 (listado y Procesar) y Paso 2 (visto bueno, Enviar y Aceptar)| Completado |Carlos|
| P14 |   4   | 2    | Tarjetas del dashboard del perfil admin | [pendiente]|Carlos|


## P1 - Plantilla base HEAD / BODY / FOOT (RIU 1)

- **Fecha:** 27-11-2026
- **Herramienta:** Copilot + Claude + correcciones manuales
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 2 / RIU 1
- **Origen:** evolución del Prompt 0 de la Evaluación 2 (plantilla de diseño), reescrito para programar.
- **Archivos afectados:** 'css/styles.css', 'js/layout.js', 'index.html', 'views/*.html', assets/img/(logo e iconos). assets/fonts/

### Prompt completo

```
R - ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), con experiencia en accesibilidad web (WCAG AA) y diseño responsivo para sistemas de comercio electrónico y supermercados.

E - ENFOQUE
Estamos construyendo el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. En la evaluación anterior se diseñaron las interfaces (wireframes y mockups); ahora se programan. Las vistas comparten una plantilla con tres secciones (HEAD, BODY, FOOT) y solo el BODY cambia según el requerimiento. Existen dos perfiles de usuario: admin y user.
- Stack: HTML5, CSS3 y JavaScript puro. Sin frameworks, librerías ni CDN.
- Prohibido CSS o JS embebido: nada de <style>, <script> con código ni atributos onclick.
- Prohibido usar fetch() (el proyecto se abre con doble clic o con Live Server).
- Archivos: index.html en la raíz; css/styles.css; js/layout.js; vistas en views/: dashboard.html, pedidos.html, pedidos-ingresados.html, productos.html, producto-form.html, procesamiento.html.
- Las rutas desde views llevan ../ (por ejemplo ../css/styles.css).
- La ruta base se lee de un atributo data-raiz en <body> ("" en index.html y "../" en views/).
- Contrato de sesión: la sesión se guarda en sessionStorage con la clave "sesion" y la forma {"usuario": "...", "nombre": "...", "perfil": "admin"|"user"}. layout.js solo lee esa clave; el login se programa en otro prompt.
- Colores: azul de marca #0057B8 (HEAD, FOOT, botones primarios, íconos y texto del botón HOME), blanco #FFFFFF (fondo del BODY y texto sobre azul), fondo de campos #CCD8E8, texto principal #1F1F1F, texto secundario y placeholders #595959 (contraste mínimo WCAG AA), rojo #DB0B00 (solo para acciones destructivas, alertas y el botón "Cerrar Sesión"), gris #9E9E9E (texto elementos deshabilitados). 
- Tipografía: Geist, cargada localmente con @font-face desde el archivo assets/fonts/Geist-VariableFont_wght.ttf (fuente variable, usar format("truetype") y font-weight: 100 900). Sin CDN ni Google Fonts, con respaldo sans-serif. Se usan los pesos 400 y 600. Encabezados de 20px, textos de formularios y tablas de 14px y botones de 14px en peso 600.
- Logo: ícono de carrito de compras junto al texto "MERCADO SUR", en blanco sobre el HEAD azul. Usa el archivo assets/img/logo.svg. mediante una etiqueta <img> con atributo alt

C - CLARIDAD EN LA TAREA
Programa la plantilla comun HEAD / BODY / FOOT y aplicala a las 7 vistas. En este prompt construye solo la plantilla: el BODY de cada vista lleva únicamente un titulo y contenedor vacío. No programes login, bloqueo por intentos, control de acceso ni lógica de negocio. Cumple estas condiciones:
1. HEAD
    - Logo de la cadena en la parte superior izquierda y, debajo una barra de menú con <nav aria-label="Menú principal">.
    - La primera opción siempre es HOME.
    - El menú depende del perfil leído de la sesión:
        · sin sesión: solo Home (enlaza a index.html);
        · user: Home, Pedidos, Pedidos Ingresados (RIU 9);
        · admin: Home, Productos, Procesamiento de Pedido (RIU 8).
    - Con sesión, Home enlaza a views/dashboard.html.
    - Con sesión, botón "Cerrar sesión" (id="btn-logout") rojo #DB0B00 conn texto blanco, en la parte superior derecha, siempre visible. Solo se renderiza; su comportamiento se programa en otro prompt.
    - Botones del menú como en el mockup: rectángulos con fondo blanco y texto azul #0057B8 sobre el HEAD azul.
    - La opción de la vista actual lleva aria-current="page".
2. BODY 
    - Es el <main id="contenido"> de cada vista, entre HEAD y FOOT.
    - No modifica ni reemplaza el HEAD ni el FOOT.
3. FOOT 
    - Repite los mismos enlaces del menú del HEAD, según el perfil, como hipervínculos de texto.
    - Incluye copyright de la empresa "© 2026 MERCADO SUR. Todos los derechos reservados.", enlaces a otros sitios de interés y a redes sociales (Facebook, Instagram, LinkedIn).
    - Los enlaces externos llevan target="_blank" y rel="noopener noreferrer".
4. Consistencia
    - HEAD y FOOT se generan una sola vez desde js/layout.js y se inyectan en <header id="app-header"> y <footer id="app-footer">, que cada vista trae vacíos.
    - Lo único propio de cada vista es el contenido de <main>.
    - Cada vista enlaza css/styles.css y js/layout.js con la ruta relativa correcta.
5. Accesibilidad y responsivo
    - Etiquetas semánticas <header>, <nav>, <main>, <footer>; foco visible; constraste mínimo WCAG AA.
    - Diseño responsivo para computador, tablet y móvil (menú que se adaptan en pantallas angostas).
    - Colores y tipografía como variables CSS en :root.

RAZONAMIENTO PASO A PASO 
Antes de escribir código, explica brevemente: (1) cómo calculas la ruta base en cada vista, (2) cómo evitas duplicar HEAD y FOOT, (3) cómo eliges el menú según el perfil. Despues entrega el código.

E - ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, titulado con su ruta: css/styles.css, js/layout.js, index.html y las 6 vistas de views/. Con comentarios en español. Al final agrega: (a) una lista de supuestos que tomaste y (b) una checklist que verifique cada condición de C.

T - TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno.No agregues elementos que no estén justificados por los requerimentos; cuando falte una definición visual, usa soluciones convencionales de sitios de supermercados.

A - AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales de la interfaz son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.

```

### Resultado generado
La IA entregó css/styles.css, js/layout.js, index.html y las 6 vistas de views/. HEAD y FOOT se generan una sola vez desde layout.js y se integran en <header id="app-header"> y <footer id="app-footer">, el menú cambia según el perfil guardado en sessionStorage y la opción de la vista actual lleva a aria=current="page".

### Problemas detectados al probarlo
- El texto "MERCADO SUR" aparecía duplicado junto al logo.
- La IA agrego enlaces que no estaban en el prompt ("Sitio del Gobierno" y "FAO").
- El logo no se veía, quedó de un tamaño de ícono cuadrado y durante la corrección, se borró por error la regla que daba el fondo azul al HEAD.
- Las redes sociales salían como texto y el FOOT salía blanco, distinto de lo definido en MOCKUPS.
- Al agregar íconos, el FOOT dejó de dibujarse por una variable inexistente.
- El espacio entre los íconos de redes no cambiaba, y el menú y los íconos no quedaban alineados como en el mockup

### Correciones manuales
|N°  | Problema  | Archivo  | Correción  | Por qué  |
|----|-----------|----------|------------|----------|
| 1  |La IA puso el texto "MERCADO SUR" al lado del logo, y el SVG ya lo incluye (se veía duplicado)|js/layout.js | Se elimino el texto y solo se dejo la imagen con "Mercado Sur" | Evitar duplicar el nombre de la marca|
| 2  |La IA agregó enlaces que no estaban en el prompt|js/layout.js| Se eliminaron, quedan solo las redes sociales definidas| No inventar contenido fuera de requerimiento y se busca alineación con trabajo anterior|
| 3  |El color del foco (#FFBF47) no pertenece a la paleta| css/styles.css| Foco con el azul de marca, y blanco sobre HEAD y FOOT.| Respetar la paleta definida en Evaluación 2 y el contraste mínimo|
| 4  |Tamaños y fuente repetidos en varias reglas| css/styles.css| Variables --tam-- titul, --tam-- texto y --fuente en :root| Mantener los valores en un solo lugar|
| 5  |En celular el menú generaba scroll horizontal| css/styles.css| flex-wrap: wrap en las listas del menú| Evitar desborde horizontal|
| 6  |El logo se dimensionó como icono cuadrado y quedaba diminuto|css/stlyes.css| Ancho de 150px (120 px en celulares) con alto automático|El SVG del logo es horizontal|
| 7  |Al corregir el CSS se borró por error la regla .app-header, el HEAD quedó sin fondo azul y el logo blanco se volvió invisible| css/styles.css|Se restauró el fondo azul y el color blanco|El logo es blanco y necesita el HEAD azul|
| 8  |Las redes sociales salían como texto y se usan íconos| js/layout.js , assets/img/| Ícono SVG blancos como imágenes con atributo alt| Coincidir con el diseño|
| 9  | El FOOT era blanco con enlaces azules; el mockup es azul con texto blanco y tres columnas| css/styles.css|Fondo azul, enlaces balncos y grilla de 3 columnas (menú, copyright, redes)|Coherencia con diseño|
| 10 |El FOOT no se dibujaba: el atributo alt usaba una variable que no existía (red)| js/layout.js| Se corrigió para usar la variable del ciclo (elemento)| Un error de JavaScript detenía el resto del código|
| 11 | El gap entre íconos no cambiaba porque .enlaces-footer ul lo pisaba| css/styles.css| Selector .enlaces-footer, .redes-sociales con gap definitivo|Peso del selector mayor al orden en el archivo|
| 12 | El menú quedaba a 24px del borde y el logo a 64px, los íconos quedaban pegados al copyright|css/styles.css|Mismo margen de 64px en HEAD y menú, justify-self: end en las redes| Alinear con diseño previo|
| 13 |El menú decia "HOME" en mayúsculas y se definio como "Home"| js/layout.js| Texto cambiado a "Home"|Coincidir con diseño previo|

### Validación

Las capturas de cada prueba están guardadas en la carpeta `docs/evidencias/`.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Verificación | Positivo | 1 | HEAD y FOOT idénticos en las 7 vistas | Idénticos; el HEAD y el FOOT salen de un solo archivo | Las 7 vistas cargan el mismo `js/layout.js` (1 coincidencia por archivo en la búsqueda). En las capturas de 6 vistas, el HEAD (logo, menú, botón Cerrar sesión) y el FOOT (menú, copyright, íconos) tienen la misma estructura y estilo; solo cambian las opciones del menú según el perfil. capturas en docs/evidencias/| Sí |
| CP02 | Verificación | Positivo | 1 | Sin CSS ni JS embebido (búsqueda de `<style`, `onclick`, `style="` y scripts con código) | 0 resultados en los `.html` | La búsqueda dio 0 resultados en los archivos `.html`: no hay CSS ni JS embebido. | Sí |
| CP03 | Verificación | Positivo | 1 | Sin errores en la consola, 7 vistas y 3 sesiones | Ningún mensaje rojo | La consola del navegador no muestra errores. | Sí |
| CP04 | Verificación | Positivo | 1 | Recursos cargan desde `views/` (pestaña Network) | Logo, íconos, CSS, JS y fuente en estado 200 | Todos los recursos cargan correctamente desde `views/`. | Sí |
| CP05 | Validación | Positivo | 1 | Comparación con el mockup `MK_01` | Logo arriba, Home debajo, footer con menú, copyright e íconos a la derecha, mismos colores | La página coincide con el mockup `MK_01`: logo arriba, Home debajo, footer con menú, copyright e íconos a la derecha, con los mismos colores. | Sí |
| CP06 | Validación | Positivo | 9 | Menú con sesión `user` | Home, Pedidos, Pedidos Ingresados y botón Cerrar sesión | El menú muestra Home, Pedidos y Pedidos Ingresados; botón rojo Cerrar sesión arriba a la derecha. | Sí |
| CP07 | Validación | Positivo | 8 | Menú con sesión `admin` | Home, Productos, Procesamiento de Pedido y botón Cerrar sesión | El menú muestra Home, Productos y Procesamiento de Pedido; botón rojo Cerrar sesión arriba a la derecha. | Sí |
| CP08 | Validación | Positivo | 1 | Menú sin sesión | Solo Home y sin botón Cerrar sesión | Solo aparece Home y no hay botón Cerrar sesión. | Sí |
| CP09 | Validación | Negativo | 8 y 9 | Cada perfil no ve opciones del otro (HEAD y FOOT) | Sin opciones cruzadas | Con `user` no aparecen Productos ni Procesamiento de Pedido; con `admin` no aparecen Pedidos ni Pedidos Ingresados, ni en el HEAD ni en el FOOT. | Sí |
| CP10 | Verificación | Negativo | 1 | Sesión corrupta (`"esto no es json"`) y perfil inválido (`{"perfil":"superadmin"}`) | La página no se rompe y se ve como sin sesión | La página no se rompió con la sesión corrupta ni con el perfil inválido. | Sí |
| CP11 | Validación | Límite | 1 | Anchos de 1920, 768, 375, 320, 701 y 700 px | Sin scroll horizontal, menú que se acomoda y FOOT en una columna en móvil | No aparece scroll horizontal en los anchos probados; el menú se acomoda y en móvil el FOOT pasa a una sola columna. | Sí |
| CP12 | Validación | Positivo | 1 | Foco visible al navegar con `Tab` | Borde blanco visible en HEAD y FOOT | Al navegar con `Tab` se ve el borde de foco blanco en el HEAD y el FOOT. | Sí |
---

## P2 - Login, bloqueo a 3 intentos y modales (RIU 2)

- **Fecha:** [pendiente]
- **Herramienta:** [pendiente]
- **Ejecutado por:** Ivania
- **Hito / RIU:** Hito 2 / RIU 2
- **Origen:** prompt nuevo, parte de la plantilla base del P1 (`js/layout.js` y `css/styles.css`).
- **Archivos afectados:** `index.html`, `js/auth.js`, `css/styles.css`

### Prompt completo

```
R - ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), con experiencia en usabilidad, accesibilidad web (WCAG AA) y flujos de autenticación en el cliente para sistemas de gestión empresarial y supermercados.

E - ENFOQUE
Estamos construyendo el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Ya existe la plantilla base HEAD / BODY / FOOT (js/layout.js y css/styles.css). Según el RIU 2, la vista Index o Home es un control de acceso mediante la funcionalidad Login, con un formulario que contiene:
- Usuario: campo alfanumérico.
- Contraseña: campo alfanumérico.
- Botón Ingresar: botón para validar el ingreso de datos en los campos usuario y contraseña.

Acciones del RIU 2:
- El usuario deberá completar el formulario de Login y acceder con sus credenciales para poder ingresar al sistema.
- En caso de no existir el usuario, el sistema deberá indicar al usuario que no existe en la base de datos del sistema.
- En caso de fallar 3 veces, se bloqueará informando al usuario a través de un mensaje tipo modal.
- Una vez logueado exitosamente, se debe cargar una vista tipo dashboard (views/dashboard.html), donde el BODY muestre el saludo de bienvenida y cargue las opciones del menú según el perfil, manteniendo el botón de cerrar sesión visible arriba a la derecha.
- Cuando el usuario haga clic en el botón cerrar sesión, debe volver a cargar la vista Index o Home inicial con el formulario detallado anteriormente.

Restricciones y stack:
- Stack: HTML5, CSS3 y JavaScript puro. Sin frameworks, librerías externas ni CDN.
- Prohibido CSS o JS embebido: nada de <style>, <script> con código en línea ni atributos onclick.
- Prohibido usar fetch() (el proyecto se abre con doble clic o con Live Server).
- Archivos: index.html en la raíz; css/styles.css; js/layout.js (ya existe, no lo reescribas); js/auth.js (a crear); destino al autenticar: views/dashboard.html.
- La ruta base se lee del atributo data-raiz en <body> ("" en index.html y "../" en views/).
- Contrato de sesión: al iniciar sesión con éxito, guardar en sessionStorage con la clave "sesion" el objeto {"usuario": "...", "nombre": "...", "perfil": "admin"|"user"} y redirigir a views/dashboard.html.
- Base de usuarios local: sin backend ni fetch(), define en js/auth.js un arreglo comentado con exactamente estos usuarios de prueba: usuario "admin", contraseña "admin1234", nombre "Administrador Mercado Sur", perfil "admin"; usuario "user", contraseña "user1234", nombre "User Mercado Sur", perfil "user". Son solo datos de prueba académicos.
- Seguridad básica: los mensajes y nombres se insertan con textContent, nunca con innerHTML. Los mensajes no exponen información sensible más allá de lo que pide el RIU 2.
- Colores y tipografía: usa las variables CSS ya definidas en :root; no declares colores nuevos. Valores de referencia: azul #0057B8 (botón Ingresar y títulos), blanco #FFFFFF, fondo de campos y modales #CCD8E8, bordes #E5E5E5, texto principal #1F1F1F, texto secundario y placeholders #595959, rojo #DB0B00 (alertas, errores y bloqueo), gris #9E9E9E (elementos deshabilitados). Tipografía Geist local con respaldo sans-serif.

C - CLARIDAD EN LA TAREA
Programa el formulario de login en index.html, la validación, el conteo de intentos y el bloqueo a 3 fallos en js/auth.js, los modales del flujo y los estilos necesarios en css/styles.css. No programes el control de acceso por URL directa en views/ (RIU 10) ni la segregación de menús por perfil en rutas internas: eso corresponde a otro prompt. Cumple estas condiciones:
1. Formulario de Login en index.html (RIU 2)
    - Dentro de <main id="contenido"> muestra el formulario con campos Usuario y Contraseña, cada uno con su <label> explícito, placeholders en #595959 y fondo #CCD8E8.
    - El botón principal "Ingresar" va en #0057B8 con texto #FFFFFF.
    - Si al abrir index.html ya existe una sesión válida en sessionStorage, redirige a views/dashboard.html sin mostrar el formulario.
2. Validación de credenciales y usuario inexistente (RIU 2)
    - Al enviar el formulario, valida los datos contra la lista local de usuarios.
    - Si el usuario no existe, informa que no existe en la base de datos del sistema, con mensaje accesible o modal.
    - Si el usuario existe pero la contraseña no coincide, informa el error de credenciales e indica los intentos restantes.
    - Si las credenciales son correctas y no hay bloqueo, reinicia el contador de fallos, guarda "sesion" con {"usuario", "nombre", "perfil"} y redirige a views/dashboard.html.
3. Intentos fallidos y bloqueo a los 3 intentos (RIU 2)
    - Registra los fallos en sessionStorage con la clave "intentos_login". El contador es único por pestaña y no distingue usuario.
    - Al tercer fallo, bloquea el acceso en la sesión actual: deshabilita campos y botón con estilo deshabilitado (#9E9E9E) y muestra un modal informando el bloqueo por 3 intentos fallidos.
    - Si se recarga la página estando bloqueado, el formulario sigue deshabilitado.
4. Cierre de sesión (RIU 2)
    - El botón #btn-logout del HEAD (ya renderizado por layout.js) elimina "sesion" con sessionStorage.removeItem("sesion") y redirige a index.html respetando data-raiz.
    - Este comportamiento se programa en js/auth.js, que debe poder cargarse en las vistas de views/ además de index.html.
5. Modales del flujo de login (RIU 2)
    - Modales accesibles (role="dialog" o role="alertdialog", aria-modal="true", título, mensaje y botón de cierre) con fondo #CCD8E8, texto #1F1F1F y acento #DB0B00 para error o bloqueo, y #0057B8 para avisos.
    - Usa nombres de clase genéricos y reutilizables (por ejemplo .modal, .modal__titulo, .modal__acciones) para que otros prompts los reutilicen.
    - Al abrir un modal, mueve el foco a su botón de acción. Se cierra con el botón o con Escape, salvo el modal de bloqueo, que debe mantener visible el estado de bloqueo.
6. Accesibilidad y responsivo
    - Etiquetas semánticas, foco visible (:focus-visible) y contraste mínimo WCAG AA.
    - Diseño centrado y adaptable en computador, tablet y móvil, sin desbordamiento horizontal.

RAZONAMIENTO PASO A PASO
Antes de escribir código, explica brevemente en una lista numerada:
1. Cómo distingues usuario inexistente de contraseña incorrecta y cómo guardas "sesion" e "intentos_login" en sessionStorage sin usar fetch().
2. Cómo aplicas el bloqueo al tercer fallo y cómo lo mantienes si se recarga la página.
3. Cómo construyes y controlas los modales (apertura, cierre, Escape y foco) sin atributos onclick.
4. Cómo haces que auth.js sirva tanto en index.html como en views/ sin errores cuando faltan elementos del formulario.
Después de esta explicación, entrega el código.

E - ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, titulado con su ruta exacta: index.html; js/auth.js; css/styles.css (solo las reglas nuevas o actualizadas para el formulario de login, estados deshabilitados y modales). No incluyas js/layout.js. Con comentarios en español. Al final agrega: (a) una lista de supuestos técnicos (usuarios de prueba, comportamiento al recargar bloqueado y cómo limpiar sessionStorage para probar); (b) una checklist que verifique cada una de las 6 condiciones de C.

T - TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos que no estén justificados por los requerimientos; cuando falte una definición visual, usa soluciones convencionales de sitios de supermercados.

A - AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales de la interfaz son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

## P2-b - Login, bloqueo a 3 intentos y modales (RIU 2), versión corregida

- **Fecha:** 27-11-2026
- **Herramienta:** Copilot + Claude + correciones manuales
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 2 / RIU 2
- **Origen:** corrección del P2, que no se ejecutó. Se alinea con los mockups MK_01 (login), MK_02 (usuario inexistente) y MK_03 (cuenta bloqueada), y agrega las validaciones pedidas en la Evaluación 2.
- **Cambios respecto al P2:** (1) se agrega `auth.js` a las 7 páginas, porque el cierre de sesión debe funcionar en `views/`; (2) íconos en los campos y botón para ver la contraseña, como en MK_01; (3) textos de los modales tomados de MK_02 y MK_03; (4) modal para contraseña incorrecta; (5) validación de campos vacíos y de caracteres, que no cuenta como intento; (6) manejo de `sessionStorage` corrupto; (7) aclaración de qué pasa al cerrar el modal de bloqueo.
- **Archivos afectados:** `index.html`, `js/auth.js`, `css/styles.css`, `assets/img/` (usuario.svg, llave.svg, ojo.svg, ojo-oculto.svg, alerta.svg) y `views/*.html` (solo la etiqueta `<script>` de `auth.js`).

### Prompt completo

```
R - ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), con experiencia en usabilidad, accesibilidad web (WCAG AA) y flujos de autenticación en el cliente para sistemas de gestión empresarial y supermercados.

E - ENFOQUE
Estamos construyendo el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Ya existe la plantilla base HEAD / BODY / FOOT (js/layout.js y css/styles.css), que genera el HEAD y el FOOT una sola vez y los inyecta en <header id="app-header"> y <footer id="app-footer">. Según el RIU 2, la vista Index o Home es un control de acceso mediante la funcionalidad Login, con un formulario que contiene:
- Usuario: campo alfanumérico.
- Contraseña: campo alfanumérico.
- Botón Ingresar: botón para validar el ingreso de datos en los campos usuario y contraseña.

Acciones del RIU 2:
- El usuario deberá completar el formulario de Login y acceder con sus credenciales para poder ingresar al sistema.
- En caso de no existir el usuario, el sistema deberá indicar al usuario que no existe en la base de datos del sistema.
- En caso de fallar 3 veces, se bloqueará informando al usuario a través de un mensaje tipo modal.
- Una vez logueado exitosamente, se carga views/dashboard.html (su contenido y el saludo se programan en otro prompt).
- Cuando el usuario haga clic en el botón cerrar sesión, debe volver a cargar la vista Index o Home inicial con el formulario de login.

Diseño de referencia (mockups aprobados en la Evaluación 2):
- MK_01: título "Iniciar sesión", texto "* Campos obligatorios", campos "Usuario *" y "Contraseña *" con ícono a la izquierda (persona y llave) y, en la contraseña, un ícono de ojo a la derecha para mostrarla u ocultarla; botón "Ingresar" de ancho completo del formulario; formulario centrado en el BODY.
- MK_02: modal centrado con ícono de alerta rojo, título "Usuario inexistente", mensaje "No existe el usuario en la base de datos." y botón rojo "Volver" alineado a la derecha. Detrás, la pantalla se oscurece con una capa gris semitransparente.
- MK_03: mismo modal con título "Cuenta bloqueada" y mensaje "Su cuenta ha sido bloqueada por seguridad. Comuníquese con soporte.", con el formulario deshabilitado detrás.

Restricciones y stack:
- Stack: HTML5, CSS3 y JavaScript puro. Sin frameworks, librerías externas ni CDN.
- Prohibido CSS o JS embebido: nada de <style>, <script> con código en línea, atributos style="" ni onclick.
- Prohibido usar fetch() (el proyecto se abre con doble clic o con Live Server).
- Archivos: index.html en la raíz; css/styles.css (ya existe); js/layout.js (ya existe, NO lo modifiques ni lo reescribas); js/auth.js (ya existe vacío, debes programarlo); destino al autenticar: views/dashboard.html.
- La ruta base se lee del atributo data-raiz en <body> ("" en index.html y "../" en views/).
- Contrato de sesión: al iniciar sesión con éxito, guardar en sessionStorage con la clave "sesion" el objeto {"usuario": "...", "nombre": "...", "perfil": "admin"|"user"} y redirigir a views/dashboard.html. layout.js lee esa clave para armar el menú.
- Base de usuarios local: sin backend ni fetch(), define en js/auth.js un arreglo comentado con exactamente estos usuarios de prueba: usuario "admin", contraseña "admin1234", nombre "Administrador Mercado Sur", perfil "admin"; usuario "user", contraseña "user1234", nombre "User Mercado Sur", perfil "user". Son solo datos de prueba académicos.
- Seguridad básica: los mensajes y nombres se insertan con textContent, nunca con innerHTML. Los mensajes no exponen información sensible más allá de lo que pide el RIU 2. Nunca se guarda la contraseña en sessionStorage.
- Colores y tipografía: usa las variables CSS ya definidas en :root (--azul-marca, --blanco, --campo, --texto-principal, --texto-secundario, --rojo, --gris-deshabilitado, --fuente, --tam-titulo, --tam-texto); no declares colores nuevos. Valores de referencia: azul #0057B8 (botón Ingresar, títulos e íconos), blanco #FFFFFF, fondo de campos y modales #CCD8E8, texto principal #1F1F1F, texto secundario y placeholders #595959, rojo #DB0B00 (alertas, errores y bloqueo), gris #9E9E9E (elementos deshabilitados). Excepción única: la capa que oscurece la pantalla detrás del modal puede ser una versión semitransparente de #1F1F1F. Tipografía Geist local con respaldo sans-serif.

C - CLARIDAD EN LA TAREA
Programa el formulario de login en index.html, la validación, el conteo de intentos y el bloqueo a 3 fallos en js/auth.js, los modales del flujo, los íconos y los estilos necesarios en css/styles.css. No programes el control de acceso por URL directa en views/ (RIU 10), ni el contenido o saludo del dashboard, ni la segregación de menús por perfil: eso corresponde a otro prompt. Cumple estas condiciones:

1. Formulario de Login en index.html (RIU 2, MK_01)
    - Dentro de <main id="contenido"> reemplaza el título "Inicio" y el contenedor vacío por: <h1> "Iniciar sesión", el texto "* Campos obligatorios" y un <form id="form-login" novalidate> centrado, de ancho máximo aproximado 320px.
    - Campo "Usuario *" y campo "Contraseña *", cada uno con su <label for> explícito, ids "usuario" y "clave", placeholders "Usuario" y "Contraseña" en #595959, fondo #CCD8E8 y atributos autocomplete="username" y autocomplete="current-password". Máximo 20 caracteres en usuario y 30 en contraseña (maxlength).
    - Íconos: dentro del campo Usuario, a la izquierda, assets/img/usuario.svg; dentro del campo Contraseña, a la izquierda, assets/img/llave.svg; ambos como <img alt="" aria-hidden="true"> en azul #0057B8.
    - Botón para ver la contraseña: <button type="button" id="btn-ver-clave"> dentro del campo Contraseña, a la derecha, con assets/img/ojo.svg. Con aria-label="Mostrar contraseña" y aria-pressed="false". Al activarlo (clic o teclado) el campo cambia entre type="password" y type="text", cambia el ícono a assets/img/ojo-oculto.svg y el aria-label a "Ocultar contraseña".
    - Botón principal <button type="submit"> "Ingresar" de ancho completo del formulario, fondo #0057B8, texto #FFFFFF, peso 600.
    - Si al abrir index.html ya existe una sesión válida en sessionStorage (JSON válido y perfil "admin" o "user"), redirige a views/dashboard.html con location.replace, sin mostrar el formulario.
    - Si "sesion" no es un JSON válido o tiene un perfil distinto de "admin" o "user", se trata como sin sesión: se muestra el formulario y no se produce ningún error en consola.

2. Validación de campos antes de revisar credenciales (RIU 2)
    - Si Usuario o Contraseña están vacíos, muestra bajo el campo vacío un mensaje en línea en #DB0B00 ("Ingrese su usuario." o "Ingrese su contraseña."), con aria-invalid="true" en el campo y el mensaje asociado por aria-describedby, y devuelve el foco al primer campo con error.
    - Si hay caracteres que no sean letras ni números (A-Z, a-z, 0-9), muestra bajo el campo el mensaje "Solo se permiten letras y números."
    - Estos errores de formato NO cuentan como intento fallido y NO consultan la lista de usuarios.
    - Los mensajes en línea se limpian cuando el usuario vuelve a escribir en el campo.

3. Validación de credenciales (RIU 2)
    - Con campos válidos, comprueba contra la lista local de usuarios.
    - Si el usuario no existe: cuenta un intento fallido y abre el modal de error con el título "Usuario inexistente" y el mensaje "No existe el usuario en la base de datos." (MK_02).
    - Si el usuario existe pero la contraseña no coincide: cuenta un intento fallido y abre el modal de error con el título "Credenciales incorrectas" y el mensaje "La contraseña no es correcta. Intentos restantes: N." (N = 3 menos los fallos acumulados).
    - Si las credenciales son correctas y no hay bloqueo: reinicia el contador (elimina "intentos_login"), guarda "sesion" con {"usuario", "nombre", "perfil"} y redirige a views/dashboard.html.
    - Al cerrar un modal de error, el campo Contraseña se vacía y el foco vuelve al campo Usuario.

4. Intentos fallidos y bloqueo a los 3 intentos (RIU 2, MK_03)
    - Registra los fallos en sessionStorage con la clave "intentos_login" (número entero). El contador es único por pestaña y no distingue usuario.
    - Si "intentos_login" no existe, no es un número o es negativo, se interpreta como 0, sin errores. Si vale 3 o más, se interpreta como bloqueado.
    - Al tercer fallo, bloquea el acceso en la sesión actual: deshabilita los dos campos, el botón de ver contraseña y el botón Ingresar con estilo deshabilitado (#9E9E9E), y abre SOLO el modal "Cuenta bloqueada" con el mensaje "Su cuenta ha sido bloqueada por seguridad. Comuníquese con soporte." (no se muestra además el modal de error del tercer intento).
    - Si se recarga la página estando bloqueado, el formulario sigue deshabilitado y el modal "Cuenta bloqueada" se vuelve a mostrar al cargar.
    - Con el formulario bloqueado no se puede enviar, ni siquiera presionando Enter.
    - Un login correcto antes del tercer fallo reinicia el contador.

5. Cierre de sesión (RIU 2)
    - El botón #btn-logout del HEAD (ya renderizado por layout.js solo cuando hay sesión) elimina "sesion" con sessionStorage.removeItem("sesion") y redirige a index.html respetando data-raiz (location.href = raiz + "index.html").
    - Este comportamiento se programa en js/auth.js, que debe cargarse en las 7 páginas (index.html y las 6 vistas de views/), SIEMPRE después de layout.js, porque layout.js crea el botón. En index.html la etiqueta es <script src="js/auth.js"></script> y en views/ es <script src="../js/auth.js"></script>.
    - Cierra la sesión sin tocar "intentos_login".
    - auth.js debe comprobar que cada elemento exista antes de usarlo (el formulario y sus campos solo existen en index.html; #btn-logout solo existe con sesión), para no generar errores en consola en las vistas de views/.

6. Modales del flujo de login (RIU 2, MK_02 y MK_03)
    - Una sola función reutilizable en auth.js que construye el modal con createElement y textContent, con parámetros: tipo ("error" o "aviso"), título, mensaje, texto del botón y si se puede cerrar con Escape.
    - Estructura: capa oscura que cubre toda la pantalla (incluidos HEAD y FOOT) y, centrado, un <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby aria-describedby> con ícono assets/img/alerta.svg (rojo #DB0B00, alt=""), título <h2 class="modal__titulo">, mensaje <p class="modal__mensaje"> y un contenedor <div class="modal__acciones"> con un único botón rojo #DB0B00, texto blanco, "Volver", alineado a la derecha.
    - Fondo del modal #CCD8E8, texto #1F1F1F, esquinas redondeadas. Variante .modal--error con acento #DB0B00 y variante .modal--aviso con acento #0057B8 (queda disponible para otros prompts).
    - Usa nombres de clase genéricos y reutilizables (.modal, .modal__titulo, .modal__mensaje, .modal__acciones, .modal--error, .modal--aviso, .modal-capa) para que otros prompts los reutilicen.
    - Al abrir un modal, mueve el foco a su botón "Volver". Mientras está abierto, el foco no puede salir del modal (como tiene un solo botón, Tab se queda en él).
    - Se cierra con el botón "Volver" o con Escape, EXCEPTO el modal de bloqueo: ese no se cierra con Escape; solo con "Volver". Al cerrarlo con "Volver", el formulario sigue deshabilitado y el foco pasa al título "Iniciar sesión" (con tabindex="-1").
    - Nunca puede haber dos modales abiertos a la vez.

7. Accesibilidad y responsivo
    - Etiquetas semánticas, foco visible con :focus-visible (en los campos, el botón de ver contraseña, Ingresar y Volver) y contraste mínimo WCAG AA.
    - Los campos deshabilitados usan atributo disabled real, no solo estilo.
    - Diseño centrado y adaptable en computador, tablet y móvil (320px mínimo), sin desbordamiento horizontal; el modal ocupa como máximo el ancho de pantalla menos un margen.

8. Integración con la plantilla base
    - No modifiques js/layout.js. No cambies el HEAD ni el FOOT. No cambies las reglas existentes de css/styles.css: solo agrega reglas nuevas al final, con un comentario de sección ("/* Login */", "/* Modales */").
    - Íconos: crea archivos SVG simples, de un solo color, sin scripts, en assets/img/: usuario.svg (persona), llave.svg (llave), ojo.svg (ojo abierto), ojo-oculto.svg (ojo tachado), todos en azul #0057B8, y alerta.svg (círculo con signo de exclamación) en rojo #DB0B00.
    - En las 6 vistas de views/ solo se agrega la etiqueta <script src="../js/auth.js"></script> después de la de layout.js; no se cambia nada más de ellas.

RAZONAMIENTO PASO A PASO
Antes de escribir código, explica brevemente en una lista numerada:
1. Cómo distingues usuario inexistente de contraseña incorrecta, cómo separas los errores de formato (que no cuentan intento) de los fallos de credenciales, y cómo guardas "sesion" e "intentos_login" en sessionStorage sin usar fetch().
2. Cómo interpretas un "intentos_login" o una "sesion" corruptos sin que se produzcan errores.
3. Cómo aplicas el bloqueo al tercer fallo y cómo lo mantienes si se recarga la página.
4. Cómo construyes y controlas los modales (apertura, cierre, Escape, foco y modal de bloqueo) sin atributos onclick.
5. Cómo haces que auth.js sirva tanto en index.html como en views/ sin errores cuando faltan elementos del formulario, y por qué se carga después de layout.js.
Después de esta explicación, entrega el código.

E - ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, titulado con su ruta exacta: index.html; js/auth.js; css/styles.css (solo las reglas nuevas, para el formulario de login, estados deshabilitados y modales); assets/img/usuario.svg; assets/img/llave.svg; assets/img/ojo.svg; assets/img/ojo-oculto.svg; assets/img/alerta.svg; y views/dashboard.html mostrando solo dónde se agrega la etiqueta <script src="../js/auth.js"></script> (indica que la misma línea va en las otras 5 vistas). No incluyas js/layout.js. Con comentarios en español. Al final agrega: (a) una lista de supuestos técnicos (usuarios de prueba, comportamiento al recargar bloqueado y cómo limpiar sessionStorage desde DevTools para probar); (b) una checklist que verifique cada una de las 8 condiciones de C.

T - TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos que no estén justificados por los requerimientos ni por los mockups MK_01 a MK_03; cuando falte una definición visual, usa soluciones convencionales de sitios de supermercados.

A - AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales de la interfaz son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```



### Resultado generado
Copilot entregó los siguientes archivos:

- `index.html`: pantalla de login con título, nota de campos obligatorios, campos Usuario y Contraseña, botón para ver la contraseña y botón Ingresar.
- `js/auth.js`: validación de campos vacíos y de caracteres permitidos; comprobación de usuario y clave contra los usuarios de prueba; contador de intentos en `sessionStorage` (`intentos_login`); bloqueo al tercer fallo, que se mantiene al recargar; modales de error con botón "Volver"; mostrar y ocultar la contraseña; redirección al dashboard cuando hay sesión; cierre de sesión.
- `css/styles.css`: estilos del login, de los mensajes de error, del estado deshabilitado y de los modales.
- `assets/img/`: `alerta.svg`, `llave.svg`, `ojo.svg`, `ojo-oculto.svg` y `usuario.svg`.
- `views/*.html` (6 vistas): se agregó la etiqueta `<script src="../js/auth.js">`.

No se modificaron `js/layout.js` ni `js/validaciones.js`. La parte funcional (validaciones, bloqueo, recarga y cierre de sesión) funcionó sin errores de consola; lo que fallaba era el diseño frente a los mockups.

### Problemas detectados al probarlo
Al comparar con MK_01, MK_02 y MK_03 (capturas `P2b-ANTES-*.png` en `docs/evidencias/`):

- El título "Iniciar sesión" salía centrado y en azul; en el mockup está alineado a la izquierda y en el color de texto principal.
- El formulario medía 320 px y los campos y el botón tenían esquinas redondeadas; el mockup usa 400 px y esquinas rectas.
- El modal mostraba el ícono arriba y centrado, con borde rojo y título rojo; en el mockup el ícono va a la izquierda del título, sin borde y con título oscuro.
- El modal medía 420 px; el mockup es más ancho (640 px).
- La capa detrás del modal era muy oscura (`rgba(31, 31, 31, 0.65)`).
- Los íconos de llave y de usuario no coincidían con los de MK_01.

### Correcciones manuales

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| 1 | Título centrado y azul | `css/styles.css` (`.login-contenido h1`) | `text-align` de center a left; color de azul a `--texto-principal`; `font-size: 28px`; `max-width: 400px` | Igualar MK_01 |
| 2 | Formulario de 320 px con esquinas redondeadas | `css/styles.css` (`.login__nota`, `.form-login`, `.login__entrada`, `.btn-ingresar`) | Ancho de 320 a 400 px; esquinas de 4 px a 0; alto de campos de 44 a 42 px y del botón de 44 a 40 px; separación entre campos de 16 a 19 px; `margin-top: 36px` en el botón | Igualar MK_01 |
| 3 | Modal con ícono arriba y borde rojo | `css/styles.css` (`.modal`, `.modal__icono`, `.modal__titulo`) | Grilla de 2 columnas con el ícono de 20 × 20 px a la izquierda del título; se quitó el borde rojo; título de rojo a `--texto-principal`; texto alineado a la izquierda; se eliminaron las reglas sin uso `.modal--error`, `.modal--aviso` y `.modal--aviso .modal__titulo` | Igualar MK_02 y MK_03 |
| 4 | Medidas del modal distintas al mockup | `css/styles.css` (`.modal`, `.modal__acciones`, `.modal__volver`) | Ancho de 420 a 640 px; padding `44px 32px 16px`; margen superior de las acciones de 20 a 40 px; botón Volver con `min-width` de 88 a 120 px y esquinas rectas | Igualar las proporciones de MK_02 y MK_03 |
| 5 | Capa detrás del modal muy oscura | `css/styles.css` (`.modal-capa`) | `rgba(31, 31, 31, 0.65)` cambiado a `rgba(0, 0, 0, 0.4)` | Igualar la opacidad de los mockups |
| 6 | Íconos distintos a MK_01 | `assets/img/llave.svg`, `assets/img/usuario.svg` | Se reemplazó el dibujo de ambos: llave con cabeza, agujero y paletón escalonado; usuario con cabeza y hombros. `ojo.svg` se revisó y ya coincidía, sin cambios | Igualar MK_01 |

### Validación

Las capturas de cada prueba se guardan en `docs/evidencias/` con el formato `P2b-CPxx-nombre.png`.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Verificación | Positivo | 2 | Abrir `index.html` sin sesión | Título "Iniciar sesión", "* Campos obligatorios", campos Usuario y Contraseña, botón Ingresar | Se ve el título "Iniciar sesión", "* Campos obligatorios", los campos Usuario y Contraseña y el botón Ingresar. Captura: `P2b-CP01-login.png`. | Sí |
| CP02 | Validación | Positivo | 2 | Comparación con el mockup `MK_01` | Íconos en los campos, ojo en la contraseña, botón de ancho completo, mismos colores | Coincide con MK_01: íconos en los campos, ojo en Contraseña, botón de ancho completo y mismos colores. Captura: `P2b-CP01-login.png`. | Sí |
| CP03 | Validación | Positivo | 2 | Ingresar con `admin` / `admin1234` | Redirige a `views/dashboard.html`; `sesion` con perfil `admin` en sessionStorage | Con `admin` / `admin1234` ingresa y redirige a `views/dashboard.html`. (Sin captura.) | Sí |
| CP04 | Validación | Positivo | 2 | Ingresar con `user` / `user1234` | Redirige a `views/dashboard.html`; `sesion` con perfil `user` | Con `user` / `user1234` ingresa y redirige a `views/dashboard.html`. (Sin captura.) | Sí |
| CP05 | Validación | Negativo | 2 | Ingresar con un usuario que no existe (ej. `pepito`) | Modal "Usuario inexistente" como `MK_02`; `intentos_login` = 1 | Sale el modal "Usuario inexistente" con "No existe el usuario en la base de datos.", con el ícono a la izquierda del título y sin borde rojo, como MK_02. `intentos_login` = `"1"`. Captura: `P2b-CP05-modal-usuario-inexistente.png`. | Sí |
| CP06 | Validación | Negativo | 2 | Usuario válido con clave incorrecta | Modal "Credenciales incorrectas" con "Intentos restantes: 2" (y luego 1) | Primer fallo: modal "Credenciales incorrectas" con "La contraseña no es correcta. Intentos restantes: 2." Segundo fallo: el mismo modal con "Intentos restantes: 1." Capturas: `P2b-CP06-credenciales-incorrectas-2.png` y `P2b-CP06-credenciales-incorrectas-1.png`. | Sí |
| CP07 | Validación | Negativo | 2 | Enviar con ambos campos vacíos y con uno vacío | Mensajes en línea bajo cada campo vacío; sin modal; `intentos_login` no cambia | Con ambos vacíos salen "Ingrese su usuario." e "Ingrese su contraseña." bajo cada campo, sin modal. Con solo Usuario escrito sale únicamente el mensaje bajo Contraseña; con solo la clave escrita, únicamente el de Usuario. `intentos_login` sigue en `null`. Captura: `P2b-CP07-campos-vacios.png`. | Sí |
| CP08 | Validación | Negativo | 2 | Usuario con caracteres especiales (ej. `ad$min`) | Mensaje "Solo se permiten letras y números."; no cuenta intento | Con `ad$min` sale "Solo se permiten letras y números." bajo Usuario, sin modal. `intentos_login` sigue en `null`. Captura: `P2b-CP08-caracteres-especiales.png`. | Sí |
| CP09 | Validación | Límite | 2 | Tercer fallo seguido | Solo el modal "Cuenta bloqueada" como `MK_03`; campos y botones deshabilitados en gris | Al tercer fallo aparece solo el modal "Cuenta bloqueada" con "Su cuenta ha sido bloqueada por seguridad. Comuníquese con soporte."; el botón Ingresar queda en gris. Captura: `P2b-CP09-cuenta-bloqueada.png`. | Sí |
| CP10 | Validación | Límite | 2 | Dos fallos y luego un login correcto | Entra al dashboard y `intentos_login` se elimina | Tras dos fallos, el login correcto entra al dashboard y `intentos_login` da `null`. (Sin captura.) | Sí |
| CP11 | Validación | Límite | 2 | Recargar la página estando bloqueado | Formulario sigue deshabilitado y reaparece el modal de bloqueo | Al recargar con F5 reaparece el modal "Cuenta bloqueada" con el foco en Volver y el formulario sigue deshabilitado: campos y botón en gris, sin poder escribir. Captura: `P2b-CP11-recarga-bloqueada.png`. | Sí |
| CP12 | Validación | Límite | 2 | En el modal de bloqueo, presionar Escape y luego "Volver" | Escape no lo cierra; "Volver" lo cierra y el formulario sigue deshabilitado | Escape no cierra el modal. Al presionar Volver se cierra y el formulario sigue deshabilitado, con campos y botón en gris. Captura: `P2b-CP12-bloqueo-tras-volver.png`. | Sí |
| CP13 | Validación | Positivo | 2 | Abrir `index.html` con sesión activa | Redirige a `views/dashboard.html` sin mostrar el formulario | Con sesión activa, al abrir `index.html` se queda en el dashboard sin mostrar el formulario. (Sin captura.) | Sí |
| CP14 | Verificación | Negativo | 2 | `sesion` = `"esto no es json"` y `{"perfil":"superadmin"}`; `intentos_login` = `"abc"` | Se ve el formulario normal, sin errores en consola | Con los tres valores se ve el formulario normal, sin errores en la consola. (Sin captura.) | Sí |
| CP15 | Validación | Positivo | 2 | Clic en Cerrar sesión desde el dashboard | Se elimina `sesion` y vuelve a `index.html` | "Cerrar sesión" desde el dashboard vuelve a `index.html` y `sesion` queda en `null`. (Sin captura.) | Sí |
| CP16 | Validación | Positivo | 2 | Clic en Cerrar sesión desde otra vista (ej. `views/pedidos.html`) | Se elimina `sesion` y vuelve a `index.html`; sin errores en consola | "Cerrar sesión" desde otra vista vuelve a `index.html` sin problemas. (Sin captura.) | Sí |
| CP18 | Validación | Positivo | 2 | Botón del ojo con mouse y con teclado | Muestra y oculta la contraseña; cambia ícono y `aria-label` | El botón del ojo muestra y oculta la contraseña y cambia el ícono. (Sin captura.) | Sí |
| CP19 | Verificación | Positivo | 2 | Búsqueda de `<style`, `onclick`, `style="`, `fetch(` e `innerHTML` en los archivos | 0 resultados; consola sin errores en `index.html` y las 6 vistas | Las búsquedas no arrojan resultados y la consola no muestra errores. (Sin captura.) | Sí |
| CP20 | Validación | Límite | 2 | Anchos de 1920, 768, 375 y 320 px | Formulario y modal adaptados, sin scroll horizontal | Probado solo en 375 px: el formulario y el modal se adaptan al ancho y no aparece scroll horizontal. No se probó en 1920, 768 ni 320 px. Capturas: `P2b-CP20-movil-375-login.png` y `P2b-CP20-movil-375-modal.png`. | Parcial |
| CP21 | Verificación | Positivo | 1 | `git diff js/layout.js` después del prompt | Sin cambios: el HEAD y el FOOT del P1 siguen intactos | `git diff --ignore-space-at-eol js/layout.js` no muestra cambios. (Sin captura.) | Sí |

Nota: el CP17 (foco y Escape en los modales de error) se retiró del plan y no se ejecutó.

---

## P3 - Perfiles, menús y bloqueo por URL directa (RIU 3, 8, 9, 10)
- **Fecha:** 24-11-2027
- **Herramienta:** Geminis + Claude
- **Ejecutado por:** Matías
- **Hito / RIU:** Hito 2 / RIU 3, RIU 8, RIU 9 y RIU 10
- **Origen:** evolución de la plantilla base del Hito 2, ampliada para incorporar control de acceso basado en roles, segregación de menús y bloqueo por URL directa.
- **Archivos afectados:** 'css/styles.css', 'js/layout.js', 'views/*.html (views/dashboard.html', 'views/productos.html', 'views/producto-form.html', 'views/procesamiento.html', 'views/pedidos.html' y 'views/pedidos-ingresados.html)'.

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), especializado en seguridad en el cliente (control de acceso basado en roles), accesibilidad web (WCAG AA) y arquitectura modular sin dependencias externas para sistemas de gestión empresarial y supermercados.

E – ENFOQUE
Continuamos con el desarrollo del Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. En la etapa anterior se construyó la plantilla base (HEAD / BODY / FOOT) y su inyección dinámica mediante js/layout.js. Ahora debemos implementar formalmente la segregación de perfiles (admin y user), la renderización estricta de menús según el rol activo y la protección activa contra acceso cruzado o navegación no autenticada mediante URL directa.

- Stack: HTML5, CSS3 y JavaScript puro. Prohibido usar frameworks, librerías externas o CDN.
- Restricciones técnicas: Prohibido CSS o JS embebido (nada de <style>, <script> con código en línea ni atributos onclick). Prohibido usar fetch() (el proyecto se ejecuta abriendo los archivos directamente en el navegador o mediante Live Server).
- Archivos: index.html en la raíz; css/styles.css; js/layout.js; Vistas en views/: dashboard.html, pedidos.html, pedidos-ingresados.html, productos.html, producto-form.html, procesamiento.html.
- Las rutas desde views llevan ../ (por ejemplo ../css/styles.css).
- La ruta base se lee de un atributo data-raiz en <body> ("" en index.html y "../" en views/).
- Contrato de sesión: la sesión se guarda en sessionStorage con la clave "sesion" y la forma {"usuario": "...", "nombre": "...", "perfil": "admin"|"user"}. layout.js solo lee esa clave; el login se programa en otro prompt.
- Matriz de permisos por perfil (Contrato de Rutas): Sin sesión activa: Solo puede acceder a index.html. Cualquier intento de abrir una ruta dentro de views/ redirige inmediatamente a ../index.html. Perfil user (RIU 9): Acceso permitido únicamente a views/dashboard.html (Home), views/pedidos.html (Pedidos) y views/pedidos-ingresados.html (Pedidos Ingresados). Perfil admin (RIU 8): Acceso permitido únicamente a views/dashboard.html (Home), views/productos.html (Productos), views/producto-form.html (Formulario de producto) y views/procesamiento.html (Procesamiento de Pedido).
- Sistema de Diseño (tokens existentes): Azul corporativo #0057B8 (HEAD, FOOT, botones primarios), blanco #FFFFFF (fondo de BODY y texto sobre azul), celeste claro #CCD8E8 (fondo de modales e inputs), texto principal #1F1F1F, rojo #DB0B00 (botón Cerrar sesión, alertas y botón Volver en modales). Tipografía local Geist (assets/fonts/Geist-VariableFont_wght.ttf) con respaldo sans-serif.

C - CLARIDAD EN LA TAREA
Programa el control de perfiles, el renderizado dinámico de menús en cabecera y pie de página, el cierre de sesión y el bloqueo de acceso cruzado por URL directa. No programes aún el formulario de login ni los formularios de negocio de pedidos o productos. Cumple estrictamente estas condiciones verificables:

1.	Segregación de Menús en HEAD y FOOT (RIU 3, 8 y 9):
- Al cargar cualquier vista, js/layout.js lee sessionStorage.getItem("sesion").
- Si el perfil es "user", renderiza en el <nav aria-label="Menú principal"> y en los hipervínculos del FOOT exclusivamente: Home (dashboard.html), Pedidos (pedidos.html) y Pedidos Ingresados (pedidos-ingresados.html).
- Si el perfil es "admin", renderiza exclusivamente: Home (dashboard.html), Productos (productos.html) y Procesamiento de Pedido (procesamiento.html).
- El enlace correspondiente a la vista actual recibe el atributo aria-current="page" y una clase visual activa diferenciada.

2.	Dashboard de Bienvenida por Perfil (RIU 2 y 3):
- En views/dashboard.html, al detectar sesión válida, inyecta en el <main id="contenido"> el saludo en color azul #0057B8: "Bienvenido, [NOMBRE DEL USUARIO]".

3.	Control de Acceso Cruzado por URL Directa (RIU 10):
- Si un usuario autenticado con perfil "user" intenta abrir manualmente por URL views/productos.html, views/producto-form.html o views/procesamiento.html (o viceversa, un "admin" intenta abrir views/pedidos.html o views/pedidos-ingresados.html), js/auth-guard.js debe interceptar la carga antes de mostrar el contenido de <main>.
- El sistema oculta/vacía el contenido de <main id="contenido"> y despliega un diálogo modal centrado con fondo celeste claro #CCD8E8, borde superior o acento rojo #DB0B00, accesible (role="alertdialog", aria-modal="true"), con el mensaje exacto: "No tiene permisos para acceder a esta sección" y un único botón rojo #DB0B00 con texto blanco "Volver".
- Al hacer clic en "Volver" (o presionar Escape), redirige automáticamente a dashboard.html correspondiente a su perfil.

4.	Protección de Rutas sin Sesión:
- Si no existe la clave "sesion" en sessionStorage (o el JSON es inválido) y se intenta abrir cualquier vista dentro de views/, se redirige de inmediato a ../index.html sin renderizar el cuerpo de la página.

5.	Funcionalidad del Botón Cerrar Sesión (RIU 2):
- En todas las vistas autenticadas, el botón Cerrar sesión (id="btn-logout", fondo rojo #DB0B00, texto blanco #FFFFFF) ubicado en la esquina superior derecha del HEAD elimina "sesion" de sessionStorage mediante sessionStorage.removeItem("sesion") y redirige a index.html (respetando data-raiz).

6.	Accesibilidad y Diseño Responsivo:
- El modal de acceso denegado (RIU 10) debe atrapar el foco del teclado en el botón "Volver" al abrirse y cumplir contraste mínimo WCAG AA (#1F1F1F sobre #CCD8E8 y #FFFFFF sobre #DB0B00).

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:

1.	Cómo organizas el mapa de permisos por ruta y perfil para evitar condicionales repetidos en cada HTML.
2.	En qué orden exacto se ejecuta layout.js al cargar una vista para garantizar que nunca se filtre contenido no autorizado antes de mostrar el modal del RIU 10.
3.	Cómo manejas la resolución de rutas relativas ("" vs "../") tanto en redirecciones como en los enlaces dinámicos del menú y del footer.
Después de esta explicación, entrega el código.

E - ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, encabezado por su ruta exacta: css/styles.css (solo las reglas nuevas o actualizadas para estados activos del menú, tarjeta de dashboard y modal de acceso denegado); js/layout.js; views/dashboard.html (y un ejemplo representativo de vista protegida como views/productos.html mostrando cómo se vinculan ambos scripts).
Incluye comentarios claros en español dentro del código. Al final agrega:

- (a) Una lista breve de supuestos técnicos tomados (por ejemplo, cómo probar ambos perfiles manualmente desde la consola del navegador antes de conectar el login).
- (b) Una checklist de verificación que compruebe el cumplimiento de cada una de las 6 condiciones de la sección C.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos que no estén justificados por los requerimentos; cuando falte una definición visual, usa soluciones convencionales de sitios de supermercados.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales de la interfaz son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.

```

## P3-b - Perfiles, bienvenida por perfil y bloqueo por URL directa (RIU 2, 3, 8, 9, 10), versión corregida

- **Fecha:** 27-11-2026
- **Herramienta:** Copilot + Claude + correciones manuales
- **Ejecutado por:** Matías
- **Hito / RIU:** Hito 2 / RIU 2, RIU 3, RIU 8, RIU 9 y RIU 10
- **Origen:** corrección del P3, que no se ejecutó. Se alinea con el código que ya existe (P1 y P2-b) y con los mockups MK_04 y MK_05 (dashboard por perfil) y MK_22 y MK_34 (acceso restringido).
- **Cambios respecto al P3:** (1) se quita la segregación de menús, porque `js/layout.js` ya la hace desde el P1; pasa a ser solo una verificación; (2) se quita el cierre de sesión, porque ya está en `js/auth.js` desde el P2-b; (3) el guardia de rutas se define como archivo nuevo `js/auth-guard.js`, sin tocar `layout.js`; (4) el modal de acceso denegado sigue MK_22 y MK_34 ("Acceso restringido", sin borde rojo) y reutiliza las clases de modal que ya existen; (5) el bloqueo redirige al dashboard del perfil y muestra el modal ahí, como en MK_22, así el contenido protegido nunca se muestra; (6) se agrega el encabezado del dashboard ("Panel de usuario" o "Panel de administrador" y el saludo "Bienvenido, nombre"), de MK_04 y MK_05; las tarjetas con cifras se programan en los Hitos 3 y 4, cuando existan datos; (7) se agrega la protección contra el botón Atrás del navegador después de cerrar sesión; (8) se actualiza el contexto (el login ya existe) y la tabla de validación incluye casos negativos y de límite.
- **Archivos afectados:** `js/auth-guard.js` (nuevo), `js/app.js` (hoy vacío), `css/styles.css` (solo reglas nuevas) y las 6 vistas de `views/` (etiqueta `<script>` del guardia en el `<head>`; `dashboard.html` además enlaza `app.js`). No se modifican `js/layout.js`, `js/auth.js` ni `js/validaciones.js`.

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), especializado en control de acceso en el cliente (perfiles y rutas), accesibilidad web (WCAG AA) y código simple y comentado para estudiantes principiantes.

E – ENFOQUE
Continuamos el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Estado actual del proyecto (NO se reescribe):
- Plantilla base: js/layout.js genera una sola vez el HEAD y el FOOT, arma los menús según el perfil de la sesión y marca la vista actual con aria-current="page". También crea el botón Cerrar sesión (id="btn-logout") cuando hay sesión.
- Login: index.html y js/auth.js. auth.js guarda la sesión, programa el clic de #btn-logout (elimina "sesion" de sessionStorage y vuelve a index.html) y está cargado en las 7 páginas. Usuarios de prueba: admin / admin1234 y user / user1234.
- Cada vista de views/ tiene <body data-raiz="../" data-vista="..."> con data-vista igual a dashboard, pedidos, pedidos-ingresados, productos, producto-form o procesamiento, y contiene <header id="app-header">, <main id="contenido" class="contenido-principal"> y <footer id="app-footer">. Hoy los scripts van al final del <body>: primero layout.js y luego auth.js.
- css/styles.css ya define los tokens de diseño y los estilos del modal: .modal-capa, .modal, .modal__icono, .modal__titulo, .modal__mensaje, .modal__acciones y .modal__volver.
- Contrato de sesión: sessionStorage["sesion"] = {"usuario": "...", "nombre": "...", "perfil": "admin" | "user"}.

Requerimientos que se implementan (texto del documento de requerimientos):
- RIU 2: una vez logado, se carga una vista tipo dashboard cuyo BODY muestra "Bienvenido USUARIO (nombre del usuario)" y las opciones del menú según el tipo de usuario; el botón Cerrar sesión debe estar siempre visible arriba a la derecha.
- RIU 3: existen dos tipos de usuario, user y admin, con perfiles y funcionalidades distintas.
- RIU 5: la vista Pedidos Ingresados solo se carga cuando el usuario se loga exitosamente; de lo contrario permanece oculta.
- RIU 8: el perfil admin solo carga Home, Productos y Procesamiento de Pedido.
- RIU 9: el perfil user solo carga Home, Pedidos y Pedidos Ingresados.
- RIU 10: admin no puede acceder a las funcionalidades de user, y user no puede acceder a las de admin.

Mockups de referencia:
- MK_04 (dashboard user) y MK_05 (dashboard admin): en la misma fila, el título "Panel de usuario" o "Panel de administrador" a la izquierda y el saludo "Bienvenido, nombre" en azul a la derecha. Debajo hay tarjetas con cifras: NO se programan en este prompt.
- MK_22 (user) y MK_34 (admin): el dashboard del perfil con la capa oscura y un modal centrado con ícono de alerta a la izquierda del título "Acceso restringido", el mensaje "No tiene permisos para acceder a esta sección." y un botón rojo "Volver" a la derecha. Sin borde rojo, con el mismo diseño de los modales de login.

Restricciones técnicas:
- HTML5, CSS3 y JavaScript puro. Prohibido usar frameworks, librerías o CDN.
- Prohibido CSS o JS embebido: nada de <style>, <script> con código dentro del HTML, atributos onclick ni style="".
- Prohibido usar fetch() (el proyecto se abre con doble clic o Live Server).
- Prohibido usar innerHTML: crea los elementos con createElement y textContent.
- Rutas relativas: en views/ llevan ../ y se leen de data-raiz.
- Tokens de diseño: azul #0057B8, blanco #FFFFFF, celeste #CCD8E8, texto #1F1F1F, texto secundario #595959, rojo #DB0B00. Fuente Geist local. Encabezados de 20 px, textos de 14 px. No agregues colores nuevos.
- Comentarios en español y código simple.

C – CLARIDAD EN LA TAREA
Programa el control de acceso por perfil y el encabezado del dashboard. NO modifiques js/layout.js, js/auth.js ni js/validaciones.js. NO vuelvas a programar los menús ni el cierre de sesión: ya existen. Cumple estas condiciones verificables:

1. Mapa de permisos y archivo nuevo js/auth-guard.js:
- Define un único objeto de permisos indexado por data-vista, por ejemplo: dashboard: ["admin","user"], pedidos: ["user"], "pedidos-ingresados": ["user"], productos: ["admin"], "producto-form": ["admin"], procesamiento: ["admin"]. Sin condicionales repetidos por vista. Una vista que no aparezca en el mapa se trata como no permitida.
- El script se carga en el <head> de cada vista de views/, sin defer ni async, y lo primero que hace es ocultar la página (document.documentElement.hidden = true) para que no se vea ni un instante contenido no autorizado. Solo la muestra (hidden = false) cuando el acceso queda confirmado, una vez cargado el DOM (DOMContentLoaded).
- La sesión se lee con sessionStorage.getItem("sesion") dentro de un try/catch. La sesión es válida solo si es un objeto con perfil "admin" o "user".

2. Sin sesión válida (RIU 2 y 5):
- Si no existe "sesion", el JSON es inválido o el perfil no es "admin" ni "user", y se abre cualquier vista de views/, redirige de inmediato a ../index.html con location.replace, sin mostrar contenido.

3. Acceso cruzado por URL directa (RIU 10):
- Si hay sesión válida pero el perfil no está permitido en esa vista (user en productos, producto-form o procesamiento; admin en pedidos o pedidos-ingresados), guarda sessionStorage["acceso_restringido"] = "1" y redirige con location.replace a dashboard.html (respetando data-raiz). El contenido de la vista protegida nunca se muestra.
- Al cargar views/dashboard.html con sesión válida, si existe esa marca, la elimina y muestra el modal de acceso restringido.

4. Modal de acceso restringido:
- Estructura idéntica a los modales del login: <div class="modal-capa"> con un <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="modal-titulo" aria-describedby="modal-mensaje"> que contiene <img class="modal__icono" src="[raiz]assets/img/alerta.svg" alt="" aria-hidden="true">, <h2 class="modal__titulo" id="modal-titulo">Acceso restringido</h2>, <p class="modal__mensaje" id="modal-mensaje">No tiene permisos para acceder a esta sección.</p> y <div class="modal__acciones"> con un único <button type="button" class="modal__volver">Volver</button>.
- Reutiliza las clases de css/styles.css que ya existen: no escribas CSS nuevo para el modal ni agregues borde rojo.
- Al abrirse, el foco queda en "Volver" y Tab no puede salir del modal. Tanto Volver como Escape cierran el modal y dejan al usuario en el dashboard.

5. Encabezado del dashboard por perfil (RIU 2 y 3), en js/app.js:
- Solo actúa si data-vista es "dashboard" y hay sesión válida. Dentro de <main id="contenido"> cambia el <h1> a "Panel de usuario" (perfil user) o "Panel de administrador" (perfil admin) y agrega a su derecha, en la misma fila, el saludo "Bienvenido, " seguido de sesion.nombre (si el nombre viene vacío, usa sesion.usuario), en color azul #0057B8 con tamaño de 20 px y peso normal.
- No programes las tarjetas con cifras ni lo que va debajo del encabezado.
- En css/styles.css agrega solo las reglas nuevas necesarias para esta fila (por ejemplo .panel-encabezado y .panel-bienvenida): título y saludo en una fila con espacio entre ambos; en pantallas de hasta 700 px, uno debajo del otro.

6. Botón Atrás del navegador:
- Si la página se restaura desde la caché al presionar Atrás (evento pageshow con event.persisted verdadero), vuelve a ejecutar la comprobación (por ejemplo con window.location.reload()), de modo que después de cerrar sesión no se vea una vista protegida.

7. Accesibilidad y responsivo:
- Contraste mínimo WCAG AA. Al cerrar el modal, el foco pasa al <h1> del dashboard (agrega tabindex="-1" por JS).
- Sin scroll horizontal en anchos de 375 y 320 px.

8. Verificación (no programes nada nuevo): confirma en la checklist que el menú por perfil (RIU 8 y 9) y el botón Cerrar sesión (RIU 2) siguen funcionando sin cambios de código.

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:
1. Cómo organizas el mapa de permisos para evitar condicionales repetidos en cada HTML.
2. En qué orden se ejecutan auth-guard.js, layout.js, auth.js y app.js al cargar una vista, y por qué nunca se muestra contenido no autorizado.
3. Cómo pasas el aviso de acceso restringido desde la vista bloqueada hasta el dashboard, y cómo evitas que el modal reaparezca al recargar.
4. Cómo resuelves las rutas relativas ("" y "../") en las redirecciones y en la imagen del ícono.
Después de esta explicación, entrega el código.

E – ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, encabezado por su ruta exacta:
- js/auth-guard.js (completo).
- js/app.js (completo).
- css/styles.css (solo las reglas nuevas, indicando que se agregan al final).
- views/dashboard.html (completo, con auth-guard.js en el <head> y layout.js, auth.js y app.js al final del <body>).
- views/productos.html (completo, como ejemplo de vista protegida). Aclara que las otras 4 vistas llevan la misma línea del <head>.
Comentarios claros en español dentro del código. Al final agrega:
(a) Una lista breve de supuestos técnicos (por ejemplo, cómo simular ambos perfiles desde la consola antes de probar con el login).
(b) Una checklist que verifique una por una las 8 condiciones de la sección C.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos que no estén justificados por los requerimientos o los mockups.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

### Resultado generado
Copilot entregó los siguientes archivos:

- `js/auth-guard.js` (nuevo): mapa único de permisos por vista; oculta la página hasta confirmar el acceso; redirige a `index.html` si no hay sesión válida; redirige al dashboard con la marca `acceso_restringido` si el perfil no tiene permiso; muestra el modal "Acceso restringido" en el dashboard y vuelve a comprobar al usar el botón Atrás.
- `js/app.js`: encabezado del dashboard por perfil ("Panel de usuario" o "Panel de administrador") con el saludo "Bienvenido, nombre" en azul.
- `css/styles.css`: reglas nuevas para `.panel-encabezado` y `.panel-bienvenida`, con una columna en pantallas de hasta 700 px.
- `views/*.html` (6 vistas): se agregó el `<script>` del guardia en el `<head>`; `dashboard.html` además enlaza `app.js`.

No se modificaron `js/layout.js`, `js/auth.js` ni `js/validaciones.js`. El código cumplió las condiciones del prompt y no produjo errores en la consola; lo único que no coincidía con los mockups era el estilo de los botones del menú.

### Problemas detectados al probarlo
Al comparar el dashboard y el modal con MK_04, MK_05, MK_22 y MK_34:

- Los botones del menú salían todos blancos con texto azul, y el de la vista actual llevaba una franja azul abajo. En los mockups el botón de la vista actual es blanco con texto azul y los demás son transparentes con borde y texto blancos. 

### Correcciones manuales

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| 1  | Botones del menú todos blancos y la vista actual con franja azul | css/styles.css (.menu-principal a, .menu-principal a[aria-current="page"], .menu-principal a:hover) | Botones normales con fondo transparent y texto --blanco; la vista actual con fondo --blanco y texto --azul-marca (se quitó el box-shadow); en :hover se agregó color: var(--azul-marca) |Igualar lo establecido en MOCKUPS, y mantener el texto legible al pasar el mouse |

### Validación

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Validación | Negativo | 2 y 5 | Abrir `views/dashboard.html` sin sesión | Redirige a `index.html` sin mostrar contenido | Al abrir `views/dashboard.html` sin sesión redirige a `index.html` y no se ve el panel. (Sin captura.) | Sí |
| CP02 | Validación | Negativo | 2 y 5 | Abrir sin sesión `pedidos`, `pedidos-ingresados`, `productos`, `producto-form` y `procesamiento` (una por una) | Las cinco redirigen a `index.html` | Las cinco vistas redirigen a `index.html` sin mostrar contenido. (Sin captura.) | Sí |
| CP03 | Validación | Límite | 2 y 5 | Con `sesion` = `"esto no es json"`, abrir `views/pedidos.html` | Redirige a `index.html`, sin errores en consola | Redirige a `index.html` y la consola no muestra errores. (Sin captura.) | Sí |
| CP04 | Validación | Límite | 3 y 10 | Con `sesion` = `{"perfil":"superadmin"}`, abrir `views/productos.html` | Redirige a `index.html` | El perfil no válido se trata como sin sesión y redirige a `index.html`. (Sin captura.) | Sí |
| CP05 | Validación | Positivo | 2, 3 y 9 | Entrar como `user` | Dashboard con "Panel de usuario", "Bienvenido, [nombre]" en azul y menú Home, Pedidos, Pedidos Ingresados | El dashboard muestra "Panel de usuario" a la izquierda y "Bienvenido, User Mercado Sur" en azul (#0057B8) a la derecha, en la misma fila. El menú muestra Home, Pedidos y Pedidos Ingresados. Captura: `P3b-CP05-dashboard-user.png`. | Sí |
| CP06 | Validación | Positivo | 2, 3 y 8 | Entrar como `admin` | Dashboard con "Panel de administrador", "Bienvenido, [nombre]" en azul y menú Home, Productos, Procesamiento de Pedido | El dashboard muestra "Panel de administrador" y "Bienvenido, Administrador Mercado Sur" en azul. El menú muestra Home, Productos y Procesamiento de Pedido. Captura: `P3b-CP06-dashboard-admin.png`. | Sí |
| CP07 | Validación | Positivo | 9 | Con `user`, abrir `pedidos.html` y `pedidos-ingresados.html` por URL | Ambas cargan normalmente | Ambas vistas cargan normalmente, sin modal ni redirección. (Sin captura.) | Sí |
| CP08 | Validación | Positivo | 8 | Con `admin`, abrir `productos.html`, `producto-form.html` y `procesamiento.html` por URL | Las tres cargan normalmente | Las tres vistas cargan normalmente, sin modal ni redirección. (Sin captura.) | Sí |
| CP09 | Validación | Negativo | 10 | Con `user`, abrir `views/productos.html` por URL | Redirige al dashboard y muestra el modal "Acceso restringido"; Productos no se ve | Redirige al dashboard y muestra el modal "Acceso restringido" con "No tiene permisos para acceder a esta sección."; la vista Productos no se ve. Captura: `P3b-CP09-user-bloqueo-productos.png`. | Sí |
| CP10 | Validación | Negativo | 10 | Con `user`, abrir `producto-form.html` y `procesamiento.html` por URL | Igual que CP09 en ambas | En ambas redirige al dashboard y muestra el modal "Acceso restringido". (Sin captura; es la misma pantalla de CP09.) | Sí |
| CP11 | Validación | Negativo | 10 | Con `admin`, abrir `pedidos.html` y `pedidos-ingresados.html` por URL | Redirige al dashboard y muestra el modal "Acceso restringido" | En ambas redirige al dashboard y muestra el modal "Acceso restringido". Captura: `P3b-CP11-admin-bloqueo-pedidos.png`. | Sí |
| CP12 | Validación | Positivo | 10 | Comparar el modal con `MK_22` (user) y `MK_34` (admin) | Ícono a la izquierda del título, sin borde rojo, botón Volver rojo a la derecha | Es el mismo modal de CP09 (user) y CP11 (admin) y coincide con MK_22 y MK_34: ícono de alerta a la izquierda del título, sin borde rojo, capa gris detrás y botón rojo "Volver" a la derecha. Se revisó en las capturas de CP09 y CP11. | Sí |
| CP13 | Validación | Límite | 10 | En el modal: ver el foco, presionar Tab, Escape y Volver | Foco en Volver; Tab no sale del modal; Escape y Volver lo cierran y se queda en el dashboard | Al abrirse el foco queda en "Volver" y Tab no sale del modal. Escape y Volver lo cierran, se queda en el dashboard y el foco pasa al título "Panel de usuario". (Sin captura.) | Sí |
| CP14 | Validación | Límite | 10 | Tras cerrar el modal, recargar con F5 | El modal no reaparece | Tras cerrar el modal y recargar con F5 el modal no reaparece. (Sin captura.) | Sí |
| CP15 | Validación | Límite | 10 | Con `user`, abrir `views/productos.html?x=1#abc` | Se bloquea igual que CP09 | Se bloquea igual que CP09: redirige al dashboard y muestra el modal "Acceso restringido". (Sin captura.) | Sí |
| CP16 | Validación | Límite | 2 y 10 | Entrar como `admin`, abrir Productos, cerrar sesión y presionar Atrás | No se ve Productos; termina en `index.html` | Después de cerrar sesión y presionar Atrás no se ve Productos y termina en `index.html`. (Sin captura.) | Sí |
| CP17 | Verificación | Positivo | 2 | Botón Cerrar sesión en las 6 vistas, con `user` y con `admin` | Visible arriba a la derecha y vuelve a `index.html` | Se probó en las vistas que cada perfil puede abrir (3 con `user` y 4 con `admin`; en las demás el guardia redirige). El botón se ve arriba a la derecha, elimina `sesion` y vuelve a `index.html` en todas. (Sin captura.) | Sí |
| CP18 | Verificación | Positivo | 1 | `git diff --ignore-space-at-eol js/layout.js js/auth.js js/validaciones.js` | Sin cambios | El comando no muestra cambios en los tres archivos. (Sin captura.) | Sí |
| CP19 | Verificación | Positivo | 2 | Búsqueda de `<style`, `onclick`, `style="`, `fetch(` e `innerHTML` en los archivos; consola abierta en las 7 páginas | 0 resultados y consola sin errores | La búsqueda en los `.html`, `.js` y `.css` da 0 resultados y la consola no muestra errores en `index.html` ni en las vistas. (Sin captura.) | Sí |
| CP20 | Validación | Límite | 2 | Anchos de 375 y 320 px en el dashboard y en el modal | Encabezado y modal adaptados, sin scroll horizontal | A 375 y 320 px el dashboard y el modal "Acceso restringido" aparecen y se adaptan al ancho, sin scroll horizontal; el saludo pasa debajo del título. Capturas: `P3b-CP20-375-modal.png` y `P3b-CP20-320-modal.png`. | Sí |

---

## P4 - Base compartida: datos de prueba, validaciones y modal reutilizable (RIU 4 y 5, soporte)

- **Fecha:** 28-11-2026
- **Herramienta:** Copilot + Claude + correciones manuales
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 3 / RIU 4 y RIU 5 (soporte de las vistas del perfil user)
- **Origen:** prompt nuevo. Prepara lo que usarán P5 a P9 para no repetir código: datos y almacenamiento (js/data.js), validaciones (js/validaciones.js) y modales (js/modal.js). Los datos de prueba salen de MK_13 (productos) y MK_10 (pedidos); los modales siguen MK_08, MK_09, MK_23 y MK_36.
- **Archivos afectados:** `js/data.js`, `js/validaciones.js`, `js/modal.js` (nuevo), `assets/img/exito.svg` (nuevo), `css/styles.css` (solo reglas nuevas) y etiquetas `<script>` en `views/pedidos.html`, `views/pedidos-ingresados.html` y `views/dashboard.html`. No se modifican `js/layout.js`, `js/auth.js`, `js/auth-guard.js` ni `js/app.js`.

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en JavaScript puro (ES6+), manejo de datos en el navegador con localStorage, validación de formularios, ventanas modales accesibles (WCAG AA) y código simple y comentado para estudiantes principiantes.

E – ENFOQUE
Continuamos el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Estamos en el Hito 3: programación de las interfaces del perfil user (vistas Pedidos y Pedidos Ingresados). Este prompt (P4) NO crea ninguna pantalla nueva: deja listos tres módulos compartidos (datos, validaciones y modales) que usarán los prompts P5 a P9, para que ninguno repita datos, validaciones ni modales. Estado actual del proyecto (NO se reescribe):
- Plantilla base: js/layout.js genera una sola vez el HEAD y el FOOT, arma los menús según el perfil de la sesión y marca la vista actual con aria-current="page". También crea el botón Cerrar sesión (id="btn-logout"). NO se modifica.
- Login y sesión: index.html y js/auth.js. Contrato de sesión: sessionStorage["sesion"] = {"usuario": "...", "nombre": "...", "perfil": "admin" | "user"}. Usuarios de prueba: admin / admin1234 y user / user1234 (el user se llama "User Mercado Sur"). NO se modifica.
- Control de acceso: js/auth-guard.js (en el <head> de las 6 vistas, sin defer) oculta la página hasta confirmar el acceso, redirige si no hay sesión y bloquea con el modal "Acceso restringido" a un perfil que abre la vista del otro (el perfil user solo puede usar dashboard, pedidos y pedidos-ingresados). NO se modifica.
- Cada vista de views/ tiene <body data-raiz="../" data-vista="..."> (dashboard, pedidos, pedidos-ingresados, productos, producto-form o procesamiento) y contiene <header id="app-header">, <main id="contenido" class="contenido-principal"> y <footer id="app-footer">. Los scripts van al final del <body>: primero layout.js y luego auth.js, y después los propios de la vista.
- css/styles.css ya define los tokens (--azul-marca #0057B8, --blanco, --campo #CCD8E8, --texto-principal #1F1F1F, --texto-secundario #595959, --rojo #DB0B00, --gris-deshabilitado #9E9E9E, --tam-titulo 20px, --tam-texto 14px, fuente Geist local) y estas clases: .contenido-principal, .login__campo (etiqueta + campo), .login__entrada (campo con ícono a la izquierda y borde azul al enfocar), .login__error, .login__nota ("* Campos obligatorios"), .modal-capa, .modal, .modal__icono, .modal__titulo, .modal__mensaje, .modal__acciones, .panel-encabezado y .panel-bienvenida.
- Íconos existentes en assets/img/: alerta.svg, usuario.svg, llave.svg, ojo.svg, ojo-oculto.svg, logo.svg, facebook.svg, instagram.svg y linkedin.svg.
- Los archivos js/data.js y js/validaciones.js existen pero están vacíos (0 bytes). js/modal.js no existe todavía.
- js/auth.js y js/auth-guard.js tienen cada uno su propio modal interno. Se dejan como están; el módulo nuevo js/modal.js es para las vistas del Hito 3.

Requerimientos que se apoyan (texto del documento de requerimientos):
- RIU 4, campos del formulario de Pedidos: Nombre completo (solo texto, máximo 255 caracteres); RUN (alfanumérico, máximo 255 caracteres, formato con puntos, guión y dígito verificador, en caso de K debe ser en mayúscula, ejemplo 12.345.678-K); Teléfono (numérico, máximo 12 dígitos, formato CÓDIGO PAÍS + NÚMERO, ejemplo +56987654321); Correo electrónico (alfanumérico, formato CORREO + @ + DOMINIO + . + EXTENSIÓN, ejemplo nombre@apellido.cl); Dirección (alfanumérico, máximo 255 caracteres); Cantidad (numérico, valor máximo 100); los valores monetarios se muestran en peso chileno.
- RIU 4: si un producto tiene cantidad igual a cero queda deshabilitado y no debe cargarse en el selector desplegable.
- RIU 5: la vista Pedidos Ingresados muestra NUMERO PEDIDO, NOMBRE COMPLETO, CORREO, TELEFONO y TOTAL de los pedidos ingresados en la vista Pedidos.

Mockups de referencia:
- MK_13 (tabla de Productos): datos de los productos de prueba.
- MK_10 (tabla de Pedidos Ingresados): datos de los pedidos de prueba.
- MK_08 (modal "Campos obligatorios"), MK_09 (modal "Vaciar formulario", con Cancelar y Confirmar), MK_23 (modal de éxito "Pedido enviado") y MK_36 (modal informativo "No se puede eliminar la fila"): todos tienen ícono a la izquierda del título, mensaje debajo y botones abajo a la derecha, sobre la capa oscura, con el mismo diseño del modal "Acceso restringido".

Restricciones técnicas:
- HTML5, CSS3 y JavaScript puro (ES6+). Prohibido usar frameworks, librerías o CDN. Sin módulos ES (type="module"): el proyecto se abre con doble clic o con Live Server y los archivos comparten objetos globales (window.Datos, window.Validaciones, window.Modal).
- Prohibido CSS o JS embebido: nada de <style>, <script> con código dentro del HTML, atributos onclick ni style="". Para cambiar estilos desde JS usa clases CSS.
- Prohibido usar fetch().
- Prohibido usar innerHTML: crea los elementos con createElement y textContent.
- Rutas relativas: en views/ llevan ../ y se leen de data-raiz.
- Tokens de diseño existentes; no agregues colores fuera de los tokens (salvo los que el prompt indique expresamente).
- Comentarios en español y código simple, con funciones pequeñas y nombres claros.

C – CLARIDAD EN LA TAREA
Programa los tres módulos compartidos. NO modifiques js/layout.js, js/auth.js, js/auth-guard.js ni js/app.js. No programes ninguna pantalla, formulario ni tabla. Cumple estas condiciones verificables:

1. Archivo js/data.js (objeto global window.Datos):
- Estructura: una función autoejecutable con "use strict". No usa el DOM. Es el único archivo del proyecto que usa localStorage. Claves: "ms_productos" y "ms_pedidos", ambas con un arreglo en JSON.
- Datos de prueba de productos (12; número, nombre, cantidad, valor en pesos, estado):
  3001, Leche Entera 1L, 120, 1190, Habilitado
  3002, Tallarines 400g, 85, 1200, Habilitado
  3003, Arroz Grado 1 1kg, 60, 1500, Habilitado
  3004, Aceite Vegetal 900ml, 0, 2790, Deshabilitado
  3005, Coca-Cola 1.5L, 45, 2190, Habilitado
  3007, Pan de Molde 500g, 70, 1790, Habilitado
  3008, Azúcar 1kg, 90, 1390, Habilitado
  3009, Agua Cristal 2L, 90, 1050, Habilitado
  3010, Tallo de Apio, 40, 890, Habilitado
  3011, Huevos Blancos x12, 35, 3290, Habilitado
  3012, Yogurt Natural 1L, 25, 1690, Habilitado
  3013, Detergente Líquido 3L, 18, 6990, Habilitado
- Datos de prueba de pedidos (5; número, nombre, RUN, teléfono, correo, dirección, detalle como cantidad × producto, total). Cada línea del detalle guarda el valor unitario del producto en ese momento y valorVenta = cantidad × valorUnitario:
  1001, María Pérez, 12.345.678-K, +56911111111, maria@correo.cl, Av. Libertad 123, 2 × 3002 y 3 × 3003, total 6900
  1002, Juan Soto, 9.876.543-2, +56922222222, juan@correo.cl, Calle Los Aromos 456, 2 × 3002 y 4 × 3003, total 8400
  1003, Ana Díaz, 15.234.567-8, +56933333333, ana@correo.cl, Pasaje Las Rosas 78, 3 × 3001, 3 × 3007 y 4 × 3011, total 22100
  1004, Pedro Rojas, 11.222.333-4, +56944444444, pedro@correo.cl, Av. Central 900, 2 × 3010, 1 × 3009 y 4 × 3011, total 15990
  1005, Luisa Vera, 18.765.432-1, +56955555555, luisa@correo.cl, Camino Real 321, 3 × 3001, 1 × 3005 y 1 × 3013, total 12750
  El nombre del producto de cada línea se toma del catálogo anterior.
- Si una clave no existe, o su contenido no es un arreglo válido de objetos, se vuelve a sembrar con estos datos de prueba. Todo acceso a localStorage va dentro de try/catch; si localStorage no está disponible, los datos viven solo en memoria y la página no se rompe.

2. Funciones públicas de window.Datos (los nombres y el comportamiento exactos están en el contrato de más abajo): listarProductos(), listarProductosPedibles(), listarPedidos(), obtenerPedido(numero), guardarPedido(pedido), eliminarPedido(numero), calcularTotal(detalle) y restablecer().
- Todas devuelven copias: modificar lo que devuelven no puede alterar los datos internos.
- guardarPedido asigna el número siguiente (mayor número existente + 1, mínimo 1001) solo cuando pedido.numero es null; calcula el total con calcularTotal; si el número ya existe, reemplaza ese pedido sin cambiar su número ni su posición.
- listarPedidos devuelve siempre los pedidos ordenados por número ascendente.

2.1 Contrato público que debes implementar (este mismo texto se copiará después a los prompts P5 a P9):
- js/data.js expone window.Datos. Es el ÚNICO archivo que usa localStorage (claves "ms_productos" y "ms_pedidos", en JSON):
  Datos.listarProductos() devuelve una copia del arreglo de productos {numero, nombre, cantidad, valor, estado} (estado: "Habilitado" o "Deshabilitado").
  Datos.listarProductosPedibles() devuelve solo los productos con estado "Habilitado" y cantidad mayor que 0.
  Datos.listarPedidos() devuelve una copia del arreglo de pedidos, ordenado por numero ascendente.
  Datos.obtenerPedido(numero) devuelve el pedido o null.
  Datos.guardarPedido(pedido) si pedido.numero es null crea el pedido con el siguiente número (mínimo 1001); si el número ya existe, lo actualiza; devuelve el pedido guardado.
  Datos.eliminarPedido(numero) devuelve true o false.
  Datos.calcularTotal(detalle) devuelve la suma de valorVenta.
  Datos.restablecer() vuelve a cargar los datos de prueba.
  Un pedido es {numero, nombre, run, telefono, correo, direccion, detalle: [{cantidad, productoNumero, producto, valorUnitario, valorVenta}], total}.
- js/validaciones.js expone window.Validaciones. nombre(t), run(t), telefono(t), correo(t), direccion(t) y cantidad(v) devuelven {valido: boolean, mensaje: string} (mensaje vacío si es válido). formatearCLP(n) devuelve texto como "$1.200". normalizar(t) devuelve el texto en minúsculas y sin tildes. contiene(textoCompleto, busqueda) devuelve true si el texto contiene la búsqueda de forma consecutiva, sin distinguir mayúsculas ni tildes.
- js/modal.js expone window.Modal.mostrar({tipo, titulo, mensaje, textoAceptar, textoCancelar, alAceptar, alCancelar, alCerrar}). tipo es "error", "exito", "aviso" o "confirmar". Solo hay un modal abierto a la vez. Escape equivale a Aceptar en los modales de un botón y a Cancelar en "confirmar". Modal.estaAbierto() devuelve true o false.
- css/styles.css: tokens --gris-calculado (#E5E5E5) y --borde-tabla (#D9D9D9); botones .boton con las variantes .boton--azul, .boton--rojo y .boton--borde (todos con estado :disabled); y los modificadores .modal--exito y .modal--aviso.

3. Archivo js/validaciones.js (objeto global window.Validaciones). Son funciones puras: no usan el DOM ni localStorage. Cada función recibe el valor tal como lo escribió el usuario y le quita los espacios del inicio y del final antes de validar:
- nombre(t): vacío → {valido:false, mensaje:"Campo obligatorio."}; más de 255 caracteres → "Máximo 255 caracteres."; solo se aceptan letras (incluidas tildes, ñ y ü) y espacios, y cualquier otro carácter → "Nombre inválido. Use solo letras y espacios."
- run(t): vacío → "Campo obligatorio."; debe cumplir /^\d{1,2}\.\d{3}\.\d{3}-[\dK]$/ (puntos, guión y dígito verificador; la K debe ser mayúscula) y, si no cumple, → "RUN inválido. Formato esperado: 12.345.678-K". NO calcules el dígito verificador: el ejemplo del propio requerimiento (12.345.678-K) no es un dígito real, y solo se pide validar el formato.
- telefono(t): vacío → "Campo obligatorio."; debe cumplir /^\+\d{10,12}$/ (signo + y de 10 a 12 dígitos) y, si no cumple, → "Teléfono inválido. Formato esperado: +56987654321".
- correo(t): vacío → "Campo obligatorio."; más de 255 caracteres → "Máximo 255 caracteres."; debe cumplir /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/ y, si no cumple, → "Correo inválido. Formato esperado: nombre@apellido.cl".
- direccion(t): vacío → "Campo obligatorio."; más de 255 caracteres → "Máximo 255 caracteres."; solo se aceptan letras (con tildes y ñ), números, espacios y los signos . , # - / ° º, y cualquier otro carácter → "Dirección inválida. Use letras, números y . , # - /"
- cantidad(v): v puede venir como texto o número; vacío → "Campo obligatorio."; debe ser un número entero de 1 a 100, y si no lo es (letras, decimales, 0, negativos o mayores que 100) → "Ingrese un número entre 1 y 100."
- formatearCLP(n): devuelve "$" seguido del entero con punto como separador de miles, sin decimales (1200 → "$1.200"; 22100 → "$22.100"; 0 → "$0"). No uses Intl ni toLocaleString: arma el texto a mano para que no dependa del idioma del navegador. Si n no es un número válido, devuelve "$0".
- normalizar(t): devuelve el texto en minúsculas y sin tildes ni diéresis (por ejemplo con normalize("NFD") y quitando los signos diacríticos), y la ñ pasa a n.
- contiene(textoCompleto, busqueda): devuelve true si normalizar(textoCompleto) contiene de forma consecutiva normalizar(busqueda). Ejemplos: contiene("Agua Cristal 2L", "tal") es true (coincide en medio de una palabra); contiene("Azúcar 1kg", "AZU") es true; contiene("Leche Entera 1L", "tal") es false.

4. Archivo js/modal.js (objeto global window.Modal), un solo modal abierto a la vez, construido con createElement y textContent:
- Estructura: la misma de los modales existentes: <div class="modal-capa"> con un <div class="modal modal--[tipo]" role="alertdialog" aria-modal="true" aria-labelledby="modal-titulo" aria-describedby="modal-mensaje"> que contiene <img class="modal__icono" alt="" aria-hidden="true">, <h2 class="modal__titulo" id="modal-titulo">, <p class="modal__mensaje" id="modal-mensaje"> y <div class="modal__acciones"> con los botones. La ruta del ícono se arma con data-raiz del <body>.
- Tipos: "error" (ícono assets/img/alerta.svg, un botón Aceptar azul); "exito" (ícono assets/img/exito.svg, un botón Aceptar azul); "aviso" (ícono alerta.svg, título y mensaje en azul, un botón Aceptar azul); "confirmar" (ícono alerta.svg, dos botones en este orden: Cancelar con el estilo de borde azul y Confirmar en rojo). Los botones usan las clases .boton y su variante. Los textos de los botones son "Aceptar" (por defecto; en "confirmar" es "Confirmar") y "Cancelar", y se pueden cambiar con textoAceptar y textoCancelar.
- Callbacks: alAceptar se ejecuta al pulsar Aceptar o Confirmar; alCancelar al pulsar Cancelar; alCerrar se ejecuta siempre al final, después de los otros. Si no se pasan, no pasa nada.
- Teclado y foco: al abrirse, el foco queda en el botón Aceptar (en "confirmar" queda en Cancelar, que es la opción segura). Tab y Shift+Tab giran solo entre los botones del modal y no pueden salir de él, aunque el usuario haya hecho clic antes en la capa oscura (por eso el control de teclado se escucha en document mientras el modal está abierto y se quita al cerrar). Escape equivale a Aceptar en los modales de un solo botón y a Cancelar en "confirmar". Un clic en la capa oscura fuera del modal no lo cierra.
- Al cerrarse, el foco vuelve al elemento que lo tenía antes de abrir el modal, salvo que un callback haya movido el foco a otro elemento.
- Si se llama a Modal.mostrar con otro modal abierto, el anterior se reemplaza. Modal.estaAbierto() indica si hay uno abierto.

5. Íconos nuevos: crea assets/img/exito.svg (círculo con una marca de verificación, 24 × 24, color #0057B8, mismo estilo de trazo que alerta.svg).

6. css/styles.css, solo reglas nuevas agregadas al final (no modifiques ni borres ninguna regla existente ni la clase .modal__volver del login):
- En :root agrega dos tokens nuevos, permitidos porque los mockups los usan: --gris-calculado: #E5E5E5 (celdas calculadas y deshabilitadas) y --borde-tabla: #D9D9D9 (líneas de tablas).
- Botón genérico .boton: alto mínimo 40 px, ancho mínimo 120 px, sin borde redondeado, fuente Geist de 14 px y peso 600, cursor pointer. Variantes: .boton--azul (fondo azul #0057B8, texto blanco), .boton--rojo (fondo rojo #DB0B00, texto blanco) y .boton--borde (fondo transparente, borde de 1 px azul, texto azul). En :disabled: fondo --gris-deshabilitado, texto blanco, sin borde y cursor not-allowed. Anillo de foco visible igual al de los demás botones del proyecto.
- .modal--exito (sin cambios de color; solo para distinguirlo) y .modal--aviso (título y mensaje en color --azul-marca).
- .modal__acciones con separación de 16 px entre botones.

7. Vistas: agrega etiquetas <script> (sin código dentro) al final del <body>, después de auth.js:
- views/pedidos.html y views/pedidos-ingresados.html: data.js, validaciones.js y modal.js, en ese orden.
- views/dashboard.html: solo data.js, y antes de app.js.
No cambies nada más en esas vistas.

8. Accesibilidad y responsivo:
- Contraste mínimo WCAG AA. Los botones del modal se ven con el anillo de foco.
- En anchos de 375 y 320 px el modal no se corta ni genera scroll horizontal; los botones pueden pasar a una columna.

9. Verificación (no programes nada nuevo): confirma en la checklist que js/layout.js, js/auth.js, js/auth-guard.js y js/app.js no cambiaron, y que el modal "Acceso restringido" y el login siguen funcionando igual.

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:
1. Cómo organizas js/data.js (carga, siembra y guardado) para que nunca se rompa con datos corruptos o sin localStorage.
2. Por qué las funciones de validaciones.js son puras y cómo reutilizas normalizar dentro de contiene.
3. Cómo evitas que Tab o Escape se escapen del modal cuando el usuario hace clic fuera de él.
4. Cómo restauras el foco al cerrar el modal sin pisar el foco que ponga un callback.
Después de esta explicación, entrega el código.

E – ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, encabezado por su ruta exacta:
- js/data.js (completo).
- js/validaciones.js (completo).
- js/modal.js (completo).
- assets/img/exito.svg (completo).
- css/styles.css (solo las reglas nuevas, indicando que se agregan al final).
- views/pedidos.html, views/pedidos-ingresados.html y views/dashboard.html (completos, solo con las etiquetas <script> nuevas).
Comentarios claros en español dentro del código. Al final agrega:
(a) Una lista breve de supuestos técnicos y cómo probar cada módulo desde la consola del navegador (por ejemplo, Datos.listarPedidos(), Validaciones.run("12.345.678-K") y Modal.mostrar({tipo: "confirmar", titulo: "Prueba", mensaje: "Mensaje"})).
(b) Una checklist que verifique una por una las 9 condiciones de la sección C.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos, textos ni reglas que no estén justificados por los requerimientos, los mockups o este prompt.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

### Resultado generado
Copilot generó los archivos js/data.js (270 líneas) y js/validaciones.js (127 líneas) con el contenido pedido, además de js/modal.js (nuevo), assets/img/exito.svg (nuevo), reglas nuevas al final de css/styles.css y las etiquetas <script> en views/pedidos.html, views/pedidos-ingresados.html y views/dashboard.html. No modificó js/layout.js, js/auth.js, js/auth-guard.js ni js/app.js.

- data.js: window.Datos con las 8 funciones del contrato, 12 productos y 5 pedidos de prueba, resiembra ante datos corruptos y funcionamiento en memoria si localStorage no está disponible.
- validaciones.js: window.Validaciones con las validaciones de los campos, formatearCLP, normalizar y contiene.
- modal.js: window.Modal con los tipos error, exito, aviso y confirmar, control de foco y teclado.
- styles.css: tokens nuevos, clases .boton y variantes, .modal--exito, .modal--aviso y una media query para 375 px.

### Problemas detectados al probarlo
- Con sesión admin, al abrir una vista restringida (modal "Acceso restringido") y en los modales del login, a 375 px y 320 px el botón "Volver" pasó de 120 px a ocupar todo el ancho del modal, y cambió el espaciado lateral. La media query nueva de styles.css era global y afectaba a los modales de auth.js y auth-guard.js, que no debían cambiar (CP17).
- Si un callback de Modal.mostrar (alAceptar o alCancelar) lanza un error, alCerrar no se ejecuta y el foco no vuelve al elemento que abrió el modal.
- El resto de los casos (CP01 a CP16 y CP18) dio el resultado esperado, sin errores en consola.

### Correcciones manuales

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| 1  | La media query de 375px afectaba a los modales del login y de "Acceso restringido"|css/styles.css |Se acotaron las reglas con .modal:has(.boton) y se quitó el max-height del .modal |Esos modales usan .modal__volver, no .boton, y debían quedar iguales. El max-heigth no tenia overflow y desbordaría al fondo |
| 2  | Un error en un callback saltaba alCerrar y la restauración del foco| js/modal.js| En cerrar() los callbacks se dejaron con un try/finally anidados| alCerrar y el foco siempre deben ejecutarse, aunque falle un callback|

Nota: por un error de orden, el código generado por la IA y las correcciones manuales quedaron en un mismo commit. Las correcciones 1 y 2 de la tabla se aplicaron sobre el código original de Copilot antes de ese commit.

### Validación

Las capturas de cada prueba se guardan en `docs/evidencias/` con el formato `P4-CPxx-nombre.png`. Una misma captura de la consola puede cubrir varios casos seguidos.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Verificación | Positivo | 4 y 5 | En la consola de `pedidos.html`: `Datos.listarProductos().length` | 12 productos; el 3004 tiene cantidad 0 y estado Deshabilitado | Devolvió 12 productos; el 3004 tiene cantidad 0 y estado Deshabilitado. Captura `P4-CP01-CP05-consola-datos.png` | Sí |
| CP02 | Verificación | Positivo | 4 | `Datos.listarProductosPedibles().length` y buscar el 3004 en ese resultado | 11 productos; el 3004 (Aceite Vegetal 900ml) no aparece | Devolvió 11 y la búsqueda del 3004 dio false. Captura `P4-CP01-CP05-consola-datos.png` | Sí |
| CP03 | Verificación | Positivo | 5 | `Datos.listarPedidos().map(p => p.total)` y comparar con `Datos.calcularTotal(p.detalle)` de cada pedido | 5 pedidos (1001 a 1005) con totales 6900, 8400, 22100, 15990 y 12750, y calcularTotal coincide con cada total | Los 5 pedidos con totales 6900, 8400, 22100, 15990 y 12750; `calcularTotal` coincide en todos. Captura `P4-CP01-CP05-consola-datos.png` | Sí |
| CP04 | Validación | Límite | 4 y 5 | Escribir `localStorage.setItem('ms_pedidos', '{{')` en la consola y recargar `pedidos.html` | La página carga sin errores y `Datos.listarPedidos()` devuelve de nuevo los 5 pedidos de prueba | Con `ms_pedidos` en `'{{'`, `Datos.listarPedidos().length` devolvió 5. Captura `P4-CP01-CP05-consola-datos.png` | Sí |
| CP05 | Verificación | Positivo | 4 y 5 | `Datos.guardarPedido({numero:null, nombre:'Prueba', run:'1.111.111-1', telefono:'+56912345678', correo:'a@b.cl', direccion:'Calle 1', detalle:[]})`, luego `Datos.eliminarPedido(1006)` y `Datos.restablecer()` | El pedido nuevo recibe el número 1006 (6 pedidos); eliminarPedido devuelve true y quedan 5; restablecer deja los datos de prueba | El pedido nuevo recibió el 1006 (6 pedidos); `eliminarPedido` devolvió true y quedaron 5; tras `restablecer()` hay 5 pedidos. Captura `P4-CP01-CP05-consola-datos.png` | Sí |
| CP06 | Verificación | Positivo | 4 | `Validaciones.run('12.345.678-K')`, `run('12345678-K')` y `run('12.345.678-k')` | El primero es válido; los otros dos devuelven valido false con el mensaje "RUN inválido. Formato esperado: 12.345.678-K" | El primero es válido; los otros dos devolvieron valido false con ese mensaje. Captura `P4-CP06-CP12-consola-validaciones.png` | Sí |
| CP07 | Verificación | Límite | 4 | `Validaciones.telefono('+56987654321')`, `telefono('987654321')` y `telefono('+5698765432101234')` | Solo el primero es válido; los otros devuelven "Teléfono inválido. Formato esperado: +56987654321" | Solo el primero es válido; los otros dos devolvieron "Teléfono inválido. Formato esperado: +56987654321". Captura `P4-CP06-CP12-consola-validaciones.png` | Sí |
| CP08 | Verificación | Límite | 4 | `Validaciones.correo('maria@correo.cl')` y `correo('maria@correo')` | El primero es válido; el segundo devuelve "Correo inválido. Formato esperado: nombre@apellido.cl" | El primero es válido; el segundo devolvió "Correo inválido. Formato esperado: nombre@apellido.cl". Captura `P4-CP06-CP12-consola-validaciones.png` | Sí |
| CP09 | Verificación | Límite | 4 | `Validaciones.nombre('María Pérez')`, `nombre('Ana123')` y `nombre('a'.repeat(256))` | El primero es válido; el segundo devuelve el mensaje de nombre inválido y el tercero "Máximo 255 caracteres." | El primero es válido; el segundo devolvió "Nombre inválido. Use solo letras y espacios." y el tercero "Máximo 255 caracteres.". Captura `P4-CP06-CP12-consola-validaciones.png` | Sí |
| CP10 | Verificación | Límite | 4 | `Validaciones.cantidad(1)`, `cantidad(100)`, `cantidad(0)`, `cantidad(101)`, `cantidad('2.5')` y `cantidad('abc')` | Solo 1 y 100 son válidos; los otros devuelven "Ingrese un número entre 1 y 100." | Solo 1 y 100 son válidos; 0, 101, '2.5' y 'abc' devolvieron "Ingrese un número entre 1 y 100.". Captura `P4-CP06-CP12-consola-validaciones.png` | Sí |
| CP11 | Verificación | Positivo | 4 | `Validaciones.formatearCLP(1200)`, `formatearCLP(22100)` y `formatearCLP(0)` | Devuelve "$1.200", "$22.100" y "$0" | Devolvió "$1.200", "$22.100" y "$0". Captura `P4-CP06-CP12-consola-validaciones.png` | Sí |
| CP12 | Verificación | Positivo | 4 | `Validaciones.contiene('Agua Cristal 2L','tal')`, `contiene('Azúcar Granulada 1kg','AZU')` y `contiene('Leche Entera 1L','tal')` | Devuelve true, true y false | Devolvió true, true y false. Captura `P4-CP06-CP12-consola-validaciones.png` | Sí |
| CP13 | Validación | Positivo | 4 | En `pedidos.html` ejecutar `Modal.mostrar({tipo:'error', titulo:'Campos obligatorios', mensaje:'Debe completar los campos obligatorios para continuar.'})` y repetir con los tipos exito, aviso y confirmar | Cada tipo se ve como MK_08 (error), MK_23 (éxito), MK_36 (aviso, título azul) y MK_09 (confirmar, con Cancelar y Confirmar); el ícono de éxito es una marca de verificación azul | Los 4 tipos se vieron como en los mockups. Captura solo del tipo confirmar: `P4-CP13-modal-confirmar.png` | Sí |
| CP14 | Validación | Límite | 4 | Con un modal "confirmar" abierto: ver el foco, hacer clic en la capa oscura, presionar Tab varias veces y Escape | El foco inicial está en Cancelar; Tab no sale del modal ni después del clic en la capa; Escape cierra como Cancelar; el modal no se cierra al hacer clic fuera | El foco inicial quedó en Cancelar; el clic en la capa no cerró el modal; Tab alternó solo entre Cancelar y Confirmar; Escape cerró como Cancelar. Sin captura | Sí |
| CP15 | Validación | Límite | 4 | Abrir un modal desde un botón con el teclado y cerrarlo con Escape | El foco vuelve al botón que abrió el modal | Al cerrar con Escape el foco volvió al botón de origen. Sin captura | Sí |
| CP16 | Validación | Límite | 4 | Modal "confirmar" a 375 y 320 px de ancho | El modal se adapta, no se corta ni genera scroll horizontal | A 375 y 320 px el modal se adaptó, los botones pasaron a columna y no hubo scroll horizontal. Sin captura | Sí |
| CP17 | Verificación | Positivo | 1, 2 y 10 | `git diff --ignore-space-at-eol js/layout.js js/auth.js js/auth-guard.js js/app.js` y probar login y acceso restringido | Sin cambios en los 4 archivos; el login y el modal "Acceso restringido" siguen funcionando igual | El diff salió vacío; el login y el modal "Acceso restringido" funcionan igual que antes, también a 375 y 320 px tras la corrección 1. Sin captura | Sí |
| CP18 | Verificación | Positivo | 4 y 5 | Búsqueda de `<style`, `onclick`, `style="`, `fetch(` e `innerHTML` en los archivos y consola abierta en `pedidos.html`, `pedidos-ingresados.html` y `dashboard.html` | 0 resultados y consola sin errores | 0 resultados en la búsqueda y consola sin errores en las 3 vistas. Sin captura | Sí |
---

## P5 - Vista Pedidos: formulario del cliente, validaciones y modales (RIU 4)

- **Fecha:** 28-11-2026
- **Herramienta:** Copilot + Claude + correciones manuales
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 3 / RIU 4
- **Origen:** prompt nuevo. Usa `js/data.js`, `js/validaciones.js` y `js/modal.js` del P4. Se alinea con los mockups MK_06, MK_08, MK_09, MK_23 y MK_26. La tabla Detalle Pedido queda para el P6; mientras no exista, el pedido se guarda con detalle vacío (es solo para probar).
- **Archivos afectados:** `views/pedidos.html`, `js/pedidos.js`, `css/styles.css` (solo reglas nuevas) y `assets/img/` (tarjeta-id.svg, telefono.svg, correo.svg, ubicacion.svg y ayuda.svg, nuevos). No se modifican `js/layout.js`, `js/auth.js`, `js/auth-guard.js` ni los módulos del P4.

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), especializado en formularios accesibles (WCAG AA), validación en el cliente y código simple y comentado para estudiantes principiantes.

E – ENFOQUE
Continuamos el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Estamos en el Hito 3, perfil user. Este prompt (P5) programa la vista Pedidos: el formulario con los datos del cliente, sus validaciones, los modales y los botones Borrar y Enviar. La tabla Detalle Pedido la programa el P6 en el mismo formulario; aquí solo se deja su lugar. Estado actual del proyecto (NO se reescribe):
- Plantilla base: js/layout.js genera una sola vez el HEAD y el FOOT, arma los menús según el perfil de la sesión y marca la vista actual con aria-current="page". También crea el botón Cerrar sesión (id="btn-logout"). NO se modifica.
- Login y sesión: index.html y js/auth.js. Contrato de sesión: sessionStorage["sesion"] = {"usuario": "...", "nombre": "...", "perfil": "admin" | "user"}. Usuarios de prueba: admin / admin1234 y user / user1234 (el user se llama "User Mercado Sur"). NO se modifica.
- Control de acceso: js/auth-guard.js (en el <head> de las 6 vistas, sin defer) oculta la página hasta confirmar el acceso, redirige si no hay sesión y bloquea con el modal "Acceso restringido" a un perfil que abre la vista del otro (el perfil user solo puede usar dashboard, pedidos y pedidos-ingresados). NO se modifica.
- Cada vista de views/ tiene <body data-raiz="../" data-vista="..."> (dashboard, pedidos, pedidos-ingresados, productos, producto-form o procesamiento) y contiene <header id="app-header">, <main id="contenido" class="contenido-principal"> y <footer id="app-footer">. Los scripts van al final del <body>: primero layout.js y luego auth.js, y después los propios de la vista.
- css/styles.css ya define los tokens (--azul-marca #0057B8, --blanco, --campo #CCD8E8, --texto-principal #1F1F1F, --texto-secundario #595959, --rojo #DB0B00, --gris-deshabilitado #9E9E9E, --tam-titulo 20px, --tam-texto 14px, fuente Geist local) y estas clases: .contenido-principal, .login__campo (etiqueta + campo), .login__entrada (campo con ícono a la izquierda y borde azul al enfocar), .login__error, .login__nota ("* Campos obligatorios"), .modal-capa, .modal, .modal__icono, .modal__titulo, .modal__mensaje, .modal__acciones, .panel-encabezado y .panel-bienvenida.
- Íconos existentes en assets/img/: alerta.svg, usuario.svg, llave.svg, ojo.svg, ojo-oculto.svg, logo.svg, facebook.svg, instagram.svg y linkedin.svg.
- views/pedidos.html hoy solo tiene el <h1>Pedidos</h1> y un <div class="contenedor-vacio">. js/pedidos.js existe pero está vacío (0 bytes).

Módulos compartidos que entregó el P4 (ya existen; NO se reescriben ni se modifican):
- js/data.js expone window.Datos. Es el ÚNICO archivo que usa localStorage (claves "ms_productos" y "ms_pedidos", en JSON):
  Datos.listarProductos() devuelve una copia del arreglo de productos {numero, nombre, cantidad, valor, estado} (estado: "Habilitado" o "Deshabilitado").
  Datos.listarProductosPedibles() devuelve solo los productos con estado "Habilitado" y cantidad mayor que 0.
  Datos.listarPedidos() devuelve una copia del arreglo de pedidos, ordenado por numero ascendente.
  Datos.obtenerPedido(numero) devuelve el pedido o null.
  Datos.guardarPedido(pedido) si pedido.numero es null crea el pedido con el siguiente número (mínimo 1001); si el número ya existe, lo actualiza; devuelve el pedido guardado.
  Datos.eliminarPedido(numero) devuelve true o false.
  Datos.calcularTotal(detalle) devuelve la suma de valorVenta.
  Datos.restablecer() vuelve a cargar los datos de prueba.
  Un pedido es {numero, nombre, run, telefono, correo, direccion, detalle: [{cantidad, productoNumero, producto, valorUnitario, valorVenta}], total}.
- js/validaciones.js expone window.Validaciones. nombre(t), run(t), telefono(t), correo(t), direccion(t) y cantidad(v) devuelven {valido: boolean, mensaje: string} (mensaje vacío si es válido). formatearCLP(n) devuelve texto como "$1.200". normalizar(t) devuelve el texto en minúsculas y sin tildes. contiene(textoCompleto, busqueda) devuelve true si el texto contiene la búsqueda de forma consecutiva, sin distinguir mayúsculas ni tildes.
- js/modal.js expone window.Modal.mostrar({tipo, titulo, mensaje, textoAceptar, textoCancelar, alAceptar, alCancelar, alCerrar}). tipo es "error", "exito", "aviso" o "confirmar". Solo hay un modal abierto a la vez. Escape equivale a Aceptar en los modales de un botón y a Cancelar en "confirmar". Modal.estaAbierto() devuelve true o false.
- css/styles.css: tokens --gris-calculado (#E5E5E5) y --borde-tabla (#D9D9D9); botones .boton con las variantes .boton--azul, .boton--rojo y .boton--borde (todos con estado :disabled); y los modificadores .modal--exito y .modal--aviso.

Contrato de la tabla Detalle Pedido (la entrega el P6 en js/pedido-detalle.js y puede NO existir todavía): window.PedidoDetalle con obtener() (arreglo de filas completas {cantidad, productoNumero, producto, valorUnitario, valorVenta}), validar() (devuelve {valido: boolean, sinProductos: boolean, filasIncompletas: number} y resalta las filas con error), limpiar() (deja 5 filas en blanco), cargar(detalle) (carga filas y completa hasta 5) y total() (número). Si window.PedidoDetalle no existe, el formulario trata el detalle como un arreglo vacío y no marca error por el detalle.

Requerimientos que se implementan (texto del documento de requerimientos):
- RIU 4, Vista Pedidos: formulario accesible mediante la pestaña Pedidos. Campos: Nombre completo (solo texto, máximo 255 caracteres); RUN (alfanumérico, máximo 255 caracteres, formato con puntos, guión y dígito verificador, en caso de K debe ser en mayúscula, ejemplo 12.345.678-K); Teléfono (numérico, máximo 12 dígitos, formato CÓDIGO PAÍS + NÚMERO, ejemplo +56987654321); Correo electrónico (formato CORREO + @ + DOMINIO + . + EXTENSIÓN, ejemplo nombre@apellido.cl); Dirección (alfanumérico, máximo 255 caracteres); tabla Detalle pedido; botones al final: Borrar (con modal de confirmación) y Enviar.
- RIU 4, acciones: los campos son todos obligatorios; si el usuario hace clic en Enviar, debe mostrar un modal indicando error y destacar el o los campos no completados.
- RIU 9: el perfil user solo ve Home, Pedidos y Pedidos Ingresados.

Mockups de referencia:
- MK_06 (Pedidos vacío): título "Pedidos" y debajo "* Campos obligatorios". Los campos van en dos columnas: fila 1 con Nombre completo * (izquierda) y RUN * con un ícono de ayuda (?) (derecha); fila 2 con Teléfono * con (?) y Correo electrónico * con (?); fila 3 con Dirección * a todo el ancho. Después va el subtítulo "Detalle Pedido" (la tabla es del P6) y, al final a la derecha, los botones Borrar (rojo) y Enviar (azul). Cada campo tiene un ícono a la izquierda (persona, tarjeta de identidad, teléfono, sobre, ubicación) y un ejemplo en el placeholder.
- MK_08 (modal "Campos obligatorios"): ícono de alerta, título "Campos obligatorios", mensaje "Debe completar los campos obligatorios para continuar." y botón azul "Aceptar". Detrás, los campos vacíos con borde rojo.
- MK_09 (modal "Vaciar formulario"): mensaje "¿Desea vaciar los campos?" con los botones Cancelar y Confirmar.
- MK_23 (modal de éxito): "Pedido enviado" y "Pedido N° 1006 enviado con éxito." con botón azul "Aceptar".
- MK_26 (errores de formato): el campo con error lleva borde rojo y un ícono de alerta dentro, a la derecha; debajo, un texto rojo con un ícono de alerta pequeño, por ejemplo "Teléfono inválido. Formato esperado: +56987654321". Sobre el RUN se muestra un recuadro azul "Formato esperado: 12.345.678-K" (es el tooltip del ícono de ayuda).

Restricciones técnicas:
- HTML5, CSS3 y JavaScript puro (ES6+). Prohibido usar frameworks, librerías o CDN. Sin módulos ES (type="module"): el proyecto se abre con doble clic o con Live Server y los archivos comparten objetos globales (window.Datos, window.Validaciones, window.Modal).
- Prohibido CSS o JS embebido: nada de <style>, <script> con código dentro del HTML, atributos onclick ni style="". Para cambiar estilos desde JS usa clases CSS.
- Prohibido usar fetch().
- Prohibido usar innerHTML: crea los elementos con createElement y textContent.
- Rutas relativas: en views/ llevan ../ y se leen de data-raiz.
- Tokens de diseño existentes; no agregues colores fuera de los tokens (salvo los que el prompt indique expresamente).
- Comentarios en español y código simple, con funciones pequeñas y nombres claros.

C – CLARIDAD EN LA TAREA
Programa el formulario de la vista Pedidos. No modifiques js/layout.js, js/auth.js, js/auth-guard.js ni los módulos compartidos del P4. No programes la tabla Detalle Pedido (P6), la vista Pedidos Ingresados (P7) ni la edición de pedidos (P8). Usa window.Datos, window.Validaciones y window.Modal; no repitas sus reglas ni sus textos. Cumple estas condiciones verificables:

1. Estructura de views/pedidos.html (completo):
- Se mantienen: <body data-raiz="../" data-vista="pedidos">, el <header id="app-header">, el <footer id="app-footer"> y el script de auth-guard.js en el <head>. Al final del <body> se mantienen layout.js, auth.js, data.js, validaciones.js y modal.js (en ese orden) y se agrega pedidos.js al final.
- Dentro de <main id="contenido" class="contenido-principal">: <h1 id="titulo-pedidos" tabindex="-1">Pedidos</h1>, <p class="login__nota">* Campos obligatorios</p> y un <form id="form-pedido" novalidate>.
- Dentro del formulario: los 5 campos; después <section aria-labelledby="titulo-detalle"> con <h2 id="titulo-detalle">Detalle Pedido</h2> y un <div id="detalle-pedido"></div> vacío (el P6 lo llena); por último <div class="pedido-acciones"> con <button type="button" id="btn-borrar" class="boton boton--rojo">Borrar</button> y <button type="submit" id="btn-enviar" class="boton boton--azul">Enviar</button>, alineados a la derecha.

2. Campos (cada uno con <label for>, un ícono, el <input> y un <p> de error con aria-live="polite", reutilizando las clases .login__campo, .login__entrada y .login__error sin renombrarlas):
- #nombre: etiqueta "Nombre completo *", ícono usuario.svg, type="text", maxlength="255", autocomplete="name", placeholder "Ej.: María Pérez".
- #run: etiqueta "RUN *" y, al lado de la etiqueta (hermano, NO dentro del <label>), un botón de ayuda (?), type="text", maxlength="12", placeholder "Ej.: 12.345.678-K".
- #telefono: etiqueta "Teléfono *" y, al lado de la etiqueta (hermano, NO dentro del <label>), un botón de ayuda (?), type="text" con inputmode="numeric" y autocomplete="tel", maxlength="13" (el signo + y hasta 12 dígitos), placeholder "Ej.: +56987654321".
- #correo: etiqueta "Correo electrónico *" y, al lado de la etiqueta (hermano, NO dentro del <label>), un botón de ayuda (?), type="text" con inputmode="email" y autocomplete="email", maxlength="255", placeholder "Ej.: nombre@apellido.cl".
- #direccion: etiqueta "Dirección *", type="text", maxlength="255", autocomplete="street-address", placeholder "Ej.: Av. Libertad 123".
- Íconos nuevos en assets/img/ (24 × 24, trazo azul #0057B8, mismo estilo de alerta.svg): tarjeta-id.svg (RUN), telefono.svg, correo.svg, ubicacion.svg y ayuda.svg (círculo con signo de interrogación). El de nombre es usuario.svg, que ya existe.
- Los placeholders usan el color --texto-secundario, igual que el login.

3. Escritura en los campos (filtros mientras el usuario escribe):
- Nombre: no deja escribir dígitos ni símbolos; solo letras (con tildes, ñ y ü) y espacios.
- RUN: convierte la k minúscula en K mayúscula y solo acepta dígitos, puntos, guión y K.
- Teléfono: solo acepta dígitos y un signo + únicamente al inicio.
- Los filtros se hacen quitando los caracteres no permitidos del valor, sin impedir que se pegue texto (se limpia al pegar).

4. Validación de formato (reutiliza Validaciones.nombre, run, telefono, correo y direccion):
- Se valida al salir del campo (evento blur) y otra vez al enviar. Un campo vacío no muestra error al salir de él; solo se marca al enviar.
- Con error: el contenedor del campo recibe una clase de error (por ejemplo .login__entrada--error, con borde rojo --rojo y un ícono de alerta a la derecha dentro del campo), el input lleva aria-invalid="true" y aria-describedby apuntando al <p> de error, y el <p> muestra el mensaje que devolvió Validaciones, en rojo y con el ícono alerta.svg pequeño a la izquierda del texto (MK_26).
- En cuanto el valor pasa a ser válido (al escribir), el error se quita solo, y también aria-invalid y la clase de error.

5. Íconos de ayuda (?):
- Son <button type="button"> con aria-label ("Ayuda sobre el RUN", "Ayuda sobre el teléfono" y "Ayuda sobre el correo electrónico") y aria-describedby apuntando a su tooltip.
- El tooltip es un recuadro azul (#0057B8, texto blanco) con role="tooltip": "Formato esperado: 12.345.678-K" (RUN), "Formato esperado: +56987654321" (teléfono) y "Formato esperado: nombre@apellido.cl" (correo). Aparece al pasar el mouse y al enfocar el botón (con teclado o al tocarlo en celular), y desaparece al salir. Se hace con CSS (:hover y :focus); no uses JavaScript para esto.

6. Botón Enviar (evento submit del formulario; pulsar Enter en un campo también lo dispara):
- Primero se detecta qué campos están vacíos (después de quitar los espacios del inicio y del final). Si el detalle existe (window.PedidoDetalle), se llama a PedidoDetalle.validar().
- Si hay campos vacíos o PedidoDetalle.validar() indica que no hay productos o que hay filas incompletas: marca esos campos vacíos con el error (borde rojo y el texto "Campo obligatorio.") y muestra Modal.mostrar({tipo: "error", titulo: "Campos obligatorios", mensaje: "Debe completar los campos obligatorios para continuar.", textoAceptar: "Aceptar"}). Además, los campos no vacíos con formato inválido muestran su error en línea. Al cerrar el modal, el foco va al primer campo con error.
- Si no hay campos vacíos pero sí errores de formato: no se abre el modal; se muestran los errores en línea y el foco va al primer campo con error. Nunca se guarda un pedido con errores.
- Si todo es válido: arma el pedido {numero: null, nombre, run, telefono, correo, direccion, detalle, total} (texto sin espacios sobrantes; detalle = PedidoDetalle.obtener() si existe, o un arreglo vacío si no existe; total = Datos.calcularTotal(detalle)), lo guarda con Datos.guardarPedido y muestra Modal.mostrar({tipo: "exito", titulo: "Pedido enviado", mensaje: "Pedido N° [número asignado] enviado con éxito."}). Al pulsar Aceptar (o Escape) se vacía el formulario sin pedir confirmación y el foco vuelve al campo Nombre.

7. Botón Borrar:
- Abre Modal.mostrar({tipo: "confirmar", titulo: "Vaciar formulario", mensaje: "¿Desea vaciar los campos?"}). Con Cancelar o Escape no se cambia nada. Con Confirmar se vacían los 5 campos, se quitan todos los errores y se llama a PedidoDetalle.limpiar() si existe. El foco vuelve al campo Nombre.

8. Organización de js/pedidos.js (completo): una función autoejecutable con "use strict" que solo actúa si data-vista es "pedidos". Funciones pequeñas con nombres claros (por ejemplo leerFormulario, limpiarFormulario, marcarError, quitarError, validarFormulario). Expón window.FormularioPedido = {leer, limpiar, validar} para que el P8 pueda reutilizarlas sin duplicar código. window.PedidoDetalle se consulta siempre dentro de las funciones (al enviar, al borrar), nunca al cargar el archivo, para que el orden de los scripts no importe.

9. css/styles.css: agrega solo las reglas nuevas necesarias (clases que empiecen con .form-pedido, .pedido-, .campo-ayuda, .tooltip- y el modificador de error de los campos): rejilla de dos columnas con espacio entre ellas; el campo Dirección ocupa las dos columnas; .pedido-acciones alineado a la derecha con 16 px entre botones; el título "Detalle Pedido" con 20 px y peso 600 (igual que los encabezados). No modifiques las reglas de .login__*.

10. Accesibilidad y responsivo:
- Orden de tabulación lógico: Nombre, RUN, (?) del RUN, Teléfono, (?), Correo, (?), Dirección, Borrar y Enviar. Contraste mínimo WCAG AA. Los errores no dependen solo del color: llevan texto e ícono.
- En pantallas de hasta 700 px los campos pasan a una sola columna y los botones pueden apilarse. Sin scroll horizontal en anchos de 375 y 320 px.

11. Verificación (no programes nada nuevo): confirma en la checklist que el menú del perfil user, el botón Cerrar sesión y el bloqueo para el perfil admin (que ve "Acceso restringido" al abrir pedidos.html) siguen funcionando sin cambios.

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:
1. Cómo reutilizas las clases .login__campo, .login__entrada y .login__error y qué modificador nuevo agregas para el estado de error.
2. Cómo implementas los filtros de escritura sin romper el pegado de texto ni el cursor.
3. En qué orden revisas campos vacíos, errores de formato y detalle al pulsar Enviar, y por qué.
4. Cómo dejas conectado el detalle (window.PedidoDetalle) sin que el formulario falle mientras el P6 no exista.
Después de esta explicación, entrega el código.

E – ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, encabezado por su ruta exacta:
- views/pedidos.html (completo).
- js/pedidos.js (completo).
- css/styles.css (solo las reglas nuevas, indicando que se agregan al final).
- assets/img/tarjeta-id.svg, telefono.svg, correo.svg, ubicacion.svg y ayuda.svg (completos).
Comentarios claros en español dentro del código. Al final agrega:
(a) Una lista breve de supuestos técnicos (por ejemplo, qué pasa con el detalle mientras no exista el P6, y cómo volver a los datos de prueba con Datos.restablecer() después de probar).
(b) Una checklist que verifique una por una las 11 condiciones de la sección C.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos, textos ni reglas que no estén justificados por los requerimientos, los mockups o este prompt.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

### Resultado generado
Copilot generó el formulario de la vista Pedidos y lo dejó conectado a los módulos del P4. Archivos entregados:
- views/pedidos.html: formulario #form-pedido con los 5 campos (Nombre, RUN, Teléfono, Correo y Dirección), botones de ayuda (?) con tooltip, sección Detalle Pedido con el contenedor #detalle-pedido vacío para el P6 y los botones Borrar y Enviar. Se agregó pedidos.js al final de los scripts.
- js/pedidos.js (326 líneas): filtros de escritura para nombre, RUN y teléfono (también al pegar, con el cursor recalculado), validación al salir del campo y al enviar, errores accesibles (aria-invalid y aria-describedby), modales de error, éxito y confirmación, y la API window.FormularioPedido = {leer, limpiar, validar}. window.PedidoDetalle se consulta solo al enviar o borrar; si el P6 no existe, el detalle se trata como un arreglo vacío.
- css/styles.css: reglas nuevas al final (148 líneas) con rejilla de dos columnas, estado de error .login__entrada--error, tooltips por :hover y :focus-within, y estilos responsivos.
- assets/img/: tarjeta-id.svg, telefono.svg, correo.svg, ubicacion.svg y ayuda.svg.
No se modificaron js/layout.js, js/auth.js, js/auth-guard.js, js/app.js ni los módulos del P4. Copilot reportó que git diff --check pasó y que no pudo ejecutar node --check porque Node.js no estaba disponible; el código se cargó y ejecutó en las pruebas. Probó los filtros, las validaciones, los modales y el guardado como pedido 1006.

### Problemas detectados al probarlo
- Salir de un campo vacío borraba su error "Campo obligatorio.": al pulsar Enter con el Nombre vacío, o al avanzar con Tab por los campos vacíos después de abrir el modal, los campos perdían el borde rojo sin haber sido completados (no se cumplía "destacar los campos no completados" del RIU 4 y MK_08).
- El primer clic en Enviar podía perderse: al hacer clic en Enviar con el cursor en un campo con formato inválido (por ejemplo Dirección), el campo sale (blur) y aparece su mensaje de error, que empuja los botones 22 px hacia abajo antes de soltar el clic, y el pedido no se enviaba hasta hacer un segundo clic.
- Los campos Nombre y RUN de la primera fila quedaban desalineados por 2 px, porque el ícono de ayuda (?) de 20 px hacía más alta la etiqueta del RUN.
- El resto de los casos (orden de tabulación, filtros, pegado, validaciones de formato, modales, guardado del pedido 1006, Borrar con Cancelar y Confirmar, tooltips y responsivo a 700, 375 y 320 px) dio el resultado esperado, sin errores en consola.

### Correcciones manuales

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| 1  |Salir de un campo vacío borraba el "Campo obligatorio". |js/pedidos.js |En conectarValidaciones(), el evento blur ahora no hace nada si el campo está vacío |El error marcado al enviar debe mantenerse hasta que el usuario escriba un valor válido; así los campos no completados siguen destacados |
| 2  |El primer clic en Enviar se perdía cuando aparecía un error por el blur | css/styles.css | Se agregó min-height: 22px a .form-pedido__campo > .login__error y se eliminó la regla :empty { display: none }| Reservar el alto del mensaje evita que los botones se muevan al aparecer un error, y el clic se registra al primer intento|
| 3  | Nombre y RUN desalineados por 2 px | css/styles.css| Se agregó line-height: 20px a .form-pedido__campo label |Iguala el alto de las etiquetas con el del ícono de ayuda de 20 px| 

### Validación

Las capturas de cada prueba se guardan en `docs/evidencias/` con el formato `P5-CPxx-nombre.png`. Se incluyen solo 5 capturas; una misma captura puede cubrir varios casos y el resto de los resultados se deja por escrito.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Validación | Positivo | 4 y 9 | Entrar como `user` y abrir Pedidos | Se ve el formulario de MK_06: título "Pedidos", "* Campos obligatorios", 5 campos con etiqueta con asterisco, ícono y ejemplo "Ej.:", y los botones Borrar (rojo) y Enviar (azul) abajo a la derecha | Se vio el formulario con título "Pedidos", "* Campos obligatorios", los 5 campos con asterisco, ícono y ejemplo "Ej.:", y Borrar (rojo) y Enviar (azul) a la derecha. Captura `P5-CP01-formulario-vacio.png` | Sí |
| CP02 | Validación | Negativo | 4 | Con el formulario vacío, presionar Enviar | Modal "Campos obligatorios" (MK_08); los 5 campos quedan con borde rojo y "Campo obligatorio."; al cerrar, el foco va a Nombre | Se abrió el modal "Campos obligatorios"; los 5 campos quedaron con borde rojo y "Campo obligatorio."; al cerrar el modal el foco quedó en Nombre. Captura `P5-CP02-modal-campos-obligatorios.png` | Sí |
| CP03 | Validación | Negativo | 4 | Completar solo Nombre y RUN válidos y presionar Enviar | Modal "Campos obligatorios" y solo Teléfono, Correo y Dirección quedan resaltados | Se abrió el modal y solo Teléfono, Correo y Dirección quedaron resaltados. Sin captura | Sí |
| CP04 | Validación | Límite | 4 | Escribir `12345678-K` en RUN y salir del campo | Error en línea: "RUN inválido. Formato esperado: 12.345.678-K", con borde rojo y aria-invalid | Apareció "RUN inválido. Formato esperado: 12.345.678-K" con borde rojo y aria-invalid="true". Captura `P5-CP04-errores-formato-tooltip.png` | Sí |
| CP05 | Validación | Límite | 4 | Escribir `12.345.678-k` en RUN | La k se convierte sola en K mayúscula y el valor queda válido | La k se convirtió en K; el valor quedó 12.345.678-K, válido y sin error. Sin captura | Sí |
| CP06 | Validación | Límite | 4 | Escribir `abc987` en Teléfono; luego `987654321` y salir del campo | Solo quedan los dígitos (`987`); con `987654321` aparece "Teléfono inválido. Formato esperado: +56987654321" (MK_26) | Con `abc987` quedó `987`; con `987654321` apareció "Teléfono inválido. Formato esperado: +56987654321". Captura `P5-CP04-errores-formato-tooltip.png` | Sí |
| CP07 | Validación | Límite | 4 | Escribir más de 12 dígitos en Teléfono | No deja escribir más allá del signo + y 12 dígitos | Con el signo + el campo se corta en + y 12 dígitos (13 caracteres). Sin el signo + admite hasta 13 dígitos y luego marca el error de formato al salir del campo. Sin captura | Sí |
| CP08 | Validación | Límite | 4 | Escribir `maria@correo` en Correo y salir del campo | Error: "Correo inválido. Formato esperado: nombre@apellido.cl" | Apareció "Correo inválido. Formato esperado: nombre@apellido.cl". Captura `P5-CP04-errores-formato-tooltip.png` | Sí |
| CP09 | Validación | Límite | 4 | Escribir `Ana123` en Nombre | Los dígitos no se escriben; queda `Ana` | Los dígitos no se escribieron; quedó `Ana`. Sin captura | Sí |
| CP10 | Validación | Límite | 4 | Pegar 300 caracteres en Nombre y en Dirección | Cada campo se corta en 255 caracteres | Nombre y Dirección quedaron cortados en 255 caracteres. Sin captura | Sí |
| CP11 | Validación | Positivo | 4 | Pasar el mouse y luego enfocar con Tab el (?) de RUN, Teléfono y Correo | Aparece el recuadro azul "Formato esperado: ..." con el ejemplo de cada campo, y desaparece al salir | Con el mouse y con Tab aparece el recuadro azul con el ejemplo de cada campo y desaparece al salir. Captura `P5-CP04-errores-formato-tooltip.png` (tooltip del RUN) | Sí |
| CP12 | Validación | Positivo | 4 | Corregir un campo que tenía error escribiendo un valor válido | El error, el borde rojo y aria-invalid desaparecen al escribir | Al escribir un valor válido desaparecieron el mensaje, el borde rojo y aria-invalid. Sin captura | Sí |
| CP13 | Validación | Positivo | 4 | Completar todos los campos con datos válidos y presionar Enviar (sin la tabla del P6) | Modal "Pedido enviado": "Pedido N° 1006 enviado con éxito." (MK_23) y `Datos.listarPedidos().length` es 6 | Modal "Pedido enviado" con "Pedido N° 1006 enviado con éxito."; `Datos.listarPedidos().length` devolvió 6. Captura `P5-CP13-pedido-enviado.png` | Sí |
| CP14 | Validación | Positivo | 4 | Presionar Aceptar en el modal de éxito | El formulario queda vacío, sin errores, y el foco vuelve a Nombre | El formulario quedó vacío, sin errores, y el foco volvió a Nombre. Sin captura | Sí |
| CP15 | Validación | Positivo | 4 | Con datos escritos, presionar Borrar, luego Cancelar y de nuevo Borrar y Confirmar | Modal "Vaciar formulario" (MK_09); Cancelar no borra nada; Confirmar vacía todo y quita los errores | Modal "Vaciar formulario" con "¿Desea vaciar los campos?"; Cancelar conservó los datos; Confirmar vació los campos, quitó los errores y dejó el foco en Nombre. Sin captura | Sí |
| CP16 | Validación | Límite | 4 | Navegar con teclado: Tab por todos los campos, abrir un modal, usar Tab y Escape | Orden lógico Nombre, RUN, (?), Teléfono, (?), Correo, (?), Dirección, Borrar, Enviar; dentro del modal Tab no sale y Escape lo cierra | El orden fue Nombre, RUN, (?), Teléfono, (?), Correo, (?), Dirección, Borrar, Enviar; dentro del modal Tab no salió y Escape lo cerró. Sin captura | Sí |
| CP17 | Validación | Límite | 4 | Probar el formulario a 375 y 320 px de ancho | Una sola columna, sin scroll horizontal, botones visibles | A 375 y 320 px los campos pasan a una columna, sin scroll horizontal y con los botones visibles. Captura `P5-CP17-responsivo-375.png` (375 px) | Sí |
| CP18 | Validación | Negativo | 10 | Iniciar sesión como `admin` y abrir `views/pedidos.html` por URL | Modal "Acceso restringido" en el dashboard (regresión de P3-b) | Con `admin`, al abrir `pedidos.html` por URL se mostró el modal "Acceso restringido" en el dashboard. Sin captura | Sí |
| CP19 | Verificación | Positivo | 1, 2 y 10 | `git diff --ignore-space-at-eol js/layout.js js/auth.js js/auth-guard.js js/data.js js/validaciones.js js/modal.js` | Sin cambios en los 6 archivos | El diff salió vacío en los 6 archivos. Sin captura | Sí |
| CP20 | Verificación | Positivo | 4 | Búsqueda de `<style`, `onclick`, `style="`, `fetch(` e `innerHTML` en los archivos y consola abierta en Pedidos | 0 resultados y consola sin errores | 0 resultados en la búsqueda y consola sin errores en Pedidos. Sin captura | Sí |

---

## P6 - Vista Pedidos: Detalle Pedido con buscador, cálculos en CLP, filas y total (RIU 4)

- **Fecha:** 28-11-2026
- **Herramienta:** Copilot + Claude + correciones manuales
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 3 / RIU 4 (y la regla de cantidad cero del RIU 6)
- **Origen:** prompt nuevo. Continúa el P5 en la misma vista: llena el contenedor `#detalle-pedido`. Se alinea con los mockups MK_06, MK_07, MK_28, MK_35, MK_36 y MK_36b. Interpreta MK_35 así: una fila con cantidad 0 queda en gris, no suma y su producto no se ofrece en las otras filas (el "0 resultados" del mockup se debe a su catálogo corto). Se sigue el RIU en el scroll (desde la fila 11), aunque MK_28 muestra un visor de 5 filas.
- **Archivos afectados:** `js/pedido-detalle.js` (nuevo), `views/pedidos.html` (solo la etiqueta `<script>`), `css/styles.css` (solo reglas nuevas) y `assets/img/` (flecha-abajo.svg y flecha-arriba.svg, nuevos). No se modifican `js/layout.js`, `js/auth.js`, `js/auth-guard.js` ni los módulos del P4; `js/pedidos.js` lleva un ajuste mínimo en enfocarPrimerCampoConErorr, que se registra.

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), especializado en tablas editables, selectores desplegables con buscador accesibles (patrón combobox/listbox de WAI-ARIA), cálculos con moneda (peso chileno) y código simple y comentado para estudiantes principiantes.

E – ENFOQUE
Continuamos el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Estamos en el Hito 3, perfil user. Este prompt (P6) programa la tabla Detalle Pedido dentro de la vista Pedidos: buscador de productos desde 3 letras, cálculos en pesos chilenos, total y las reglas de agregar y eliminar fila. El formulario del cliente y los botones Borrar y Enviar ya existen (P5). Estado actual del proyecto (NO se reescribe):
- Plantilla base: js/layout.js genera una sola vez el HEAD y el FOOT, arma los menús según el perfil de la sesión y marca la vista actual con aria-current="page". También crea el botón Cerrar sesión (id="btn-logout"). NO se modifica.
- Login y sesión: index.html y js/auth.js. Contrato de sesión: sessionStorage["sesion"] = {"usuario": "...", "nombre": "...", "perfil": "admin" | "user"}. Usuarios de prueba: admin / admin1234 y user / user1234 (el user se llama "User Mercado Sur"). NO se modifica.
- Control de acceso: js/auth-guard.js (en el <head> de las 6 vistas, sin defer) oculta la página hasta confirmar el acceso, redirige si no hay sesión y bloquea con el modal "Acceso restringido" a un perfil que abre la vista del otro (el perfil user solo puede usar dashboard, pedidos y pedidos-ingresados). NO se modifica.
- Cada vista de views/ tiene <body data-raiz="../" data-vista="..."> (dashboard, pedidos, pedidos-ingresados, productos, producto-form o procesamiento) y contiene <header id="app-header">, <main id="contenido" class="contenido-principal"> y <footer id="app-footer">. Los scripts van al final del <body>: primero layout.js y luego auth.js, y después los propios de la vista.
- css/styles.css ya define los tokens (--azul-marca #0057B8, --blanco, --campo #CCD8E8, --texto-principal #1F1F1F, --texto-secundario #595959, --rojo #DB0B00, --gris-deshabilitado #9E9E9E, --tam-titulo 20px, --tam-texto 14px, fuente Geist local) y estas clases: .contenido-principal, .login__campo (etiqueta + campo), .login__entrada (campo con ícono a la izquierda y borde azul al enfocar), .login__error, .login__nota ("* Campos obligatorios"), .modal-capa, .modal, .modal__icono, .modal__titulo, .modal__mensaje, .modal__acciones, .panel-encabezado y .panel-bienvenida. No existe una clase para ocultar texto solo visualmente.
- Íconos existentes en assets/img/: alerta.svg, usuario.svg, llave.svg, ojo.svg, ojo-oculto.svg, logo.svg, facebook.svg, instagram.svg, linkedin.svg, tarjeta-id.svg, telefono.svg, correo.svg, ubicacion.svg, ayuda.svg y exito.svg.
- views/pedidos.html (P5) ya contiene <form id="form-pedido"> con los 5 campos, <section aria-labelledby="titulo-detalle"> con <h2 id="titulo-detalle">Detalle Pedido</h2> y un <div id="detalle-pedido"></div> VACÍO (aquí va todo lo de este prompt), y luego <div class="pedido-acciones"> con los botones Borrar y Enviar. Al final del <body> están layout.js, auth.js, data.js, validaciones.js, modal.js y pedidos.js.
- js/pedidos.js (P5) ya valida el formulario, guarda el pedido y vacía el formulario; llama a window.PedidoDetalle (obtener, validar, limpiar) solo si existe. Este prompt crea ese objeto. Dentro del formulario, pulsar Enter en un campo de texto envía el formulario (comportamiento normal del P5).

Módulos compartidos que entregó el P4 (ya existen; NO se reescriben ni se modifican):
- js/data.js expone window.Datos. Es el ÚNICO archivo que usa localStorage (claves "ms_productos" y "ms_pedidos", en JSON):
  Datos.listarProductos() devuelve una copia del arreglo de productos {numero, nombre, cantidad, valor, estado} (estado: "Habilitado" o "Deshabilitado").
  Datos.listarProductosPedibles() devuelve solo los productos con estado "Habilitado" y cantidad mayor que 0, en el orden del catálogo.
  Datos.listarPedidos() devuelve una copia del arreglo de pedidos, ordenado por numero ascendente.
  Datos.obtenerPedido(numero) devuelve el pedido o null.
  Datos.guardarPedido(pedido) si pedido.numero es null crea el pedido con el siguiente número (mínimo 1001); si el número ya existe, lo actualiza; devuelve el pedido guardado.
  Datos.eliminarPedido(numero) devuelve true o false.
  Datos.calcularTotal(detalle) devuelve la suma de valorVenta.
  Datos.restablecer() vuelve a cargar los datos de prueba.
  Un pedido es {numero, nombre, run, telefono, correo, direccion, detalle: [{cantidad, productoNumero, producto, valorUnitario, valorVenta}], total}.
- js/validaciones.js expone window.Validaciones. nombre(t), run(t), telefono(t), correo(t), direccion(t) y cantidad(v) devuelven {valido: boolean, mensaje: string} (mensaje vacío si es válido). Validaciones.cantidad devuelve "Campo obligatorio." si está vacía y "Ingrese un número entre 1 y 100." si no es un entero de 1 a 100 (el 0 le parece inválido). formatearCLP(n) devuelve texto como "$1.200". normalizar(t) devuelve el texto en minúsculas y sin tildes. contiene(textoCompleto, busqueda) devuelve true si el texto contiene la búsqueda de forma consecutiva, sin distinguir mayúsculas ni tildes.
- js/modal.js expone window.Modal.mostrar({tipo, titulo, mensaje, textoAceptar, textoCancelar, alAceptar, alCancelar, alCerrar}). tipo es "error", "exito", "aviso" o "confirmar". Solo hay un modal abierto a la vez. Escape equivale a Aceptar en los modales de un botón y a Cancelar en "confirmar". Modal.estaAbierto() devuelve true o false.
- css/styles.css: tokens --gris-calculado (#E5E5E5) y --borde-tabla (#D9D9D9); botones .boton con las variantes .boton--azul, .boton--rojo y .boton--borde (todos con estado :disabled); y los modificadores .modal--exito y .modal--aviso.

Contrato que debe cumplir este prompt (lo usan P5 y P8): window.PedidoDetalle con
- obtener(): arreglo de las filas completas y activas, cada una {cantidad, productoNumero, producto, valorUnitario, valorVenta}.
- validar(): devuelve {valido, sinProductos, filasIncompletas}; resalta las filas con error.
- limpiar(): deja la tabla con 5 filas en blanco y el Total en $0.
- cargar(detalle): carga las filas de un pedido y completa con filas en blanco hasta tener al menos 5 y siempre al menos 1 fila en blanco.
- total(): suma de valorVenta de las filas completas y activas.
- enfocarError(): método adicional que usa un ajuste mínimo de P5. Pone el foco en el campo Cantidad de la primera fila con error; si ninguna fila tiene error (solo faltan productos), en el Cantidad de la primera fila en blanco (o de la primera fila). Devuelve true si movió el foco.

Requerimientos que se implementan (texto del documento de requerimientos):
- RIU 4, Detalle pedido: tabla con al menos cinco filas y cuatro columnas (Cantidad, Producto, Valor unitario, Valor venta). Dos columnas completables y dos deshabilitadas. Incluye dos botones en la parte superior izquierda de la tabla (agregar fila y eliminar fila). Cantidad: campo numérico, valor máximo no debe superar 100. Producto: selector desplegable con buscador; al ingresar 3 letras ya debe arrojar resultados, y las coincidencias deben ser palabras que contengan estas 3 letras de manera consecutiva (ejemplo: "tal" → "tallarines", "tallo de apio", etc.). Total: campo numérico deshabilitado.
- RIU 4, acciones: al ingresar cantidad y producto, los campos valor unitario y valor venta deben mostrarse y calcularse automáticamente con valores monetarios (peso chileno); Valor Venta = Cantidad × Valor Unitario. Si un producto tiene cantidad igual a cero queda deshabilitado automáticamente y no debe cargarse en el selector. Reglas de los botones: los productos ya ingresados no pueden eliminarse al eliminar filas; como mínimo debe haber una fila en blanco cuando se hace clic en eliminar fila; si se llega a más de 10 productos, la tabla se ajusta y se carga un scroll para desplazarse arriba o abajo. El campo Total calcula la suma de Valor Venta de todos los productos ingresados.

Mockups de referencia:
- MK_06: tabla vacía con 5 filas. Botones "Agregar fila" y "Eliminar fila" (azules, pegados) arriba a la izquierda de la tabla. Encabezado azul con "Cantidad *" y debajo "Máx. 100", "Producto *", "Valor Unitario" y "Valor Venta" (estas dos alineadas a la derecha). Las celdas de Valor Unitario y Valor Venta tienen fondo gris claro. Debajo de la tabla, a la derecha, la etiqueta "Total" y un campo gris claro con el valor (texto azul, alineado a la derecha).
- MK_07: filas completas (por ejemplo 2 · Tallarines 400g · $1.200 · $2.400 y 3 · Arroz Grado 1 1kg · $1.500 · $4.500), con una flecha hacia abajo a la derecha del producto. El selector abierto en una fila vacía muestra una caja con borde azul que cubre la celda y las filas de abajo: arriba el campo de búsqueda con el texto escrito (por ejemplo "tal") y una flecha hacia arriba, debajo la lista de resultados (la primera opción resaltada en celeste #CCD8E8) y al final un texto gris "1 resultado".
- MK_35: el mismo selector muestra solo el texto "0 resultados" (en el mockup el catálogo es más corto que el de las pruebas). Una fila con Cantidad 0 aparece completa en gris (cantidad, producto y valores en gris claro, Valor Venta "$0" y la flecha apagada) y no suma al Total.
- MK_28: tabla con más de 10 productos y una barra de scroll vertical azul a la derecha; el encabezado se mantiene visible. (El mockup muestra un visor más bajo que 10 filas; se sigue el RIU: scroll desde la fila 11.)
- MK_36: modal informativo "No se puede eliminar la fila" y "Las filas con un producto cargado no se pueden eliminar. Solo se pueden eliminar filas en blanco."; las filas con producto aparecen resaltadas con borde rojo detrás del modal.
- MK_36b: modal informativo "Debe quedar al menos una fila en blanco" y "No es posible eliminar más filas. La tabla debe mantener como mínimo una fila en blanco disponible." (la tabla del mockup tiene 3 filas: la tabla puede quedar con menos de 5 filas).

Restricciones técnicas:
- HTML5, CSS3 y JavaScript puro (ES6+). Prohibido usar frameworks, librerías o CDN. Sin módulos ES (type="module"): el proyecto se abre con doble clic o con Live Server y los archivos comparten objetos globales (window.Datos, window.Validaciones, window.Modal).
- Prohibido CSS o JS embebido: nada de <style>, <script> con código dentro del HTML, atributos onclick ni style="". Para cambiar estilos desde JS usa clases CSS. ÚNICA excepción: las coordenadas de la caja desplegable del selector (top, left y width), que JS asigna con elemento.style porque dependen de la posición de la celda y no se pueden expresar con clases; indícalo en un comentario.
- Prohibido usar fetch().
- Prohibido usar innerHTML: crea los elementos con createElement y textContent.
- Rutas relativas: en views/ llevan ../ y se leen de data-raiz.
- Tokens de diseño existentes; no agregues colores fuera de los tokens (salvo los que el prompt indique expresamente).
- Comentarios en español y código simple, con funciones pequeñas y nombres claros.

C – CLARIDAD EN LA TAREA
Programa la tabla Detalle Pedido. No modifiques js/layout.js, js/auth.js, js/auth-guard.js ni los módulos compartidos del P4. Del P5 solo se permite el ajuste mínimo de la condición 11 en js/pedidos.js, que indicarás aparte; no lo reescribas. No programes el formulario del cliente (P5), la vista Pedidos Ingresados (P7) ni la edición (P8). Usa window.Datos, window.Validaciones y window.Modal. Cumple estas condiciones verificables:

1. Archivo nuevo js/pedido-detalle.js. Función autoejecutable con "use strict" que solo actúa si data-vista es "pedidos". Construye con createElement dentro de #detalle-pedido (que queda con position: relative), en este orden: (a) una barra con los botones "Agregar fila" y "Eliminar fila" (type="button", clase .boton .boton--azul, pegados arriba a la izquierda); (b) un contenedor con scroll que envuelve la tabla; (c) una línea inferior con el mensaje de error de la tabla a la izquierda (condición 5) y, a la derecha, la etiqueta "Total" y el campo de total; (d) la caja desplegable del selector, como hija directa de #detalle-pedido y FUERA del contenedor con scroll (condición 3). Expón window.PedidoDetalle con los 5 métodos del contrato y enfocarError(). En views/pedidos.html agrega la etiqueta <script src="../js/pedido-detalle.js"></script> antes de pedidos.js (entrega el archivo completo).

2. Tabla (<table>, con <caption> oculto visualmente con una clase nueva .detalle-solo-lectores que diga "Detalle del pedido", <thead> y <tbody>):
- Encabezado con 4 columnas: "Cantidad *" con "Máx. 100" debajo, "Producto *", "Valor Unitario" y "Valor Venta" (estas dos con el texto alineado a la derecha). Fondo azul #0057B8 y texto blanco. Alto fijo del encabezado: 56 px.
- Al cargar la vista y con limpiar(): 5 filas en blanco. Cada fila mide siempre 44 px (borde incluido, box-sizing: border-box) y su alto nunca cambia, tenga o no error.
- La tabla tiene min-width de 560 px para que en pantallas angostas se desplace dentro de su contenedor.
- Columna Cantidad: <input type="text" inputmode="numeric" maxlength="3"> con aria-label "Cantidad, fila N", texto alineado a la derecha. Solo deja escribir dígitos, también al pegar (filtra en el evento input).
- Columna Producto: el selector con buscador (condición 3).
- Columnas Valor Unitario y Valor Venta: celdas NO editables (no son campos de entrada), con fondo --gris-calculado, texto azul y alineado a la derecha, en formato Validaciones.formatearCLP. Usa los tokens existentes y los dos nuevos del P4 (--gris-calculado y --borde-tabla para las líneas).
- Campo Total: un <output> o <input disabled> con la etiqueta "Total", fondo --gris-calculado, texto azul alineado a la derecha, siempre con formato CLP (por ejemplo "$6.900"); empieza en "$0".

3. Selector de producto con buscador (patrón combobox):
- Cada celda de producto contiene un <button type="button"> (clase .selector-producto__boton, aria-haspopup="listbox", aria-expanded, aria-label "Producto, fila N") que ocupa toda la celda y muestra el producto elegido (o vacío) con una flecha hacia abajo a la derecha (ícono nuevo assets/img/flecha-abajo.svg y flecha-arriba.svg, 16 × 16, azul). Es el elemento que recibe el foco con Tab. Al hacer clic, o pulsar Enter, Espacio o la flecha hacia abajo sobre él, se abre la caja.
- La caja es hija directa de #detalle-pedido (fuera del contenedor con scroll, para que el scroll de la tabla no la corte, tampoco en 375 px). Antes de abrirla, la celda se lleva a la vista dentro del scroll (scrollIntoView con block "nearest"); luego JS calcula con getBoundingClientRect la posición de la celda respecto a #detalle-pedido y le asigna top, left y width (ancho de la celda, mínimo 220 px, sin salirse de #detalle-pedido). Se coloca cubriendo la celda, como en MK_07. No mueve ninguna fila. Se cierra si el contenedor de la tabla hace scroll o si cambia el tamaño de la ventana.
- La caja tiene borde azul de 2 px y contiene: arriba un <input type="text" role="combobox" aria-expanded="true" aria-controls="[id de la lista]" aria-autocomplete="list" aria-label="Buscar producto, fila N"> para buscar y una flecha hacia arriba; debajo una lista <ul role="listbox"> con <li role="option"> y al final un texto gris con el número de resultados. Los ids de la lista y de las opciones son únicos.
- Los resultados aparecen solo cuando el texto de búsqueda tiene 3 o más letras (después de quitar espacios). Con menos de 3 letras la lista queda vacía y el texto gris dice "Escriba al menos 3 letras".
- Una opción coincide si Validaciones.contiene(nombreDelProducto, texto) es true: el texto debe aparecer de forma consecutiva en cualquier parte del nombre, no solo al inicio, sin distinguir mayúsculas ni tildes. Ejemplo con los datos de prueba: "tal" devuelve exactamente "Tallarines 400g", "Agua Cristal 2L" y "Tallo de Apio" (en ese orden, el del catálogo). "Aceite Vegetal 900ml" también contiene "tal", pero NO debe aparecer porque está deshabilitado.
- El texto del pie dice "N resultados" ("1 resultado" en singular y "0 resultados" cuando no hay coincidencias).
- Las opciones salen SOLO de Datos.listarProductosPedibles() (productos habilitados con cantidad mayor que 0) menos los productos que estén en una fila con cantidad 0 en la misma tabla (condición 6). Se permite repetir un mismo producto en filas distintas (el RIU no lo prohíbe).
- Teclado: Flecha abajo y arriba mueven la opción resaltada (aria-activedescendant); Enter elige la opción resaltada y debe llamar a preventDefault para que NO envíe el formulario; Escape cierra sin elegir y devuelve el foco al botón de la celda; Tab cierra la caja, cancela el Tab (preventDefault) y devuelve el foco al botón de la celda. Con el mouse, clic en una opción la elige. La primera opción queda resaltada (fondo --campo).
- Al elegir un producto se cierra la caja, la celda muestra su nombre y el foco vuelve al botón de la celda. Solo puede haber una caja abierta a la vez, y se cierra al hacer clic fuera de ella.

4. Cálculos en pesos chilenos:
- Al elegir un producto, la celda Valor Unitario muestra el valor del producto con formato CLP. Cuando además la cantidad es válida (Validaciones.cantidad), la celda Valor Venta muestra cantidad × valor unitario. Si falta alguno de los dos, la celda Valor Venta queda vacía.
- Cualquier cambio de cantidad o de producto recalcula la fila y el Total al instante. Si se borra el producto, las dos celdas calculadas quedan vacías.
- Total = suma de Valor Venta de todas las filas completas y activas.

5. Cantidad máxima y errores de fila (el alto de las filas y de la línea inferior nunca cambia):
- Una fila con error se marca con borde rojo en sus celdas Cantidad y Producto, aria-invalid="true" en el campo Cantidad y aria-describedby apuntando al mensaje de error de la tabla. El texto del error NO va dentro de la celda (la fila mide 44 px y la columna es angosta): va en un único <p id="detalle-error" aria-live="polite"> ubicado bajo la tabla, a la izquierda, en la misma línea del Total, con un alto mínimo reservado igual al del Total para que no mueva nada al aparecer o desaparecer. Muestra solo el error de la primera fila con error, con el formato "Fila N: mensaje". Los errores llevan texto, no solo color.
- Cantidad con más de 100 o con un valor no válido (que no sea cero): se marca al escribir, con el mensaje de Validaciones.cantidad ("Ingrese un número entre 1 y 100."). Una cantidad de 100 es válida y de 101 no. Mientras esté inválida, Valor Venta queda vacío y la fila no suma al Total.
- Fila con producto y cantidad vacía, o con cantidad y sin producto: se marcan solo cuando se pulsa Enviar (validar()), con "Campo obligatorio." (mensaje de Validaciones.cantidad) y "Seleccione un producto." respectivamente.
- Un error nunca se quita por salir de un campo vacío (no valides ni limpies en blur). Solo se quita cuando la fila queda completa y válida, en blanco, o con cantidad 0, o con limpiar().

6. Cantidad cero (RIU 4 y MK_35):
- Cantidad 0 es un texto formado solo por ceros ("0", "00", "000"). Se detecta ANTES de llamar a Validaciones.cantidad (que lo da por inválido). Una fila con cantidad 0, tenga o no producto, está deshabilitada y NO es un error: no se marca en rojo, no entra en filasIncompletas, no suma al Total y no sale en obtener(). Cuenta como fila con datos (no en blanco) para "Eliminar fila".
- La fila deshabilitada se ve en gris como en MK_35 (texto en gris claro, flecha apagada), el botón del selector queda disabled (no se puede abrir) y la celda Valor Venta muestra "$0" en gris. Si no tiene producto, Valor Unitario queda vacío.
- El campo Cantidad de esa fila sigue editable para que el usuario pueda corregirlo: al escribir un valor de 1 a 100 la fila se reactiva y vuelve a calcular.
- Mientras una fila tenga cantidad 0 y un producto elegido, ese producto no aparece como opción en el selector de las demás filas. Ejemplo: con Tallarines en una fila con cantidad 0, buscar "tal" en otra fila muestra solo "Agua Cristal 2L" y "Tallo de Apio" ("2 resultados").

7. Botón "Agregar fila": agrega una fila en blanco al final de la tabla, pasa el foco al campo Cantidad de esa fila y la lleva a la vista dentro del scroll (el encabezado fijo no debe taparla: usa scroll-padding-top igual al alto del encabezado en el contenedor).

8. Botón "Eliminar fila" (una fila en blanco es la que no tiene ni cantidad ni producto; una fila con cantidad 0 NO es en blanco):
- Si hay 2 o más filas en blanco: elimina la última fila en blanco de la tabla y el foco se queda en el botón.
- Si hay exactamente 1 fila en blanco: no elimina nada y muestra Modal.mostrar({tipo: "aviso", titulo: "Debe quedar al menos una fila en blanco", mensaje: "No es posible eliminar más filas. La tabla debe mantener como mínimo una fila en blanco disponible.", alCerrar: [devuelve el foco al botón]}).
- Si no hay ninguna fila en blanco (todas tienen producto o cantidad): no elimina nada y muestra Modal.mostrar({tipo: "aviso", titulo: "No se puede eliminar la fila", mensaje: "Las filas con un producto cargado no se pueden eliminar. Solo se pueden eliminar filas en blanco."}) y mientras el modal está abierto las filas con datos se resaltan con borde rojo (clase CSS, que se quita en alCerrar).
- Una fila con datos nunca se elimina con este botón. Al cerrar cualquiera de los dos modales el foco vuelve al botón "Eliminar fila": llama a focus() sobre el botón dentro de alCerrar, sin depender de que el navegador lo haya enfocado al hacer clic. La tabla puede quedar con menos de 5 filas (como en MK_36b).

9. Scroll con más de 10 filas: el contenedor de la tabla tiene una altura máxima de 10 filas más el encabezado (10 × 44 px + 56 px) y overflow-y: auto; con 11 o más filas aparece el scroll vertical dentro de la tabla (la página no crece), y el encabezado queda fijo arriba (position: sticky). Con 10 filas o menos no hay scroll (ni siquiera de 1 px por los bordes). En pantallas angostas la tabla se desplaza horizontalmente solo dentro de su contenedor (la página nunca tiene scroll horizontal).

10. Métodos de window.PedidoDetalle:
- obtener(): devuelve solo las filas con producto elegido y cantidad válida de 1 a 100 (las de cantidad 0 o en blanco no salen). Cada una con cantidad (número), productoNumero, producto (nombre), valorUnitario y valorVenta (números).
- validar(): devuelve {valido, sinProductos, filasIncompletas}. sinProductos es true si obtener() está vacío. filasIncompletas cuenta las filas que tienen solo uno de los dos datos (cantidad o producto) o cantidad inválida (no cuentan las filas con cantidad 0); esas filas se resaltan con borde rojo, aria-invalid y el mensaje de la condición 5. valido es true solo si hay al menos un producto y ninguna fila incompleta. Una fila en blanco o con cantidad 0 no es error.
- limpiar(): deja 5 filas en blanco, sin errores, y el Total en $0.
- cargar(detalle): vacía la tabla, carga una fila por cada línea del detalle (cantidad, producto y los valores guardados en la línea; valorUnitario y valorVenta se muestran con los valores de la línea, no con los actuales del catálogo) y agrega filas en blanco hasta tener al menos 5 filas y al menos 1 en blanco. Si el producto de una línea ya no está disponible en el selector, igual se muestra con su nombre.
- total(): el Total actual como número.
- enfocarError(): como se describe en el contrato.

11. Integración con el formulario del P5 (no reescribas pedidos.js): al pulsar Enviar, window.PedidoDetalle.validar() decide si se muestra el modal "Campos obligatorios"; al guardar, el pedido lleva detalle = obtener() y total = Datos.calcularTotal(detalle); y Borrar con confirmación llama a limpiar(). Ajuste mínimo permitido en js/pedidos.js, que entregarás aparte y registrarás: en la función enfocarPrimerCampoConError, si ningún campo del cliente tiene error, llamar a window.PedidoDetalle.enfocarError() (si existe) antes de caer al id alternativo "nombre". Así, cuando solo falla la tabla, al cerrar el modal el foco va a la fila con error y no a Nombre.

12. css/styles.css: agrega solo las reglas nuevas (clases que empiecen con .detalle-, .selector-producto y .tabla-detalle). Reutiliza .boton, .boton--azul, los tokens y el estilo de foco existente. Las celdas de cantidad y producto con fondo blanco y texto azul; el borde de las celdas con --borde-tabla; el foco de las celdas e inputs con el mismo anillo del resto del proyecto (outline de 3px azul).

13. Accesibilidad y responsivo:
- Contraste mínimo WCAG AA (texto azul sobre --gris-calculado incluido). Cada campo y cada selector tiene un nombre accesible con el número de fila. Los errores llevan texto, no solo color.
- Sin scroll horizontal de la página en anchos de 375 y 320 px.

14. Verificación (no programes nada nuevo): confirma en la checklist que el formulario del P5 (validaciones, modal "Campos obligatorios", Borrar y Enviar) sigue funcionando igual.

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:
1. Cómo guardas el estado de cada fila (cantidad, producto elegido, estado de error y fila deshabilitada) y cómo recalculas una fila, el mensaje de error y el Total sin repetir código.
2. Cómo filtras las opciones del selector (productos pedibles, búsqueda desde 3 letras y exclusión de productos en filas con cantidad 0).
3. Cómo implementas el teclado del selector, dónde ubicas la caja abierta y cómo calculas su posición para que no quede cortada por el scroll de la tabla.
4. Cómo decides qué hace "Eliminar fila" en cada uno de los tres casos.
Después de esta explicación, entrega el código.

E – ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, encabezado por su ruta exacta:
- js/pedido-detalle.js (completo).
- views/pedidos.html (completo, con la etiqueta <script> nueva).
- js/pedidos.js (solo la función enfocarPrimerCampoConError modificada, indicando cuál reemplaza).
- css/styles.css (solo las reglas nuevas, indicando que se agregan al final).
- assets/img/flecha-abajo.svg y assets/img/flecha-arriba.svg (completos).
Comentarios claros en español dentro del código. Al final agrega:
(a) Una lista breve de supuestos técnicos (por ejemplo, qué pasa con una fila cuyo producto ya no está disponible al cargar un pedido, que se permite repetir producto en filas distintas y que las coordenadas de la caja se asignan con elemento.style).
(b) Una checklist que verifique una por una las 14 condiciones de la sección C.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos, textos ni reglas que no estén justificados por los requerimientos, los mockups o este prompt.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

### Resultado generado
Copilot generó la tabla Detalle Pedido y la dejó conectada al formulario del P5. Archivos entregados:
- js/pedido-detalle.js (685 líneas, nuevo): construye en #detalle-pedido los botones Agregar fila y Eliminar fila, la tabla con scroll, el mensaje de error y el Total. Incluye el selector de producto con buscador (botón de la celda y caja con combobox y listbox), el cálculo en pesos chilenos, la regla de cantidad cero, los dos modales de Eliminar fila y la API window.PedidoDetalle = {obtener, validar, limpiar, cargar, total, enfocarError}. La caja del selector es hija de #detalle-pedido, fuera del contenedor con scroll, y sus coordenadas top, left y width se asignan con element.style (la excepción permitida en el prompt).
- views/pedidos.html: se agregó solo la etiqueta <script src="../js/pedido-detalle.js"></script> antes de pedidos.js.
- js/pedidos.js: ajuste mínimo en enfocarPrimerCampoConError (8 líneas): si ningún campo del cliente tiene error, llama a PedidoDetalle.enfocarError(). Así, cuando solo falla la tabla, el foco va a la fila con error y no a Nombre.
- css/styles.css: reglas nuevas al final (310 líneas) con las clases .detalle-*, .selector-producto* y .tabla-detalle*.
- assets/img/: flecha-abajo.svg y flecha-arriba.svg.
No se modificaron js/layout.js, js/auth.js, js/auth-guard.js, js/app.js ni los módulos del P4 (data.js, validaciones.js, modal.js). Copilot reportó que git diff --check pasó y que probó en el navegador la búsqueda, el teclado, los importes, los límites 100 y 101, la cantidad cero, la eliminación de filas y el flujo del P5.

### Problemas detectados al probarlo
- Valor Unitario salía en "$0" al elegir un producto antes de escribir la cantidad (por ejemplo, Tallarines 400g mostraba $0 en vez de $1.200). El valor solo se corregía al escribir una cantidad válida. Lo mismo pasaba con una cantidad de 101. No se cumplía la condición 4 del prompt ("al elegir un producto, Valor Unitario muestra el valor del producto").
- Mensaje de error desactualizado: en una fila sin producto, al escribir 101 y luego corregir a 50, el mensaje "Ingrese un número entre 1 y 100." seguía visible aunque 50 es válido, porque el error solo se quitaba si la fila tenía producto.
- El resto de los casos (búsqueda desde 3 letras y su orden, cálculos, cantidad cero, Agregar y Eliminar fila con sus modales y el foco, scroll desde la fila 11, teclado del selector, errores que no desplazan filas ni botones ni se borran al salir de campos vacíos, envío con el pedido 1006, Borrar, cargar(), responsivo a 375 y 320 px y la regresión de "Acceso restringido") dio el resultado esperado, sin errores en consola.
- Limitaciones que no se corrigieron: (1) al abrir el selector en una fila baja la caja puede salir por debajo de la ventana y hay que hacer scroll de la página; (2) la caja se cierra con el evento resize, y en un celular real el teclado virtual podría dispararlo (no se pudo probar en un celular); (3) pulsar Enter en Cantidad envía el formulario, igual que en el resto de los campos del P5.

### Correcciones manuales

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| 1 | Valor Unitario salía en "$0" al elegir un producto sin cantidad válida | js/pedido-detalle.js | En actualizarFila(), antes de pintar las celdas, se agregó: si la fila tiene producto y no viene de un pedido guardado, valorUnitario = Number(fila.producto.valor) | El valor unitario depende solo del producto; el RIU 4 pide que se muestre al elegirlo, aunque la cantidad aún no sea válida |
| 2 | El mensaje "Ingrese un número entre 1 y 100." quedaba visible aunque la cantidad ya fuera válida | js/pedido-detalle.js | En actualizarFila(), la rama "fila.error && cantidad válida" ya no exige producto: ahora deja fila.error en null si hay producto y en "Seleccione un producto." si falta | Un error de cantidad no debe seguir mostrándose cuando la cantidad ya es válida; la fila sigue marcada solo si le falta el producto |

### Validación

Las capturas de cada prueba se guardan en `docs/evidencias/` con el formato `P6-CPxx-nombre.png`. Se incluyen solo 5 capturas; una misma captura puede cubrir varios casos y el resto de los resultados se deja por escrito.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Validación | Positivo | 4 | Entrar como `user` y abrir Pedidos | Debajo de "Detalle Pedido" hay Agregar fila y Eliminar fila arriba a la izquierda, una tabla con 5 filas en blanco y las columnas Cantidad * (Máx. 100), Producto *, Valor Unitario y Valor Venta, y el campo Total en $0 (MK_06) | Se vieron los dos botones azules pegados arriba a la izquierda, la tabla con 5 filas en blanco (44 px cada una, encabezado de 56 px), las 4 columnas con "Máx. 100" bajo Cantidad y el Total en $0. Sin captura | Sí |
| CP02 | Validación | Positivo | 4 | Intentar escribir o enfocar para escribir en Valor Unitario, Valor Venta y Total | Las tres son celdas/campos no editables con fondo gris claro y texto azul | Valor Unitario y Valor Venta son celdas de texto (no hay ningún input en ellas) y el Total es un `<output>`; las tres tienen fondo gris claro y texto azul, y no reciben foco. Sin captura | Sí |
| CP03 | Validación | Límite | 4 | Abrir el selector de una fila y escribir `ta` | No muestra opciones y el pie dice "Escriba al menos 3 letras" | La lista quedó vacía y el pie dijo "Escriba al menos 3 letras". Sin captura | Sí |
| CP04 | Validación | Positivo | 4 | Escribir `tal` en el buscador | Aparecen "Tallarines 400g", "Agua Cristal 2L" y "Tallo de Apio" (en ese orden; coincide en medio de la palabra) y el pie dice "3 resultados"; "Aceite Vegetal 900ml" no aparece (MK_07) | Aparecieron las 3 opciones en ese orden con la primera resaltada en celeste y el pie "3 resultados"; el Aceite Vegetal no apareció. Captura `P6-CP04-selector-tal.png` | Sí |
| CP05 | Validación | Límite | 4 | Escribir `AZU` y luego `xyz` | `AZU` encuentra "Azúcar 1kg" (sin distinguir mayúsculas ni tildes, "1 resultado"); `xyz` muestra "0 resultados" | `AZU` mostró "Azúcar 1kg" y "1 resultado"; `xyz` mostró "0 resultados". Sin captura | Sí |
| CP06 | Validación | Límite | 4 y 6 | Escribir `ace` en el buscador | "0 resultados": el Aceite Vegetal (cantidad 0, Deshabilitado) nunca se ofrece | Mostró "0 resultados". Sin captura | Sí |
| CP07 | Validación | Positivo | 4 | Cantidad 2 y producto Tallarines 400g | Valor Unitario $1.200 y Valor Venta $2.400 | Al elegir el producto apareció $1.200 en Valor Unitario; con cantidad 2, Valor Venta quedó en $2.400 (esto se corrigió con la corrección manual N° 1). Sin captura | Sí |
| CP08 | Validación | Positivo | 4 | Cambiar la cantidad de esa fila a 3 | Valor Venta pasa a $3.600 y el Total se actualiza al instante | Valor Venta pasó a $3.600 y el Total a $3.600 al escribir. Sin captura | Sí |
| CP09 | Validación | Positivo | 4 | Fila 1: 2 × Tallarines 400g; fila 2: 3 × Arroz Grado 1 1kg | Valor Venta $2.400 y $4.500; Total $6.900 (MK_07) | Valor Venta $2.400 y $4.500; Total $6.900. Captura `P6-CP09-tabla-total.png` | Sí |
| CP10 | Validación | Límite | 4 | Escribir `abc`, luego `101` y luego `100` en Cantidad de una fila con producto | Las letras no se escriben; con `101` hay borde rojo, "Ingrese un número entre 1 y 100." y Valor Venta vacío; `100` es válido y calcula | Las letras no se escribieron; con `101` la fila quedó con borde rojo y aria-invalid, el mensaje "Fila 2: Ingrese un número entre 1 y 100." apareció bajo la tabla, Valor Venta quedó vacío y el Total no sumó la fila; con `100` el error desapareció y Valor Venta calculó $150.000. Sin captura | Sí |
| CP11 | Validación | Límite | 4 y 6 | Fila con producto Tallarines 400g y cantidad `0`; luego buscar `tal` en otra fila | La fila queda en gris (MK_35), Valor Venta $0 en gris, sin borde rojo y no suma al Total; en la otra fila `tal` ofrece solo "Agua Cristal 2L" y "Tallo de Apio" ("2 resultados"); al cambiar la cantidad a 2 la fila se reactiva | La fila quedó en gris con el selector deshabilitado, Valor Venta $0, sin borde rojo y sin sumar al Total ($4.500); en otra fila `tal` mostró solo "Agua Cristal 2L" y "Tallo de Apio" con "2 resultados"; la fila no salió en `obtener()`; al escribir 2 se reactivó y calculó $2.400. Captura `P6-CP11-cantidad-cero.png` | Sí |
| CP12 | Validación | Positivo | 4 | Presionar Agregar fila | Se agrega una fila en blanco al final y el foco queda en su Cantidad | Se agregó la fila 5 al final y el foco quedó en "Cantidad, fila 5". Sin captura | Sí |
| CP13 | Validación | Positivo | 4 | Con 5 filas en blanco, presionar Eliminar fila | Queda una fila menos (4) | La tabla pasó de 5 a 4 filas y el foco quedó en el botón Eliminar fila. Sin captura | Sí |
| CP14 | Validación | Negativo | 4 | Dejar una sola fila en blanco (las demás con producto) y presionar Eliminar fila | Modal "Debe quedar al menos una fila en blanco" (MK_36b) y no se elimina nada | Se abrió el modal con el título y el mensaje de MK_36b, la tabla siguió con 4 filas y al cerrarlo el foco volvió a Eliminar fila. Sin captura | Sí |
| CP15 | Validación | Negativo | 4 | Completar todas las filas con productos y presionar Eliminar fila | Modal "No se puede eliminar la fila" (MK_36); las filas con datos se resaltan con borde rojo mientras está abierto y no se elimina nada | Se abrió el modal "No se puede eliminar la fila", las 5 filas con datos se resaltaron con borde rojo y no se eliminó ninguna; al cerrarlo el resaltado se quitó y el foco volvió a Eliminar fila. Captura `P6-CP15-modal-no-eliminar.png` | Sí |
| CP16 | Validación | Límite | 4 | Llegar a 11 o más filas | La tabla muestra scroll vertical interno con el encabezado fijo (MK_28) y la página no crece; con 10 filas o menos no hay scroll | Con 11 filas apareció el scroll dentro de la tabla (contenido 540 px en un contenedor de 496 px) con el encabezado fijo; con 10 filas no hubo scroll. Captura `P6-CP16-scroll-11-filas.png` | Sí |
| CP17 | Validación | Negativo | 4 | Fila con solo cantidad (sin producto) y otra con solo producto (sin cantidad); presionar Enviar | Las dos filas se resaltan, aparece el modal "Campos obligatorios" y al cerrarlo el foco va a la primera fila con error (no a Nombre); bajo la tabla dice "Fila N: ..." | Las dos filas se resaltaron con borde rojo, apareció el modal "Campos obligatorios", bajo la tabla dijo "Fila 1: Seleccione un producto." y al cerrar el modal el foco quedó en "Cantidad, fila 1". Con la tabla vacía y el cliente completo, el modal también apareció y el foco fue a la fila 1. Sin captura | Sí |
| CP18 | Validación | Positivo | 4 y 5 | Completar el formulario y 2 productos y presionar Enviar; luego `Datos.obtenerPedido(1006)` en la consola | Modal "Pedido enviado"; el pedido guardado tiene el detalle de las dos filas y el total correcto | Modal "Pedido N° 1006 enviado con éxito."; `Datos.obtenerPedido(1006)` devolvió 2 líneas (2 × Leche Entera 1L y 1 × Arroz Grado 1 1kg) con total $3.880; después la tabla volvió a 5 filas en blanco y el Total a $0. Sin captura | Sí |
| CP19 | Validación | Positivo | 4 | Con datos en la tabla presionar Borrar y Confirmar | La tabla vuelve a 5 filas en blanco y el Total a $0 | Tras Confirmar, la tabla quedó con 5 filas en blanco, sin producto ni cantidad, y el Total en $0. Sin captura | Sí |
| CP20 | Validación | Límite | 4 | Usar solo teclado en el selector: Enter para abrir, flechas, Enter para elegir, Escape y Tab | Se puede abrir, moverse, elegir y cerrar solo con teclado; Escape devuelve el foco a la celda | Enter abrió la caja con el foco en el buscador; las flechas movieron la opción resaltada (aria-activedescendant); Enter eligió sin enviar el formulario; Escape y Tab cerraron la caja y devolvieron el foco al botón de la celda. Sin captura | Sí |
| CP21 | Validación | Límite | 4 | Probar la tabla a 375 y 320 px | La tabla se desplaza solo dentro de su contenedor; la página no tiene scroll horizontal | A 375 y 320 px la tabla (560 px) se desplazó solo dentro de su contenedor y la página no tuvo scroll horizontal; la caja del selector quedó dentro de la pantalla en ambos anchos. Sin captura | Sí |
| CP22 | Validación | Límite | 4 | Con 11 filas (scroll activo), abrir el selector de la última fila visible y de la fila 5 con 5 filas, y repetir a 375 px | La caja se ve completa, sin cortarse por el scroll, y no mueve filas; se cierra al hacer scroll en la tabla | La caja quedó alineada con la celda y fuera del contenedor con scroll, sin cortarse ni mover filas; las opciones se pudieron elegir con el clic; a 375 y 320 px quedó dentro de la pantalla; al hacer scroll en la tabla se cerró. Limitación: al abrirla en una fila baja puede salir por debajo de la ventana y hay que bajar la página. Sin captura | Sí |
| CP23 | Validación | Negativo | 4 | Poner `101` en Cantidad y luego salir del campo; en otra fila, Enviar con solo producto y pasar con Tab por Cantidad vacía | La altura de las filas y la posición de los botones no cambian; el mensaje aparece bajo la tabla; los errores no se borran al salir de un campo vacío | Al escribir 101 la posición de las filas y de Enviar no cambió (981 px antes y después); el mensaje apareció bajo la tabla; el error de la fila con solo producto siguió marcado después de pasar con Tab por la cantidad vacía. Sin captura | Sí |
| CP24 | Validación | Límite | 4 y 6 | Escribir `0` en una fila sin producto; en el buscador pulsar Enter con una opción resaltada; pegar `12a` en Cantidad | La fila con 0 no es error ni en blanco y el selector no abre; Enter elige la opción y no envía el formulario; el pegado deja `12` | La fila con 0 quedó deshabilitada, sin error y `validar()` no la contó como incompleta; Enter eligió la opción sin enviar el formulario; con `12a` el campo quedó en `12`. Sin captura | Sí |
| CP25 | Verificación | Positivo | 1, 2 y 10 | `git diff --ignore-space-at-eol js/layout.js js/auth.js js/auth-guard.js js/data.js js/validaciones.js js/modal.js` y `git diff js/pedidos.js` | Sin cambios en los 6 archivos; en `pedidos.js` solo cambia `enfocarPrimerCampoConError` | El diff salió vacío en los 6 archivos; en `pedidos.js` solo cambió `enfocarPrimerCampoConError` (ajuste registrado). Sin captura | Sí |
| CP26 | Verificación | Positivo | 4 | Búsqueda de `<style`, `onclick`, `style="`, `fetch(` e `innerHTML` en los archivos y consola abierta en Pedidos | 0 resultados y consola sin errores (se admiten `.style.top/left/width` solo en la caja del selector) | 0 resultados en la búsqueda; solo aparecen las 3 asignaciones permitidas de `.style.top`, `.style.left` y `.style.width` de la caja del selector; consola sin errores en Pedidos. Sin captura | Sí |

---

## P7 - Vista Pedidos Ingresados: tabla, selección única y eliminar (RIU 5 y 9)

- **Fecha:** 28-11-2026
- **Herramienta:** Copilot + Claude + correciones manuales 
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 3 / RIU 5 y RIU 9
- **Origen:** prompt nuevo. Lee los pedidos que guarda el P5 (con el detalle del P6) a través de `js/data.js`. Se alinea con MK_10, MK_11 y MK_12. El botón Editar solo navega a `pedidos.html?editar=[número]`; la carga del formulario es del P8.
- **Archivos afectados:** `views/pedidos-ingresados.html`, `js/pedidos-ingresados.js` (nuevo) y `css/styles.css` (solo reglas nuevas). No se modifican `js/layout.js`, `js/auth.js`, `js/auth-guard.js` ni los módulos del P4.

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), especializado en tablas de datos con selección, accesibilidad web (WCAG AA) y código simple y comentado para estudiantes principiantes.

E – ENFOQUE
Continuamos el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Estamos en el Hito 3, perfil user. Este prompt (P7) programa la vista Pedidos Ingresados: la tabla con los pedidos guardados, la selección de una sola fila y los botones Editar y Eliminar. Estado actual del proyecto (NO se reescribe):
- Plantilla base: js/layout.js genera una sola vez el HEAD y el FOOT, arma los menús según el perfil de la sesión y marca la vista actual con aria-current="page". También crea el botón Cerrar sesión (id="btn-logout"). NO se modifica.
- Login y sesión: index.html y js/auth.js. Contrato de sesión: sessionStorage["sesion"] = {"usuario": "...", "nombre": "...", "perfil": "admin" | "user"}. Usuarios de prueba: admin / admin1234 y user / user1234 (el user se llama "User Mercado Sur"). NO se modifica.
- Control de acceso: js/auth-guard.js (en el <head> de las 6 vistas, sin defer) oculta la página hasta confirmar el acceso, redirige si no hay sesión y bloquea con el modal "Acceso restringido" a un perfil que abre la vista del otro (el perfil user solo puede usar dashboard, pedidos y pedidos-ingresados). NO se modifica.
- Cada vista de views/ tiene <body data-raiz="../" data-vista="..."> (dashboard, pedidos, pedidos-ingresados, productos, producto-form o procesamiento) y contiene <header id="app-header">, <main id="contenido" class="contenido-principal"> y <footer id="app-footer">. Los scripts van al final del <body>: primero layout.js y luego auth.js, y después los propios de la vista.
- css/styles.css ya define los tokens (--azul-marca #0057B8, --blanco, --campo #CCD8E8, --texto-principal #1F1F1F, --texto-secundario #595959, --rojo #DB0B00, --gris-deshabilitado #9E9E9E, --tam-titulo 20px, --tam-texto 14px, fuente Geist local) y estas clases: .contenido-principal, .login__campo (etiqueta + campo), .login__entrada (campo con ícono a la izquierda y borde azul al enfocar), .login__error, .login__nota ("* Campos obligatorios"), .modal-capa, .modal, .modal__icono, .modal__titulo, .modal__mensaje, .modal__acciones, .panel-encabezado y .panel-bienvenida. También existen las reglas de las vistas anteriores (.form-pedido*, .campo-ayuda, .tooltip-ayuda, .pedido-acciones, .tabla-detalle*, .detalle-* y .selector-producto*): NO se modifican. De ellas se reutilizan .pedido-acciones (botones alineados a la derecha) y .detalle-solo-lectores (oculta texto solo visualmente, para lectores de pantalla).
- Íconos existentes en assets/img/: alerta.svg, usuario.svg, llave.svg, ojo.svg, ojo-oculto.svg, logo.svg, facebook.svg, instagram.svg, linkedin.svg, exito.svg, tarjeta-id.svg, telefono.svg, correo.svg, ubicacion.svg, ayuda.svg, flecha-abajo.svg y flecha-arriba.svg.
- views/pedidos-ingresados.html hoy solo tiene el <h1>Pedidos Ingresados</h1> y un <div class="contenedor-vacio"> (un marcador que se elimina); sus scripts al final son layout.js, auth.js, data.js, validaciones.js y modal.js. js/pedidos-ingresados.js no existe todavía.
- La vista Pedidos (P5 y P6) guarda los pedidos con Datos.guardarPedido; esta vista los lee con Datos.listarPedidos().

Módulos compartidos que entregó el P4 (ya existen; NO se reescriben ni se modifican):
- js/data.js expone window.Datos. Es el ÚNICO archivo que usa localStorage (claves "ms_productos" y "ms_pedidos", en JSON):
  Datos.listarProductos() devuelve una copia del arreglo de productos {numero, nombre, cantidad, valor, estado} (estado: "Habilitado" o "Deshabilitado").
  Datos.listarProductosPedibles() devuelve solo los productos con estado "Habilitado" y cantidad mayor que 0.
  Datos.listarPedidos() devuelve una copia del arreglo de pedidos, ordenado por numero ascendente.
  Datos.obtenerPedido(numero) devuelve el pedido o null.
  Datos.guardarPedido(pedido) si pedido.numero es null crea el pedido con el siguiente número (mínimo 1001); si el número ya existe, lo actualiza; devuelve el pedido guardado.
  Datos.eliminarPedido(numero) devuelve true o false.
  Datos.calcularTotal(detalle) devuelve la suma de valorVenta.
  Datos.restablecer() vuelve a cargar los datos de prueba.
  Un pedido es {numero, nombre, run, telefono, correo, direccion, detalle: [{cantidad, productoNumero, producto, valorUnitario, valorVenta}], total}.
- js/validaciones.js expone window.Validaciones. nombre(t), run(t), telefono(t), correo(t), direccion(t) y cantidad(v) devuelven {valido: boolean, mensaje: string} (mensaje vacío si es válido). formatearCLP(n) devuelve texto como "$1.200". normalizar(t) devuelve el texto en minúsculas y sin tildes. contiene(textoCompleto, busqueda) devuelve true si el texto contiene la búsqueda de forma consecutiva, sin distinguir mayúsculas ni tildes.
- js/modal.js expone window.Modal.mostrar({tipo, titulo, mensaje, textoAceptar, textoCancelar, alAceptar, alCancelar, alCerrar}). tipo es "error", "exito", "aviso" o "confirmar". Solo hay un modal abierto a la vez. Escape equivale a Aceptar en los modales de un botón y a Cancelar en "confirmar". Modal.estaAbierto() devuelve true o false.
- css/styles.css: tokens --gris-calculado (#E5E5E5) y --borde-tabla (#D9D9D9); botones .boton con las variantes .boton--azul, .boton--rojo y .boton--borde (todos con estado :disabled); y los modificadores .modal--exito y .modal--aviso.

Requerimientos que se implementan (texto del documento de requerimientos):
- RIU 5, Vista Pedidos Ingresados: visualizar los datos ingresados en la vista Pedidos en una tabla con los campos NUMERO PEDIDO, NOMBRE COMPLETO, CORREO, TELEFONO y TOTAL. Esta vista solo se carga cuando el usuario se loga exitosamente; de lo contrario permanece oculta. Cada fila de la tabla debe tener una columna con un checkbox a la izquierda del campo NUMERO PEDIDO (permitiendo seleccionar solo una fila). Al final de la lista se agregan dos botones: Editar (carga los datos del pedido seleccionado en la vista Pedido para modificación) y Eliminar (muestra un mensaje de advertencia en un modal para confirmar la eliminación).
- RIU 5, acciones: el usuario podrá editar o eliminar un registro solo al hacer clic en el checkbox de una fila. El sistema prohibirá seleccionar dos filas o más simultáneamente. El sistema debe exigir al usuario que escoja o seleccione una fila antes de editar o eliminar.
- RIU 9: el perfil user solo ve Home, Pedidos y Pedidos Ingresados.

Mockups de referencia:
- MK_10 (sin selección): título "Pedidos Ingresados"; tabla con encabezado azul y columnas [casilla] · "Número Pedido" · "Nombre Completo" · "Correo" · "Teléfono" · "Total" (Total alineado a la derecha, en formato CLP). Debajo de la tabla el texto de ayuda gris "Seleccione un pedido para editar o eliminar". A la derecha, los botones Editar y Eliminar DESHABILITADOS (grises).
- MK_11 (con una fila seleccionada): la casilla marcada (relleno azul con una marca blanca), la fila resaltada en celeste (#CCD8E8), el texto de ayuda oculto y los botones Editar (azul) y Eliminar (rojo) habilitados, a la derecha.
- MK_12 (modal de eliminación): ícono de alerta, título "Eliminar pedido", mensaje "¿Está seguro de que desea eliminar el Pedido N° 1001 – María Pérez?" y botones Cancelar y Confirmar.

Restricciones técnicas:
- HTML5, CSS3 y JavaScript puro (ES6+). Prohibido usar frameworks, librerías o CDN. Sin módulos ES (type="module"): el proyecto se abre con doble clic o con Live Server y los archivos comparten objetos globales (window.Datos, window.Validaciones, window.Modal).
- Prohibido CSS o JS embebido: nada de <style>, <script> con código dentro del HTML, atributos onclick ni style="". Para cambiar estilos desde JS usa clases CSS.
- Prohibido usar fetch().
- Prohibido usar innerHTML: crea los elementos con createElement y textContent.
- Rutas relativas: en views/ llevan ../ y se leen de data-raiz.
- Tokens de diseño existentes; no agregues colores fuera de los tokens (salvo los que el prompt indique expresamente).
- Comentarios en español y código simple, con funciones pequeñas y nombres claros.

C – CLARIDAD EN LA TAREA
Programa la vista Pedidos Ingresados. No modifiques js/layout.js, js/auth.js, js/auth-guard.js ni los módulos compartidos del P4. No programes la carga del pedido en el formulario (P8). Usa window.Datos, window.Validaciones y window.Modal. Cumple estas condiciones verificables:

1. views/pedidos-ingresados.html (completo): se mantienen <body data-raiz="../" data-vista="pedidos-ingresados">, el header, el footer, auth-guard.js en el <head> y los scripts layout.js, auth.js, data.js, validaciones.js y modal.js; se agrega pedidos-ingresados.js al final. Dentro de <main id="contenido" class="contenido-principal">: <h1 id="titulo-ingresados" tabindex="-1">Pedidos Ingresados</h1>, un contenedor con scroll horizontal propio (por si la pantalla es angosta) que envuelve la <table>, el texto de ayuda <p id="ayuda-seleccion"> y <div class="pedido-acciones"> con <button type="button" id="btn-editar" class="boton boton--azul" disabled>Editar</button> y <button type="button" id="btn-eliminar" class="boton boton--rojo" disabled>Eliminar</button>, alineados a la derecha. Elimina el <div class="contenedor-vacio"> (era solo un marcador).

2. Tabla (se arma con createElement en js/pedidos-ingresados.js, con <caption> oculto visualmente "Lista de pedidos ingresados", <thead> y <tbody>). Para ocultar texto solo visualmente reutiliza la clase existente .detalle-solo-lectores; no crees otra:
- Encabezado azul #0057B8 con texto blanco: una primera columna vacía para las casillas (con <th scope="col"> y el texto "Seleccionar" oculto con .detalle-solo-lectores) y "Número Pedido", "Nombre Completo", "Correo", "Teléfono" y "Total" (este último alineado a la derecha).
- Una fila por cada pedido de Datos.listarPedidos(), en orden ascendente por número. Cada fila tiene un <input type="checkbox"> con aria-label "Seleccionar pedido [número]" y las celdas con número, nombre, correo, teléfono y total con Validaciones.formatearCLP.
- Si no hay pedidos, la tabla muestra una sola fila con el texto "No hay pedidos ingresados." ocupando todas las columnas, y los botones quedan deshabilitados.
- Líneas de la tabla con --borde-tabla y la fila resaltada con --campo (tokens existentes).
- La tabla tiene un min-width de 640 px (para que en pantallas angostas se desplace dentro de su contenedor) y sus celdas parten los textos largos (overflow-wrap: anywhere) para que un nombre o un correo de 255 caracteres no ensanche la tabla.

3. Selección de una sola fila (RIU 5):
- La selección se hace solo con las casillas (no con un clic en la fila). Al marcar una casilla, cualquier otra que estuviera marcada se desmarca, de modo que nunca haya dos filas seleccionadas. Al desmarcar la casilla seleccionada, no queda ninguna fila seleccionada.
- La fila seleccionada se resalta con el fondo --campo (MK_11). El estado marcado es el nativo de la casilla (checked); no agregues aria-checked a un <input type="checkbox"> nativo.
- Los botones Editar y Eliminar están deshabilitados (disabled) hasta que haya una fila seleccionada y se vuelven a deshabilitar si se quita la selección. El texto de ayuda "Seleccione un pedido para editar o eliminar" se ve solo cuando hay pedidos y ninguno está seleccionado; se oculta cuando hay una selección o cuando la tabla está vacía.

4. Botón Eliminar:
- Abre Modal.mostrar({tipo: "confirmar", titulo: "Eliminar pedido", mensaje: "¿Está seguro de que desea eliminar el Pedido N° [número] – [nombre]?"}) con los datos del pedido seleccionado (el guion es " – ", con espacios).
- Con Cancelar o Escape no pasa nada y la selección se mantiene. Con Confirmar se llama a Datos.eliminarPedido(número) y se vuelve a dibujar la tabla (sin selección y con los botones deshabilitados) aunque la función devuelva false (por ejemplo, si el pedido ya no existe); el foco pasa al título "Pedidos Ingresados".

5. Botón Editar (solo la parte de esta vista; la carga del formulario es del P8): al pulsarlo, navega a pedidos.html agregando el número del pedido seleccionado, es decir, location.href = "pedidos.html?editar=" + número. No guardes nada en sessionStorage ni en localStorage para esto.

6. Acceso (RIU 5): la vista ya está protegida por js/auth-guard.js (sin sesión no se muestra; el perfil admin ve "Acceso restringido"). No lo reprogrames; solo verifícalo en la checklist.

7. js/pedidos-ingresados.js (completo): función autoejecutable con "use strict" que solo actúa si data-vista es "pedidos-ingresados". Funciones pequeñas con nombres claros (por ejemplo dibujarTabla, seleccionarFila, actualizarBotones). Los datos se leen de Datos al cargar la vista y después de cada eliminación.

8. css/styles.css: agrega solo las reglas nuevas necesarias (clases que empiecen con .tabla-pedidos y .ayuda-seleccion) al final del archivo, sin cambiar ninguna regla existente, y reutiliza .boton, .boton--azul, .boton--rojo, .pedido-acciones, .detalle-solo-lectores, los tokens y el anillo de foco existente. Las casillas deben verse claramente (borde azul, 20 × 20 px como mínimo para el área de clic, relleno azul con marca blanca al estar marcadas) y tener foco visible. El texto de ayuda con --texto-secundario.

9. Accesibilidad y responsivo:
- Contraste mínimo WCAG AA. Los botones deshabilitados usan el atributo disabled (no solo el color). Cada casilla tiene un nombre accesible.
- En anchos de 375 y 320 px la tabla se desplaza solo dentro de su contenedor; la página no tiene scroll horizontal.

10. Verificación (no programes nada nuevo): confirma en la checklist que el menú del perfil user, el botón Cerrar sesión y el bloqueo del perfil admin siguen funcionando sin cambios, y que los pedidos que se guardan en la vista Pedidos aparecen aquí.

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:
1. Cómo dibujas la tabla con createElement y cómo la vuelves a dibujar después de eliminar.
2. Cómo garantizas que nunca haya más de una fila seleccionada y cómo actualizas los botones y el texto de ayuda (incluido el caso de tabla vacía).
3. Cómo armas el mensaje del modal de eliminación con el número y el nombre.
4. Cómo pasas el número del pedido a la vista Pedidos sin usar almacenamiento.
Después de esta explicación, entrega el código.

E – ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, encabezado por su ruta exacta:
- views/pedidos-ingresados.html (completo).
- js/pedidos-ingresados.js (completo).
- css/styles.css (solo las reglas nuevas, indicando que se agregan al final).
Comentarios claros en español dentro del código. Al final agrega:
(a) Una lista breve de supuestos técnicos (por ejemplo, cómo volver a los datos de prueba con Datos.restablecer()).
(b) Una checklist que verifique una por una las 10 condiciones de la sección C.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos, textos ni reglas que no estén justificados por los requerimientos, los mockups o este prompt.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

### Resultado generado
Copilot generó la vista Pedidos Ingresados con la tabla de pedidos, la selección de una sola fila y los botones Editar y Eliminar. Archivos entregados:
- views/pedidos-ingresados.html: se reemplazó el marcador .contenedor-vacio por el título con id="titulo-ingresados" y tabindex="-1", el contenedor con scroll horizontal, el texto de ayuda (oculto con el atributo hidden), los botones Editar y Eliminar (deshabilitados) y la etiqueta <script src="../js/pedidos-ingresados.js"> al final.
- js/pedidos-ingresados.js (179 líneas, nuevo): arma con createElement la tabla con caption oculto, encabezado y una fila por pedido de Datos.listarPedidos(), con casilla, número, nombre, correo, teléfono y total con Validaciones.formatearCLP. Incluye la selección única (al marcar una casilla se desmarcan las demás), la actualización de botones y del texto de ayuda (también con la tabla vacía), el botón Editar (navega a pedidos.html?editar=[número] sin guardar nada) y el botón Eliminar con modal de confirmación que, al confirmar, llama a Datos.eliminarPedido, vuelve a dibujar la tabla aunque devuelva false y pasa el foco al título.
- css/styles.css: reglas nuevas al final (109 líneas) con las clases .tabla-pedidos* y .ayuda-seleccion: contenedor con scroll, tabla de 640 px mínimo con overflow-wrap en las celdas, casilla propia de 20 × 20 px con relleno azul y marca blanca, foco visible y fila resaltada con --campo.
No se modificaron js/layout.js, js/auth.js, js/auth-guard.js, js/app.js ni los módulos del P4 (data.js, validaciones.js, modal.js); se verificó con git diff --ignore-space-at-eol. Tampoco se tocaron js/pedidos.js ni js/pedido-detalle.js. El código no usa <style>, onclick, style="", fetch, innerHTML ni almacenamiento del navegador, y los tres archivos quedaron en CRLF.


### Problemas detectados al probarlo
- Mensaje del modal de eliminación desbordado: con un pedido cuyo nombre tiene 255 caracteres sin espacios, el texto "¿Está seguro de que desea eliminar el Pedido N° ... – [nombre]?" no se parte y se sale del modal por la derecha (el texto llegaba a 2589 px dentro de un cuadro de 311 px a 375 px de ancho; también ocurría a 320 y a 1440 px). La tabla sí resistía el texto largo gracias al overflow-wrap de sus celdas, pero la clase .modal__mensaje (del P4) no tenía esa regla. Los botones Cancelar y Confirmar seguían visibles y la página no tenía scroll horizontal, porque la capa del modal recorta el texto, pero el nombre quedaba cortado.
- El resto de los casos (tabla con los 5 pedidos de MK_10, selección única, desmarcar, clic fuera de la casilla, modal de MK_12, Cancelar y Escape con la selección intacta, Confirmar, tabla vacía y restablecer, Editar con pedidos.html?editar=1003, teclado, pedido nuevo enviado desde Pedidos que aparece como 1006, redibujo cuando el pedido ya no existe, responsivo a 375 y 320 px sin scroll horizontal de página, bloqueo del perfil admin y redirección sin sesión) dio el resultado esperado, sin errores en consola.
- Limitaciones que no se corrigieron: (1) el título recibe el foco tras eliminar pero no muestra anillo visible, porque es un encabezado y no un control interactivo; (2) los botones deshabilitados se ven en gris #9E9E9E con texto blanco, no en el gris claro de MK_10, porque viene del estilo .boton:disabled de las vistas anteriores y no del P7; (3) las pruebas automáticas se hicieron en Chromium (Playwright) abriendo los archivos con file://; no se probó en un celular real ni en otros navegadores.



### Correcciones manuales

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| 1 | El mensaje del modal de eliminación se salía del modal cuando el nombre del pedido era un texto largo sin espacios (255 caracteres) | css/styles.css | Se agregó al final del archivo, después de .ayuda-seleccion, la regla `.modal__mensaje { overflow-wrap: anywhere; }` con un comentario "Corrección P7" | El nombre del pedido puede tener hasta 255 caracteres y el modal debe mostrarlo completo y partido dentro de su cuadro. Se agrega una regla nueva sin cambiar la regla existente de .modal__mensaje, como excepción a la condición 8 del prompt (que solo permitía clases .tabla-pedidos y .ayuda-seleccion) |

### Validación

Las capturas de cada prueba se guardan en `docs/evidencias/` con el formato `P7-CPxx-nombre.png`.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Validación | Positivo | 5 y 9 | Entrar como `user` y abrir Pedidos Ingresados (con los datos de prueba) | Tabla de MK_10: 5 pedidos (1001 a 1005) con Número Pedido, Nombre Completo, Correo, Teléfono y Total en CLP ($6.900, $8.400, $22.100, $15.990 y $12.750), casilla a la izquierda, el texto "Seleccione un pedido para editar o eliminar" y Editar y Eliminar deshabilitados | Se muestran los 5 pedidos con los totales indicados, la casilla a la izquierda, el texto de ayuda visible y los dos botones deshabilitados. Coincide con MK_10. Captura: `P7-CP01-tabla-sin-seleccion.png` | OK |
| CP02 | Validación | Positivo | 5 | Marcar la casilla del pedido 1001 | Fila resaltada en celeste (MK_11), Editar (azul) y Eliminar (rojo) habilitados y el texto de ayuda oculto | La fila 1001 se resalta con el color de --campo (rgb 204, 216, 232), los dos botones quedan habilitados y el texto de ayuda se oculta. Coincide con MK_11. Sin captura propia (el estado se ve en `P7-CP03-seleccion-unica.png`) | OK |
| CP03 | Validación | Negativo | 5 | Marcar la casilla del 1001 y luego la del 1002 | Solo queda marcada la del 1002; nunca hay dos filas seleccionadas | Al marcar el 1002 se desmarca el 1001; solo queda una casilla marcada y una fila resaltada. Captura: `P7-CP03-seleccion-unica.png` | OK |
| CP04 | Validación | Límite | 5 | Desmarcar la casilla seleccionada | Ninguna fila queda seleccionada, los dos botones vuelven a deshabilitarse y reaparece el texto de ayuda | No queda ninguna casilla marcada ni fila resaltada, los dos botones vuelven a estar deshabilitados y el texto de ayuda reaparece. Sin captura | OK |
| CP05 | Validación | Negativo | 5 | Hacer clic en el texto de una fila (fuera de la casilla) | No se selecciona nada: solo funciona con la casilla | Un clic en el nombre de una fila y otro en la celda de la casilla (fuera del cuadrado) no seleccionan nada. Sin captura | OK |
| CP06 | Validación | Positivo | 5 | Seleccionar el 1001 y presionar Eliminar | Modal "Eliminar pedido": "¿Está seguro de que desea eliminar el Pedido N° 1001 – María Pérez?" con Cancelar y Confirmar (MK_12) | Se abre el modal con el título "Eliminar pedido", el mensaje "¿Está seguro de que desea eliminar el Pedido N° 1001 – María Pérez?" y los botones Cancelar y Confirmar; el foco queda en Cancelar. Coincide con MK_12. Captura: `P7-CP06-modal-eliminar.png` | OK |
| CP07 | Validación | Límite | 5 | En ese modal presionar Cancelar y luego repetir con Escape | El modal se cierra, el pedido sigue en la tabla y la selección se mantiene | Con Cancelar y con Escape el modal se cierra, el pedido 1001 sigue en la tabla y marcado, los botones siguen habilitados y el foco vuelve al botón Eliminar. Sin captura | OK |
| CP08 | Validación | Positivo | 5 | Presionar Confirmar en el modal de eliminación | El pedido 1001 desaparece, la tabla queda sin selección con los botones deshabilitados y `Datos.listarPedidos().length` es 4 | El pedido 1001 desaparece, la tabla queda con 4 filas, sin selección, con los botones deshabilitados y el texto de ayuda visible; `Datos.listarPedidos().length` es 4 y el foco pasa al título. Sin captura | OK |
| CP09 | Validación | Límite | 5 | Eliminar todos los pedidos de la lista | La tabla muestra "No hay pedidos ingresados." y los botones quedan deshabilitados; con `Datos.restablecer()` y recargar vuelven los 5 | Tras eliminar los 5 pedidos la tabla muestra una sola fila "No hay pedidos ingresados." que ocupa las 6 columnas, los botones quedan deshabilitados y el texto de ayuda se oculta. Con `Datos.restablecer()` y recargar vuelven los 5. Sin captura | OK |
| CP10 | Validación | Positivo | 5 | Seleccionar el 1003 y presionar Editar | La URL pasa a `pedidos.html?editar=1003` (la carga del formulario se prueba en el P8) | La URL pasa a `views/pedidos.html?editar=1003`. La carga de los datos en el formulario no se probó porque es del P8. Sin captura | OK |
| CP11 | Validación | Positivo | 4 y 5 | Enviar un pedido nuevo desde Pedidos y abrir Pedidos Ingresados | El pedido nuevo aparece al final de la lista con su número, nombre, correo, teléfono y total | Se envió desde Pedidos un pedido de Camila Soto Rojas con Arroz Grado 1 (cantidad 2) y se guardó como 1006; en Pedidos Ingresados aparece al final con camila@correo.cl, +56912345678 y $3.000. Sin captura | OK |
| CP12 | Validación | Negativo | 5 y 10 | Sin sesión abrir `views/pedidos-ingresados.html`; luego iniciar sesión como `admin` y abrirla | Sin sesión redirige a `index.html`; como admin muestra el modal "Acceso restringido" en el dashboard | Sin sesión redirige a `index.html`. Con el perfil admin se redirige al dashboard y se muestra el modal "Acceso restringido" ("No tiene permisos para acceder a esta sección."). Sin captura | OK |
| CP13 | Validación | Límite | 5 | Usar solo teclado: Tab hasta una casilla, Espacio para marcarla, Tab hasta Editar o Eliminar | Se puede seleccionar y accionar con teclado y el foco es visible | Tab recorre las 5 casillas y salta los botones mientras están deshabilitados; Espacio marca la casilla (anillo de foco de 3 px); con una fila marcada, Enter en Eliminar abre el modal con el foco en Cancelar y Escape devuelve el foco a Eliminar. Sin captura | OK |
| CP14 | Validación | Límite | 5 | Probar la vista a 375 y 320 px | La tabla se desplaza solo dentro de su contenedor; la página no tiene scroll horizontal | A 375 px y a 320 px el ancho de la página es igual al de la ventana (sin scroll horizontal); la tabla mide 640 px dentro de un contenedor de 343 px y 288 px con su propio scroll. Captura a 375 px: `P7-CP14-responsivo-375.png` | OK |
| CP15 | Verificación | Positivo | 1, 2 y 10 | `git diff --ignore-space-at-eol js/layout.js js/auth.js js/auth-guard.js js/data.js js/validaciones.js js/modal.js` | Sin cambios en los 6 archivos | Sin salida (sin cambios) en los 6 archivos; tampoco hubo cambios en `js/app.js`. Sin captura | OK |
| CP16 | Verificación | Positivo | 5 | Búsqueda de `<style`, `onclick`, `style="`, `fetch(` e `innerHTML` en los archivos y consola abierta en Pedidos Ingresados | 0 resultados y consola sin errores | 0 coincidencias en `views/pedidos-ingresados.html` y `js/pedidos-ingresados.js` (tampoco aparecen `aria-checked` ni almacenamiento del navegador); consola sin errores al abrir la vista, seleccionar, eliminar y a 375 y 320 px. Sin captura | OK |
| CP17 | Validación | Límite | 5 | Guardar un pedido con nombre de 255 caracteres sin espacios, seleccionarlo y presionar Eliminar a 375 px | El mensaje del modal se parte dentro del cuadro y no se sale por el costado | Sin la corrección el texto se salía del modal (2589 px de texto en un cuadro de 311 px). Con la regla `.modal__mensaje { overflow-wrap: anywhere; }` el texto cabe en el cuadro a 1440, 375 y 320 px. Captura: `P7-CP17-modal-nombre-largo.png` | OK |

---

## P8 - Editar pedido desde Pedidos Ingresados (RIU 4 y 5)

- **Fecha:** 28-11-2026
- **Herramienta:** Copilot + Claude, no hubo correciones manuales
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 3 / RIU 4 y RIU 5
- **Origen:** prompt nuevo. Une P5, P6 y P7: el botón Editar de Pedidos Ingresados abre `pedidos.html?editar=[número]` y esta entrada carga el pedido y lo actualiza al enviar. Se alinea con MK_27 y MK_29. Se usa el parámetro de la URL en vez de una marca guardada en el navegador para que no queden estados viejos.
- **Archivos afectados:** `js/pedidos.js` (se extiende). No se modifican `js/layout.js`, `js/auth.js`, `js/auth-guard.js`, `js/app.js`, los módulos del P4, `js/pedido-detalle.js`, `js/pedidos-ingresados.js`, `views/pedidos.html` ni `css/styles.css`.

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en JavaScript puro (ES6+), flujos de edición de datos en formularios, accesibilidad web (WCAG AA) y código simple y comentado para estudiantes principiantes.

E – ENFOQUE
Continuamos el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Estamos en el Hito 3, perfil user. Este prompt (P8) completa el flujo Editar: cuando la vista Pedidos se abre desde el botón Editar de Pedidos Ingresados, carga el pedido en el formulario y en la tabla Detalle Pedido, y al enviar lo actualiza (sin crear uno nuevo). Estado actual del proyecto (NO se reescribe):
- Plantilla base: js/layout.js genera una sola vez el HEAD y el FOOT, arma los menús según el perfil de la sesión y marca la vista actual con aria-current="page". También crea el botón Cerrar sesión (id="btn-logout"). NO se modifica.
- Login y sesión: index.html y js/auth.js. Contrato de sesión: sessionStorage["sesion"] = {"usuario": "...", "nombre": "...", "perfil": "admin" | "user"}. Usuarios de prueba: admin / admin1234 y user / user1234 (el user se llama "User Mercado Sur"). NO se modifica.
- Control de acceso: js/auth-guard.js (en el <head> de las 6 vistas, sin defer) pone document.documentElement.hidden = true al cargar y solo lo quita dentro de su propio listener de DOMContentLoaded, después de confirmar el acceso; redirige si no hay sesión y bloquea con el modal "Acceso restringido" a un perfil que abre la vista del otro (el perfil user solo puede usar dashboard, pedidos y pedidos-ingresados). Mientras la página está oculta, un focus() no funciona. NO se modifica.
- Cada vista de views/ tiene <body data-raiz="../" data-vista="..."> (dashboard, pedidos, pedidos-ingresados, productos, producto-form o procesamiento) y contiene <header id="app-header">, <main id="contenido" class="contenido-principal"> y <footer id="app-footer">. Los scripts van al final del <body>: primero layout.js y luego auth.js, y después los propios de la vista.
- css/styles.css ya define los tokens (--azul-marca #0057B8, --blanco, --campo #CCD8E8, --texto-principal #1F1F1F, --texto-secundario #595959, --rojo #DB0B00, --gris-deshabilitado #9E9E9E, --tam-titulo 20px, --tam-texto 14px, fuente Geist local) y las clases de las vistas anteriores (.contenido-principal, .login__*, .modal*, .boton*, .form-pedido*, .tabla-detalle*, .detalle-*, .selector-producto*, .pedido-acciones, .tabla-pedidos* y .ayuda-seleccion). NO se modifica: este prompt no necesita CSS nuevo.
- Íconos existentes en assets/img/: alerta.svg, exito.svg, usuario.svg, tarjeta-id.svg, telefono.svg, correo.svg, ubicacion.svg, ayuda.svg, llave.svg, ojo.svg, ojo-oculto.svg, flecha-abajo.svg, flecha-arriba.svg, logo.svg, facebook.svg, instagram.svg y linkedin.svg.
- Vista Pedidos (P5 y P6): views/pedidos.html con <h1 id="titulo-pedidos" tabindex="-1">Pedidos</h1>, <form id="form-pedido">, js/pedidos.js (valida, guarda con Datos.guardarPedido y expone window.FormularioPedido = {leer, limpiar, validar}) y js/pedido-detalle.js (expone window.PedidoDetalle = {obtener, validar, limpiar, cargar, total, enfocarError}). En modo normal, Enviar crea el pedido con numero null y muestra el modal "Pedido enviado" (mensaje "Pedido N° [número] enviado con éxito."); Borrar abre el modal confirmar "Vaciar formulario". PedidoDetalle.cargar(detalle) ya existe: reemplaza las filas por las líneas guardadas con sus valores guardados (sin recalcular con los precios actuales), agrega filas en blanco hasta tener 5 y al menos 1 en blanco, y actualiza el Total. Si el usuario cambia la cantidad o el producto de una fila cargada, esa fila se recalcula.
- Vista Pedidos Ingresados (P7, ya terminada): el botón Editar navega a pedidos.html?editar=[número del pedido seleccionado]. NO se modifica.

Módulos compartidos que entregó el P4 (ya existen; NO se reescriben ni se modifican):
- js/data.js expone window.Datos. Es el ÚNICO archivo que usa localStorage (claves "ms_productos" y "ms_pedidos", en JSON):
  Datos.listarProductos() devuelve una copia del arreglo de productos {numero, nombre, cantidad, valor, estado} (estado: "Habilitado" o "Deshabilitado").
  Datos.listarProductosPedibles() devuelve solo los productos con estado "Habilitado" y cantidad mayor que 0.
  Datos.listarPedidos() devuelve una copia del arreglo de pedidos, ordenado por numero ascendente.
  Datos.obtenerPedido(numero) devuelve el pedido o null (compara con Number(), por eso el parámetro de la URL se valida antes con una expresión regular).
  Datos.guardarPedido(pedido) si pedido.numero es null crea el pedido con el siguiente número (mínimo 1001); si el número ya existe, lo actualiza; si se entrega un número que no existe, crea el pedido con ese mismo número; devuelve el pedido guardado.
  Datos.eliminarPedido(numero) devuelve true o false.
  Datos.calcularTotal(detalle) devuelve la suma de valorVenta.
  Datos.restablecer() vuelve a cargar los datos de prueba.
  Un pedido es {numero, nombre, run, telefono, correo, direccion, detalle: [{cantidad, productoNumero, producto, valorUnitario, valorVenta}], total}.
- js/validaciones.js expone window.Validaciones. nombre(t), run(t), telefono(t), correo(t), direccion(t) y cantidad(v) devuelven {valido: boolean, mensaje: string} (mensaje vacío si es válido). formatearCLP(n) devuelve texto como "$1.200". normalizar(t) devuelve el texto en minúsculas y sin tildes. contiene(textoCompleto, busqueda) devuelve true si el texto contiene la búsqueda de forma consecutiva, sin distinguir mayúsculas ni tildes.
- js/modal.js expone window.Modal.mostrar({tipo, titulo, mensaje, textoAceptar, textoCancelar, alAceptar, alCancelar, alCerrar}). tipo es "error", "exito", "aviso" o "confirmar". Solo hay un modal abierto a la vez. Aceptar y Escape (en los modales de un botón) llaman a alAceptar; Cancelar y Escape (en "confirmar") llaman a alCancelar; alCerrar se ejecuta siempre al cerrar. Al cerrar, el foco vuelve al elemento previo salvo que un callback lo mueva. Modal.estaAbierto() devuelve true o false.

Requerimientos que se implementan (texto del documento de requerimientos):
- RIU 5: el botón Editar carga los datos del pedido seleccionado en la vista Pedido para modificación.
- RIU 4: se mantienen todas las reglas del formulario y de la tabla Detalle Pedido (campos obligatorios, formatos, cálculos en pesos chilenos).

Mockups de referencia:
- MK_27 (Editar Pedido): igual a la vista Pedidos pero con el título "Editar Pedido N° 1001" (el número del pedido), debajo "* Campos obligatorios", los campos cargados con los datos del pedido (María Pérez, 12.345.678-K, +56911111111, maria@correo.cl, Av. Libertad 123), la tabla con las líneas del pedido (2 · Tallarines 400g · $1.200 · $2.400 y 3 · Arroz Grado 1 1kg · $1.500 · $4.500) más filas en blanco, el Total $6.900 y los botones Borrar (rojo) y Enviar (azul).
- MK_29 (modal de éxito): ícono de verificación, título "Pedido actualizado", mensaje "Pedido N° 1001 actualizado con éxito." y botón azul "Aceptar".

Restricciones técnicas:
- HTML5, CSS3 y JavaScript puro (ES6+). Prohibido usar frameworks, librerías o CDN. Sin módulos ES (type="module"): el proyecto se abre con doble clic o con Live Server y los archivos comparten objetos globales (window.Datos, window.Validaciones, window.Modal).
- Prohibido CSS o JS embebido: nada de <style>, <script> con código dentro del HTML, atributos onclick ni style="". Para cambiar estilos desde JS usa clases CSS.
- Prohibido usar fetch().
- Prohibido usar innerHTML: crea los elementos con createElement y textContent.
- Rutas relativas: en views/ llevan ../ y se leen de data-raiz.
- Comentarios en español y código simple, con funciones pequeñas y nombres claros.

C – CLARIDAD EN LA TAREA
Programa el modo edición de la vista Pedidos. El ÚNICO archivo que se modifica es js/pedidos.js (se extiende). NO modifiques js/layout.js, js/auth.js, js/auth-guard.js, js/app.js, los módulos del P4 (js/data.js, js/validaciones.js, js/modal.js), js/pedido-detalle.js, js/pedidos-ingresados.js, views/pedidos.html, views/pedidos-ingresados.html ni css/styles.css. No cambies las reglas de validación, los textos de los modales de P5 y P6 ni la tabla de Pedidos Ingresados. Dentro de js/pedidos.js solo se permite cambiar lo necesario en enviarFormulario (número y mensaje) y agregar funciones nuevas; el resto de las funciones existentes queda igual. Usa window.Datos, window.Validaciones, window.Modal, window.PedidoDetalle y window.FormularioPedido. Cumple estas condiciones verificables:

1. Entrada al modo edición (en js/pedidos.js, al cargar la vista Pedidos):
- Lee el parámetro "editar" de la URL con new URLSearchParams(window.location.search).get("editar"). Es válido solo si cumple la expresión regular /^[1-9]\d*$/ (entero positivo sin signo, sin decimales, sin ceros a la izquierda, sin exponente) y Datos.obtenerPedido(Number(valor)) devuelve un pedido. En ese caso la vista entra en modo edición con ese pedido.
- Si el parámetro no existe, está vacío, no cumple la expresión, o el pedido no existe (por ejemplo, ya fue eliminado), la vista queda en modo normal (formulario vacío, título "Pedidos") sin mostrar errores. Si había un parámetro "editar" inválido o de un pedido inexistente, se limpia la URL con history.replaceState(null, "", window.location.pathname).
- La dirección pedidos.html?editar=1001 debe seguir funcionando al recargar la página (F5): sigue en modo edición con los datos que están guardados (los valores se asignan siempre desde Datos, sin depender de lo que el navegador restaure en los campos). Abrir Pedidos desde el menú (sin parámetro) siempre entra en modo normal.

2. Carga de datos en modo edición:
- El título cambia con textContent a "Editar Pedido N° [número]" (con un espacio normal entre "N°" y el número). El foco se pasa a ese <h1> dentro de un document.addEventListener("DOMContentLoaded", ...) registrado desde js/pedidos.js: se ejecuta después del listener de auth-guard.js, cuando la página ya está visible; un focus() directo durante la ejecución del script no funcionaría porque la página sigue oculta.
- Los 5 campos se llenan con los datos del pedido (sin errores de validación en ese momento) y la tabla se llena con PedidoDetalle.cargar(pedido.detalle). El Total mostrado es el del detalle. No recalcules los valores con los precios actuales del catálogo ni modifiques js/pedido-detalle.js: cargar() ya conserva los valores guardados.
- Agrega window.FormularioPedido.cargar(pedido) a la API que dejó el P5 para llenar los campos, y úsala para la carga inicial.

3. Botón Enviar en modo edición:
- Hace las mismas validaciones que en modo normal (campos vacíos → modal "Campos obligatorios"; errores de formato en línea; detalle con al menos un producto y sin filas incompletas).
- Si todo es válido, guarda con Datos.guardarPedido usando el MISMO número del pedido (numero: [número], no null), con los datos nuevos y el detalle actual, de modo que se actualiza el pedido y no se crea uno nuevo. Luego muestra Modal.mostrar({tipo: "exito", titulo: "Pedido actualizado", mensaje: "Pedido N° [número] actualizado con éxito.", textoAceptar: "Aceptar", alAceptar: ...}).
- La navegación se hace en alAceptar (que cubre el botón Aceptar y la tecla Escape; no uses alCerrar): window.location.replace("pedidos-ingresados.html"), para que el usuario vea el pedido actualizado en la tabla y el botón Atrás no vuelva a la edición.
- Si otra pestaña eliminó el pedido mientras se editaba, Datos.guardarPedido lo vuelve a crear con el mismo número. No agregues avisos ni textos nuevos para este caso; indícalo como supuesto.

4. Botón Borrar en modo edición: funciona igual que en modo normal (modal "Vaciar formulario"; Confirmar vacía los campos y la tabla). El título sigue siendo "Editar Pedido N° [número]" y un Enviar posterior actualiza ese mismo pedido (con la validación normal, es decir, no se puede enviar vacío).

5. No se pierden datos si el usuario sale sin guardar: nada se guarda hasta pulsar Enviar. Si el usuario abre Pedidos desde el menú después de haber estado editando, ve el formulario vacío en modo normal. No uses sessionStorage ni localStorage para recordar el modo edición.

6. Regresión del modo normal: en modo normal Enviar sigue creando un pedido nuevo con el número siguiente y mostrando "Pedido enviado" (P5), y el formulario y la tabla se comportan igual que antes.

7. Accesibilidad y responsivo: el título cambia con texto real (no con una imagen); el foco inicial en el título permite a un lector de pantalla anunciar "Editar Pedido N° ...". Sin scroll horizontal de la página en anchos de 375 y 320 px.

8. Verificación (no programes nada nuevo): confirma en la checklist que el bloqueo del perfil admin (que ve "Acceso restringido" en el dashboard al abrir pedidos.html?editar=1001), el menú del perfil user y el botón Cerrar sesión siguen funcionando sin cambios.

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:
1. Cómo detectas el modo edición (expresión regular y Datos.obtenerPedido) y por qué usar el parámetro de la URL es más seguro que guardar una marca en sessionStorage o localStorage.
2. Cómo reutilizas la validación y el guardado de P5 sin duplicar código, y cómo logras que guardar con el mismo número actualice en vez de crear.
3. Qué pasa si el pedido a editar ya no existe o el parámetro es inválido.
4. Por qué el foco al título va dentro de DOMContentLoaded y no directo, y por qué PedidoDetalle.cargar no recalcula los valores guardados.
Después de esta explicación, entrega el código.

E – ESTRUCTURA (FORMATO DE SALIDA)
Entrega un solo archivo en un bloque de código, encabezado por su ruta exacta: js/pedidos.js (completo, con los cambios integrados y sin alterar el resto de las funciones). Confirma en una línea que no se modificó ningún otro archivo. Comentarios claros en español dentro del código. Al final agrega:
(a) Una lista breve de supuestos técnicos (por ejemplo, que tras actualizar se vuelve a Pedidos Ingresados y qué pasa si otra pestaña eliminó el pedido).
(b) Una checklist que verifique una por una las 8 condiciones de la sección C.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos, textos ni reglas que no estén justificados por los requerimientos, los mockups o este prompt.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

### Resultado generado

Copilot extendió `js/pedidos.js` (67 líneas agregadas y 2 quitadas) para agregar el modo edición. Es el único archivo modificado:
- Detección del modo edición: al cargar el archivo lee el parámetro `editar` con `URLSearchParams`, lo valida con la expresión `/^[1-9]\d*$/` y busca el pedido con `Datos.obtenerPedido(Number(valor))`. Si el parámetro es inválido o el pedido no existe, la vista queda en modo normal y la URL se limpia con `history.replaceState`.
- `inicializarVistaPedido()`, registrada en `DOMContentLoaded` (después del listener de `auth-guard.js`, que revela la página): en modo edición cambia el título a "Editar Pedido N° [número]", llena los campos con `FormularioPedido.cargar`, llena la tabla con `PedidoDetalle.cargar(pedido.detalle)` y pasa el foco al `<h1>`. En modo normal deja el título "Pedidos" y limpia campos y tabla.
- `window.FormularioPedido.cargar(pedido)`: nuevo método de la API del P5 que llena los 5 campos y quita sus errores.
- `enviarFormulario()`: guarda con `numero: pedidoEdicion ? pedidoEdicion.numero : null`, de modo que `Datos.guardarPedido` actualiza el mismo pedido. En modo edición muestra el modal "Pedido actualizado" ("Pedido N° [número] actualizado con éxito.") y navega con `window.location.replace("pedidos-ingresados.html")` en `alAceptar` (cubre el botón Aceptar y la tecla Escape). En modo normal el flujo no cambió ("Pedido enviado").
No se modificaron `js/layout.js`, `js/auth.js`, `js/auth-guard.js`, `js/app.js`, `js/data.js`, `js/validaciones.js`, `js/modal.js`, `js/pedido-detalle.js`, `js/pedidos-ingresados.js`, `views/pedidos.html` ni `css/styles.css`; se verificó con `git diff --ignore-space-at-eol`. El código cumplió las 8 condiciones del prompt y no produjo errores en la consola.
Supuesto del prompt: si otra pestaña elimina el pedido mientras se edita, `Datos.guardarPedido` lo vuelve a crear con el mismo número. No se agregó ningún aviso para ese caso.

### Problemas detectados al probarlo

- No se detectaron errores en el código generado. Se probaron en Chromium (Playwright) la carga del pedido 1001 (título, foco, campos, tabla y total), 10 parámetros inválidos (vacío, `abc`, `0`, `01001`, `1001.0`, `1e3`, `9999`, `-1`, `1001abc` y `1001%20`), F5, el envío sin cambios de los 5 pedidos de prueba (1001 a 1005), la actualización del mismo número, Aceptar y Escape, Atrás, Enter dentro de un campo, los errores de campos vacíos y de formato, Borrar con Confirmar y un Enviar posterior, el modo normal (pedido 1006), el menú, el botón Editar de Pedidos Ingresados, el perfil admin, 375 y 320 px y un nombre de 255 caracteres. Todo dio el resultado esperado y sin errores en consola.
- Observaciones que no requirieron corrección: (1) un pedido guardado con un producto Deshabilitado (se probó con el 3004 modificando los datos guardados) se puede actualizar sin que el detalle lo rechace; (2) el título de la pestaña del navegador sigue siendo "Pedidos | Gestión de Pedidos" en modo edición, porque el prompt solo pedía cambiar el título de la página.
- Limitaciones: (1) las pruebas se hicieron en Chromium con Playwright abriendo los archivos con file://; no se probó en Firefox ni en un celular real; (2) no se probó el supuesto de la pestaña que elimina el pedido (hacen falta dos pestañas); (3) la comparación con MK_27 y MK_29 se hizo con los textos y datos del prompt; la comparación visual con las imágenes de los mockups la hace el equipo con las capturas.

### Correcciones manuales

### Correcciones manuales

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| – | Sin correcciones manuales | – | – | El código generado por Copilot cumplió las condiciones del prompt y no hubo nada que cambiar |

### Validación

Las capturas de cada prueba se guardan en `docs/evidencias/` con el formato `P8-CPxx-nombre.png`.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Validación | Positivo | 5 | En Pedidos Ingresados seleccionar el 1001 y presionar Editar | Se abre `pedidos.html?editar=1001` con el título "Editar Pedido N° 1001" y "* Campos obligatorios" (MK_27); el foco queda en el título | La URL pasa a `views/pedidos.html?editar=1001`, el título es "Editar Pedido N° 1001" (con espacios normales), debajo aparece "* Campos obligatorios" y el foco queda en el título (`document.activeElement.id` es `titulo-pedidos`). Captura: `P8-CP01-editar-pedido-1001.png` (cubre también CP02 y CP03) | OK |
| CP02 | Validación | Positivo | 5 | Revisar los campos del formulario en modo edición | Nombre María Pérez, RUN 12.345.678-K, Teléfono +56911111111, Correo maria@correo.cl y Dirección Av. Libertad 123, sin errores | Los 5 campos traen exactamente esos valores; los 5 mensajes de error están vacíos y ningún campo tiene `aria-invalid`. Captura: `P8-CP01-editar-pedido-1001.png` | OK |
| CP03 | Validación | Positivo | 5 y 4 | Revisar la tabla Detalle Pedido en modo edición | Fila 1: 2 · Tallarines 400g · $1.200 · $2.400; fila 2: 3 · Arroz Grado 1 1kg · $1.500 · $4.500; más filas en blanco (al menos 5 en total y 1 en blanco); Total $6.900 | La tabla muestra 2 · Tallarines 400g · $1.200 · $2.400 y 3 · Arroz Grado 1 1kg · $1.500 · $4.500, más 3 filas en blanco (5 en total), y el Total es $6.900. Captura: `P8-CP01-editar-pedido-1001.png` | OK |
| CP04 | Validación | Positivo | 5 | Cambiar el teléfono a `+56999999999` y presionar Enviar | Modal "Pedido actualizado": "Pedido N° 1001 actualizado con éxito." (MK_29) | Se abre el modal con el título "Pedido actualizado", el mensaje "Pedido N° 1001 actualizado con éxito." y el único botón Aceptar, que recibe el foco. Captura: `P8-CP04-modal-pedido-actualizado.png` | OK |
| CP05 | Validación | Positivo | 5 | Presionar Aceptar y revisar Pedidos Ingresados | Vuelve a Pedidos Ingresados; sigue habiendo 5 pedidos, el 1001 conserva su número y su posición, y con `Datos.obtenerPedido(1001).telefono` se ve `+56999999999` | Aceptar lleva a `pedidos-ingresados.html`; la tabla tiene 5 pedidos, el 1001 sigue en la primera fila con teléfono +56999999999 y `Datos.obtenerPedido(1001).telefono` devuelve `+56999999999`. Con Escape también navega a Pedidos Ingresados, y el botón Atrás no vuelve a la edición (se usa `location.replace`). Sin captura | OK |
| CP06 | Validación | Positivo | 4 y 5 | Editar el 1001, cambiar la cantidad de Arroz de 3 a 4 y enviar | El Total del 1001 en Pedidos Ingresados pasa a $8.400 y el detalle guardado tiene valorVenta $6.000 en la línea del arroz | Al cambiar la cantidad el Total en pantalla pasa a $8.400. Tras enviar, Pedidos Ingresados muestra $8.400 para el 1001; el detalle guardado es Tallarines ×2 = 2400 y Arroz ×4 = 6000, y el total guardado es 8400. Sin captura | OK |
| CP07 | Validación | Negativo | 4 y 5 | En modo edición dejar Dirección vacía y presionar Enviar | Modal "Campos obligatorios" y Dirección resaltada; no se guarda nada | Con la Dirección vacía (y el teléfono cambiado) se abre el modal "Campos obligatorios" con "Debe completar los campos obligatorios para continuar."; Dirección muestra "Campo obligatorio." y al cerrar el modal el foco va a Dirección. El teléfono guardado sigue siendo +56911111111 (no se guardó nada). Captura: `P8-CP07-modal-campos-obligatorios.png` | OK |
| CP08 | Validación | Negativo | 4 y 5 | En modo edición poner `maria@correo` en Correo y presionar Enviar | Error de formato en línea y no se guarda nada | Correo muestra "Correo inválido. Formato esperado: nombre@apellido.cl" en línea, no se abre ningún modal, el foco va al campo Correo y el teléfono guardado no cambia (+56911111111). Sin captura | OK |
| CP09 | Validación | Límite | 5 | Abrir `pedidos.html?editar=9999` y `pedidos.html?editar=abc` | En ambos casos el formulario queda normal (título "Pedidos", vacío), sin errores en consola y sin el parámetro en la URL | En ambos casos el título es "Pedidos", el Nombre está vacío, la URL queda sin parámetro y no hay errores en consola. El mismo resultado se obtuvo con vacío, `0`, `01001`, `1001.0`, `1e3`, `-1`, `1001abc` y `1001%20`. Sin captura | OK |
| CP10 | Validación | Positivo | 5 | Después de editar, abrir Pedidos desde el menú | Formulario vacío en modo normal con el título "Pedidos" | Tras actualizar el 1001 y llegar a Pedidos Ingresados, el menú "Pedidos" abre `pedidos.html` sin parámetro: título "Pedidos" y formulario vacío. Sin captura | OK |
| CP11 | Validación | Límite | 5 | En modo edición presionar F5 | Sigue en modo edición con los datos guardados del pedido (los cambios no guardados se pierden) | Con el Nombre cambiado a "Cambiado" sin enviar, al presionar F5 sigue el título "Editar Pedido N° 1001", la URL conserva `?editar=1001`, el Nombre vuelve a "María Pérez" y el foco queda en el título. Sin captura | OK |
| CP12 | Validación | Límite | 5 | En modo edición presionar Borrar y Confirmar; luego completar los datos y Enviar | Se vacían campos y tabla, el título sigue "Editar Pedido N° 1001" y al enviar se actualiza el mismo pedido (no se crea el 1006) | Con Borrar y Confirmar se vacían los campos y la tabla, y el título y la URL se mantienen (se probó con el 1004 y con el 1001). Al completar los datos con un producto (2 × Tallarines) y presionar Enviar se actualiza el 1001 (Ana Soto, total 2400) y la lista sigue con 5 pedidos (1001 a 1005), sin crear el 1006. Sin captura | OK |
| CP13 | Validación | Positivo | 4 y 5 | En modo normal completar un pedido nuevo y enviar | Se crea el pedido 1006 con el modal "Pedido enviado" (regresión de P5) | Se abre el modal "Pedido enviado" con "Pedido N° 1006 enviado con éxito." y la lista pasa a 6 pedidos (1001 a 1006). Tras Aceptar, el formulario se vacía, el título sigue "Pedidos" y el foco va a Nombre. Sin captura | OK |
| CP14 | Validación | Positivo | 5 | Editar un pedido y luego eliminar otro desde Pedidos Ingresados | Ambas acciones funcionan y la tabla muestra los datos actualizados | Se editó el 1001 (teléfono +56999999999) y desde Pedidos Ingresados se eliminó el 1003 con Confirmar. La tabla queda con 4 pedidos (1001, 1002, 1004 y 1005) y el 1001 muestra el teléfono nuevo. Sin errores en consola. Sin captura | OK |
| CP15 | Validación | Negativo | 5 y 10 | Iniciar sesión como `admin` y abrir `views/pedidos.html?editar=1001` por URL | Modal "Acceso restringido" en el dashboard | Con sesión `admin` la página termina en `dashboard.html` y muestra el modal "Acceso restringido". Sin errores en consola. Sin captura | OK |
| CP16 | Validación | Límite | 5 | Probar el modo edición a 375 y 320 px | Sin scroll horizontal de la página; la tabla se desplaza solo en su contenedor | A 375 px y a 320 px el ancho de la página es igual al de la ventana (375/375 y 320/320). La tabla mide 560 px dentro de un contenedor de 343 px y de 288 px con su propio scroll. Captura a 375 px: `P8-CP16-responsivo-375.png` | OK |
| CP17 | Verificación | Positivo | 1, 2 y 10 | `git diff --ignore-space-at-eol js/layout.js js/auth.js js/auth-guard.js js/data.js js/validaciones.js js/modal.js js/pedidos-ingresados.js` | Sin cambios en los 7 archivos | Sin salida (sin cambios) en los 7 archivos. `git diff --ignore-space-at-eol --stat` solo lista `js/pedidos.js`; tampoco hubo cambios en `js/app.js`, `js/pedido-detalle.js` ni `views/pedidos.html`. Sin captura | OK |
| CP18 | Verificación | Positivo | 5 | Búsqueda de `<style`, `onclick`, `style="`, `fetch(` e `innerHTML` en los archivos y consola abierta en el modo edición | 0 resultados y consola sin errores | 0 coincidencias en `js/pedidos.js` y `views/pedidos.html`. La consola quedó sin errores al abrir el modo edición, con parámetros inválidos, al enviar, con Borrar y con el perfil admin. Sin captura | OK |

---

## P9 - Tarjetas del dashboard del perfil user (RIU 2), opcional

- **Fecha:** 28-11-2026
- **Herramienta:** Copilot + Claude + correciones manuales
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 3 / RIU 2
- **Origen:** pendiente que dejó el P3-b ("las tarjetas con cifras se programan en los Hitos 3 y 4, cuando existan datos"). Usa los pedidos de `js/data.js`. Se alinea con MK_04. Las tarjetas del perfil admin quedan para el Hito 4.
- **Archivos afectados:** `js/app.js` (se extiende) y `css/styles.css` (solo reglas nuevas). No se modifican `js/layout.js`, `js/auth.js`, `js/auth-guard.js` ni los módulos del P4.

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), especializado en paneles de resumen (dashboards) accesibles y código simple y comentado para estudiantes principiantes.

E – ENFOQUE
Continuamos el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Estamos en el Hito 3, perfil user. Este prompt (P9, opcional) programa las dos tarjetas con cifras del dashboard del perfil user, que quedaron pendientes en el P3-b porque aún no existían datos. Estado actual del proyecto (NO se reescribe):
- Plantilla base: js/layout.js genera una sola vez el HEAD y el FOOT, arma los menús según el perfil de la sesión y marca la vista actual con aria-current="page". También crea el botón Cerrar sesión (id="btn-logout"). NO se modifica.
- Login y sesión: index.html y js/auth.js. Contrato de sesión: sessionStorage["sesion"] = {"usuario": "...", "nombre": "...", "perfil": "admin" | "user"}. Usuarios de prueba: admin / admin1234 y user / user1234 (el user se llama "User Mercado Sur"). NO se modifica.
- Control de acceso: js/auth-guard.js (en el <head> de las 6 vistas, sin defer) oculta la página hasta confirmar el acceso, redirige si no hay sesión y bloquea con el modal "Acceso restringido" a un perfil que abre la vista del otro (el perfil user solo puede usar dashboard, pedidos y pedidos-ingresados). NO se modifica.
- Cada vista de views/ tiene <body data-raiz="../" data-vista="..."> (dashboard, pedidos, pedidos-ingresados, productos, producto-form o procesamiento) y contiene <header id="app-header">, <main id="contenido" class="contenido-principal"> y <footer id="app-footer">. Los scripts van al final del <body>: primero layout.js y luego auth.js, y después los propios de la vista.
- css/styles.css ya define los tokens (--azul-marca #0057B8, --blanco, --campo #CCD8E8, --texto-principal #1F1F1F, --texto-secundario #595959, --rojo #DB0B00, --gris-deshabilitado #9E9E9E, --tam-titulo 20px, --tam-texto 14px, fuente Geist local) y estas clases: .contenido-principal, .contenedor-vacio (marcador de 40 px de alto), .login__campo (etiqueta + campo), .login__entrada (campo con ícono a la izquierda y borde azul al enfocar), .login__error, .login__nota ("* Campos obligatorios"), .modal-capa, .modal, .modal__icono, .modal__titulo, .modal__mensaje, .modal__acciones, .panel-encabezado y .panel-bienvenida. Los enlaces (a) heredan el color del texto y ya tienen un anillo de foco global (a:focus-visible: contorno de 3 px en --azul-marca).
- js/app.js solo actúa en el dashboard (data-vista="dashboard") con sesión válida: cambia el <h1> a "Panel de usuario" o "Panel de administrador", lo agrupa en una fila .panel-encabezado con el saludo "Bienvenido, nombre" (.panel-bienvenida), la inserta al principio de <main id="contenido"> y NO programa las tarjetas. En este prompt js/app.js SÍ se extiende (es el único archivo JS que se modifica). views/dashboard.html ya carga data.js antes de app.js (P4) y trae, después del <h1>, un <div class="contenedor-vacio"> que NO se modifica ni se elimina.

Módulos compartidos que entregó el P4 (ya existen; NO se reescriben ni se modifican):
- js/data.js expone window.Datos. Es el ÚNICO archivo que usa localStorage (claves "ms_productos" y "ms_pedidos", en JSON):
  Datos.listarProductos() devuelve una copia del arreglo de productos {numero, nombre, cantidad, valor, estado} (estado: "Habilitado" o "Deshabilitado").
  Datos.listarProductosPedibles() devuelve solo los productos con estado "Habilitado" y cantidad mayor que 0.
  Datos.listarPedidos() devuelve una copia del arreglo de pedidos, ordenado por numero ascendente.
  Datos.obtenerPedido(numero) devuelve el pedido o null (compara con Number()).
  Datos.guardarPedido(pedido) si pedido.numero es null crea el pedido con el siguiente número (mínimo 1001); si el número ya existe, lo actualiza; si se entrega un número que no existe, crea el pedido con ese mismo número; devuelve el pedido guardado.
  Datos.eliminarPedido(numero) devuelve true o false.
  Datos.calcularTotal(detalle) devuelve la suma de valorVenta.
  Datos.restablecer() vuelve a cargar los datos de prueba.
  Un pedido es {numero, nombre, run, telefono, correo, direccion, detalle: [{cantidad, productoNumero, producto, valorUnitario, valorVenta}], total}.
- js/validaciones.js expone window.Validaciones. nombre(t), run(t), telefono(t), correo(t), direccion(t) y cantidad(v) devuelven {valido: boolean, mensaje: string} (mensaje vacío si es válido). formatearCLP(n) devuelve texto como "$1.200". normalizar(t) devuelve el texto en minúsculas y sin tildes. contiene(textoCompleto, busqueda) devuelve true si el texto contiene la búsqueda de forma consecutiva, sin distinguir mayúsculas ni tildes.
- js/modal.js expone window.Modal.mostrar({tipo, titulo, mensaje, textoAceptar, textoCancelar, alAceptar, alCancelar, alCerrar}). tipo es "error", "exito", "aviso" o "confirmar". Solo hay un modal abierto a la vez. Escape equivale a Aceptar en los modales de un botón y a Cancelar en "confirmar". Modal.estaAbierto() devuelve true o false.
- css/styles.css: tokens --gris-calculado (#E5E5E5) y --borde-tabla (#D9D9D9); botones .boton con las variantes .boton--azul, .boton--rojo y .boton--borde (todos con estado :disabled); y los modificadores .modal--exito y .modal--aviso.

Requerimientos que se implementan (texto del documento de requerimientos):
- RIU 2: una vez logado, se carga una vista tipo dashboard cuyo BODY muestra "Bienvenido USUARIO".
- RIU 5: la vista Pedidos Ingresados muestra los pedidos ingresados en la vista Pedidos.
- RIU 9: el perfil user solo ve Home, Pedidos y Pedidos Ingresados.

Mockups de referencia:
- MK_04 (dashboard user): debajo del encabezado, dos tarjetas lado a lado con borde fino y esquinas redondeadas. Tarjeta 1: título "Pedidos Ingresados", una cifra grande en azul (5), el texto "registrados" y el enlace subrayado "Ver pedidos". Tarjeta 2: título "Último pedido", una cifra grande en azul (1005), el texto "ingresado" y el enlace subrayado "Ver pedido 1005". Medidas tomadas del mockup en su tamaño real (lienzo de 1920 px): separación entre tarjetas 24 px, relleno 32 px, borde de 1 px en #E5EBF3, esquinas de 8 px, título de 20 px, cifra de 72 px, texto de 14 px, enlace de 16 px y alto de cada tarjeta de unos 232 px.

Restricciones técnicas:
- HTML5, CSS3 y JavaScript puro (ES6+). Prohibido usar frameworks, librerías o CDN. Sin módulos ES (type="module"): el proyecto se abre con doble clic o con Live Server y los archivos comparten objetos globales (window.Datos, window.Validaciones, window.Modal).
- Prohibido CSS o JS embebido: nada de <style>, <script> con código dentro del HTML, atributos onclick ni style="". Para cambiar estilos desde JS usa clases CSS.
- Prohibido usar fetch().
- Prohibido usar innerHTML: crea los elementos con createElement y textContent.
- Rutas relativas: en views/ llevan ../ y se leen de data-raiz.
- Tokens de diseño existentes; no agregues colores fuera de los tokens (salvo los que el prompt indique expresamente).
- Comentarios en español y código simple, con funciones pequeñas y nombres claros.

C – CLARIDAD EN LA TAREA
Programa las tarjetas del dashboard del perfil user. Los únicos archivos que se modifican son js/app.js (se extiende) y css/styles.css (solo reglas nuevas al final). No modifiques views/dashboard.html, js/layout.js, js/auth.js, js/auth-guard.js ni los módulos compartidos del P4. No programes las tarjetas del perfil admin (son del Hito 4) y no cambies el encabezado del dashboard ni el modal de acceso restringido. Cumple estas condiciones verificables:

1. En js/app.js (completo, con lo que ya tiene más lo nuevo, sin cambiar el código existente del encabezado): solo cuando data-vista es "dashboard" y el perfil de la sesión es "user", crea con createElement un contenedor <div class="panel-tarjetas"> con dos tarjetas (<section class="tarjeta" aria-labelledby="...">) y colócalo dentro de <main id="contenido"> justo después de la fila .panel-encabezado, es decir, antes del marcador .contenedor-vacio, que se deja donde está (por ejemplo con principal.insertBefore(contenedor, fila.nextSibling)). No uses appendChild al final de <main>, porque las tarjetas quedarían debajo del marcador y con un hueco de 40 px. Con el perfil admin no se crea ninguna tarjeta. Usa una función pequeña para crear cada tarjeta y no repitas el código de las dos.

2. Tarjeta "Pedidos Ingresados" (el id del <h2> es "titulo-tarjeta-pedidos" y el de aria-labelledby de la sección es el mismo): <h2> con el título, la cifra Datos.listarPedidos().length en un <p class="tarjeta__cifra">, el texto "registrados" en un <p class="tarjeta__texto"> y un enlace <a class="tarjeta__enlace" href="pedidos-ingresados.html"> con el texto "Ver pedidos".

3. Tarjeta "Último pedido" (id del <h2>: "titulo-tarjeta-ultimo"): <h2> con el título, la cifra con el mayor número de pedido (el último de Datos.listarPedidos(), que va ordenado ascendente) en un <p class="tarjeta__cifra">, el texto "ingresado" en un <p class="tarjeta__texto"> y un enlace <a class="tarjeta__enlace" href="pedidos-ingresados.html"> con el texto "Ver pedido [número]". El enlace lleva a la vista Pedidos Ingresados sin seleccionar nada.
- Si no hay pedidos: la primera tarjeta muestra la cifra "0" con el texto "registrados" y su enlace; la segunda muestra el guion "–" como cifra, el texto "sin pedidos" y no muestra enlace.

4. Datos al día: las cifras se calculan al cargar el dashboard y también cuando la página se restaura con el botón Atrás (el guardia ya recarga la página en ese caso, no repitas ese código). Las cifras salen de Datos (llama a Datos.listarPedidos() una sola vez); no las escribas fijas.

5. css/styles.css: agrega al final solo las reglas nuevas, con un comentario "Tarjetas del dashboard (P9)", con estos valores medidos en MK_04:
- .panel-tarjetas: display grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap de 24 px.
- .tarjeta: borde de 1 px sólido #E5EBF3 (azul de marca al 10 %; es el único color nuevo permitido, escríbelo directo con un comentario); border-radius de 8 px; padding de 32 px.
- .tarjeta h2: margin 0 0 11px; font-size var(--tam-titulo); font-weight 600; line-height 1.
- .tarjeta__cifra: margin 0 0 8px; font-size 72px; font-weight 700; line-height 1; color var(--azul-marca); overflow-wrap anywhere (para que una cifra muy larga no desborde la tarjeta).
- .tarjeta__texto: margin 0 0 15px; font-size var(--tam-texto); line-height 20px; color var(--texto-secundario).
- .tarjeta__enlace: display inline-block; font-size 16px; line-height 20px; color var(--azul-marca); text-decoration underline. No redefinas el anillo de foco: se usa el global a:focus-visible.
- @media (max-width: 700px): .panel-tarjetas pasa a una sola columna (grid-template-columns: minmax(0, 1fr)).
Con esto cada tarjeta mide unos 232 px de alto (como MK_04) cuando tiene enlace. No reutilices ni cambies las reglas existentes.

6. Accesibilidad y responsivo: contraste mínimo WCAG AA; cada tarjeta es una región con su título (section + aria-labelledby); los enlaces tienen un texto claro y el orden del teclado es "Ver pedidos" y luego "Ver pedido [número]". Las tarjetas ocupan el ancho de .contenido-principal, igual que el encabezado. Sin scroll horizontal en anchos de 375 y 320 px.

7. Verificación (no programes nada nuevo): confirma en la checklist que el encabezado ("Panel de usuario" y el saludo), el modal "Acceso restringido" (que se abre sobre este mismo dashboard), el menú del perfil user y el botón Cerrar sesión siguen funcionando igual.

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:
1. Cómo agregas las tarjetas sin tocar la lógica que ya tiene app.js (encabezado y modal) y por qué las insertas justo después de .panel-encabezado y no al final de <main>.
2. Cómo obtienes la cifra del último pedido y qué muestras cuando no hay pedidos.
3. Cómo te aseguras de que las tarjetas del admin no se creen.
Después de esta explicación, entrega el código.

E – ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, encabezado por su ruta exacta:
- js/app.js (completo).
- css/styles.css (solo las reglas nuevas, indicando que se agregan al final).
Confirma en una línea que no se modificó ningún otro archivo. Comentarios claros en español dentro del código. Al final agrega:
(a) Una lista breve de supuestos técnicos.
(b) Una checklist que verifique una por una las 7 condiciones de la sección C.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos, textos ni reglas que no estén justificados por los requerimientos, los mockups o este prompt.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

### Resultado generado

Copilot modificó dos archivos: `js/app.js` (57 líneas agregadas, 0 quitadas) y `css/styles.css` (51 líneas agregadas, 0 quitadas). No se modificó ningún otro archivo; se verificó con `git diff --ignore-space-at-eol`.
- `js/app.js`: se agregó la función `crearTarjeta(titulo, idTitulo, cifra, texto, textoEnlace)`, que arma con `createElement` una `<section class="tarjeta" aria-labelledby="...">` con su `<h2>`, la cifra, el texto y, si corresponde, el enlace. Dentro del `DOMContentLoaded` existente, y solo con perfil `user`, llama una sola vez a `Datos.listarPedidos()`, calcula la cantidad y el número del último pedido, crea el contenedor `<div class="panel-tarjetas">` con las dos tarjetas y lo inserta con `principal.insertBefore(tarjetas, fila.nextSibling)`, es decir, justo después de `.panel-encabezado` y antes de `.contenedor-vacio`. Sin pedidos, la primera tarjeta muestra "0" y la segunda "–" con "sin pedidos" y sin enlace. El código del encabezado no se tocó.
- `css/styles.css`: al final se agregó el bloque "Tarjetas del dashboard (P9)" con `.panel-tarjetas`, `.tarjeta`, `.tarjeta h2`, `.tarjeta__cifra`, `.tarjeta__texto`, `.tarjeta__enlace` y la regla `@media (max-width: 700px)` de una sola columna. El único color nuevo es `#E5EBF3`, permitido por el prompt.
El código cumplió las 7 condiciones del prompt y no produjo errores en la consola. Sin embargo, las tarjetas quedaron angostas respecto de MK_04 (ver "Problemas detectados").

### Problemas detectados al probarlo

- Las tarjetas y el encabezado del dashboard quedaban centrados en un ancho máximo de 1200 px, mientras que en MK_04 (y en MK_05, el dashboard del admin) el título se alinea con el logo, el saludo con el botón Cerrar sesión y las tarjetas ocupan todo ese ancho (de 64 a 1856 px en un lienzo de 1920 px). La causa: `.contenido-principal` tiene `max-width: 1200px`, y el prompt P9 pedía que las tarjetas ocuparan "el ancho de .contenido-principal", lo que contradecía el mockup. Las vistas Pedidos y Pedidos Ingresados sí van centradas en los mockups, por lo que la corrección se limitó al dashboard. Se corrigió (ver "Correcciones manuales").
- Fuera de esa diferencia, no se detectaron errores en el código generado. Se probaron en Chromium (Playwright) las cifras y los enlaces, Enter sobre un enlace, el orden de Tab y el anillo de foco, el botón Atrás, un pedido nuevo, eliminar el último pedido, datos guardados en orden inverso, la lista de pedidos vacía, datos corruptos en el almacenamiento, el perfil admin, el modal "Acceso restringido", anchos de 1920, 1280, 701, 700, 375 y 320 px y un nombre de 255 caracteres sin espacios. Todo dio el resultado esperado y sin errores en consola.
- Observaciones que no requirieron corrección: (1) cada tarjeta mide 233 px de alto y no 232 px, por el borde de 1 px; el prompt decía "unos 232 px"; (2) el header del mockup es más alto que el implementado (unos 144 px frente a unos 112 px); viene del P3 y no se modificó en este prompt.
- Limitaciones: (1) las pruebas automáticas se hicieron en Chromium con Playwright abriendo los archivos con `file://`; no se probó en Firefox ni en un celular real; (2) las medidas con el ancho completo se tomaron sobre una copia del proyecto con la misma regla CSS de la corrección, y el equipo lo verificó después en su navegador; (3) en la prueba automática del pedido nuevo el pedido se guardó con `Datos.guardarPedido`; el envío desde el formulario de Pedidos lo repitió el equipo al tomar la captura de CP03; (4) la comparación visual con MK_04 se hace con las capturas.

### Correcciones manuales

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| 1 | El título, el saludo y las tarjetas quedaban centrados en 1200 px de ancho máximo; en MK_04 y MK_05 ocupan todo el ancho del header (de 64 px a 64 px de cada borde) | `css/styles.css` | Al final se agregó `body[data-vista="dashboard"] .contenido-principal { max-width: none; padding-right: 64px; padding-left: 64px; }` y, dentro de `@media (max-width: 700px)`, la misma regla con 16 px de relleno | El título queda alineado con el logo y el saludo con Cerrar sesión, como en el mockup. El selector con `data-vista` limita el cambio al dashboard (Pedidos y Pedidos Ingresados siguen centrados como en sus mockups) y no se tocó `views/dashboard.html`. En móvil hace falta la segunda regla porque el selector con `data-vista` pesa más que la regla móvil existente |

### Validación

Las capturas de cada prueba se guardan en `docs/evidencias/` con el formato `P9-CPxx-nombre.png`.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Validación | Positivo | 2 y 5 | Entrar como `user` con los datos de prueba y mirar el dashboard | Debajo del encabezado hay dos tarjetas (MK_04): "Pedidos Ingresados" con la cifra 5 y "registrados", y "Último pedido" con la cifra 1005 e "ingresado", con los enlaces "Ver pedidos" y "Ver pedido 1005" | El título es "Panel de usuario" y el saludo "Bienvenido, User Mercado Sur". Las tarjetas muestran "Pedidos Ingresados · 5 · registrados · Ver pedidos" y "Último pedido · 1005 · ingresado · Ver pedido 1005". Tras la corrección N° 1 a 1920 px el título empieza en x=64 (como el logo), el saludo termina en x=1856 (como Cerrar sesión) y las tarjetas van de 64 a 948 y de 972 a 1856 px, con 24 px entre ellas y 233 px de alto. Las tarjetas quedan antes del marcador `.contenedor-vacio`. Captura: `P9-CP01-dashboard-user.png` | OK |
| CP02 | Validación | Positivo | 5 | Hacer clic en "Ver pedidos" y en "Ver pedido 1005" | Ambos llevan a Pedidos Ingresados, sin ninguna fila seleccionada | Ambos enlaces tienen `href="pedidos-ingresados.html"` y llevan a esa vista, con 0 filas seleccionadas. Con Enter sobre el enlace también navega. Sin captura | OK |
| CP03 | Validación | Positivo | 4 y 5 | Enviar un pedido nuevo desde Pedidos (queda el 1006) y volver al dashboard | Las tarjetas muestran 6 y 1006, con el enlace "Ver pedido 1006" | Tras guardar un pedido nuevo y recargar el dashboard, las tarjetas muestran 6 y 1006, con "Ver pedido 1006". Captura: `P9-CP03-tarjetas-pedido-1006.png` | OK |
| CP04 | Validación | Positivo | 2 | Recorrer el dashboard con Tab | El orden es "Ver pedidos", "Ver pedido 1005" y luego el menú, y los enlaces muestran el anillo de foco | El primer Tab desde el título va a "Ver pedidos", el segundo a "Ver pedido 1005" y luego a Home, Pedidos y Pedidos Ingresados. El anillo de foco es el global (contorno sólido de 3 px en azul de marca). Sin captura | OK |
| CP05 | Validación | Límite | 4 | Dejar la lista de pedidos vacía y recargar el dashboard | Primera tarjeta con "0", "registrados" y su enlace; segunda con "–", "sin pedidos" y sin enlace | La primera tarjeta muestra "0 · registrados · Ver pedidos" y la segunda "– · sin pedidos" sin enlace (hay 1 enlace en total). Las dos tarjetas siguen midiendo 233 px de alto. Captura: `P9-CP05-sin-pedidos.png` | OK |
| CP06 | Validación | Límite | 4 y 5 | Eliminar el 1005 y recargar; guardar los pedidos en orden inverso y recargar | Tras eliminar el 1005 muestra 4 y 1004; con los pedidos en orden inverso sigue mostrando 5 y 1005 | Tras eliminar el 1005 las tarjetas muestran 4 y 1004. Con la lista guardada en orden inverso muestran 5 y 1005 (`Datos.listarPedidos()` la entrega ordenada). Sin captura | OK |
| CP07 | Validación | Límite | 4 | Entrar a Pedidos Ingresados con "Ver pedidos" y volver con el botón Atrás | El dashboard se muestra una sola vez, sin tarjetas ni encabezado duplicados | Tras Atrás hay 1 `.panel-tarjetas` y 1 `.panel-encabezado`. Sin captura | OK |
| CP08 | Validación | Negativo | 2 | Iniciar sesión como `admin` y abrir el dashboard | Título "Panel de administrador" y saludo, sin tarjetas | El título es "Panel de administrador", hay 0 elementos `.panel-tarjetas` o `.tarjeta` y el marcador `.contenedor-vacio` sigue en su lugar. Tras la corrección N° 1 el título también queda alineado con el logo y el saludo con Cerrar sesión. Captura: `P9-CP08-admin-sin-tarjetas.png` | OK |
| CP09 | Validación | Negativo | 9 y 10 | Con `user` abrir `views/productos.html`; con `admin` abrir `views/pedidos.html?editar=1001` | Redirección al dashboard con el modal "Acceso restringido" sobre el panel; con Escape el foco vuelve al título | En ambos casos la página termina en `dashboard.html` con el modal "Acceso restringido". En el caso del `user` las 2 tarjetas siguen detrás del modal, y con Escape el foco vuelve al título "Panel de usuario". Sin captura | OK |
| CP10 | Validación | Límite | 2 | Ver el dashboard del `user` a 701, 700, 375 y 320 px | Dos columnas hasta 701 px y una sola desde 700 px; sin scroll horizontal; 16 px de margen en móvil | A 701 px hay 2 columnas; a 700, 375 y 320 px, una sola. En los cuatro anchos el ancho de la página es igual al de la ventana (sin scroll horizontal) y en móvil el título, el saludo y las tarjetas empiezan en x=16, como el header. Captura a 375 px: `P9-CP10-responsivo-375.png` | OK |
| CP11 | Validación | Límite | 2 | Entrar con un nombre de 255 caracteres sin espacios a 320 px | El saludo no genera scroll horizontal | Con `nombre` de 255 caracteres el ancho de la página sigue siendo 320/320. Sin captura | OK |
| CP12 | Verificación | Positivo | 2 y 10 | `git diff --ignore-space-at-eol` de los archivos protegidos y de las vistas | Solo cambian `js/app.js` (extendido a propósito en este prompt) y `css/styles.css`; el resto sin cambios | Entre el registro del P8 y el commit del código de IA del P9, `git diff --ignore-space-at-eol --stat` lista solo `css/styles.css` (51 líneas) y `js/app.js` (57 líneas), todas agregadas. `js/layout.js`, `js/auth.js`, `js/auth-guard.js`, `js/data.js`, `js/validaciones.js`, `js/modal.js`, `js/pedidos.js`, `js/pedido-detalle.js`, `js/pedidos-ingresados.js` y las vistas no cambian. La corrección agrega 15 líneas a `css/styles.css` y nada más. Sin captura | OK |
| CP13 | Verificación | Positivo | 2 | Búsqueda de `<style`, `onclick`, `style="`, `fetch(` e `innerHTML` en `js/app.js` y `views/dashboard.html`, y consola abierta en el dashboard | 0 resultados y consola sin errores | 0 coincidencias en los 5 casos. En `js/app.js` solo aparece `sessionStorage`, que ya estaba antes del P9 para leer la sesión. El único color nuevo del CSS es `#E5EBF3`. La consola quedó sin errores con `user` y con `admin`. Sin captura | OK |

---

## P10 - Base de datos del admin: productos, producto en uso y procesamiento de pedido (RIU 6 y 7)

- **Fecha:** 28-11-2026
- **Herramienta:** Copilot + Claude 
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 4 / RIU 6 y 7
- **Origen:** primer prompt del Hito 4 (perfil admin). `window.Datos` solo tiene lectura de productos (`listarProductos` y `listarProductosPedibles`) y no guarda el resultado del procesamiento de un pedido. Sin esta base no se pueden programar la vista Productos (P11), el formulario de producto (P12), Procesamiento de Pedido (P13) ni las tarjetas del dashboard del admin (P14).
- **Archivos afectados:** `js/data.js` (se extiende; es el único archivo que se modifica). No se modifica ninguna vista, ni `css/styles.css`, ni los demás archivos JS.
- **Decisiones de diseño (fuera del texto de los RIU):** (1) el resultado del procesamiento se guarda dentro del propio pedido, en el campo opcional `procesamiento`, sin crear una clave nueva en localStorage; (2) un producto está "en uso" si aparece en el detalle de algún pedido guardado (Pedidos, Pedidos Ingresados y Procesamiento leen todos de `ms_pedidos`; no existe otro histórico); (3) `Datos.eliminarProducto` no bloquea un producto en uso, porque los RIU no lo prohíben y los pedidos guardan en su detalle el nombre y el valor; (4) cualquier combinación de V.B. y Enviar cuenta como pedido procesado; (5) los pedidos no descuentan stock, porque los RIU no lo piden.

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en JavaScript puro (ES6+), especializado en capas de datos sobre localStorage sin dependencias y en código simple y comentado para estudiantes principiantes.

E – ENFOQUE
Continuamos el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Estamos en el Hito 4, perfil admin. Este prompt (P10) NO programa ninguna vista: amplía la capa de datos js/data.js para que los siguientes prompts puedan programar la vista Productos (P11), el formulario de producto (P12), Procesamiento de Pedido (P13) y las tarjetas del dashboard del admin (P14). Estado actual del proyecto (NO se reescribe):
- Las vistas del perfil user (dashboard, Pedidos con modo edición y Pedidos Ingresados) están terminadas y usan window.Datos. Las vistas del perfil admin views/productos.html, views/producto-form.html y views/procesamiento.html existen solo como páginas con el menú, el pie y un <h1>. NO se tocan en este prompt.
- Plantilla, login, sesión y control de acceso: js/layout.js, js/auth.js, js/auth-guard.js y js/app.js. NO se modifican.
- js/validaciones.js (window.Validaciones), js/modal.js (window.Modal), js/pedido-detalle.js (window.PedidoDetalle), js/pedidos.js, js/pedidos-ingresados.js y css/styles.css NO se modifican.

Contrato actual de js/data.js (se conserva sin cambiar su comportamiento). El archivo es una función autoejecutable (IIFE) con "use strict" que usa var y funciones con nombre. Es el ÚNICO archivo que usa localStorage, con las claves "ms_productos" y "ms_pedidos" (en JSON). Internamente tiene los arreglos productos y pedidos, los datos de prueba productosPrueba y pedidosPrueba, y las funciones copiar, esArregloDeObjetos, esArregloValido, leerClave, escribirClave y cargarDatos. Expone window.Datos con:
  listarProductos() devuelve una copia del arreglo de productos {numero, nombre, cantidad, valor, estado} (estado: "Habilitado" o "Deshabilitado").
  listarProductosPedibles() devuelve solo los productos con estado "Habilitado" y cantidad mayor que 0.
  listarPedidos() devuelve una copia del arreglo de pedidos, ordenado por numero ascendente.
  obtenerPedido(numero) devuelve el pedido o null (compara con Number()).
  guardarPedido(pedido) si pedido.numero es null crea el pedido con el siguiente número (mínimo 1001); si el número ya existe, lo actualiza; si se entrega un número que no existe, crea el pedido con ese mismo número; recalcula el total y devuelve el pedido guardado.
  eliminarPedido(numero) devuelve true o false.
  calcularTotal(detalle) devuelve la suma de valorVenta.
  restablecer() vuelve a cargar los datos de prueba.
Un pedido es {numero, nombre, run, telefono, correo, direccion, detalle: [{cantidad, productoNumero, producto, valorUnitario, valorVenta}], total}.

Datos de prueba (NO se cambian): 12 productos con los números 3001 a 3013 (falta el 3006; el 3004 Aceite Vegetal 900ml está "Deshabilitado" con cantidad 0) y 5 pedidos con los números 1001 a 1005. Los productos que aparecen en el detalle de esos pedidos son 3001, 3002, 3003, 3005, 3007, 3009, 3010, 3011 y 3013. Los productos 3004, 3008 y 3012 no aparecen en ningún pedido.

Requerimientos que se implementan (texto del documento de requerimientos):
- RIU 6: la vista Productos muestra los productos en una tabla con PRODUCTO_NUMERO, NOMBRE, CANTIDAD, VALOR y ESTADO, y permite ingresar, editar y eliminar. Reglas: los productos no se podrán deshabilitar en el selector Estado si están siendo usados en las vistas Pedidos, Pedido Ingresado o Procesamiento de Pedido. El valor de un producto se puede modificar siempre y cuando no esté deshabilitado y no sea usado en las vistas Pedidos ni Pedido Ingresado, ni en el histórico de estas vistas. Si un producto llega a tener cantidad cero, queda deshabilitado automáticamente, impidiendo ser usado en Pedidos, Pedido Ingresado o Procesamiento de Pedido.
- RIU 7: la vista Procesamiento de Pedido tiene dos pasos. Paso 1: listado de pedidos ingresados con selección de uno solo y botón Procesar. Paso 2 (Visto Bueno): los datos del pedido en solo lectura y los selectores V.B. (Sí / No / Pendiente) y Enviar (Producción / Bodega); Aceptar queda restringido hasta completar ambos selectores.

Mockups de referencia (solo para entender para qué se usan los datos; este prompt no dibuja nada):
- MK_13 y MK_16 (Productos): tabla con el producto 3004 en gris por estar deshabilitado, y el modal de confirmación al eliminar un producto.
- MK_30 y MK_31 (Ingresar y Editar Producto): el Producto Número se escribe a mano (el mockup usa el 3006); en MK_31 el valor del producto 3002 está bloqueado y aparece la nota "Producto en uso: no se puede modificar el valor ni deshabilitar".
- MK_19, MK_19 B, MK_20, MK_21, MK_33 y MK_37 (Procesamiento de Pedido): el Paso 1 lista los pedidos ingresados; el modal final dice "Pedido procesado correctamente" y "Pedido N° 1001 · V.B.: Sí · Enviado a: Producción".
- MK_05 (dashboard del admin): tarjetas "Productos" (12 registrados) y "Procesamiento de Pedido" (5 pedidos por procesar).

Restricciones técnicas:
- JavaScript puro (ES6+). Prohibido usar frameworks, librerías o CDN. Sin módulos ES (type="module"): el proyecto se abre con doble clic o con Live Server.
- Prohibido fetch() e innerHTML. Prohibido crear archivos nuevos.
- js/data.js sigue siendo el único archivo que usa localStorage y se mantienen las dos claves "ms_productos" y "ms_pedidos". No se crean claves nuevas.
- Mantén el estilo del archivo existente (IIFE, "use strict", var y funciones con nombre). Comentarios en español y código simple, con funciones pequeñas y nombres claros.

C – CLARIDAD EN LA TAREA
Amplía js/data.js. El único archivo que se modifica es js/data.js: no modifiques ninguna vista, ningún otro archivo JS ni css/styles.css. Conserva sin cambios el código y el comportamiento existentes (datos de prueba, validación del almacenamiento y todas las funciones actuales de window.Datos), salvo el único cambio indicado en la condición 5. Cumple estas condiciones verificables:

1. Datos.obtenerProducto(numero): devuelve una copia del producto con ese número o null si no existe. Compara con Number(), igual que obtenerPedido.

2. Datos.guardarProducto(producto): guarda un producto en ms_productos y devuelve una copia del producto guardado.
- Si producto no es un objeto, devuelve null y no guarda nada.
- Convierte numero, cantidad y valor con Number(). El nombre se guarda tal como llega, sin modificarlo.
- Si producto.numero es null o undefined, crea el producto con el siguiente número: el mayor número existente más 1, con mínimo 3001.
- Si el número ya existe, actualiza ese producto (conserva su posición); si no existe, lo crea con ese mismo número. Después de crear, deja el arreglo ordenado por numero ascendente.
- Regla RIU 6 (cantidad cero): si la cantidad es 0, el estado queda siempre "Deshabilitado", aunque llegue "Habilitado". Para el resto, el estado queda "Deshabilitado" si llega "Deshabilitado" y "Habilitado" en cualquier otro caso.
- No valida formatos ni las reglas de producto en uso: eso lo hace el formulario en el P12.

3. Datos.eliminarProducto(numero): elimina el producto, guarda ms_productos y devuelve true; si no existe devuelve false. No bloquea los productos en uso (decisión de diseño documentada: los pedidos guardan el nombre y el valor en su detalle).

4. Datos.productoEnUso(numero): devuelve true si el detalle de algún pedido guardado tiene una línea con Number(productoNumero) igual a Number(numero), y false en cualquier otro caso (incluido un producto que no existe o un pedido con detalle que no es un arreglo). Comenta en el código que Pedidos, Pedidos Ingresados y Procesamiento de Pedido leen todos de ms_pedidos, por lo que este es el único "uso" que existe.

5. Procesamiento de pedido (RIU 7). Un pedido puede tener el campo opcional procesamiento = {vistoBueno: "Sí" | "No" | "Pendiente", enviarA: "Producción" | "Bodega"}. Si el campo no existe, el pedido está "por procesar". No agregues el campo a los datos de prueba (los 5 pedidos de prueba quedan por procesar).
- Datos.listarPedidosPorProcesar(): devuelve una copia de los pedidos que no tienen procesamiento, ordenada por numero ascendente.
- Datos.procesarPedido(numero, vistoBueno, enviarA): si el pedido no existe, o vistoBueno no es uno de "Sí", "No" o "Pendiente", o enviarA no es "Producción" o "Bodega", devuelve null y no cambia nada. En caso contrario guarda en ese pedido procesamiento = {vistoBueno, enviarA} (si ya tenía uno, lo reemplaza), guarda ms_pedidos y devuelve una copia del pedido. Cualquier combinación válida cuenta como pedido procesado.
- Único cambio permitido en una función existente: Datos.guardarPedido, cuando actualiza un pedido que ya existe, debe conservar el procesamiento que ese pedido ya tenía (para que editar un pedido desde Pedidos Ingresados no borre su procesamiento). El resto de guardarPedido no cambia. Datos.eliminarPedido no cambia: al eliminar un pedido desaparece también su procesamiento.
- Datos.obtenerPedido y Datos.listarPedidos devuelven el campo procesamiento cuando existe (ya lo hacen al copiar el pedido; no cambies su lógica).

6. window.Datos expone las 5 funciones nuevas (obtenerProducto, guardarProducto, eliminarProducto, productoEnUso, listarPedidosPorProcesar y procesarPedido; son 6 en total) además de las 8 actuales, que siguen igual. Datos.restablecer() deja los 12 productos, los 5 pedidos y todos los pedidos por procesar.

7. Comportamiento que NO cambia (verifícalo): listarProductos, listarProductosPedibles, listarPedidos, obtenerPedido, guardarPedido (crear con número null desde 1001 y actualizar un número existente), eliminarPedido, calcularTotal y restablecer; el modo normal y el modo edición de Pedidos, Pedidos Ingresados y el dashboard del user, que usan estas funciones.

8. Fuera de alcance (no lo programes): vistas, estilos, validaciones del formulario de producto, bloqueo de campos por producto en uso, descuento de stock al enviar pedidos y cualquier cambio en pedido-detalle.js o en las vistas del user.

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:
1. Cómo agregas las funciones nuevas sin cambiar el comportamiento de las existentes y cuál es el único cambio que haces en guardarPedido.
2. Cómo decides el estado de un producto al guardarlo (cantidad 0, estado recibido) y por qué ordenas el arreglo después de crear.
3. Cómo defines que un producto está en uso y por qué alcanza con revisar el detalle de los pedidos guardados.
4. Cómo guardas el procesamiento dentro del pedido y qué pasa con él cuando el pedido se edita o se elimina.
Después de esta explicación, entrega el código.

E – ESTRUCTURA (FORMATO DE SALIDA)
Entrega js/data.js completo (con el código existente sin cambios más lo nuevo) en un bloque de código encabezado por su ruta exacta. Confirma en una línea que no se modificó ningún otro archivo. Comentarios claros en español dentro del código. Al final agrega:
(a) Una lista breve de supuestos técnicos.
(b) Una checklist que verifique una por una las 8 condiciones de la sección C.
(c) Una lista de comandos para probar en la consola del navegador (por ejemplo desde views/dashboard.html, que carga data.js) con el resultado esperado de cada uno: guardar el producto 3006, ponerle cantidad 0, productoEnUso(3002) y productoEnUso(3008), eliminarProducto, listarPedidosPorProcesar antes y después de procesarPedido(1001, "Sí", "Producción"), guardarPedido sobre el 1001 ya procesado y restablecer.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues funciones, campos ni reglas que no estén justificados por los requerimientos, los mockups o este prompt.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

### Resultado generado

Copilot modificó solo `js/data.js` (112 líneas agregadas, 0 quitadas) y expone 6 funciones nuevas en `window.Datos`: `obtenerProducto`, `guardarProducto`, `eliminarProducto`, `productoEnUso`, `listarPedidosPorProcesar` y `procesarPedido`, además de las 8 que ya existían. `guardarProducto` crea con el siguiente número (mínimo 3001) o actualiza, deja el arreglo ordenado y fuerza el estado "Deshabilitado" cuando la cantidad es 0. El resultado del procesamiento se guarda dentro del propio pedido, en el campo opcional `procesamiento` (`{vistoBueno, enviarA}`), sin crear claves nuevas en localStorage. El único cambio en una función existente es `guardarPedido`, que ahora conserva el procesamiento al actualizar un pedido. No se creó ningún archivo ni se tocaron vistas, estilos ni otros scripts.


### Problemas detectados al probarlo

No hubo errores de funcionamiento: las 8 condiciones del prompt se cumplieron y la consola no mostró errores en las 7 páginas. Se anotan cuatro observaciones, ninguna requirió cambiar código:

- **`guardarProducto` no valida formatos (tal como pedía el prompt).** Con cantidad `"abc"` guarda `cantidad: null` y estado "Habilitado"; con cantidad vacía la guarda como 0 y deshabilita el producto. No se modifica `data.js`: el formulario del P12 debe validar número, nombre, cantidad y valor antes de llamar a esta función.
- **Un pedido cuenta como procesado si el campo `procesamiento` existe, aunque valga `null`.** Se comprobó que un pedido guardado con `procesamiento: null` no aparece en "por procesar". Hoy ningún código lo guarda así; en el P13 solo `procesarPedido` puede escribir ese campo.
- **Supuesto: editar un pedido ya procesado sigue permitido y conserva su procesamiento** (V.B. y destino). Los RIU no dicen nada al respecto; se verificó en CP16 y CP22.
- **El catálogo de `data.js` sigue el mockup MK_13** (3008 Azúcar 1kg y 3010 Tallo de Apio), que difiere del texto del prompt P4. Los pedidos de prueba son coherentes con ese catálogo, y las pruebas de producto en uso (CP09) usan el catálogo real.
- **Limitación:** las pruebas se ejecutaron en Chromium. No se probó en Firefox ni en un celular real.

### Correcciones manuales

### Correcciones manuales

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| 1 | Ninguno | — | No hubo correcciones manuales | El código de la IA cumplió las 8 condiciones del prompt, por eso este prompt tiene solo dos commits (código de IA y documentación) |

### Validación

Las capturas de cada prueba se guardan en `docs/evidencias/` con el formato `P10-CPxx-nombre.png`.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Verificación | Positivo | 6 y 7 | En la consola de `views/dashboard.html`: `Object.keys(Datos)` | `window.Datos` expone 14 funciones: las 8 anteriores y las 6 nuevas | Expone 14 funciones: `calcularTotal`, `eliminarPedido`, `eliminarProducto`, `guardarPedido`, `guardarProducto`, `listarPedidos`, `listarPedidosPorProcesar`, `listarProductos`, `listarProductosPedibles`, `obtenerPedido`, `obtenerProducto`, `procesarPedido`, `productoEnUso` y `restablecer`. Captura: `P10-CP01-funciones-datos.png`. | Sí |
| CP02 | Verificación | Positivo | 6 | `Datos.obtenerProducto(3002)`, `obtenerProducto('3002')` y `obtenerProducto(9999)`; luego cambiar el nombre de la copia devuelta | Copia del producto 3002; `null` para 9999; modificar la copia no altera los datos guardados | Devuelve `{numero: 3002, nombre: "Tallarines 400g", cantidad: 85, valor: 1200, estado: "Habilitado"}`; con `'3002'` (texto) también lo encuentra; con 9999 devuelve `null`; al cambiar el nombre de la copia el producto guardado no cambia. Captura: `P10-CP01-funciones-datos.png`. | Sí |
| CP03 | Verificación | Positivo | 6 | `Datos.guardarProducto({numero: null, nombre: "Otro", cantidad: 5, valor: 500, estado: "Habilitado"})` | Se crea con el siguiente número (mayor + 1, mínimo 3001): 3014 | Crea el producto 3014 al final de la lista (13 productos). Captura: `P10-CP03-guardar-producto.png`. | Sí |
| CP04 | Verificación | Positivo | 6 | `Datos.guardarProducto` con `numero: 3006` (no existe en el catálogo) | Lo crea con ese mismo número y la lista queda ordenada por número | Lo crea con el número 3006 y queda entre el 3005 y el 3007 (lista 3001 a 3014 con el 3014 del caso anterior). Captura: `P10-CP03-guardar-producto.png`. | Sí |
| CP05 | Validación | Límite | 6 | Guardar el 3006 con cantidad 0 y estado "Habilitado"; luego probar el estado con cantidad 5 y los valores "Habilitado", "Deshabilitado" y "xyz" | Con cantidad 0 el estado es siempre "Deshabilitado", sin duplicar ni mover el producto y sin salir en `listarProductosPedibles`; con cantidad 5 solo "Deshabilitado" se respeta y cualquier otro valor da "Habilitado" | El 3006 queda "Deshabilitado" con cantidad 0, en la misma posición y sin duplicarse, y deja de salir en `listarProductosPedibles` (11 productos). Con cantidad 5: "Habilitado" da Habilitado, "Deshabilitado" da Deshabilitado y "xyz" da Habilitado; con cantidad 0 queda Deshabilitado con cualquiera. Captura: `P10-CP03-guardar-producto.png`. | Sí |
| CP06 | Verificación | Negativo | 6 | `Datos.guardarProducto('texto')`, `null`, `[]`, `undefined` y `5` | Las cinco devuelven `null` y no se guarda nada | Las cinco devuelven `null` y `ms_productos` queda igual que antes. | Sí |
| CP07 | Verificación | Límite | 6 | `Datos.guardarProducto` con cantidad `'abc'`, con cantidad `''` y con nombre `'  X  '` | Según el prompt no valida formatos y el nombre se guarda sin modificarlo | Con `'abc'` guarda `cantidad: null` y estado "Habilitado"; con `''` guarda cantidad 0 y "Deshabilitado"; el nombre queda sin recortar (`"  X  "`). Cumple lo pedido: la validación de formatos corresponde al formulario del P12 (ver observación en Problemas detectados). | Sí |
| CP08 | Verificación | Positivo | 6 | `Datos.eliminarProducto(3006)`, `eliminarProducto(3014)` y `eliminarProducto(9999)` | `true`, `true` y `false` | Devuelve `true`, `true` y `false`; la lista vuelve a 12 productos y `obtenerProducto(3006)` devuelve `null`. Captura: `P10-CP03-guardar-producto.png`. | Sí |
| CP09 | Verificación | Positivo | 6 | `Datos.productoEnUso` con 3002, `'3002'`, 3010, 3008, 3012, 3004 y 9999 | `true` solo si el producto aparece en el detalle de algún pedido guardado | 3002 (Tallarines) `true`, también con `'3002'`; 3010 (Tallo de Apio, pedido 1004) `true`; 3008 (Azúcar 1kg), 3012, 3004 y 9999 `false`. El catálogo es el real de `data.js`, alineado con MK_13. Captura: `P10-CP09-producto-en-uso.png`. | Sí |
| CP10 | Validación | Límite | 6 | Guardar en `localStorage` pedidos con detalle `null`, con texto y con líneas nulas o incompletas; recargar y llamar a `productoEnUso` | Devuelve `false` sin errores; con una línea válida devuelve `true` | Con tres pedidos así devuelve `false` para 3002 y 9999 sin errores en consola; al agregar un pedido con una línea válida (`productoNumero: "3002"`) devuelve `true`. | Sí |
| CP11 | Validación | Positivo | 6 | `Datos.eliminarProducto(3010)` (producto en uso) y luego `productoEnUso(3010)` y el detalle del pedido 1004 | No se bloquea (decisión de diseño); el pedido conserva su detalle | Devuelve `true` y no se bloquea; `productoEnUso(3010)` sigue en `true`; el pedido 1004 conserva su detalle (Tallo de Apio, Agua Cristal 2L y Huevos Blancos x12) y su total de $15.990. Captura: `P10-CP09-producto-en-uso.png`. | Sí |
| CP12 | Verificación | Positivo | 7 | `Datos.listarPedidosPorProcesar()` con los datos de prueba | Los 5 pedidos en orden ascendente, sin campo `procesamiento` | Devuelve 1001, 1002, 1003, 1004 y 1005 en ese orden y ninguno tiene el campo `procesamiento`. Captura: `P10-CP13-procesamiento.png`. | Sí |
| CP13 | Validación | Positivo | 7 | `Datos.procesarPedido(1001, "Sí", "Producción")` y luego `listarPedidosPorProcesar`, `obtenerPedido(1001)` y `listarPedidos` | Devuelve el pedido con su procesamiento; el 1001 sale de "por procesar"; los pedidos siguen siendo 5 | Devuelve el pedido con `procesamiento: {vistoBueno: "Sí", enviarA: "Producción"}`; "por procesar" pasa a 1002, 1003, 1004 y 1005; `obtenerPedido(1001)` y `listarPedidos` devuelven el campo y siguen siendo 5 pedidos. Captura: `P10-CP13-procesamiento.png`. | Sí |
| CP14 | Verificación | Negativo | 7 | `procesarPedido` con pedido 9999, V.B. "Quizás", destino "Taller", "si" y "bodega" en minúscula, y valores `undefined` | Todas devuelven `null` y no cambia nada | Las seis devuelven `null`; el pedido 1002 no recibe procesamiento y "por procesar" sigue en 5. Captura (muestra tres de estos casos): `P10-CP13-procesamiento.png`. | Sí |
| CP15 | Validación | Límite | 7 | Procesar el 1002 con "No" y "Bodega", el 1003 con "Pendiente" y "Producción", y de nuevo el 1002 con "Sí" y "Producción" | Cualquier combinación válida cuenta como procesado y reprocesar reemplaza el valor anterior | Las tres se aceptan; "por procesar" queda en 1001, 1004 y 1005; la tercera reemplaza el procesamiento anterior del 1002. | Sí |
| CP16 | Validación | Positivo | 5 y 7 | Con el 1001 ya procesado, `Datos.guardarPedido` con otro nombre y otra cantidad | Se actualiza el mismo pedido y conserva su procesamiento | Conserva el número 1001 y su posición; guarda el nombre nuevo y recalcula el total ($10.500); mantiene `procesamiento: {vistoBueno: "Sí", enviarA: "Producción"}` y sigue fuera de "por procesar". Captura: `P10-CP13-procesamiento.png`. | Sí |
| CP17 | Verificación | Positivo | 7 | `Datos.eliminarPedido(1001)` con el pedido ya procesado y luego `obtenerPedido(1001)` | Desaparece el pedido y su procesamiento | Devuelve `true`; `obtenerPedido(1001)` devuelve `null`; quedan 4 pedidos; no reaparece en "por procesar"; una segunda eliminación devuelve `false`. Captura: `P10-CP13-procesamiento.png`. | Sí |
| CP18 | Verificación | Positivo | 6 y 7 | Crear el 3006, procesar el 1001, eliminar el 1003 y ejecutar `Datos.restablecer()` | 12 productos, 5 pedidos y todos por procesar | Quedan 12 productos, 5 pedidos, 5 por procesar y ningún pedido con `procesamiento`. Captura: `P10-CP13-procesamiento.png`. | Sí |
| CP19 | Validación | Límite | 6 y 7 | Crear el producto 3006, procesar el 1001 y recargar la página con F5 | Los datos se mantienen al recargar | Tras recargar siguen el producto 3006 ("Persiste") y el procesamiento del 1001; "por procesar" queda en 4. | Sí |
| CP20 | Verificación | Positivo | 4 y 5 | `guardarPedido` con `numero: null`, `listarProductosPedibles`, `calcularTotal` y los totales de los 5 pedidos de prueba; revisar las claves de `localStorage` | Las funciones existentes siguen igual y no se crean claves nuevas | Crea el pedido 1006 con total $2.400 y sin campo `procesamiento` (6 pedidos); hay 11 productos pedibles; `calcularTotal` de 100 y 250 da 350; los 5 pedidos de prueba mantienen sus totales ($6.900, $8.400, $22.100, $15.990 y $12.750); `localStorage` solo tiene `ms_pedidos` y `ms_productos`. | Sí |
| CP21 | Validación | Límite | 4 y 5 | Guardar `{{` en `ms_productos` y `[1,2]` en `ms_pedidos` y recargar | Se vuelven a sembrar los datos de prueba sin errores | Tras recargar hay 12 productos y 5 pedidos, sin errores en consola. | Sí |
| CP22 | Validación | Positivo | 4, 5 y 9 | Como `user`: enviar un pedido nuevo en Pedidos (2 × Tallarines), ver Pedidos Ingresados, editar el 1001 ya procesado cambiando el teléfono y abrir el dashboard | Los flujos del perfil user siguen funcionando | Pedidos muestra "Pedido enviado" con "Pedido N° 1006 enviado con éxito."; Pedidos Ingresados lista 6 pedidos (el 1006 con $2.400); `pedidos.html?editar=1001` muestra "Editar Pedido N° 1001" y al enviar sale "Pedido actualizado" ("Pedido N° 1001 actualizado con éxito."), siguen 6 pedidos, el teléfono queda `+56999999999` y el procesamiento se conserva; el dashboard muestra 6 registrados y último pedido 1006. | Sí |
| CP23 | Validación | Negativo | 2 y 10 | Login con clave incorrecta, login como `admin`, abrir `views/pedidos.html` como admin y abrir Productos, Formulario de producto y Procesamiento como admin | El login y "Acceso restringido" siguen funcionando | La clave incorrecta muestra el modal "Credenciales incorrectas"; `admin` / `admin1234` entra a "Panel de administrador"; al abrir `views/pedidos.html` como admin redirige al dashboard y muestra el modal "Acceso restringido"; las tres vistas del admin cargan sin errores. | Sí |
| CP24 | Verificación | Positivo | 1, 2 y 10 | `git show --stat` del commit `2acc45e` y `git diff --ignore-space-at-eol` de los archivos protegidos, `pedidos.js`, `pedido-detalle.js`, `pedidos-ingresados.js`, `styles.css`, las vistas e `index.html` | Solo cambió `js/data.js`; el resto sin cambios | El commit cambió solo `js/data.js` (112 inserciones, 0 eliminaciones) y la comparación de los demás archivos no muestra cambios. Captura: `P10-CP24-git-alcance.png`. | Sí |
| CP25 | Verificación | Positivo | 6 y 7 | Búsqueda de `<style`, `onclick`, `style="`, `fetch(` e `innerHTML` en los archivos; consola abierta en las 7 páginas | 0 resultados y consola sin errores | La búsqueda en `.html`, `.js` y `.css` da 0 resultados y la consola no muestra errores en `index.html` ni en las 6 vistas, con sesión `user`, con sesión `admin` y sin sesión. | Sí |

---

## P11 - Vista Productos: tabla, selección única y botones Ingresar, Editar y Eliminar (RIU 6)

- **Fecha:** 28-11-2026
- **Herramienta:** Copilot + Claude
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 4 / RIU 6 y 6.3
- **Origen:** segundo prompt del Hito 4 (perfil admin). Usa las funciones de productos que dejó el P10 en `js/data.js`. Se alinea con MK_13, MK_13b, MK_13c y MK_16. Los botones Ingresar y Editar solo navegan a `producto-form.html`; el formulario es del P12.
- **Archivos afectados:** `views/productos.html`, `js/productos.js` (existe vacío; se llena) y `css/styles.css` (solo reglas nuevas). No se modifica `js/data.js`, ni los archivos protegidos, ni los demás módulos.
- **Decisiones de diseño (fuera del texto de los RIU):** (1) los mockups de Productos repiten el comportamiento de Pedidos Ingresados (RIU 5): casilla con selección única, texto de ayuda y botones Editar y Eliminar deshabilitados hasta seleccionar; (2) el producto Deshabilitado se ve en gris, pero su casilla se puede marcar, porque si no no habría forma de editarlo para volver a habilitarlo; (3) Ingresar siempre está habilitado y navega sin parámetros; Editar navega a `producto-form.html?editar=[número]`; (4) Eliminar no bloquea un producto en uso (decisión del P10: los pedidos guardan nombre y valor en su detalle); (5) el texto de ayuda se oculta con `visibility: hidden` y no con `hidden`, para que los botones no se muevan al seleccionar (MK_13 y MK_13b los muestran en el mismo lugar); (6) se reutilizan las clases `.tabla-pedidos*` del P7 y solo se agrega un modificador `.tabla-productos` para los anchos de columna, el scroll vertical y la fila deshabilitada.

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), especializado en tablas de datos con selección, accesibilidad web (WCAG AA) y código simple y comentado para estudiantes principiantes.

E – ENFOQUE
Continuamos el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Estamos en el Hito 4, perfil admin. Este prompt (P11) programa la vista Productos: la tabla con los productos, la selección de una sola fila y los botones Ingresar, Editar y Eliminar. Estado actual del proyecto (NO se reescribe):
- Plantilla base: js/layout.js genera una sola vez el HEAD y el FOOT, arma los menús según el perfil de la sesión y marca la vista actual con aria-current="page". También crea el botón Cerrar sesión (id="btn-logout"). NO se modifica.
- Login y sesión: index.html y js/auth.js. Contrato de sesión: sessionStorage["sesion"] = {"usuario": "...", "nombre": "...", "perfil": "admin" | "user"}. Usuarios de prueba: admin / admin1234 y user / user1234. NO se modifica.
- Control de acceso: js/auth-guard.js (en el <head> de las 6 vistas, sin defer) oculta la página hasta confirmar el acceso, redirige si no hay sesión y bloquea con el modal "Acceso restringido" a un perfil que abre la vista del otro. Las vistas productos, producto-form y procesamiento son solo del perfil admin. NO se modifica.
- Cada vista de views/ tiene <body data-raiz="../" data-vista="..."> y contiene <header id="app-header">, <main id="contenido" class="contenido-principal"> y <footer id="app-footer">. Los scripts van al final del <body>: primero layout.js y luego auth.js, y después los propios de la vista.
- css/styles.css ya define los tokens (--azul-marca #0057B8, --blanco, --campo #CCD8E8, --texto-principal #1F1F1F, --texto-secundario #595959, --rojo #DB0B00, --gris-deshabilitado #9E9E9E, --gris-calculado #E5E5E5, --borde-tabla #D9D9D9, --tam-titulo 20px, --tam-texto 14px, fuente Geist local), los botones .boton con .boton--azul, .boton--rojo y .boton--borde (todos con estado :disabled), el modal (.modal*, con la regla .modal__mensaje { overflow-wrap: anywhere }) y las reglas de las vistas anteriores. De la vista Pedidos Ingresados (P7) se reutilizan, SIN modificarlas ni duplicarlas: .tabla-pedidos-scroll (contenedor con scroll horizontal), .tabla-pedidos (tabla con table-layout fixed y min-width 640 px), .tabla-pedidos__celda-seleccion, .tabla-pedidos__casilla (casilla propia de 20 × 20 px), .tabla-pedidos__fila--seleccionada, .tabla-pedidos__derecha, .tabla-pedidos__sin-pedidos, .ayuda-seleccion, .pedido-acciones (botones alineados a la derecha) y .detalle-solo-lectores (oculta texto solo visualmente).
- views/productos.html hoy tiene el <h1>Productos</h1>, un <div class="contenedor-vacio"> (un marcador que se elimina) y solo los scripts layout.js y auth.js. js/productos.js existe pero está vacío. views/producto-form.html solo tiene su <h1> (es del P12) y NO se toca.
- Íconos existentes en assets/img/: alerta.svg, usuario.svg, llave.svg, ojo.svg, ojo-oculto.svg, logo.svg, facebook.svg, instagram.svg, linkedin.svg, exito.svg, tarjeta-id.svg, telefono.svg, correo.svg, ubicacion.svg, ayuda.svg, flecha-abajo.svg y flecha-arriba.svg.

Módulos compartidos (ya existen; NO se reescriben ni se modifican):
- js/data.js expone window.Datos. Es el ÚNICO archivo que usa localStorage (claves "ms_productos" y "ms_pedidos"). Para esta vista se usan:
  Datos.listarProductos() devuelve una copia del arreglo de productos {numero, nombre, cantidad, valor, estado} (estado: "Habilitado" o "Deshabilitado").
  Datos.obtenerProducto(numero) devuelve una copia del producto o null.
  Datos.eliminarProducto(numero) elimina el producto y devuelve true; si no existe devuelve false. No bloquea los productos en uso.
  Datos.restablecer() vuelve a cargar los datos de prueba.
- js/validaciones.js expone window.Validaciones. Para esta vista se usa formatearCLP(n), que devuelve texto como "$1.200".
- js/modal.js expone window.Modal.mostrar({tipo, titulo, mensaje, textoAceptar, textoCancelar, alAceptar, alCancelar, alCerrar}). tipo es "error", "exito", "aviso" o "confirmar". Solo hay un modal abierto a la vez. Escape equivale a Aceptar en los modales de un botón y a Cancelar en "confirmar". Al cerrar devuelve el foco al elemento previo salvo que un callback lo mueva.

Datos de prueba (NO se cambian): 12 productos con los números 3001 a 3013 (falta el 3006). El 3004 Aceite Vegetal 900ml está "Deshabilitado" con cantidad 0 y es el único deshabilitado. Los productos son: 3001 Leche Entera 1L (120, $1.190), 3002 Tallarines 400g (85, $1.200), 3003 Arroz Grado 1 1kg (60, $1.500), 3004 Aceite Vegetal 900ml (0, $2.790), 3005 Coca-Cola 1.5L (45, $2.190), 3007 Pan de Molde 500g (70, $1.790), 3008 Azúcar 1kg (90, $1.390), 3009 Agua Cristal 2L (90, $1.050), 3010 Tallo de Apio (40, $890), 3011 Huevos Blancos x12 (35, $3.290), 3012 Yogurt Natural 1L (25, $1.690) y 3013 Detergente Líquido 3L (18, $6.990).

Requerimientos que se implementan (texto del documento de requerimientos):
- RIU 6, Vista Productos: visualizar los datos en formato tipo tabla con los campos PRODUCTO_NUMERO, NOMBRE, CANTIDAD, VALOR y ESTADO. Agregar al final de la Vista Productos tres botones: Ingresar, Editar y Eliminar. Agregar columna de checkbox a la izquierda de la tabla (selección de un solo producto).
- RIU 6.3, Eliminar: modal de confirmación de eliminación.
- Acciones del RIU 6 que aplican a esta vista: el usuario podrá editar o eliminar un registro de la tabla solo al hacer clic en el checkbox de una fila; el sistema prohibirá seleccionar dos filas o más de la tabla simultáneamente; el sistema debe exigir al usuario que escoja o seleccione una fila de la tabla antes de editar o eliminar; si un producto llega a tener cantidad cero, queda deshabilitado automáticamente (eso ya lo hace Datos.guardarProducto; esta vista solo lo muestra).
- RIU 6.1 y 6.2 (formulario de Ingresar y Editar, y las reglas de estado y valor) son del P12; en este prompt solo se navega al formulario.
- RIU 8 y 10: la vista Productos es solo del perfil admin; el perfil user no puede acceder a ella.

Mockups de referencia:
- MK_13 (sin selección): título "Productos"; tabla con encabezado azul y columnas [casilla] · "Producto Número" · "Nombre" · "Cantidad" (alineada a la derecha) · "Valor" (alineada a la derecha, formato CLP) · "Estado". La tabla tiene un alto máximo con scroll vertical propio (se ven unas 7 filas y una barra de desplazamiento) y el encabezado queda fijo. La fila del 3004 se ve con fondo gris #E5E5E5 y texto gris #9E9E9E. Debajo de la tabla el texto de ayuda gris "Seleccione un producto para editar o eliminar". A la derecha, tres botones: Ingresar (azul, habilitado) y Editar y Eliminar DESHABILITADOS (grises).
- MK_13b y MK_13c (con una fila seleccionada, 3001 y 3002): casilla marcada (relleno azul con una marca blanca), fila resaltada en celeste (#CCD8E8), texto de ayuda oculto y los botones Ingresar (azul), Editar (azul) y Eliminar (rojo) habilitados. Los botones quedan exactamente en el mismo lugar que en MK_13.
- MK_16 (modal de eliminación): ícono de alerta, título "Eliminar producto", mensaje "¿Está seguro de que desea eliminar el Producto 3001 – Leche Entera 1L?" y botones Cancelar y Confirmar.

Restricciones técnicas:
- HTML5, CSS3 y JavaScript puro (ES6+). Prohibido usar frameworks, librerías o CDN. Sin módulos ES (type="module"): el proyecto se abre con doble clic o con Live Server y los archivos comparten objetos globales (window.Datos, window.Validaciones, window.Modal).
- Prohibido CSS o JS embebido: nada de <style>, <script> con código dentro del HTML, atributos onclick ni style="". Para cambiar estilos desde JS usa clases CSS.
- Prohibido usar fetch(). Prohibido usar innerHTML: crea los elementos con createElement y textContent.
- Rutas relativas: en views/ llevan ../ y se leen de data-raiz.
- Tokens de diseño existentes; no agregues colores fuera de los tokens.
- Comentarios en español y código simple, con funciones pequeñas y nombres claros.

C – CLARIDAD EN LA TAREA
Programa la vista Productos. No modifiques js/layout.js, js/auth.js, js/auth-guard.js, js/app.js, js/data.js, js/validaciones.js ni js/modal.js. No modifiques js/pedidos.js, js/pedido-detalle.js ni js/pedidos-ingresados.js. No programes el formulario de producto (P12). Usa window.Datos, window.Validaciones y window.Modal. Cumple estas condiciones verificables:

1. views/productos.html (completo): se mantienen <body data-raiz="../" data-vista="productos">, el header, el footer y auth-guard.js en el <head>; después de layout.js y auth.js se agregan data.js, validaciones.js, modal.js y productos.js (en ese orden). Dentro de <main id="contenido" class="contenido-principal">: <h1 id="titulo-productos" tabindex="-1">Productos</h1>, <div id="tabla-productos-contenedor" class="tabla-pedidos-scroll tabla-productos-scroll"></div>, <p id="ayuda-seleccion" class="ayuda-seleccion">Seleccione un producto para editar o eliminar</p> y <div class="pedido-acciones"> con <button type="button" id="btn-ingresar" class="boton boton--azul">Ingresar</button>, <button type="button" id="btn-editar" class="boton boton--azul" disabled>Editar</button> y <button type="button" id="btn-eliminar" class="boton boton--rojo" disabled>Eliminar</button>, en ese orden, alineados a la derecha. Elimina el <div class="contenedor-vacio"> (era solo un marcador).

2. Tabla (se arma con createElement en js/productos.js, con <caption> oculto visualmente "Lista de productos", <thead> y <tbody>). Para ocultar texto solo visualmente reutiliza .detalle-solo-lectores; no crees otra clase. La <table> usa las clases "tabla-pedidos tabla-productos":
- Encabezado azul #0057B8 con texto blanco: una primera columna vacía para las casillas (con <th scope="col"> y el texto "Seleccionar" oculto con .detalle-solo-lectores) y "Producto Número", "Nombre", "Cantidad" (derecha), "Valor" (derecha) y "Estado".
- Una fila por cada producto de Datos.listarProductos(), en orden ascendente por número (ordena la copia en la vista por si acaso). Cada fila tiene un <input type="checkbox"> con aria-label "Seleccionar producto [número]" y las celdas con número, nombre, cantidad (el número tal cual, sin separador de miles), valor con Validaciones.formatearCLP y estado.
- Los productos con estado "Deshabilitado" llevan la clase .tabla-productos__fila--deshabilitada: fondo --gris-calculado y texto --gris-deshabilitado, como el 3004 de MK_13. Su casilla se puede marcar igual que las demás (decisión de diseño: se necesita para editar el producto y volver a habilitarlo). Cuando una fila deshabilitada está seleccionada, se ve con el fondo --campo de la fila seleccionada.
- Si no hay productos, la tabla muestra una sola fila con el texto "No hay productos registrados." ocupando todas las columnas, el texto de ayuda se oculta, Editar y Eliminar quedan deshabilitados e Ingresar sigue habilitado.
- Líneas de la tabla con --borde-tabla. El contenedor tiene un alto máximo de 360 px con scroll vertical propio y el encabezado queda fijo (position: sticky; top: 0) mientras se desplaza el cuerpo, como en MK_13. La tabla tiene un min-width de 720 px (en pantallas angostas se desplaza horizontalmente dentro de su contenedor) y sus celdas parten los textos largos (overflow-wrap: anywhere, ya definido en .tabla-pedidos) para que un nombre de 255 caracteres sin espacios no ensanche la tabla.

3. Selección de una sola fila (mismo comportamiento que Pedidos Ingresados):
- La selección se hace solo con las casillas (no con un clic en la fila). Al marcar una casilla, cualquier otra que estuviera marcada se desmarca, de modo que nunca haya dos filas seleccionadas. Al desmarcar la casilla seleccionada, no queda ninguna fila seleccionada.
- La fila seleccionada se resalta con la clase existente .tabla-pedidos__fila--seleccionada (fondo --campo, MK_13b). El estado marcado es el nativo de la casilla (checked); no agregues aria-checked a un <input type="checkbox"> nativo.

4. Botones y texto de ayuda:
- Editar y Eliminar están deshabilitados (disabled) hasta que haya una fila seleccionada y se vuelven a deshabilitar si se quita la selección. Ingresar está siempre habilitado.
- El texto de ayuda se ve solo cuando hay productos y ninguno está seleccionado. Se oculta con una clase nueva .tabla-productos__ayuda-oculta (visibility: hidden) y NO con el atributo hidden ni con display: none, para que al mostrarse u ocultarse el texto los botones NO cambien de posición (MK_13 y MK_13b los muestran en el mismo lugar). Un cambio de posición haría que se pierda un clic.

5. Botones Ingresar y Editar (solo la parte de esta vista; el formulario es del P12):
- Ingresar: location.href = "producto-form.html" (sin parámetros).
- Editar: con un producto seleccionado, location.href = "producto-form.html?editar=" + número. No guardes nada en sessionStorage ni en localStorage para esto.

6. Botón Eliminar:
- Abre Modal.mostrar({tipo: "confirmar", titulo: "Eliminar producto", mensaje: "¿Está seguro de que desea eliminar el Producto [número] – [nombre]?"}) con los datos del producto seleccionado (sin "N°" y con el guion " – " con espacios, como MK_16).
- Con Cancelar o Escape no pasa nada y la selección se mantiene. Con Confirmar se llama a Datos.eliminarProducto(número) y se vuelve a dibujar la tabla (sin selección y con Editar y Eliminar deshabilitados) aunque la función devuelva false (por ejemplo, si el producto ya no existe); el foco pasa al título "Productos".
- No se bloquea la eliminación de un producto en uso (decisión del P10) y no se agregan modales ni mensajes que no estén en este prompt.

7. js/productos.js (completo): función autoejecutable con "use strict" que solo actúa si data-vista es "productos". Funciones pequeñas con nombres claros (por ejemplo dibujarTabla, seleccionarFila, actualizarBotones). Los datos se leen de Datos al cargar la vista y después de cada eliminación.

8. css/styles.css: agrega solo las reglas nuevas necesarias al final del archivo, con clases que empiecen con .tabla-productos, sin cambiar ninguna regla existente. Reutiliza .tabla-pedidos*, .ayuda-seleccion, .pedido-acciones, .boton*, .detalle-solo-lectores, los tokens y el anillo de foco existente. Lo nuevo es: (a) .tabla-productos-scroll con el alto máximo y el scroll vertical; (b) el encabezado fijo (th con position: sticky; top: 0 y un z-index que lo deje sobre las filas); (c) los anchos de columna de .tabla-productos, escritos con el selector .tabla-pedidos.tabla-productos para ganarle a los anchos por columna del P7: casilla 56 px, Producto Número 16%, Nombre 30%, Cantidad 14%, Valor 16% y Estado 18% (en esta tabla la columna 6 es "Estado", alineada a la izquierda y no a la derecha); (d) .tabla-productos__fila--deshabilitada; (e) .tabla-productos__ayuda-oculta. Ningún texto de los 12 productos de prueba (incluido "Deshabilitado") debe partirse a 1440 px.

9. Accesibilidad y responsivo:
- Contraste mínimo WCAG AA en los textos activos (el texto gris de la fila deshabilitada sigue el mockup y el estado también se indica con el texto "Deshabilitado"). Los botones deshabilitados usan el atributo disabled (no solo el color). Cada casilla tiene un nombre accesible.
- En anchos de 375 y 320 px la tabla se desplaza solo dentro de su contenedor; la página no tiene scroll horizontal. Un nombre de producto de 255 caracteres sin espacios no rompe la tabla ni el modal de eliminación.

10. Acceso (RIU 8 y 10): la vista ya está protegida por js/auth-guard.js (sin sesión no se muestra; el perfil user ve "Acceso restringido"). No lo reprogrames; solo verifícalo en la checklist.

11. Verificación (no programes nada nuevo): confirma en la checklist que el menú del perfil admin, el botón Cerrar sesión y el bloqueo del perfil user siguen funcionando sin cambios, que producto-form.html y procesamiento.html siguen igual y que los productos de Datos aparecen en la tabla.

12. Fuera de alcance (no lo programes): el formulario de producto y sus validaciones (P12), la vista Procesamiento de Pedido (P13), las tarjetas del dashboard del admin (P14), cualquier cambio en js/data.js y cualquier cambio en las vistas del perfil user.

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:
1. Cómo dibujas la tabla con createElement, cómo reutilizas las clases del P7 y cómo la vuelves a dibujar después de eliminar.
2. Cómo garantizas que nunca haya más de una fila seleccionada y cómo actualizas los botones y el texto de ayuda sin mover los botones (incluido el caso de tabla vacía).
3. Cómo armas el mensaje del modal de eliminación con el número y el nombre.
4. Cómo pasas el número del producto al formulario sin usar almacenamiento y por qué Ingresar no lleva parámetros.
5. Cómo logras el encabezado fijo con scroll vertical sin romper el scroll horizontal en pantallas angostas.
Después de esta explicación, entrega el código.

E – ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, encabezado por su ruta exacta:
- views/productos.html (completo).
- js/productos.js (completo).
- css/styles.css (solo las reglas nuevas, indicando que se agregan al final).
Comentarios claros en español dentro del código. Confirma en una línea que no se modificó ningún otro archivo. Al final agrega:
(a) Una lista breve de supuestos técnicos.
(b) Una checklist que verifique una por una las 12 condiciones de la sección C.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos, textos ni reglas que no estén justificados por los requerimientos, los mockups o este prompt.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

### Resultado generado

Copilot generó la vista Productos con la tabla de productos, la selección de una sola fila y los botones Ingresar, Editar y Eliminar. Archivos entregados:
- views/productos.html (14 líneas agregadas, 2 quitadas): se reemplazó el marcador .contenedor-vacio por el título con id="titulo-productos" y tabindex="-1", el contenedor de la tabla con las clases .tabla-pedidos-scroll y .tabla-productos-scroll, el texto de ayuda, los botones Ingresar (habilitado), Editar y Eliminar (deshabilitados), y los scripts data.js, validaciones.js, modal.js y productos.js al final.
- js/productos.js (194 líneas, antes vacío): arma con createElement la tabla con caption oculto, encabezado y una fila por producto de Datos.listarProductos(), ordenada por número, con casilla, número, nombre, cantidad, valor con Validaciones.formatearCLP y estado. Incluye la selección única (al marcar una casilla se desmarcan las demás), la actualización de botones y del texto de ayuda (que se oculta con una clase y no con hidden, para que los botones no se muevan), la fila vacía "No hay productos registrados.", Ingresar (navega a producto-form.html sin parámetros), Editar (navega a producto-form.html?editar=[número]) y Eliminar con modal de confirmación que, al confirmar, llama a Datos.eliminarProducto, vuelve a dibujar la tabla y pasa el foco al título.
- css/styles.css: reglas nuevas al final (55 líneas) con las clases .tabla-productos*: scroll vertical con alto máximo de 360 px, encabezado fijo, anchos de columna, fila deshabilitada en gris y clase para ocultar la ayuda sin mover los botones. Reutiliza las clases .tabla-pedidos* del P7.
No se modificaron js/layout.js, js/auth.js, js/auth-guard.js, js/app.js ni los módulos compartidos (data.js, validaciones.js, modal.js); se verificó con git diff --ignore-space-at-eol. Tampoco se tocaron js/pedidos.js, js/pedido-detalle.js, js/pedidos-ingresados.js, producto-form.html ni procesamiento.html. El código no usa <style>, onclick, style="", fetch, innerHTML ni almacenamiento del navegador.

### Problemas detectados al probarlo

- Casilla marcada fantasma al volver con Atrás: al seleccionar un producto, presionar Editar y volver a Productos con el botón Atrás del navegador, el navegador restauraba la casilla como marcada, pero la tabla no tenía ninguna selección. Quedaba 1 casilla marcada, 0 filas resaltadas y los botones Editar y Eliminar deshabilitados, es decir, un estado incoherente. Ocurría porque el navegador restaura el estado de los campos de formulario aunque la tabla se dibuje con JavaScript.

- Observación sobre el P7: la misma falla existe en Pedidos Ingresados (al presionar Editar y volver con Atrás queda 1 casilla marcada con Editar deshabilitado). Se corrigió en este prompt porque el P7, queda como mejora.

- El resto de los casos (los 12 productos de MK_13 con el 3004 en gris, selección única, desmarcar, clic fuera de la casilla, selección del producto deshabilitado, modal de MK_16, Cancelar y Escape con la selección intacta, Confirmar, producto que ya no existe, tabla vacía y restablecer, Ingresar y Editar con la URL correcta, encabezado fijo con scroll vertical, foco con Tab sin quedar tapado por el encabezado, botones sin moverse al seleccionar, textos largos, responsivo a 375 y 320 px sin scroll horizontal de página, bloqueo del perfil user, redirección sin sesión y Cerrar sesión) dio el resultado esperado, sin errores en consola.

### Correcciones manuales

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| 1 | Al volver con Atrás desde el formulario, el navegador restauraba una casilla como marcada sin que la tabla tuviera selección (casilla marcada, fila sin resaltar y botones Editar y Eliminar deshabilitados) | js/productos.js | En la función agregarFilaProducto se agregó la línea `casilla.autocomplete = "off";` justo después de `casilla.className = "tabla-pedidos__casilla";` | El atributo autocomplete="off" evita que el navegador restaure el estado de la casilla. Así, al volver a la vista, la tabla se dibuja sin ninguna fila seleccionada, igual que la primera vez |

### Validación

Las capturas de cada prueba se guardan en `docs/evidencias/` con el formato `P11-CPxx-nombre.png`.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Validación | Positivo | 6 | Entrar como `admin` y abrir Productos (con los datos de prueba) | Tabla de MK_13: 12 productos (3001 a 3013, sin el 3006) con Producto Número, Nombre, Cantidad, Valor en CLP y Estado, casilla a la izquierda, el 3004 en gris, el texto "Seleccione un producto para editar o eliminar", Ingresar habilitado y Editar y Eliminar deshabilitados | Se muestran los 12 productos en orden, con cantidad y valor ($1.190, $1.200, etc.) alineados a la derecha, la fila del 3004 con fondo gris y texto gris, el texto de ayuda visible, Ingresar habilitado y los otros dos botones deshabilitados. Coincide con MK_13. Captura: `P11-CP01-tabla-sin-seleccion.png` | Sí |
| CP02 | Validación | Positivo | 6 | Marcar la casilla del producto 3001 | Fila resaltada en celeste (MK_13b), Editar (azul) y Eliminar (rojo) habilitados, texto de ayuda oculto y los botones en el mismo lugar | La fila 3001 se resalta con el color de --campo (rgb 204, 216, 232), los dos botones quedan habilitados, el texto de ayuda se oculta y los tres botones mantienen exactamente su posición (x 1040, y 608 antes y después). Coincide con MK_13b. Sin captura propia (el estado se ve en `P11-CP03-seleccion-unica.png`) | Sí |
| CP03 | Validación | Negativo | 6 | Marcar la casilla del 3001 y luego la del 3002 | Solo queda marcada la del 3002; nunca hay dos filas seleccionadas | Al marcar el 3002 se desmarca el 3001; queda 1 casilla marcada y 1 fila resaltada. Coincide con MK_13c. Captura: `P11-CP03-seleccion-unica.png` | Sí |
| CP04 | Validación | Límite | 6 | Desmarcar la casilla seleccionada | Ninguna fila queda seleccionada, los botones Editar y Eliminar vuelven a deshabilitarse y reaparece el texto de ayuda | No queda ninguna casilla marcada, Editar y Eliminar vuelven a estar deshabilitados y el texto de ayuda reaparece. Sin captura | Sí |
| CP05 | Validación | Negativo | 6 | Hacer clic en el texto de una fila (fuera de la casilla) | No se selecciona nada: solo funciona con la casilla | Un clic en el nombre de una fila no marca ninguna casilla (0 marcadas). Sin captura | Sí |
| CP06 | Validación | Positivo | 6.3 | Marcar el 3001 y presionar Eliminar | Modal "Eliminar producto": "¿Está seguro de que desea eliminar el Producto 3001 – Leche Entera 1L?" con Cancelar y Confirmar (MK_16) | Se abre el modal con el título "Eliminar producto", el mensaje "¿Está seguro de que desea eliminar el Producto 3001 – Leche Entera 1L?" y los botones Cancelar y Confirmar; el foco queda en Cancelar. Coincide con MK_16. Captura: `P11-CP06-modal-eliminar.png` | Sí |
| CP07 | Validación | Límite | 6.3 | En ese modal presionar Cancelar y luego repetir con Escape | El modal se cierra, el producto sigue en la tabla y la selección se mantiene | Con Cancelar y con Escape el modal se cierra, la tabla sigue con 12 filas, el 3001 sigue marcado y Editar sigue habilitado; con Escape el foco vuelve al botón Eliminar. Sin captura | Sí |
| CP08 | Validación | Positivo | 6.3 | Presionar Confirmar en el modal de eliminación del 3001 | El producto desaparece, la tabla queda sin selección con los botones deshabilitados y `Datos.listarProductos().length` es 11 | El 3001 desaparece, la tabla queda con 11 filas, sin selección, con Editar y Eliminar deshabilitados y el texto de ayuda visible; `Datos.listarProductos().length` es 11, `obtenerProducto(3001)` ya no lo encuentra y el foco pasa al título "Productos". Sin captura | Sí |
| CP09 | Validación | Límite | 6.3 | Seleccionar el 3003, borrarlo desde la consola con `Datos.eliminarProducto(3003)` (como si otra pestaña lo hubiera eliminado) y confirmar en el modal | La tabla se vuelve a dibujar sin el producto y sin errores | La tabla queda con 11 filas sin el 3003, sin selección y sin errores en consola. Sin captura | Sí |
| CP10 | Validación | Límite | 6 | Eliminar todos los productos y recargar; luego `Datos.restablecer()` y recargar | La tabla muestra "No hay productos registrados."; Ingresar habilitado; Editar y Eliminar deshabilitados; con restablecer vuelven los 12 | La tabla muestra una sola fila "No hay productos registrados." que ocupa las 6 columnas, Ingresar queda habilitado, Editar y Eliminar deshabilitados y el texto de ayuda oculto. Con `Datos.restablecer()` y recargar vuelven los 12 productos. Sin captura | Sí |
| CP11 | Validación | Positivo | 6 | Marcar el 3004 (Deshabilitado) y presionar Editar | El producto deshabilitado se puede seleccionar y Editar navega a `producto-form.html?editar=3004` | La casilla del 3004 se marca, la fila se resalta en celeste (con el texto gris del estado deshabilitado), Editar se habilita y la URL pasa a `producto-form.html?editar=3004`. Sin captura | Sí |
| CP12 | Validación | Positivo | 6 | Presionar Ingresar; luego volver y marcar el 3002 y presionar Editar | Ingresar va a `producto-form.html` sin parámetros y Editar a `producto-form.html?editar=3002` | Ingresar abre `views/producto-form.html` sin parámetros y Editar abre `views/producto-form.html?editar=3002`. No se guarda nada en sessionStorage ni localStorage. La carga de los datos en el formulario no se probó porque es del P12. Sin captura | Sí |
| CP13 | Validación | Límite | 6 | Con los 12 productos, desplazar la tabla hacia abajo | La tabla tiene scroll vertical propio y el encabezado queda fijo | El contenedor mide 360 px de alto con 542 px de contenido; al desplazar, el encabezado azul queda fijo arriba y las filas pasan por debajo. Sin captura | Sí |
| CP14 | Validación | Límite | 6 | Usar solo teclado: Tab por las casillas, Espacio para marcar, Enter en Eliminar y Escape | Se puede seleccionar y accionar con teclado, y el foco no queda tapado por el encabezado fijo | Tab recorre las 12 casillas (el anillo de foco es visible), Espacio marca la casilla, Enter en Eliminar abre el modal con el mensaje del producto y Escape devuelve el foco a Eliminar. Al recorrer con Tab, el foco quedó siempre debajo del encabezado fijo (a 12 px o más). Sin captura | Sí |
| CP15 | Validación | Límite | 6 y 6.3 | Guardar un producto con nombre de 255 caracteres sin espacios, seleccionarlo y presionar Eliminar a 1440, 375 y 320 px | La página no tiene scroll horizontal, la tabla se desplaza solo dentro de su contenedor y el mensaje del modal se parte dentro del cuadro | A 1440, 375 y 320 px el ancho de la página es igual al de la ventana (sin scroll horizontal). A 375 y 320 px la tabla mide 720 px dentro de contenedores de 343 y 288 px con su propio scroll; el mensaje del modal queda dentro del cuadro (311 de 311 px y 256 de 256 px). Los botones no se mueven al seleccionar. Captura a 375 px: `P11-CP15-responsivo-375.png` | Sí |
| CP16 | Validación | Negativo | 8 y 10 | Con `user` abrir `views/productos.html`; sin sesión abrir `views/productos.html` | Con `user`, redirección al dashboard con el modal "Acceso restringido"; sin sesión, redirección a `index.html` | Con `user` termina en `dashboard.html` con el modal "Acceso restringido"; sin sesión termina en `index.html`. Sin captura | Sí |
| CP17 | Verificación | Positivo | 2 y 8 | Como `admin`, revisar el menú en Productos y presionar Cerrar sesión | El menú muestra Home, Productos y Procesamiento de Pedido, con Productos marcado como actual; Cerrar sesión vuelve a `index.html` y borra la sesión | El menú muestra Home, Productos (con `aria-current="page"`) y Procesamiento de Pedido. Cerrar sesión lleva a `index.html` y `sessionStorage["sesion"]` queda vacío. Sin captura | Sí |
| CP18 | Validación | Límite | 6 | Marcar el 3002, presionar Editar y volver con el botón Atrás del navegador | La tabla vuelve sin ninguna casilla marcada y con Editar y Eliminar deshabilitados | Con el código de la IA quedaba 1 casilla marcada, 0 filas resaltadas y los botones deshabilitados (estado incoherente). Con la corrección manual N° 1 (`casilla.autocomplete = "off"`) quedan 0 casillas marcadas, Editar y Eliminar deshabilitados y el texto de ayuda visible. Sin captura | Sí |
| CP19 | Verificación | Positivo | 1, 2 y 10 | `git show --stat` del commit del código de IA y `git diff --ignore-space-at-eol` de los archivos protegidos | Solo cambiaron `views/productos.html`, `js/productos.js` y `css/styles.css`; los archivos protegidos sin cambios | El commit del código de IA cambió solo esos 3 archivos (`views/productos.html` 14 inserciones y 2 eliminaciones, `js/productos.js` 194 inserciones y `css/styles.css` 55 inserciones). La comparación de los 7 archivos protegidos no muestra cambios, tampoco en `data.js`, `pedidos.js`, `pedido-detalle.js`, `pedidos-ingresados.js`, `producto-form.html` ni `procesamiento.html`. Sin captura | Sí |
| CP20 | Verificación | Positivo | 6 | Búsqueda de `<style`, `onclick`, `style="`, `fetch(`, `innerHTML` y `aria-checked` en `views/productos.html` y `js/productos.js`, y consola abierta en Productos | 0 resultados y consola sin errores | 0 coincidencias en los dos archivos (tampoco aparecen `localStorage` ni `sessionStorage`); consola sin errores al abrir la vista, seleccionar, eliminar, vaciar la tabla y a 375 y 320 px. Sin captura | Sí |
---



## P12 - Formulario de Producto (ingresar y editar): validaciones, reglas de estado, valor y stock, y modales Borrar y Volver (RIU 6.1 y 6.2)

- **Fecha:** 28-11-2026
- **Herramienta:** Copilot + Claude
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 4 / RIU 6, 6.1 y 6.2
- **Origen:** tercer prompt del Hito 4 (perfil admin). Usa las funciones de productos que dejó el P10 en `js/data.js` y recibe la navegación del P11 (`producto-form.html` para Ingresar y `producto-form.html?editar=[número]` para Editar). Se alinea con MK_14, MK_15, MK_17, MK_18, MK_30 y MK_31.
- **Archivos afectados:** `views/producto-form.html`, `js/producto-form.js` (nuevo), `css/styles.css` (solo reglas nuevas) y `assets/img/` (5 íconos nuevos: `etiqueta.svg`, `caja.svg`, `cantidad.svg`, `dolar.svg` y `candado.svg`). No se modifican los archivos protegidos, `js/validaciones.js`, `js/modal.js`, `js/data.js` ni las demás vistas.
- **Decisiones de diseño (fuera del texto de los RIU):** (1) los RIU no definen formatos para los campos del producto; se definen aquí: Producto Número entero de 1 a 6 dígitos sin ceros a la izquierda, Nombre alfanumérico de hasta 255 caracteres, Cantidad entera de 0 a 100000 y Valor entero en CLP de 1 a 9.999.999; (2) las validaciones de producto viven en `js/producto-form.js` porque `js/validaciones.js` está protegido; (3) el selector Estado es un `<select>` nativo (los mockups muestran una lista propia con marca y candado; la lista desplegable la dibuja el navegador, y las opciones bloqueadas se marcan con `disabled`); (4) la regla "cantidad cero deshabilita automáticamente" (RIU 6) prevalece sobre el bloqueo de deshabilitar un producto en uso, porque ese bloqueo aplica solo al selector Estado; (5) el Valor se bloquea si el producto está en uso o si el Estado es Deshabilitado y el campo ya tiene un valor (así un producto nuevo no puede quedar bloqueado sin valor); (6) los mockups no muestran modales de éxito ni de error para productos; se reutilizan los textos del formulario de Pedidos ("Campos obligatorios") y se agregan "Producto guardado" y "Producto actualizado"; (7) tras guardar, Aceptar lleva a la vista Productos para ver el resultado; (8) el modal Volver se muestra siempre, aunque el formulario esté vacío (MK_18); (9) si otra pestaña eliminó el producto mientras se editaba, `Datos.guardarProducto` lo vuelve a crear con el mismo número (mismo supuesto del P8 para pedidos).

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), especializado en formularios accesibles con validación, reglas de negocio y código simple y comentado para estudiantes principiantes.

E – ENFOQUE
Continuamos el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Estamos en el Hito 4, perfil admin. Este prompt (P12) programa el formulario de producto, que sirve para Ingresar y para Editar un producto (RIU 6.1 y 6.2). Estado actual del proyecto (NO se reescribe):
- Plantilla base: js/layout.js genera una sola vez el HEAD y el FOOT, arma los menús según el perfil de la sesión y marca la vista actual con aria-current="page" (en producto-form marca "Productos"). También crea el botón Cerrar sesión (id="btn-logout"). NO se modifica.
- Login y sesión: index.html y js/auth.js. Contrato de sesión: sessionStorage["sesion"] = {"usuario": "...", "nombre": "...", "perfil": "admin" | "user"}. Usuarios de prueba: admin / admin1234 y user / user1234. NO se modifica.
- Control de acceso: js/auth-guard.js (en el <head> de las 6 vistas, sin defer) oculta la página (document.documentElement.hidden = true) hasta su propio DOMContentLoaded, redirige si no hay sesión y bloquea con el modal "Acceso restringido" a un perfil que abre la vista del otro. Las vistas productos, producto-form y procesamiento son solo del perfil admin. Por esa razón, cualquier focus() debe ejecutarse dentro de un listener de DOMContentLoaded registrado por la vista (un focus() directo al final del body no funciona porque la página aún está oculta). NO se modifica.
- Cada vista de views/ tiene <body data-raiz="../" data-vista="..."> y contiene <header id="app-header">, <main id="contenido" class="contenido-principal"> y <footer id="app-footer">. Los scripts van al final del <body>: primero layout.js y luego auth.js, y después los propios de la vista.
- views/producto-form.html hoy tiene el <h1>Formulario de Producto</h1>, un <div class="contenedor-vacio"> (un marcador que se elimina) y solo los scripts layout.js y auth.js. js/producto-form.js no existe todavía. Tiene <body data-raiz="../" data-vista="producto-form">.
- La vista Productos (P11) navega aquí con location.href: Ingresar va a "producto-form.html" (sin parámetros) y Editar va a "producto-form.html?editar=[número]".
- css/styles.css ya define los tokens (--azul-marca #0057B8, --blanco, --campo #CCD8E8, --texto-principal #1F1F1F, --texto-secundario #595959, --rojo #DB0B00, --gris-deshabilitado #9E9E9E, --gris-calculado #E5E5E5, --borde-tabla #D9D9D9, --tam-titulo 20px, --tam-texto 14px, fuente Geist local), los botones .boton con .boton--azul, .boton--rojo y .boton--borde (todos con estado :disabled), el modal (.modal*, con .modal__mensaje { overflow-wrap: anywhere }) y las reglas del formulario de Pedidos. De ellas se reutilizan, SIN modificarlas ni duplicarlas: .login__nota ("* Campos obligatorios"), .form-pedido (contenedor del formulario), .form-pedido__campo (etiqueta + entrada + mensaje de error), .login__campo, .login__entrada (campo con ícono a la izquierda, fondo --campo y anillo de foco), .login__entrada--error (borde rojo), .login__error (mensaje de error con ícono, ya reserva su altura mínima para que un error nuevo no mueva los botones), .form-pedido__alerta-entrada (ícono de alerta dentro del campo), .pedido-acciones (botones alineados a la derecha) y .detalle-solo-lectores (oculta texto solo visualmente).
- Íconos existentes en assets/img/: alerta.svg, usuario.svg, llave.svg, ojo.svg, ojo-oculto.svg, logo.svg, facebook.svg, instagram.svg, linkedin.svg, exito.svg, tarjeta-id.svg, telefono.svg, correo.svg, ubicacion.svg, ayuda.svg, flecha-abajo.svg y flecha-arriba.svg.
- El patrón de referencia para el comportamiento del formulario es js/pedidos.js (P5): marcar y quitar errores con alerta.svg, el modal "Campos obligatorios" al enviar con campos vacíos, validar al salir de un campo solo si no está vacío, revalidar al escribir si el campo ya tiene error, filtrar caracteres al escribir y al pegar (conservando la posición del cursor), y leer el parámetro ?editar con una regex estricta. Puedes seguir su estilo, pero este formulario es independiente: NO uses ni modifiques js/pedidos.js.

Módulos compartidos (ya existen; NO se reescriben ni se modifican):
- js/data.js expone window.Datos. Es el ÚNICO archivo que usa localStorage (claves "ms_productos" y "ms_pedidos"). Para este formulario se usan:
  Datos.obtenerProducto(numero) devuelve una copia del producto {numero, nombre, cantidad, valor, estado} o null (compara con Number()).
  Datos.guardarProducto(producto) guarda el producto: si el número no existe lo crea, si existe lo actualiza (conserva su posición); convierte numero, cantidad y valor con Number(); si la cantidad es 0, el estado queda siempre "Deshabilitado"; NO valida formatos ni reglas de producto en uso (eso lo hace este formulario). Devuelve una copia del producto guardado.
  Datos.productoEnUso(numero) devuelve true si el producto aparece en el detalle de algún pedido guardado.
  Datos.restablecer() vuelve a cargar los datos de prueba.
- js/validaciones.js expone window.Validaciones. Para este formulario solo se usa formatearCLP(n), que devuelve texto como "$1.200". NO tiene validadores de producto y NO se modifica: las validaciones de producto se escriben dentro de js/producto-form.js.
- js/modal.js expone window.Modal.mostrar({tipo, titulo, mensaje, textoAceptar, textoCancelar, alAceptar, alCancelar, alCerrar}). tipo es "error", "exito", "aviso" o "confirmar". Solo hay un modal abierto a la vez. Aceptar y Escape (un botón) llaman a alAceptar; Cancelar y Escape (confirmar) llaman a alCancelar; alCerrar corre siempre al cerrar. Al cerrar devuelve el foco al elemento previo salvo que un callback lo mueva.

Datos de prueba (NO se cambian): 12 productos con los números 3001 a 3013 (falta el 3006). El 3004 Aceite Vegetal 900ml está "Deshabilitado" con cantidad 0. Los productos que están en uso (aparecen en el detalle de algún pedido) son 3001, 3002, 3003, 3005, 3007, 3009, 3010, 3011 y 3013. Los productos 3004, 3008 y 3012 no están en uso. Ejemplos útiles: el 3002 Tallarines 400g (cantidad 85, valor $1.200, Habilitado, en uso) y el 3008 Azúcar 1kg (cantidad 90, valor $1.390, Habilitado, no está en uso).

Requerimientos que se implementan (texto del documento de requerimientos):
- RIU 6.1, Vista Ingresar Producto: formulario con campos Producto Número, Nombre, Cantidad, Valor, Estado (selector con dos opciones: Habilitado y Deshabilitado) y botones: Borrar (con modal), Guardar y Volver (con modal).
- RIU 6.2, Editar: cargar el mismo formulario de la Vista Productos con los datos del producto seleccionado.
- Acciones del RIU 6 que aplican a este formulario: los productos no se podrán deshabilitar en el selector Estado de la Vista Ingresar Producto si están siendo usados en las vistas Pedidos, Pedido Ingresado o Procesamiento de Pedido. El valor de un producto se puede modificar siempre y cuando no esté deshabilitado y no sea usado en las vistas Pedidos ni en la vista Pedido Ingresado, ni mucho menos en el histórico de estas vistas. Si un producto llega a tener cantidad cero, queda deshabilitado automáticamente, impidiendo ser usado en las vistas Pedidos, Pedido Ingresado o Procesamiento de Pedido.
- RIU 8 y 10: el formulario es solo del perfil admin; el perfil user no puede acceder a él.

Mockups de referencia:
- MK_14 (Ingresar Producto, vacío): título "Ingresar Producto"; "* Campos obligatorios"; cinco campos en una sola columna, con su etiqueta con asterisco y el placeholder: "Producto Número *" ("Ej.: 3001", ícono de etiqueta), "Nombre *" ("Ej.: Leche Entera 1L", ícono de caja), "Cantidad *" ("Ej.: 120", ícono de cuadrícula), "Valor *" ("Ej.: $1.190", ícono de $) y "Estado *" (selector a todo el ancho con el texto "Seleccionar" y una flecha a la derecha). Abajo a la derecha, los botones Borrar (rojo), Guardar (azul) y Volver (rojo).
- MK_15 (Editar Producto 3001): título "Editar Producto"; los campos con los datos cargados (texto azul): Producto Número 3001 BLOQUEADO (fondo gris #E5E5E5 y un candado gris a la derecha), Nombre "Leche Entera 1L", Cantidad 120, Valor "$1.190" BLOQUEADO (gris con candado) y Estado "Habilitado"; debajo del selector la nota "Producto en uso: no se puede modificar el valor ni deshabilitar".
- MK_17 (modal de Borrar): ícono de alerta, título "Vaciar formulario", mensaje "¿Desea vaciar los campos?" y botones Cancelar y Confirmar.
- MK_18 (modal de Volver): ícono de alerta, título "Descartar cambios", mensaje "¿Está seguro de que desea descartar los cambios? Los datos ingresados no se guardarán." y botones Cancelar y Confirmar.
- MK_30 (Ingresar con cantidad 0): Producto Número 3006, Nombre "Jugo de Naranja 1L", Cantidad 0 y Valor "$1.350" BLOQUEADO (gris con candado); Estado "Deshabilitado" con la opción Habilitado bloqueada (gris con candado); debajo la nota "Con cantidad 0 el producto se deshabilita automáticamente".
- MK_31 (Editar el 3002, en uso): Producto Número 3002 y Valor "$1.200" bloqueados, Estado "Habilitado" con la opción Deshabilitado bloqueada, y la nota "Producto en uso: no se puede modificar el valor ni deshabilitar".

Restricciones técnicas:
- HTML5, CSS3 y JavaScript puro (ES6+). Prohibido usar frameworks, librerías o CDN. Sin módulos ES (type="module"): el proyecto se abre con doble clic o con Live Server y los archivos comparten objetos globales (window.Datos, window.Validaciones, window.Modal).
- Prohibido CSS o JS embebido: nada de <style>, <script> con código dentro del HTML, atributos onclick ni style="". Para cambiar estilos desde JS usa clases CSS.
- Prohibido usar fetch(). Prohibido usar innerHTML: crea los elementos con createElement y textContent.
- Prohibido guardar datos en sessionStorage o localStorage desde esta vista: toda lectura y escritura de productos pasa por window.Datos.
- Rutas relativas: en views/ llevan ../ y se leen de data-raiz.
- Tokens de diseño existentes; no agregues colores fuera de los tokens.
- Comentarios en español y código simple, con funciones pequeñas y nombres claros.

C – CLARIDAD EN LA TAREA
Programa el formulario de producto. No modifiques js/layout.js, js/auth.js, js/auth-guard.js, js/app.js, js/data.js, js/validaciones.js ni js/modal.js. No modifiques js/pedidos.js, js/pedido-detalle.js, js/pedidos-ingresados.js ni js/productos.js. Usa window.Datos, window.Validaciones y window.Modal. Cumple estas condiciones verificables:

1. views/producto-form.html (completo): se mantienen <body data-raiz="../" data-vista="producto-form">, el header, el footer y auth-guard.js en el <head>; después de layout.js y auth.js se agregan data.js, validaciones.js, modal.js y producto-form.js (en ese orden). Dentro de <main id="contenido" class="contenido-principal">: <h1 id="titulo-producto" tabindex="-1">Ingresar Producto</h1>, <p class="login__nota">* Campos obligatorios</p> y <form id="form-producto" class="form-pedido" novalidate> con estos campos, uno debajo de otro (una sola columna, sin la rejilla de dos columnas del formulario de Pedidos), cada uno con la estructura del formulario de Pedidos (div.login__campo.form-pedido__campo con <label for>, un div.login__entrada y un <p class="login__error" id="error-[id]" aria-live="polite">):
   - Producto Número: <input id="numero" type="text" inputmode="numeric" maxlength="6" placeholder="Ej.: 3001" required> con el ícono ../assets/img/etiqueta.svg.
   - Nombre: <input id="nombre" type="text" maxlength="255" placeholder="Ej.: Leche Entera 1L" required> con el ícono ../assets/img/caja.svg.
   - Cantidad: <input id="cantidad" type="text" inputmode="numeric" maxlength="6" placeholder="Ej.: 120" required> con el ícono ../assets/img/cantidad.svg.
   - Valor: <input id="valor" type="text" inputmode="numeric" maxlength="10" placeholder="Ej.: $1.190" required> con el ícono ../assets/img/dolar.svg.
   - Estado: <select id="estado" required> con las opciones <option value="" selected>Seleccionar</option>, <option value="Habilitado">Habilitado</option> y <option value="Deshabilitado">Deshabilitado</option>, dentro de un div.login__entrada sin ícono a la izquierda (a todo el ancho, MK_14), con una flecha a la derecha (img ../assets/img/flecha-abajo.svg, alt="" y aria-hidden="true"). Debajo del selector va <p id="nota-estado" class="form-producto__nota" aria-live="polite"></p> (vacío por defecto) que muestra las notas de la condición 4; el select la referencia con aria-describedby.
   Todos los íconos son <img alt="" aria-hidden="true">. Los placeholders son los de MK_14. Al final, <div class="pedido-acciones"> con <button type="button" id="btn-borrar" class="boton boton--rojo">Borrar</button>, <button type="submit" id="btn-guardar" class="boton boton--azul">Guardar</button> y <button type="button" id="btn-volver" class="boton boton--rojo">Volver</button>, en ese orden. Elimina el <div class="contenedor-vacio"> (era solo un marcador).

2. Modos Ingresar y Editar (RIU 6.1 y 6.2). El modo se decide con el parámetro ?editar de la URL, sin guardar nada en sessionStorage ni en localStorage:
   - Sin parámetro: modo Ingresar. Título "Ingresar Producto", formulario vacío y Estado en "Seleccionar".
   - Con ?editar=[número]: lee el parámetro con la regex estricta /^[1-9]\d*$/ (no solo Number()). Si el valor es válido y Datos.obtenerProducto(Number(valor)) devuelve un producto, modo Editar: título "Editar Producto" y los campos cargados con los datos del producto (Valor con Validaciones.formatearCLP, por ejemplo "$1.200"). Si el parámetro es inválido (vacío, "abc", "0", "01001", "1001.0", "1e3") o el producto no existe, la vista queda en modo Ingresar y la URL se limpia con history.replaceState(null, "", location.pathname).
   - El título (que recibe tabindex="-1") y la carga de datos se hacen dentro de un listener de DOMContentLoaded (por el control de acceso, ver el Enfoque). En modo Editar, tras mostrar la página el foco pasa al <h1>. Si document.documentElement.hidden sigue en true en ese momento, no se hace nada (el control de acceso está bloqueando la vista).
   - F5 en modo Editar mantiene el modo y vuelve a cargar los datos guardados del producto.

3. Campos y validaciones (RIU 6.1). Los RIU no definen formatos para los campos del producto; estos son los de este prompt. Todos son obligatorios. Escribe las validaciones como funciones dentro de js/producto-form.js (cada una devuelve {valido, mensaje}, igual que Validaciones). Se valida el texto sin espacios al inicio y al final:
   - Producto Número: solo dígitos; entero de 1 a 6 dígitos sin ceros a la izquierda (regex /^[1-9]\d{0,5}$/). Mensajes: "Campo obligatorio." y "Ingrese un número entero de hasta 6 dígitos, sin ceros a la izquierda." En modo Ingresar, si Datos.obtenerProducto(número) ya existe: "Ya existe un producto con ese número." (se revisa al salir del campo y al guardar). En modo Editar el campo no se valida porque está bloqueado.
   - Nombre: máximo 255 caracteres; solo letras (con tildes y ñ), dígitos, espacios y los símbolos . , - / ( ) % ° (regex /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü0-9 .,\-\/()%°]+$/) y debe contener al menos una letra. Mensajes: "Campo obligatorio.", "Máximo 255 caracteres." y "Nombre inválido. Use letras, números y . , - / ( ) % °". (Los nombres de prueba "Coca-Cola 1.5L", "Huevos Blancos x12" y "Pan de Molde 500g" deben ser válidos.)
   - Cantidad: solo dígitos; entero de 0 a 100000. Mensajes: "Campo obligatorio." y "Ingrese un número entero entre 0 y 100000." El 0 es válido (deshabilita el producto, condición 4).
   - Valor: se escribe en pesos chilenos enteros, de $1 a $9.999.999. El campo acepta solo dígitos, el símbolo $ y el punto (el resto de los caracteres se filtra al escribir y al pegar). El valor es el número que resulta de quitar todo lo que no sea dígito. Mensajes: "Campo obligatorio." y "Ingrese un valor entre $1 y $9.999.999." Para mostrar el valor ya existente de inmediato: al cargar el producto, al salir del campo con un valor válido y al volver a mostrarlo, se ve con Validaciones.formatearCLP (por ejemplo "$1.190"); al entrar al campo (foco) se muestran solo los dígitos para poder editarlo.
   - Estado: obligatorio; debe ser "Habilitado" o "Deshabilitado". Mensaje: "Campo obligatorio."
   Los campos Producto Número, Cantidad y Valor filtran los caracteres no permitidos al escribir y al pegar (conservando la posición del cursor y respetando maxlength), igual que el formulario de Pedidos; Nombre filtra los caracteres que no estén en su lista permitida.

4. Reglas de bloqueo, Estado y cantidad cero (RIU 6). Escribe una sola función (por ejemplo actualizarBloqueos) que se ejecuta al cargar el producto y cada vez que cambian Cantidad, Valor o Estado, y que aplica estas reglas:
   a) Producto Número: en modo Editar queda BLOQUEADO siempre (atributo readonly, fondo --gris-calculado, ícono de candado a la derecha, MK_15). En modo Ingresar es editable.
   b) "En uso": en modo Editar se consulta Datos.productoEnUso(número) al cargar y de nuevo al guardar. Si está en uso: el Valor queda bloqueado (readonly, gris, con candado, MK_31), la opción "Deshabilitado" del selector Estado queda bloqueada (disabled) y la nota de Estado muestra "Producto en uso: no se puede modificar el valor ni deshabilitar".
   c) Valor bloqueado por Estado: el Valor también queda bloqueado (readonly, gris, con candado, MK_30) cuando el Estado es "Deshabilitado" y el campo Valor ya tiene contenido. Si el Valor está vacío no se bloquea, para que un producto nuevo no quede sin poder completar su valor. Un campo bloqueado no se puede cambiar, pero conserva su texto y se puede leer con lector de pantalla (readonly + aria-readonly="true"). Cuando el bloqueo desaparece, el campo vuelve a su aspecto normal y su ícono de candado se quita.
   d) Cantidad cero (RIU 6): cuando el campo Cantidad vale 0 (texto "0" o "00", con el valor numérico 0), el Estado pasa automáticamente a "Deshabilitado", la opción "Habilitado" queda bloqueada (disabled) y la nota de Estado muestra "Con cantidad 0 el producto se deshabilita automáticamente" (MK_30). Cuando la cantidad deja de ser 0, la opción "Habilitado" se vuelve a habilitar, pero el Estado se queda como está (no vuelve solo a Habilitado) y esa nota desaparece.
   e) Si se cumplen b) y d) a la vez (producto en uso al que se le pone cantidad 0), prevalece d): el Estado queda "Deshabilitado" (la regla de cantidad cero es del RIU 6 y el bloqueo de deshabilitar aplica solo al selector). La nota muestra los dos textos, uno debajo del otro.
   f) Al guardar, aunque el Estado esté bloqueado por d), si la cantidad es 0 el estado guardado es siempre "Deshabilitado" (Datos.guardarProducto lo fuerza además).
   g) Aunque un campo bloqueado se manipule desde las herramientas del navegador, al guardar el Valor de un producto en uso se toma del producto guardado (Datos.obtenerProducto), no del campo; y si el producto está en uso, su estado guardado era "Habilitado", su cantidad es mayor que 0 y el Estado elegido es "Deshabilitado", se marca el error del Estado "Producto en uso: no se puede deshabilitar." y no se guarda.

5. Guardar (RIU 6.1). El botón Guardar es type="submit" del formulario (Enter dentro de un campo también envía). Al enviar:
   - Valida los 5 campos. Si hay campos vacíos, muestra Modal.mostrar({tipo: "error", titulo: "Campos obligatorios", mensaje: "Debe completar los campos obligatorios para continuar.", textoAceptar: "Aceptar", alCerrar: ...}) y marca cada campo vacío con "Campo obligatorio."; al cerrar el modal el foco pasa al primer campo con error.
   - Si no hay vacíos pero hay errores de formato o de regla (incluido el número duplicado), no muestra modal: marca los errores en sus campos y lleva el foco al primer campo con error.
   - Si todo es válido, llama a Datos.guardarProducto({numero, nombre, cantidad, valor, estado}) con numero, cantidad y valor como números, y el nombre sin espacios al inicio y al final. En modo Editar, el número es el del producto cargado.
   - Después de guardar, muestra Modal.mostrar({tipo: "exito", ...}): en modo Ingresar, título "Producto guardado" y mensaje "Producto [número] guardado con éxito."; en modo Editar, título "Producto actualizado" y mensaje "Producto [número] actualizado con éxito.". En ambos casos el botón es "Aceptar". Con Aceptar o con Escape se navega a productos.html con window.location.replace("productos.html") (para que Atrás no vuelva al formulario).
   - Los productos con cantidad 0 se guardan como "Deshabilitado" (condición 4f).

6. Borrar (RIU 6.1, con modal): abre Modal.mostrar({tipo: "confirmar", titulo: "Vaciar formulario", mensaje: "¿Desea vaciar los campos?", textoCancelar: "Cancelar", textoAceptar: "Confirmar"}) (MK_17). Con Cancelar o Escape no pasa nada y los datos se mantienen. Con Confirmar se vacían los campos editables (Nombre, Cantidad, Estado vuelve a "Seleccionar", y Producto Número y Valor solo si no están bloqueados), se quitan todos los errores y las notas, se vuelve a ejecutar actualizarBloqueos, y el foco pasa al primer campo editable. En modo Editar, el Producto Número y el Valor bloqueados NO se vacían y el título no cambia. Borrar no guarda nada.

7. Volver (RIU 6.1, con modal): abre SIEMPRE (aunque el formulario esté vacío, MK_18) Modal.mostrar({tipo: "confirmar", titulo: "Descartar cambios", mensaje: "¿Está seguro de que desea descartar los cambios? Los datos ingresados no se guardarán.", textoCancelar: "Cancelar", textoAceptar: "Confirmar"}). Con Cancelar o Escape no pasa nada y el formulario queda como está. Con Confirmar se navega a productos.html con window.location.replace("productos.html") sin guardar nada.

8. Errores y foco (lecciones de los prompts anteriores):
   - Marcar un error agrega la clase .login__entrada--error, el ícono de alerta dentro del campo (.form-pedido__alerta-entrada), el mensaje con ícono en el <p class="login__error">, aria-invalid="true" y aria-describedby al mensaje; quitarlo revierte todo. En el selector Estado, el ícono de alerta no debe tapar la flecha (colócalo a la izquierda de la flecha).
   - Salir (blur) de un campo vacío NO borra un error marcado al enviar; solo se valida al salir de un campo con contenido.
   - Si un campo ya tiene error, se vuelve a validar al escribir, de modo que el mensaje se actualice o desaparezca en cuanto el valor es correcto (sin mensajes desactualizados). Al cambiar el selector Estado también se vuelve a validar si tenía error.
   - Un error nuevo no cambia el alto de las filas ni mueve los botones Borrar, Guardar y Volver (el .login__error reserva su altura mínima y las notas del Estado también deben reservar su espacio en el diseño, de modo que mostrar u ocultar una nota no desplace los botones): un cambio de posición haría que se pierda un clic.
   - Después de cerrar cualquier modal, el foco queda en el elemento que tenía antes (el botón que lo abrió), salvo los casos indicados arriba.

9. js/producto-form.js (completo): función autoejecutable con "use strict" que solo actúa si data-vista es "producto-form". Funciones pequeñas con nombres claros (por ejemplo leerParametroEditar, cargarProducto, validarNumero, validarNombre, validarCantidad, validarValor, validarEstado, marcarError, quitarError, actualizarBloqueos, guardarProducto, confirmarBorrado y confirmarVolver). Los datos se leen de Datos al cargar la vista. No usa localStorage ni sessionStorage.

10. Íconos nuevos en assets/img/ (SVG simples, de un solo color, sin scripts, sin texto, cuadrados con viewBox "0 0 24 24", con trazo de 2 px sin relleno): etiqueta.svg (etiqueta de precio o tag), caja.svg (caja o archivador), cantidad.svg (cuadrícula de 4 cuadrados), dolar.svg (símbolo $) y candado.svg (candado cerrado). Los cuatro primeros en azul #0057B8 y el candado en gris #9E9E9E. Siguen el estilo de los íconos existentes de assets/img/.

11. css/styles.css: agrega solo las reglas nuevas necesarias al final del archivo, con clases que empiecen con .form-producto, sin cambiar ninguna regla existente. Reutiliza .form-pedido*, .login__*, .pedido-acciones, .boton*, los tokens y el anillo de foco existente. Lo nuevo es: (a) el estilo del <select> dentro de .login__entrada (sin borde, fondo transparente, ancho completo, el mismo tamaño y fuente que los campos de texto, sin la flecha nativa del navegador, con el anillo de foco igual al de los demás campos y con el texto del placeholder "Seleccionar" en --texto-secundario) y la posición de la flecha de assets/img/flecha-abajo.svg a la derecha sin bloquear el clic; (b) .form-producto__entrada--bloqueada: fondo y borde --gris-calculado y texto azul --azul-marca (MK_15), con el candado a la derecha; (c) .form-producto__nota: texto en --texto-secundario y --tam-texto que reserva su espacio (altura mínima de una línea) para que no desplace los botones; (d) los estilos del <option> bloqueado en gris. Todos los campos y el selector ocupan el ancho completo del formulario (MK_14).

12. Accesibilidad y responsivo: contraste mínimo WCAG AA en los textos activos. Cada campo tiene su <label for>; los campos bloqueados se anuncian como de solo lectura; las notas del Estado se anuncian con aria-live; los errores con aria-invalid y aria-describedby. El orden de Tab es Producto Número (solo en Ingresar), Nombre, Cantidad, Valor (si no está bloqueado), Estado, Borrar, Guardar y Volver. En anchos de 375 y 320 px el formulario no tiene scroll horizontal: los botones pasan uno debajo del otro siguiendo el comportamiento que ya tienen los botones del formulario de Pedidos (.pedido-acciones). Un nombre de 255 caracteres sin espacios no rompe el formulario ni los modales.

13. Acceso (RIU 8 y 10): la vista ya está protegida por js/auth-guard.js (sin sesión no se muestra; el perfil user ve "Acceso restringido"). No lo reprogrames; solo verifícalo en la checklist.

14. Verificación (no programes nada nuevo): confirma en la checklist que el menú del perfil admin (con "Productos" marcado como actual), el botón Cerrar sesión y el bloqueo del perfil user siguen funcionando sin cambios, que la vista Productos (P11) sigue funcionando y que sus botones Ingresar y Editar llegan a este formulario con la URL correcta.

15. Fuera de alcance (no lo programes): la vista Productos (P11, ya terminada), la vista Procesamiento de Pedido (P13), las tarjetas del dashboard del admin (P14), cualquier cambio en js/data.js o js/validaciones.js, el descuento de stock al enviar pedidos y las vistas del perfil user.

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:
1. Cómo decides el modo (Ingresar o Editar) con la regex estricta del parámetro y qué haces cuando el parámetro es inválido o el producto no existe.
2. Cómo organizas las validaciones de producto dentro de js/producto-form.js y por qué no se modifica js/validaciones.js.
3. Cómo funciona actualizarBloqueos: qué reglas combina (producto en uso, Estado Deshabilitado, cantidad 0) y en qué orden las aplica, incluido el caso en que se cumplen varias a la vez.
4. Cómo muestras y lees el Valor (formateado en CLP al mostrarse y solo dígitos al editarse).
5. Cómo evitas que mostrar un error o una nota desplace los botones, y cómo manejas el foco después de cada modal y al cargar la vista (por el control de acceso).
Después de esta explicación, entrega el código.

E – ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, encabezado por su ruta exacta:
- views/producto-form.html (completo).
- js/producto-form.js (completo).
- css/styles.css (solo las reglas nuevas, indicando que se agregan al final).
- assets/img/etiqueta.svg, assets/img/caja.svg, assets/img/cantidad.svg, assets/img/dolar.svg y assets/img/candado.svg (completos).
Comentarios claros en español dentro del código. Confirma en una línea que no se modificó ningún otro archivo. Al final agrega:
(a) Una lista breve de supuestos técnicos.
(b) Una checklist que verifique una por una las 15 condiciones de la sección C.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos, textos ni reglas que no estén justificados por los requerimientos, los mockups o este prompt.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

### Resultado generado

Copilot entregó los siguientes archivos (8 en total):

- `views/producto-form.html`: vista completa del formulario. Título `<h1 id="titulo-producto">` con `tabindex="-1"` y la nota "* Campos obligatorios". Formulario `#form-producto` con cinco campos en una sola columna (Producto Número, Nombre, Cantidad, Valor y Estado, este último un `<select>` con "Seleccionar", "Habilitado" y "Deshabilitado"), cada uno con su etiqueta, su ícono y su mensaje de error. Debajo del Estado va la nota `#nota-estado`. Al final, los botones Borrar, Guardar y Volver. Se eliminó el contenedor vacío y se agregaron `data.js`, `validaciones.js`, `modal.js` y `producto-form.js` después de `layout.js` y `auth.js`.
- `js/producto-form.js` (nuevo): script de la vista, en una función autoejecutable que solo actúa si `data-vista` es `producto-form`. Hace lo siguiente:
  - Decide el modo con el parámetro `?editar`, leído con la regex `/^[1-9]\d*$/`; si el parámetro es inválido o el producto no existe, limpia la URL con `history.replaceState` y queda en Ingresar.
  - Contiene las validaciones de producto (número, nombre, cantidad, valor y estado) con mensajes en cada campo y el número duplicado.
  - Contiene la función `actualizarBloqueos`, que combina las reglas de producto en uso, Estado Deshabilitado y cantidad 0: bloquea con `readonly` y candado, bloquea la opción del selector y muestra las notas.
  - Filtra los caracteres al escribir y al pegar.
  - Muestra el Valor como pesos (`$1.200`) al salir del campo y como dígitos al entrar.
  - Guarda con `Datos.guardarProducto` y muestra el modal de éxito.
  - Programa los modales de Borrar ("Vaciar formulario") y de Volver ("Descartar cambios"); Volver y Aceptar navegan con `location.replace("productos.html")`.
- `css/styles.css`: bloque "Formulario de producto" agregado al final, con las reglas del selector y su flecha, de los campos bloqueados, del candado, de la nota (que reserva su altura para no mover los botones) y una regla para pantallas de hasta 375 px.
- `assets/img/etiqueta.svg`, `caja.svg`, `cantidad.svg` y `dolar.svg` (azul #0057B8) y `candado.svg` (gris #9E9E9E): íconos nuevos de los campos y del bloqueo.

No se modificaron `layout.js`, `auth.js`, `auth-guard.js`, `app.js`, `data.js`, `validaciones.js`, `modal.js` ni las demás vistas.

Decisiones de implementación que informó Copilot:
1. El modo Editar exige que `editar` cumpla la regex estricta y que el producto exista; si no, se limpia la URL y se muestra Ingresar.
2. Las validaciones de producto viven en el script de esta vista; el módulo compartido de validaciones solo se usa para formatear CLP.
3. Una única función combina el uso del producto, el estado y la cantidad cero; con cantidad 0 el Estado queda Deshabilitado y se muestran ambas notas cuando corresponde.
4. El Valor se muestra formateado, se ve como dígitos mientras se edita y vuelve a formatearse al salir; si el producto está en uso se toma el valor guardado.
5. Los errores y las notas reservan su espacio, los modales devuelven el foco al elemento anterior salvo cuando se enfoca un error, y la carga y el foco se hacen en `DOMContentLoaded` después de comprobar el acceso.

Supuesto técnico: si el Estado es Deshabilitado, el Valor se bloquea al salir del campo, para permitir terminar de escribirlo.

### Problemas detectados al probarlo

- Al pulsar Borrar con el Valor bloqueado por el Estado (cantidad 0 en Ingresar, o un producto deshabilitado que no está en uso), el Valor no se vaciaba y conservaba su dato.
- El texto escrito o cargado en Nombre, Cantidad y Estado se veía gris oscuro; en MK_15, MK_30 y MK_31 es azul.
- La lista desplegable del Estado es la del navegador y no la de los mockups (decisión de diseño 3 del prompt).

### Correcciones manuales

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| 1 | Borrar no vaciaba el Valor cuando estaba bloqueado por el Estado | `js/producto-form.js` (`limpiarFormulario`) | `var valorBloqueado = campoValor.readOnly;` cambiado a `var valorBloqueado = estaEnUso;` | Solo el producto en uso debe conservar su valor; en los demás casos Borrar vacía todo |
| 2 | El texto cargado se veía gris oscuro | `css/styles.css` | Al final se agregó una regla que pinta de `--azul-marca` el texto de los campos con contenido y del selector con opción elegida | Igualar MK_15, MK_30 y MK_31 |

### Validación

Las capturas de cada prueba se guardan en `docs/evidencias/` con el formato `P12-CPxx-nombre.png`.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Validación | Positivo | 6.1 | Entrar como `admin`, abrir Productos y presionar Ingresar | Formulario "Ingresar Producto" vacío (MK_14): "* Campos obligatorios", 5 campos con ícono y ejemplo "Ej.:", Estado en "Seleccionar" y botones Borrar, Guardar y Volver | Abre `producto-form.html` con el título "Ingresar Producto", los 5 campos vacíos con sus ejemplos (Ej.: 3001, Ej.: Leche Entera 1L, Ej.: 120 y Ej.: $1.190), Estado en "Seleccionar" y los botones Borrar (rojo), Guardar (azul) y Volver (rojo) abajo a la derecha, sin errores. Captura: `P12-CP01-ingresar-vacio.png`. | Sí |
| CP02 | Validación | Positivo | 6.2 | Abrir `producto-form.html?editar=3008` (producto que no está en uso) | Título "Editar Producto", datos cargados, Número bloqueado y Valor editable, sin nota | Título "Editar Producto" con 3008, Azúcar 1kg, 90, $1.390 y Habilitado. El Número queda bloqueado (gris y candado); el Valor es editable y no aparece ninguna nota. El foco queda en el título. (Sin captura.) | Sí |
| CP03 | Validación | Positivo | 6.2 | Abrir `producto-form.html?editar=3002` (producto en uso) | Número y Valor bloqueados con candado, opción "Deshabilitado" bloqueada y la nota "Producto en uso: no se puede modificar el valor ni deshabilitar" (MK_31) | Cargan 3002, Tallarines 400g, 85, $1.200 y Habilitado. El Número y el Valor quedan bloqueados (gris con candado), la opción Deshabilitado del selector está bloqueada y debajo aparece la nota del producto en uso. La lista desplegable la dibuja el navegador (decisión de diseño 3 del prompt). El 3001 (MK_15) se comporta igual. Captura: `P12-CP03-editar-en-uso.png`. | Sí |
| CP04 | Validación | Límite | 6.2 | Abrir `producto-form.html` con `?editar=abc`, `?editar=0`, `?editar=01001`, `?editar=1001.0`, `?editar=1e3`, `?editar=9999` y `?editar=` (uno por uno) | Queda en modo Ingresar y la URL se limpia | En los 7 casos el título es "Ingresar Producto", el formulario queda vacío y la URL queda en `producto-form.html` sin parámetros. (Sin captura.) | Sí |
| CP05 | Validación | Límite | 6.2 | En modo Editar (`?editar=3008`) presionar F5 | Mantiene el modo Editar y vuelve a cargar los datos guardados | Tras F5 sigue en "Editar Producto" con la URL `?editar=3008` y los datos Azúcar 1kg y $1.390. (Sin captura.) | Sí |
| CP06 | Validación | Negativo | 6.1 | En Ingresar, con todo vacío, presionar Guardar | Modal "Campos obligatorios"; los 5 campos marcados; el foco va al primer campo al cerrar | Modal "Campos obligatorios" con "Debe completar los campos obligatorios para continuar." y botón Aceptar. Al cerrarlo, los 5 campos muestran "Campo obligatorio." con borde rojo y aria-invalid, y el foco queda en Producto Número. Los botones Borrar, Guardar y Volver no cambian de posición. Captura: `P12-CP06-modal-campos-obligatorios.png`. | Sí |
| CP07 | Validación | Límite | 6.1 | En Producto Número escribir `abc12`, `0123`, `3001` y `12345678` | Solo dígitos; sin ceros a la izquierda; no repetir un número existente; máximo 6 dígitos | `abc12` queda en `12`; `0123` muestra "Ingrese un número entero de hasta 6 dígitos, sin ceros a la izquierda."; `3001` muestra "Ya existe un producto con ese número."; `12345678` se corta en `123456`. (Sin captura.) | Sí |
| CP08 | Validación | Límite | 6.1 | En Nombre escribir `Café@#`, `123`, `Coca-Cola 1.5L`, `Huevos Blancos x12`, `Pan de Molde 500g` y pegar 300 caracteres | Se filtran los símbolos no permitidos; el nombre debe tener al menos una letra; máximo 255 caracteres | `@#` no se escriben (queda `Café`); `123` muestra "Nombre inválido. Use letras, números y . , - / ( ) % °"; los tres nombres de prueba son válidos; los 300 caracteres quedan en 255. (Sin captura.) | Sí |
| CP09 | Validación | Límite | 6.1 | En Cantidad escribir `abc`, `12.5`, `100001`, `0` y `100000` | Solo dígitos; entero de 0 a 100000 | `abc` no se escribe; `12.5` queda en `125` (el punto se filtra); `100001` muestra "Ingrese un número entero entre 0 y 100000."; `0` y `100000` son válidos. (Sin captura.) | Sí |
| CP10 | Validación | Límite | 6.1 | En Valor escribir `abc$1.5`, `0`, `10000000`, `1190` y `9999999`; salir del campo y volver a entrar | Solo se aceptan dígitos, $ y punto; valor de $1 a $9.999.999; se ve en pesos al salir y en dígitos al entrar | `abc$1.5` acepta solo `$1.5` y al salir queda `$15`; `0` y `10000000` muestran "Ingrese un valor entre $1 y $9.999.999."; `1190` pasa a `$1.190` al salir y vuelve a `1190` al entrar; `9999999` queda `$9.999.999` y es válido. (Sin captura.) | Sí |
| CP11 | Validación | Positivo | 6 y 6.1 | En Ingresar escribir 3006, Jugo de Naranja 1L, valor 1350 y Cantidad `0` | El Estado pasa solo a "Deshabilitado", "Habilitado" queda bloqueado, el Valor se bloquea y aparece la nota (MK_30) | El Estado cambia solo a "Deshabilitado", la opción Habilitado queda bloqueada, el Valor $1.350 se bloquea (gris con candado) y aparece "Con cantidad 0 el producto se deshabilita automáticamente". Captura: `P12-CP11-cantidad-cero.png`. | Sí |
| CP12 | Validación | Límite | 6 | Con la cantidad en 0 (CP11), cambiarla a 5 | "Habilitado" se vuelve a habilitar, el Estado se queda como estaba y la nota desaparece | La opción Habilitado se habilita, el Estado sigue en "Deshabilitado" (no vuelve solo a Habilitado) y la nota desaparece. (Sin captura.) | Sí |
| CP13 | Validación | Límite | 6 | Editar el 3002 (en uso) y poner Cantidad `0` | Prevalece la cantidad cero: Estado "Deshabilitado" y las dos notas, una debajo de la otra | El Estado pasa a "Deshabilitado" y la nota muestra los dos textos: "Producto en uso: no se puede modificar el valor ni deshabilitar" y "Con cantidad 0 el producto se deshabilita automáticamente". El Valor sigue bloqueado. (Sin captura.) | Sí |
| CP14 | Validación | Negativo | 6 | Editar el 3002 y, desde las herramientas del navegador, (a) quitar el bloqueo del Valor y escribir 5, (b) habilitar la opción Deshabilitado y elegirla; presionar Guardar en cada caso | El valor guardado sigue siendo el original; no se puede deshabilitar un producto en uso | (a) Muestra "Producto actualizado", pero el valor guardado sigue siendo 1200. (b) Muestra "Producto en uso: no se puede deshabilitar." en Estado, no abre el modal y el estado guardado sigue en "Habilitado". (Sin captura.) | Sí |
| CP15 | Validación | Límite | 6 | En Ingresar elegir Estado "Deshabilitado" con el Valor vacío; luego escribir `1500` y salir del campo | El Valor no se bloquea si está vacío; se bloquea cuando ya tiene contenido | Con el Valor vacío sigue editable; al escribir 1500 y salir queda `$1.500` y se bloquea (gris con candado). (Sin captura.) | Sí |
| CP16 | Validación | Positivo | 6.1 | Ingresar 3006, Jugo de Naranja 1L, 120, $1.350 y Habilitado, y presionar Guardar | Modal "Producto guardado"; Aceptar lleva a Productos con el producto nuevo | Modal "Producto guardado": "Producto 3006 guardado con éxito.". Con Aceptar abre Productos y el 3006 aparece entre el 3005 y el 3007. El botón Atrás no vuelve al formulario. Captura: `P12-CP16-producto-guardado.png`. | Sí |
| CP17 | Validación | Positivo | 6.2 | Editar el 3008, cambiar el Nombre a `Azúcar Granulada 1kg` y el Valor a `1450`, y presionar Guardar | Modal "Producto actualizado"; el producto se actualiza sin duplicarse | Modal "Producto actualizado": "Producto 3008 actualizado con éxito.". Con Aceptar abre Productos y el 3008 muestra el nombre nuevo y $1.450; la cantidad (90) y el estado (Habilitado) no cambian. (Sin captura.) | Sí |
| CP18 | Validación | Positivo | 6.1 | Con datos escritos presionar Borrar; probar Cancelar, Escape y Confirmar; repetirlo en Editar el 3002 | Modal "Vaciar formulario" (MK_17); Confirmar vacía los campos editables y conserva los bloqueados | Modal "Vaciar formulario": "¿Desea vaciar los campos?" con Cancelar y Confirmar. Cancelar y Escape no cambian nada y el foco vuelve a Borrar. Confirmar vacía los campos, deja el Estado en "Seleccionar" y lleva el foco al primer campo. En Editar el 3002, el Número y el Valor bloqueados no se vacían y el título no cambia. Captura: `P12-CP18-modal-borrar.png`. | Sí |
| CP19 | Validación | Positivo | 6.1 | Presionar Volver con el formulario vacío; probar Cancelar, Escape y Confirmar | Modal "Descartar cambios" (MK_18) aunque esté vacío; Confirmar vuelve a Productos sin guardar | Modal "Descartar cambios": "¿Está seguro de que desea descartar los cambios? Los datos ingresados no se guardarán.". Cancelar y Escape dejan el formulario como está; Confirmar abre Productos sin guardar nada (siguen 12 productos). (Sin captura.) | Sí |
| CP20 | Validación | Límite | 6.1 | Cerrar un modal con Escape y recorrer el formulario con Tab (en Ingresar y en Editar el 3002) | El foco vuelve al botón que abrió el modal; orden de Tab lógico, saltando los campos bloqueados | Tras cerrar el modal el foco vuelve a Volver. En Ingresar el orden es Nombre, Cantidad, Valor, Estado, Borrar, Guardar y Volver (partiendo del Número). En Editar el 3002 el foco inicial está en el título y salta el Número y el Valor bloqueados. (Sin captura.) | Sí |
| CP21 | Validación | Límite | 6.1 | Probar el formulario y un modal a 375 y 320 px, con un Nombre de 255 letras sin espacios | Sin scroll horizontal; los botones uno debajo del otro; el nombre largo no rompe nada | A 375 y 320 px no hay scroll horizontal ni en el formulario ni en el modal, y los tres botones quedan uno debajo del otro. El nombre de 255 caracteres no rompe el formulario ni el modal. (Sin captura.) | Sí |
| CP22 | Validación | Negativo | 8 y 10 | Con `user` abrir `views/producto-form.html` por URL; luego sin sesión | `user`: modal "Acceso restringido" en el dashboard; sin sesión: redirige a `index.html` | Con `user` redirige al dashboard y muestra el modal "Acceso restringido"; sin sesión termina en `index.html`. (Sin captura.) | Sí |
| CP23 | Verificación | Positivo | 6 | `git diff --ignore-space-at-eol db011a9 HEAD -- js/layout.js js/auth.js js/auth-guard.js js/app.js js/data.js js/validaciones.js js/modal.js js/pedidos.js js/pedido-detalle.js js/pedidos-ingresados.js js/productos.js` | Sin cambios en los archivos protegidos; `css/styles.css` solo con reglas nuevas | El comando no muestra cambios en los 11 archivos. `css/styles.css` solo suma 97 líneas nuevas y no borra ninguna. (Sin captura.) | Sí |
| CP24 | Verificación | Positivo | 6 | Búsqueda de `<style`, `onclick`, `style="`, `fetch(` e `innerHTML` en los archivos y consola abierta en Ingresar, Editar y los modales | 0 resultados, sin errores y sin `localStorage` ni `sessionStorage` en `producto-form.js` | La búsqueda en los `.html`, `.js` y `.css` da 0 resultados, `producto-form.js` no usa `localStorage` ni `sessionStorage` y la consola no muestra errores. (Sin captura.) | Sí |
| CP25 | Verificación | Positivo | 6, 6.1 y 6.2 | En Productos presionar Ingresar; luego seleccionar el 3002 y presionar Editar | Ingresar abre `producto-form.html` y Editar abre `producto-form.html?editar=3002` | Ingresar abre `producto-form.html` y Editar abre `producto-form.html?editar=3002`. (Sin captura.) | Sí |
---

---

## P13 - Vista Procesamiento de Pedido: Paso 1 (listado y Procesar) y Paso 2 (V.B., Enviar a y Aceptar) (RIU 7)

- **Fecha:** 28-11-2026
- **Herramienta:** Copilot + Claude
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 4 / RIU 7
- **Origen:** tercer prompt de vistas del perfil admin. El P10 dejó listas `Datos.listarPedidosPorProcesar` y `Datos.procesarPedido`; `views/procesamiento.html` solo tiene el `<h1>` y `js/procesamiento.js` está vacío. Un primer borrador del P13 se descartó antes de ejecutarlo porque usaba funciones, columnas y clases que no existen en el proyecto (`protegerRuta`, `obtenerPedidos`, `actualizarEstadoPedido`, Fecha, Usuario, `.btn-primary`) y valores de los selectores que no coinciden con el RIU 7.
- **Archivos afectados:** `views/procesamiento.html` (completo), `js/procesamiento.js` (completo) y `css/styles.css` (solo reglas nuevas al final). No se modifica ningún otro archivo.
- **Decisiones de diseño (fuera del texto de los RIU):** (1) el Paso 1 lista solo los pedidos por procesar, por eso un pedido procesado sale del listado (MK_19 muestra los 5 de prueba y MK_05 "5 pedidos por procesar"); (2) "Enviar a" queda deshabilitado hasta elegir V.B. (nota de MK_20) y, si V.B. vuelve a "Seleccionar", "Enviar a" se vacía y se deshabilita; (3) Aceptar guarda de inmediato y muestra el modal de éxito de MK_37, sin modal de confirmación previo porque los mockups no lo muestran; (4) Volver regresa al Paso 1 sin guardar y sin pedir confirmación; (5) cualquier combinación de V.B. y destino cuenta como pedido procesado (decisión del P10); (6) si el pedido ya no existe al procesarlo, se vuelve al Paso 1 sin mensaje, igual que P11 con un producto ya eliminado.

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), especializado en tablas con selección, formularios de solo lectura, flujos de dos pasos accesibles (WCAG AA) y código simple y comentado para estudiantes principiantes.

E – ENFOQUE
Continuamos el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Estamos en el Hito 4, perfil admin. Este prompt (P13) programa la vista Procesamiento de Pedido, que tiene dos pasos: el Paso 1 (listado de pedidos por procesar, selección de uno solo y botón Procesar) y el Paso 2 (datos del pedido en solo lectura, selectores V.B. y Enviar a, botones Volver y Aceptar y modal final). Estado actual del proyecto (NO se reescribe):
- Plantilla base: js/layout.js genera una sola vez el HEAD y el FOOT, arma los menús según el perfil de la sesión y marca la vista actual con aria-current="page". También crea el botón Cerrar sesión (id="btn-logout"). NO se modifica.
- Login y sesión: index.html y js/auth.js. Contrato de sesión: sessionStorage["sesion"] = {"usuario": "...", "nombre": "...", "perfil": "admin" | "user"}. Usuarios de prueba: admin / admin1234 y user / user1234. NO se modifica.
- Control de acceso: js/auth-guard.js (en el <head> de las 6 vistas, sin defer) oculta la página hasta confirmar el acceso, redirige si no hay sesión y bloquea con el modal "Acceso restringido" a un perfil que abre la vista del otro. Las vistas productos, producto-form y procesamiento son solo del perfil admin. NO se modifica y NO hay que programar ninguna protección de ruta.
- Cada vista de views/ tiene <body data-raiz="../" data-vista="..."> y contiene <header id="app-header">, <main id="contenido" class="contenido-principal"> y <footer id="app-footer">. Los scripts van al final del <body>: primero layout.js y luego auth.js, y después los propios de la vista.
- views/procesamiento.html hoy tiene el <h1>Procesamiento de Pedido</h1>, un <div class="contenedor-vacio"> (un marcador que se elimina) y solo los scripts layout.js y auth.js. js/procesamiento.js existe pero está vacío (0 bytes). Las vistas del perfil user y las vistas Productos y Formulario de producto están terminadas y NO se tocan.
- css/styles.css ya define los tokens (--azul-marca #0057B8, --blanco, --campo #CCD8E8, --texto-principal #1F1F1F, --texto-secundario #595959, --rojo #DB0B00, --gris-deshabilitado #9E9E9E, --gris-calculado #E5E5E5, --borde-tabla #D9D9D9, --tam-titulo 20px, --tam-texto 14px, fuente Geist local), los botones .boton con .boton--azul, .boton--rojo y .boton--borde (todos con estado :disabled) y el modal (.modal*). Se reutilizan, SIN modificarlas ni duplicarlas:
  - De Pedidos Ingresados (P7): .tabla-pedidos-scroll, .tabla-pedidos (table-layout fixed y min-width 640 px, las mismas 5 columnas más la casilla que necesita el Paso 1), .tabla-pedidos__celda-seleccion, .tabla-pedidos__casilla, .tabla-pedidos__fila--seleccionada, .tabla-pedidos__derecha, .tabla-pedidos__sin-pedidos, .ayuda-seleccion, .pedido-acciones (botones alineados a la derecha) y .detalle-solo-lectores (oculta texto solo visualmente).
  - De Productos (P11): .tabla-productos__ayuda-oculta (visibility: hidden, para ocultar el texto de ayuda sin mover los botones).
  - Del formulario de Pedidos (P5): .form-pedido__rejilla (dos columnas), .form-pedido__campo, .form-pedido__campo--ancho, .login__entrada (campo con ícono a la izquierda).
  - De la tabla Detalle Pedido (P6): .detalle-scroll, .tabla-detalle (cuatro columnas: 18%, 42%, 20% y 20%), .tabla-detalle__fila, .tabla-detalle__celda, .tabla-detalle__celda--calculada (celda gris con texto azul alineado a la derecha), .tabla-detalle__texto-derecha, .detalle-total y .detalle-total__campo.
  - Del formulario de Producto (P12): .form-producto__entrada--selector, .form-producto__selector (un <select> nativo sin borde dentro de .login__entrada) y .form-producto__flecha.
- Íconos existentes en assets/img/: alerta.svg, ayuda.svg, caja.svg, candado.svg, cantidad.svg, correo.svg, dolar.svg, etiqueta.svg, exito.svg, facebook.svg, flecha-abajo.svg, flecha-arriba.svg, instagram.svg, linkedin.svg, llave.svg, logo.svg, ojo.svg, ojo-oculto.svg, tarjeta-id.svg, telefono.svg, ubicacion.svg y usuario.svg.

Módulos compartidos (ya existen; NO se reescriben ni se modifican):
- js/data.js expone window.Datos. Es el ÚNICO archivo que usa localStorage (claves "ms_productos" y "ms_pedidos"). Para esta vista se usan:
  Datos.listarPedidosPorProcesar() devuelve una copia de los pedidos que no tienen el campo procesamiento, ordenada por numero ascendente.
  Datos.obtenerPedido(numero) devuelve una copia del pedido o null.
  Datos.procesarPedido(numero, vistoBueno, enviarA) guarda en el pedido procesamiento = {vistoBueno, enviarA} y devuelve una copia del pedido. Devuelve null y no cambia nada si el pedido no existe, si vistoBueno no es "Sí", "No" o "Pendiente", o si enviarA no es "Producción" o "Bodega".
  Datos.calcularTotal(detalle) devuelve la suma de valorVenta.
  Datos.restablecer() vuelve a cargar los datos de prueba.
  Un pedido es {numero, nombre, run, telefono, correo, direccion, detalle: [{cantidad, productoNumero, producto, valorUnitario, valorVenta}], total} y, una vez procesado, además procesamiento.
- js/validaciones.js expone window.Validaciones. Para esta vista se usa formatearCLP(n), que devuelve texto como "$1.200".
- js/modal.js expone window.Modal.mostrar({tipo, titulo, mensaje, textoAceptar, textoCancelar, alAceptar, alCancelar, alCerrar}). tipo es "error", "exito", "aviso" o "confirmar". Solo hay un modal abierto a la vez. Escape equivale a Aceptar en los modales de un botón. Al cerrar devuelve el foco al elemento previo salvo que un callback lo mueva.

Datos de prueba (NO se cambian): 5 pedidos, todos por procesar: 1001 María Pérez (maria@correo.cl, +56911111111, $6.900), 1002 Juan Soto (juan@correo.cl, +56922222222, $8.400), 1003 Ana Díaz (ana@correo.cl, +56933333333, $22.100), 1004 Pedro Rojas (pedro@correo.cl, +56944444444, $15.990) y 1005 Luisa Vera (luisa@correo.cl, +56955555555, $12.750). El 1001 tiene RUN 12.345.678-K, dirección Av. Libertad 123 y el detalle 2 × Tallarines 400g a $1.200 ($2.400) y 3 × Arroz Grado 1 1kg a $1.500 ($4.500).

Requerimientos que se implementan (texto del documento de requerimientos):
- RIU 7, Vista Procesamiento de Pedido: tiene dos pasos. Paso 1: listado de pedidos ingresados con selección de uno solo y botón Procesar. Paso 2 (Visto Bueno): los datos del pedido en solo lectura y los selectores V.B. (Sí / No / Pendiente) y Enviar (Producción / Bodega); Aceptar queda restringido hasta completar ambos selectores.
- RIU 8 y 10: la vista Procesamiento de Pedido es solo del perfil admin; el perfil user no puede acceder a ella.

Mockups de referencia:
- MK_19 (Paso 1 sin selección): título "Procesamiento de Pedido" y debajo, en gris, "Paso 1 de 2 — Listado". Tabla con encabezado azul y columnas [casilla] · "Número Pedido" · "Nombre Completo" · "Correo" · "Teléfono" · "Total" (alineado a la derecha, formato CLP), con los 5 pedidos de prueba. Debajo, el texto de ayuda gris "Seleccione un pedido para procesar". A la derecha, el botón Procesar DESHABILITADO (gris).
- MK_19 B (con una fila seleccionada, 1001): casilla marcada (relleno azul con marca blanca), fila resaltada en celeste #CCD8E8, texto de ayuda oculto y el botón Procesar azul, habilitado, en el mismo lugar que en MK_19.
- MK_20 (Paso 2, sin V.B.): título "Procesamiento de Pedido N° 1001" y debajo, en gris, "Paso 2 de 2 — Visto Bueno · Solo lectura". Campos de solo lectura (fondo gris #E5E5E5, texto azul, ícono a la izquierda), con etiquetas sin asterisco: "Nombre completo" (usuario.svg) y "RUN" (tarjeta-id.svg) en la primera fila, "Teléfono" (telefono.svg) y "Correo electrónico" (correo.svg) en la segunda y "Dirección" (ubicacion.svg) a todo el ancho. Después el subtítulo "Detalle Pedido" y una tabla de solo lectura con encabezado azul y columnas "Cantidad" (derecha), "Producto", "Valor Unitario" (derecha) y "Valor Venta" (derecha), con las celdas en gris y texto azul. Debajo, a la derecha, "Total" con su valor en una caja gris. Luego los selectores "V.B. *" (a la izquierda, con el texto "Seleccionar", fondo celeste #CCD8E8 y una flecha a la derecha) y "Enviar a *" (a la derecha, DESHABILITADO: caja gris vacía) con la nota gris "Seleccione V.B. para habilitar el destino." debajo. Abajo a la derecha, los botones Volver (rojo) y Aceptar (deshabilitado, gris).
- MK_21 (Paso 2 completo): V.B. "Sí" y Enviar a "Bodega", ambos con fondo celeste y texto azul; la nota desaparece y Aceptar se ve azul, habilitado.
- MK_33 (selector Enviar a abierto): lista con las opciones "Producción" y "Bodega", la elegida con una marca; es el desplegable nativo del <select>, no se replica la marca.
- MK_37 (modal final): ícono de éxito (marca blanca sobre círculo azul), título azul "Pedido procesado correctamente", mensaje azul "Pedido N° 1001 · V.B.: Sí · Enviado a: Producción" y un solo botón azul Aceptar. Detrás se ve el Paso 2 oscurecido.

Restricciones técnicas:
- HTML5, CSS3 y JavaScript puro (ES6+). Prohibido usar frameworks, librerías o CDN. Sin módulos ES (type="module"): el proyecto se abre con doble clic o con Live Server y los archivos comparten objetos globales (window.Datos, window.Validaciones, window.Modal).
- Prohibido CSS o JS embebido: nada de <style>, <script> con código dentro del HTML, atributos onclick ni style="". Para cambiar estilos desde JS usa clases CSS.
- Prohibido usar fetch(). Prohibido usar innerHTML: crea los elementos con createElement y textContent.
- Rutas relativas: en views/ llevan ../ y se leen de data-raiz.
- Tokens de diseño existentes; no agregues colores fuera de los tokens.
- No guardes nada nuevo en sessionStorage ni en localStorage: el estado de la vista vive en variables de la función autoejecutable.
- Comentarios en español y código simple, con funciones pequeñas y nombres claros.

C – CLARIDAD EN LA TAREA
Programa la vista Procesamiento de Pedido. No modifiques js/layout.js, js/auth.js, js/auth-guard.js, js/app.js, js/data.js, js/validaciones.js ni js/modal.js. No modifiques js/pedidos.js, js/pedido-detalle.js, js/pedidos-ingresados.js, js/productos.js ni js/producto-form.js, ni ninguna otra vista. Usa window.Datos, window.Validaciones y window.Modal; no repitas sus reglas ni sus textos. No crees un modal propio: usa Modal.mostrar. Cumple estas condiciones verificables:

1. views/procesamiento.html (completo): se mantienen <body data-raiz="../" data-vista="procesamiento">, el header, el footer y auth-guard.js en el <head>; después de layout.js y auth.js se agregan data.js, validaciones.js, modal.js y procesamiento.js (en ese orden). <main id="contenido" class="contenido-principal procesamiento"> contiene dos secciones y se elimina el <div class="contenedor-vacio">:
- <section id="paso1" aria-labelledby="titulo-paso1"> con <h1 id="titulo-paso1" tabindex="-1">Procesamiento de Pedido</h1>, <p class="procesamiento__paso">Paso 1 de 2 — Listado</p>, <div id="tabla-pendientes-contenedor" class="tabla-pedidos-scroll"></div>, <p id="ayuda-seleccion" class="ayuda-seleccion">Seleccione un pedido para procesar</p> y <div class="pedido-acciones"> con <button type="button" id="btn-procesar" class="boton boton--azul" disabled>Procesar</button>.
- <section id="paso2" aria-labelledby="titulo-paso2" hidden> con <h1 id="titulo-paso2" tabindex="-1"></h1> (el texto lo escribe el JS), <p class="procesamiento__paso">Paso 2 de 2 — Visto Bueno · Solo lectura</p> y, en este orden:
  a) <div class="form-pedido__rejilla"> con cinco <div class="form-pedido__campo"> (el de Dirección también con la clase form-pedido__campo--ancho). Cada uno lleva un <label for> con el texto de MK_20 y un <div class="login__entrada procesamiento__lectura"> con su ícono (<img src="../assets/img/..." alt="" aria-hidden="true">) y un <input type="text" readonly aria-readonly="true"> con los ids ver-nombre, ver-run, ver-telefono, ver-correo y ver-direccion.
  b) <h2 id="titulo-detalle-proceso">Detalle Pedido</h2>, un <div class="detalle-scroll"> con la <table class="tabla-detalle" aria-labelledby="titulo-detalle-proceso"> (con <thead> fijo y <tbody id="detalle-lectura">) y debajo <div class="procesamiento__total"><div class="detalle-total"><label for="ver-total">Total</label><output id="ver-total" class="detalle-total__campo"></output></div></div>.
  c) Otro <div class="form-pedido__rejilla"> con dos <div class="form-pedido__campo">: "V.B. *" y "Enviar a *". Cada uno tiene su <label for>, un <div class="login__entrada form-producto__entrada--selector"> con el <select> (clase form-producto__selector) y la flecha <img class="form-producto__flecha" src="../assets/img/flecha-abajo.svg" alt="" aria-hidden="true">. #select-vb tiene las opciones <option value="" selected>Seleccionar</option>, "Sí", "No" y "Pendiente". #select-enviar tiene <option value="" selected>Seleccionar</option>, "Producción" y "Bodega", empieza con el atributo disabled y su aria-describedby apunta a <p id="nota-enviar" class="procesamiento__nota" aria-live="polite">Seleccione V.B. para habilitar el destino.</p>, que va dentro del mismo <div class="form-pedido__campo">.
  d) <div class="pedido-acciones"> con <button type="button" id="btn-volver" class="boton boton--rojo">Volver</button> y <button type="button" id="btn-aceptar" class="boton boton--azul" disabled>Aceptar</button>, en ese orden, alineados a la derecha.

2. Paso 1, tabla (se arma con createElement en js/procesamiento.js, dentro de #tabla-pendientes-contenedor, con <caption> oculto visualmente "Lista de pedidos por procesar", <thead> y <tbody>). Para ocultar texto solo visualmente reutiliza .detalle-solo-lectores; no crees otra clase. La <table> usa la clase "tabla-pedidos":
- Encabezado azul #0057B8 con texto blanco: una primera columna vacía para las casillas (con <th scope="col"> y el texto "Seleccionar" oculto con .detalle-solo-lectores) y "Número Pedido", "Nombre Completo", "Correo", "Teléfono" y "Total" (este último alineado a la derecha con .tabla-pedidos__derecha).
- Una fila por cada pedido de Datos.listarPedidosPorProcesar(), en orden ascendente por número (ordena la copia en la vista por si acaso). Cada fila tiene un <input type="checkbox"> con aria-label "Seleccionar pedido [número]" y las celdas con número, nombre, correo, teléfono y total con Validaciones.formatearCLP.
- Si no hay pedidos por procesar, la tabla muestra una sola fila con el texto "No hay pedidos por procesar." ocupando todas las columnas (celda con .tabla-pedidos__sin-pedidos), el texto de ayuda se oculta y Procesar queda deshabilitado.
- Los textos largos (un nombre o un correo de 255 caracteres sin espacios) se parten dentro de la celda sin ensanchar la tabla (ya lo hace .tabla-pedidos).

3. Selección de una sola fila (mismo comportamiento que Pedidos Ingresados y Productos):
- La selección se hace solo con las casillas (no con un clic en la fila). Al marcar una casilla, cualquier otra que estuviera marcada se desmarca, de modo que nunca haya dos filas seleccionadas. Al desmarcar la casilla seleccionada, no queda ninguna fila seleccionada.
- La fila seleccionada se resalta con la clase existente .tabla-pedidos__fila--seleccionada (MK_19 B). El estado marcado es el nativo de la casilla (checked); no agregues aria-checked a un <input type="checkbox"> nativo.

4. Botón Procesar y texto de ayuda:
- Procesar está deshabilitado (atributo disabled) hasta que haya una fila seleccionada y se vuelve a deshabilitar si se quita la selección.
- El texto de ayuda se ve solo cuando hay pedidos y ninguno está seleccionado. Se oculta agregando la clase existente .tabla-productos__ayuda-oculta (NO uses el atributo hidden ni display: none, para que el botón Procesar no cambie de posición, como en MK_19 y MK_19 B; un cambio de posición haría que se pierda un clic).
- Al pulsar Procesar se lee el pedido con Datos.obtenerPedido(número). Si devuelve null, se vuelve a dibujar el Paso 1 y no pasa nada más. Si existe, se oculta #paso1 (atributo hidden), se muestra #paso2 (se quita su hidden), se cargan los datos de la condición 5 y el foco pasa al título del Paso 2.

5. Paso 2, datos en solo lectura:
- El título dice "Procesamiento de Pedido N° [número]" (con "N°" y el número del pedido).
- Los cinco campos muestran nombre, RUN, teléfono, correo y dirección del pedido (asignando .value; son readonly y no se pueden editar).
- El <tbody id="detalle-lectura"> tiene una fila por cada línea de pedido.detalle, en el mismo orden, con las clases .tabla-detalle__fila y celdas .tabla-detalle__celda .tabla-detalle__celda--calculada: Cantidad (el número tal cual, a la derecha), Producto (texto a la izquierda, con la clase nueva .procesamiento__celda-texto), Valor Unitario y Valor Venta (ambos con Validaciones.formatearCLP, a la derecha). Los <th> de Cantidad, Valor Unitario y Valor Venta llevan .tabla-detalle__texto-derecha.
- #ver-total muestra Validaciones.formatearCLP(Datos.calcularTotal(pedido.detalle)).
- Cada vez que se abre el Paso 2 se reescriben los campos, las filas y el total (vacía el <tbody> con replaceChildren() antes de dibujar) para que no queden datos del pedido anterior. Si el detalle no es un arreglo o está vacío, la tabla queda sin filas y el total es $0.
- No hay ningún control editable en el Paso 2, salvo los selectores V.B. y Enviar a.

6. Selectores V.B., Enviar a y botón Aceptar:
- Al abrir el Paso 2 siempre: V.B. habilitado y en "Seleccionar", Enviar a en "Seleccionar", con el atributo disabled, y su contenedor con la clase nueva .procesamiento__entrada--deshabilitada (caja gris, MK_20); la nota "Seleccione V.B. para habilitar el destino." visible y Aceptar deshabilitado.
- Al elegir en V.B. "Sí", "No" o "Pendiente": se habilita Enviar a (se quita disabled y la clase de deshabilitado) y la nota se vacía (textContent = ""), sin que cambie su alto (condición 11).
- Si V.B. vuelve a "Seleccionar": Enviar a vuelve a "Seleccionar", se deshabilita con su clase y la nota reaparece.
- Aceptar se habilita solo cuando V.B. y Enviar a tienen una opción elegida (distinta de "Seleccionar") y se deshabilita en cuanto uno vuelve a estar vacío (RIU 7). Cualquier combinación válida es aceptada (por ejemplo V.B. "No" con "Bodega"). Los botones deshabilitados usan el atributo disabled.

7. Botón Aceptar y modal final:
- Llama a Datos.procesarPedido(número, V.B., Enviar a) con los valores elegidos.
- Si devuelve el pedido, muestra Modal.mostrar({tipo: "exito", titulo: "Pedido procesado correctamente", mensaje: "Pedido N° [número] · V.B.: [V.B.] · Enviado a: [Enviar a]", textoAceptar: "Aceptar"}) (MK_37; un solo botón, sin Cancelar y sin modal de confirmación previo). El separador es " · " (punto medio con espacios).
- Al cerrar el modal con Aceptar o con Escape (usa alAceptar, porque Escape equivale a Aceptar), se vuelve al Paso 1: se vuelve a dibujar la tabla con Datos.listarPedidosPorProcesar() (el pedido procesado ya no aparece), sin ninguna fila seleccionada, con Procesar deshabilitado y el texto de ayuda visible, y el foco pasa al título "Procesamiento de Pedido" del Paso 1.
- Si Datos.procesarPedido devuelve null (por ejemplo, el pedido ya no existe), no se muestra el modal de éxito: se vuelve al Paso 1 redibujado y el foco pasa a su título. No se agregan otros modales ni mensajes.

8. Botón Volver: regresa al Paso 1 sin guardar nada y sin pedir confirmación. El Paso 1 se vuelve a dibujar (sin selección, con Procesar deshabilitado y la ayuda visible) y el foco pasa a su título.

9. js/procesamiento.js (completo): función autoejecutable con "use strict" que solo actúa si data-vista es "procesamiento". Funciones pequeñas con nombres claros (por ejemplo dibujarTabla, seleccionarFila, actualizarBotones, mostrarPaso1, mostrarPaso2, llenarDatosPedido, dibujarDetalle, actualizarSelectores, procesarPedidoActual). El número del pedido seleccionado y el pedido abierto se guardan en variables de la función, no en el almacenamiento. Los datos se leen de Datos al cargar la vista, al abrir el Paso 2 y al volver al Paso 1.

10. css/styles.css: agrega solo las reglas nuevas necesarias al final del archivo, con clases que empiecen con .procesamiento, sin cambiar ninguna regla existente. Reutiliza todo lo listado en el Enfoque, los tokens y el anillo de foco existente. Lo nuevo es: (a) .procesamiento__paso, texto gris (--texto-secundario) con margen inferior de 20 px; (b) .procesamiento__lectura, campo de solo lectura con fondo y borde --gris-calculado, y su <input> readonly con fondo transparente, borde 0, color --azul-marca y cursor default, ocupando todo el ancho; (c) .procesamiento__celda-texto, alineado a la izquierda (text-align: left); (d) .procesamiento__total, contenedor flex alineado a la derecha con 12 px de margen superior; (e) el texto azul de los selectores con una opción elegida (.procesamiento .form-producto__selector:valid { color: var(--azul-marca); }) y el aspecto deshabilitado .procesamiento__entrada--deshabilitada (fondo y borde --gris-calculado, cursor not-allowed); (f) .procesamiento__nota, ubicada en .form-pedido__campo con grid-column: 1 / -1 y grid-row: 3, texto --texto-secundario, line-height 20px, margen superior 4 px y min-height 40 px (reserva su alto aunque esté vacía, para que los botones no se muevan); (g) que .procesamiento__paso y los títulos no desborden en 320 px. No agregues colores fuera de los tokens.

11. Accesibilidad y responsivo:
- Cada campo y cada selector tiene su <label for>; los campos de solo lectura llevan readonly y aria-readonly="true"; cada casilla tiene su aria-label; el Paso oculto lleva el atributo hidden (no queda en el orden de Tab ni lo lee un lector de pantalla).
- Orden de Tab en el Paso 2: los cinco campos, V.B., Enviar a (solo si está habilitado), Volver y Aceptar (solo si está habilitado). Contraste mínimo WCAG AA en los textos activos; los estados no dependen solo del color.
- El texto de ayuda del Paso 1 (con .tabla-productos__ayuda-oculta) y la nota de Enviar a (con min-height) no hacen que se muevan los botones al aparecer o desaparecer.
- En pantallas de hasta 700 px los campos pasan a una columna (ya lo hace .form-pedido__rejilla). En anchos de 375 y 320 px las dos tablas se desplazan solo dentro de su contenedor y la página no tiene scroll horizontal.

12. Acceso (RIU 8 y 10): la vista ya está protegida por js/auth-guard.js (sin sesión no se muestra; el perfil user ve "Acceso restringido"). No lo reprogrames; solo verifícalo en la checklist.

13. Verificación (no programes nada nuevo): confirma en la checklist que el menú del perfil admin, el botón Cerrar sesión y el bloqueo del perfil user siguen funcionando sin cambios; que las vistas Productos y Formulario de producto y las del perfil user siguen igual; y que después de procesar un pedido Datos.listarPedidosPorProcesar() ya no lo incluye y Datos.obtenerPedido(número).procesamiento tiene {vistoBueno, enviarA}.

14. Fuera de alcance (no lo programes): las tarjetas del dashboard del admin (P14), cualquier cambio en js/data.js, un modal de confirmación antes de guardar, la edición o reproceso de pedidos ya procesados, el descuento de stock y cualquier cambio en las vistas del perfil user o en css/styles.css distinto de las reglas nuevas.

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:
1. Cómo dibujas la tabla del Paso 1 con createElement, cómo reutilizas las clases de P7 y P11 y cómo la vuelves a dibujar al volver del Paso 2.
2. Cómo cambias entre el Paso 1 y el Paso 2 con el atributo hidden y cómo mueves el foco al título de cada paso.
3. Cómo dibujas los datos de solo lectura y el detalle sin innerHTML y sin que queden datos del pedido anterior.
4. Cómo controlas la dependencia entre V.B., Enviar a y Aceptar y cómo evitas que los botones se muevan al aparecer o desaparecer la ayuda y la nota.
5. Cómo guardas con Datos.procesarPedido, qué pasa si devuelve null y cómo armas el mensaje del modal final.
Después de esta explicación, entrega el código.

E – ESTRUCTURA (FORMATO DE SALIDA)
Entrega cada archivo en un bloque de código separado, encabezado por su ruta exacta:
- views/procesamiento.html (completo).
- js/procesamiento.js (completo).
- css/styles.css (solo las reglas nuevas, indicando que se agregan al final).
Comentarios claros en español dentro del código. Confirma en una línea que no se modificó ningún otro archivo. Al final agrega:
(a) Una lista breve de supuestos técnicos.
(b) Una checklist que verifique una por una las 14 condiciones de la sección C.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos, textos ni reglas que no estén justificados por los requerimientos, los mockups o este prompt.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

### Resultado generado

Copilot generó la vista Procesamiento de Pedido con sus dos pasos. Archivos entregados:
- views/procesamiento.html (completo): dos secciones dentro de <main>. #paso1 tiene el título, el contenedor de la tabla, el texto de ayuda y el botón Procesar. #paso2 (con hidden) tiene el título, cinco campos de solo lectura, la tabla Detalle Pedido con su Total, los selectores V.B. y Enviar a con la nota "Seleccione V.B. para habilitar el destino." y los botones Volver y Aceptar. Se eliminó el marcador .contenedor-vacio y se agregaron data.js, validaciones.js, modal.js y procesamiento.js al final.
- js/procesamiento.js (289 líneas): arma con createElement la tabla del Paso 1 con los pedidos de Datos.listarPedidosPorProcesar(), con selección única por casilla y el botón Procesar. Cambia entre pasos con el atributo hidden y mueve el foco al título de cada paso, dibuja los datos de solo lectura y el detalle del pedido, controla la dependencia V.B. → Enviar a → Aceptar, guarda con Datos.procesarPedido y muestra el modal de éxito "Pedido procesado correctamente", tras el cual vuelve al Paso 1. El estado vive en variables de la función autoejecutable y no usa almacenamiento nuevo.
- css/styles.css: 66 líneas nuevas al final con las clases .procesamiento* (paso, campos de solo lectura, celdas de texto, total, selectores, nota de Enviar a), y la reutilización de las clases de P5, P6, P7, P11 y P12 sin modificarlas.
No se modificaron js/layout.js, js/auth.js, js/auth-guard.js, js/app.js ni los módulos del P4, ni las vistas del perfil user ni Productos y Formulario de producto. Copilot reportó que la checklist de las 14 condiciones se cumple, que git diff --check pasó y que probó el flujo en un navegador real (no pudo usar Node en su entorno).

### Problemas detectados al probarlo

- Las etiquetas del Paso 2 (Nombre completo, RUN, Teléfono, Correo electrónico, Dirección, V.B. y Enviar a) salían en peso normal y los campos quedaban casi pegados uno bajo otro (solo unos 9 px entre un campo y la etiqueta siguiente). En MK_20 y en el formulario de Pedidos las etiquetas van en negrita y con espacio entre filas. La causa fue que Copilot usó solo la clase form-pedido__campo en los contenedores, y la negrita y el margen vienen de .login__campo, que en la vista Pedidos sí se usa junto con esa clase.
- El selector "Enviar a" deshabilitado mostraba el texto "Seleccionar" y la flecha sobre la caja gris, y en MK_20 es una caja gris vacía.
- El commit del código de IA incluyó un cambio local previo en css/styles.css que no pertenece al prompt: en las 3 reglas de @media (max-width: 375px) del modal, el selector .modal:has(boton) se cambió por .modal:has(.boton). El selector original no coincidía con ningún elemento (faltaba el punto de la clase), así que esas reglas nunca se aplicaban; ahora, en 375 px o menos, los botones de todos los modales se apilan a ancho completo. Se probó en 375 y 320 px y el modal cabe en pantalla, pero el prompt decía "sin cambiar ninguna regla existente".
- El resto de los casos dio el resultado esperado, sin errores en consola: selección única en el Paso 1 y botón Procesar que no se mueve al ocultarse la ayuda, datos de solo lectura, detalle y total del pedido 1001 ($6.900), dependencia V.B. → Enviar a → Aceptar, Volver sin guardar, modal "Pedido N° 1001 · V.B.: Sí · Enviado a: Producción", guardado de procesamiento y salida del pedido del listado, estado "No hay pedidos por procesar.", pedido eliminado antes de Procesar o antes de Aceptar (vuelve al Paso 1 sin modal), pedido sin detalle (0 filas y total $0), responsivo a 375 y 320 px sin scroll horizontal, y regresiones de "Acceso restringido" en ambos perfiles.
- Limitación: las pruebas se hicieron en Chromium con Playwright y no se probó el desplegable nativo de los selectores abierto (MK_33) porque su aspecto depende del navegador.

### Correcciones manuales

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| 1 | Las etiquetas del Paso 2 salían sin negrita y los campos quedaban casi pegados entre sí | views/procesamiento.html | Se agregó la clase login__campo a los 7 contenedores form-pedido__campo (cinco campos del cliente y los selectores V.B. y Enviar a), que quedaron como class="login__campo form-pedido__campo" | La negrita, el tamaño y el margen de 19 px de las etiquetas vienen de .login__campo, igual que en la vista Pedidos; así la pantalla queda como MK_20 |
| 2 | El selector "Enviar a" deshabilitado mostraba "Seleccionar" y la flecha | css/styles.css | Se agregaron al final dos reglas: .procesamiento__entrada--deshabilitada .form-producto__selector con color: transparent y .procesamiento__entrada--deshabilitada .form-producto__flecha con visibility: hidden | MK_20 muestra "Enviar a" deshabilitado como una caja gris vacía; al habilitarse con V.B. vuelve a verse el texto y la flecha |
| 3 | Las reglas del modal para pantallas de 375 px o menos nunca se aplicaban | css/styles.css | En las 3 reglas de @media (max-width: 375px) se cambió .modal:has(boton) por .modal:has(.boton) (cambio local previo que quedó en el commit del código de IA) | El selector sin punto buscaba una etiqueta <boton> que no existe; con la clase, en móvil los botones del modal se apilan a ancho completo |

### Validación

Las capturas de cada prueba se guardan en `docs/evidencias/` con el formato `P13-CPxx-nombre.png`. Se incluyen solo 5 capturas; una misma captura puede cubrir varios casos y el resto de los resultados se deja por escrito.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Validación | Positivo | 7 | Entrar como `admin` y abrir Procesamiento de Pedido | Paso 1 como MK_19: título "Procesamiento de Pedido", "Paso 1 de 2 — Listado", tabla con los pedidos 1001 a 1005 (casilla, Número Pedido, Nombre Completo, Correo, Teléfono y Total en CLP), el texto "Seleccione un pedido para procesar" y el botón Procesar deshabilitado | Se vio el título, "Paso 1 de 2 — Listado", la tabla con los 5 pedidos y sus totales ($6.900, $8.400, $22.100, $15.990 y $12.750), el texto de ayuda y Procesar deshabilitado. Sin captura | Sí |
| CP02 | Validación | Positivo | 7 | Marcar la casilla del pedido 1001 | La fila se resalta en celeste, el texto de ayuda se oculta y Procesar se habilita (MK_19 B); el botón no cambia de posición | La fila 1001 quedó resaltada en celeste, la ayuda se ocultó y Procesar se habilitó sin moverse (mismas coordenadas antes y después). Captura `P13-CP02-paso1-seleccion.png` | Sí |
| CP03 | Validación | Límite | 7 | Marcar el 1001, luego el 1003 y después desmarcar el 1003 | Nunca hay dos filas marcadas: al marcar el 1003 se desmarca el 1001; al desmarcar el 1003 no queda ninguna, Procesar se deshabilita y la ayuda vuelve a verse | Siempre quedó una sola casilla marcada y una sola fila resaltada; al desmarcar no quedó ninguna, Procesar se deshabilitó y la ayuda reapareció. Sin captura | Sí |
| CP04 | Validación | Negativo | 7 | Hacer clic en una fila fuera de su casilla | La fila no se selecciona (la selección es solo con la casilla) y Procesar sigue deshabilitado | Al hacer clic en el texto de la fila no se marcó ninguna casilla y Procesar siguió deshabilitado. Sin captura | Sí |
| CP05 | Validación | Positivo | 7 | Con el 1001 seleccionado, presionar Procesar | Se muestra el Paso 2 como MK_20: "Procesamiento de Pedido N° 1001" y "Paso 2 de 2 — Visto Bueno · Solo lectura"; el Paso 1 queda oculto y el foco pasa al título | Se mostró el Paso 2 con el título "Procesamiento de Pedido N° 1001" y el subtítulo del mockup, el Paso 1 quedó oculto y el foco quedó en el título del Paso 2. Captura `P13-CP07-paso2-inicial.png` | Sí |
| CP06 | Validación | Positivo | 7 | Revisar los datos del Paso 2 del pedido 1001 e intentar escribir en ellos | Nombre María Pérez, RUN 12.345.678-K, teléfono +56911111111, correo maria@correo.cl y dirección Av. Libertad 123; detalle 2 Tallarines 400g ($1.200, $2.400) y 3 Arroz Grado 1 1kg ($1.500, $4.500); total $6.900; los campos no se pueden editar | Los cinco campos y las 2 líneas del detalle mostraron exactamente esos datos, el total fue $6.900 y los cinco campos son readonly (no aceptan escritura). Captura `P13-CP07-paso2-inicial.png` | Sí |
| CP07 | Validación | Positivo | 7 | Observar los selectores al abrir el Paso 2 | V.B. en "Seleccionar" y habilitado; Enviar a deshabilitado (caja gris) con la nota "Seleccione V.B. para habilitar el destino."; Aceptar deshabilitado | V.B. habilitado en "Seleccionar"; Enviar a deshabilitado como caja gris vacía (sin texto ni flecha, tras la corrección N° 2) con la nota "Seleccione V.B. para habilitar el destino."; Aceptar deshabilitado. Captura `P13-CP07-paso2-inicial.png` | Sí |
| CP08 | Validación | Positivo | 7 | Elegir V.B. "Sí" | Enviar a se habilita y la nota desaparece; Aceptar sigue deshabilitado; los botones Volver y Aceptar no cambian de posición | Enviar a se habilitó, la nota quedó vacía y Aceptar siguió deshabilitado; Volver, Aceptar y la nota conservaron sus coordenadas. Sin captura | Sí |
| CP09 | Validación | Positivo | 7 | Elegir Enviar a "Bodega" y abrir las listas de ambos selectores | Aceptar se habilita (MK_21); V.B. ofrece Sí, No y Pendiente; Enviar a ofrece Producción y Bodega (MK_33) | Con V.B. "Sí" y Enviar a "Bodega", Aceptar se habilitó y ambos selectores quedaron en celeste con texto azul (MK_21); las opciones de V.B. son Sí, No y Pendiente y las de Enviar a son Producción y Bodega (el desplegable nativo no se capturó). Captura `P13-CP09-paso2-completo.png` | Sí |
| CP10 | Validación | Límite | 7 | Con ambos elegidos, volver V.B. a "Seleccionar" | Enviar a vuelve a "Seleccionar" y se deshabilita, la nota reaparece y Aceptar se deshabilita | Enviar a volvió a "Seleccionar" y quedó deshabilitado, la nota reapareció y Aceptar se deshabilitó. Sin captura | Sí |
| CP11 | Validación | Positivo | 7 | Con V.B. "Sí" y Enviar a "Producción" en el 1001, presionar Aceptar; luego `Datos.obtenerPedido(1001).procesamiento` | Modal de éxito como MK_37: "Pedido procesado correctamente" y "Pedido N° 1001 · V.B.: Sí · Enviado a: Producción", con un solo botón Aceptar; el pedido guarda `{vistoBueno: "Sí", enviarA: "Producción"}` | Se abrió el modal con el título y el mensaje exactos, con un solo botón Aceptar, y el pedido guardó `{vistoBueno: "Sí", enviarA: "Producción"}`. Captura `P13-CP11-modal-exito.png` | Sí |
| CP12 | Validación | Positivo | 7 | Cerrar el modal con Aceptar (y repetir con Escape en otro pedido) | Vuelve al Paso 1: el pedido procesado ya no aparece, no hay fila seleccionada, Procesar está deshabilitado, la ayuda es visible y el foco queda en el título | Con Escape y con clic en Aceptar volvió al Paso 1 con un pedido menos (el procesado ya no aparece), sin fila seleccionada, con Procesar deshabilitado y la ayuda visible, y el foco quedó en el título. Sin captura | Sí |
| CP13 | Validación | Límite | 7 | Procesar un pedido con V.B. "No" y Enviar a "Bodega", y otro con "Pendiente" y "Producción" | Ambas combinaciones se aceptan y el modal muestra los valores elegidos | "No" con "Bodega" se aceptó y el modal dijo "Pedido N° 1002 · V.B.: No · Enviado a: Bodega"; "Pendiente" con "Bodega" también se aceptó. Sin captura | Sí |
| CP14 | Validación | Positivo | 7 | En el Paso 2 de un pedido, presionar Volver | Vuelve al Paso 1 sin guardar y sin pedir confirmación; el pedido sigue en el listado y `Datos.obtenerPedido(número).procesamiento` no existe | Volvió al Paso 1 sin ningún modal, con los 5 pedidos, sin selección y con el foco en el título; el 1001 no tenía `procesamiento`. Sin captura | Sí |
| CP15 | Validación | Límite | 7 | Abrir el Paso 2 del 1001, volver y abrir el del 1002 | Se ven solo los datos del 1002 (detalle y total $8.400) y los selectores vuelven a "Seleccionar", sin restos del pedido anterior | Al abrir el 1002 el título dijo "N° 1002" y V.B. y Enviar a volvieron a "Seleccionar". Sin captura | Sí |
| CP16 | Validación | Límite | 7 | Procesar los 5 pedidos | El Paso 1 muestra "No hay pedidos por procesar.", la ayuda se oculta y Procesar queda deshabilitado | Tras procesar los 5, la tabla mostró "No hay pedidos por procesar.", la ayuda quedó oculta y Procesar deshabilitado. Captura `P13-CP16-sin-pedidos.png` | Sí |
| CP17 | Validación | Límite | 7 | Procesar un pedido, recargar con F5 y ejecutar `Datos.restablecer()` | El pedido procesado sigue fuera del listado tras recargar; después de `restablecer()` vuelven los 5 pedidos | Tras F5 el listado tenía 4 pedidos y el 1001 no aparecía; con `Datos.restablecer()` y recarga volvieron los 5. Sin captura | Sí |
| CP18 | Validación | Negativo | 7 | Marcar el 1005, ejecutar `Datos.eliminarPedido(1005)` en la consola y presionar Procesar | Vuelve al Paso 1 redibujado sin el 1005, sin modal y sin errores en consola | Con otro pedido eliminado por consola tras marcarlo, Procesar volvió al Paso 1 redibujado sin ese pedido, sin modal, con Procesar deshabilitado y sin errores. También se probó eliminarlo estando ya en el Paso 2: al presionar Aceptar volvió al Paso 1 sin modal de éxito. Sin captura | Sí |
| CP19 | Validación | Límite | 7 | Navegar con teclado: Tab en ambos pasos, abrir el modal final y usar Escape | Paso 1: casillas y Procesar; Paso 2: campos, V.B., Enviar a (solo si está habilitado), Volver y Aceptar (solo si está habilitado); dentro del modal Tab no sale y Escape equivale a Aceptar y vuelve al Paso 1 | En el Paso 2 el orden de Tab fue RUN, Teléfono, Correo, Dirección, V.B., Enviar a, Volver y Aceptar; en el modal, 4 pulsaciones de Tab dejaron el foco dentro del modal y Escape volvió al Paso 1. Sin captura | Sí |
| CP20 | Validación | Límite | 7 | Probar ambos pasos y el modal a 375 y 320 px de ancho | Las tablas se desplazan solo dentro de su contenedor, los campos quedan en una columna, los botones se ven y la página no tiene scroll horizontal | A 375 y 320 px la tabla del Paso 1 (640 px) y la del detalle (560 px) se desplazaron solo dentro de su contenedor, los campos quedaron en una columna, el modal cupo en pantalla con su botón a ancho completo y la página no tuvo scroll horizontal. Sin captura | Sí |
| CP21 | Validación | Límite | 7 | Guardar en el 1002 un nombre y un correo de 255 caracteres sin espacios (por consola), abrir el Paso 1 y el Paso 2 de ese pedido | La tabla no se ensancha, los campos de solo lectura no rompen el diseño y la página no tiene scroll horizontal | Con el nombre y el correo de 255 caracteres, la página no tuvo scroll horizontal ni a 1280 ni a 375 px en el Paso 1 ni en el Paso 2. Sin captura | Sí |
| CP22 | Validación | Negativo | 8 y 10 | Iniciar sesión como `user` y abrir `views/procesamiento.html` por URL | Modal "Acceso restringido" en el dashboard | Con perfil user, abrir `procesamiento.html` redirigió a `dashboard.html` con el modal "Acceso restringido". Sin captura | Sí |
| CP23 | Verificación | Positivo | 1, 2 y 10 | Con `admin`: revisar el menú, Cerrar sesión, Productos y el formulario de producto | El menú muestra Home, Productos y Procesamiento de Pedido con la vista actual marcada; Cerrar sesión, Productos y el formulario de producto funcionan igual que antes | El menú mostró Home, Productos y Procesamiento de Pedido con la vista actual marcada; Cerrar sesión llevó a `index.html` y borró la sesión; Productos mostró sus 12 productos y el formulario de producto abrió sin errores. Sin captura | Sí |
| CP24 | Verificación | Positivo | 7 | `git show --stat` del commit del código de la IA y `git diff --ignore-space-at-eol` de los archivos protegidos, las demás vistas y los demás scripts | Solo cambiaron `views/procesamiento.html`, `js/procesamiento.js` y `css/styles.css` (reglas nuevas al final, con prefijo `.procesamiento`); el resto sin cambios | `git show --stat` mostró solo esos 3 archivos (463 inserciones y 5 eliminaciones) y los archivos protegidos, las demás vistas y los demás scripts quedaron sin cambios. Observación: en `styles.css` además de las reglas nuevas cambiaron 3 líneas previas (`.modal:has(boton)` → `.modal:has(.boton)`), registradas como corrección N° 3. Sin captura | Sí |
| CP25 | Verificación | Positivo | 7 | Búsqueda de `<style`, `onclick`, `style="`, `fetch(` e `innerHTML` en los archivos; consola abierta en las 7 páginas y revisión de las claves de almacenamiento | 0 resultados, consola sin errores y sin claves nuevas en `localStorage` ni `sessionStorage` | La búsqueda dio 0 resultados en `procesamiento.html` y `procesamiento.js`; la consola no mostró errores en las 7 páginas (dashboard, productos, producto-form y procesamiento con admin; dashboard, pedidos y pedidos-ingresados con user); las únicas claves fueron `ms_productos`, `ms_pedidos` y `sesion`. Sin captura | Sí |
---

## P14 - Tarjetas del dashboard del perfil admin (RIU 2)

- **Fecha:** 28-11-2026
- **Herramienta:** Copilot + Claude + correciones manuales
- **Ejecutado por:** Carlos
- **Hito / RIU:** Hito 4 / RIU 2
- **Origen:** pendiente que dejó el P9 ("las tarjetas del perfil admin quedan para el Hito 4"). Usa los productos y los pedidos por procesar de `js/data.js`. Se alinea con MK_05.
- **Archivos afectados:** `js/app.js` (se extiende). `css/styles.css` no se modifica salvo que sea imprescindible. No se modifican `views/dashboard.html`, `js/layout.js`, `js/auth.js`, `js/auth-guard.js` ni los módulos del P4.

### Prompt completo

```
R – ROL
Actúa como desarrollador frontend senior experto en HTML5 semántico, CSS3 y JavaScript puro (ES6+), especializado en paneles de resumen (dashboards) accesibles y código simple y comentado para estudiantes principiantes.

E – ENFOQUE
Continuamos el Sistema de Gestión de Pedidos de la cadena de supermercados Mercado Sur. Estamos en el Hito 4, perfil admin. Este prompt (P14) programa las dos tarjetas con cifras del dashboard del perfil admin, que el P9 dejó pendientes. Estado actual del proyecto (NO se reescribe):
- Plantilla base: js/layout.js genera una sola vez el HEAD y el FOOT, arma los menús según el perfil de la sesión y marca la vista actual con aria-current="page". También crea el botón Cerrar sesión (id="btn-logout"). NO se modifica.
- Login y sesión: index.html y js/auth.js. Contrato de sesión: sessionStorage["sesion"] = {"usuario": "...", "nombre": "...", "perfil": "admin" | "user"}. Usuarios de prueba: admin / admin1234 y user / user1234. NO se modifica.
- Control de acceso: js/auth-guard.js (en el <head> de las 6 vistas, sin defer) oculta la página hasta confirmar el acceso, redirige si no hay sesión y bloquea con el modal "Acceso restringido" a un perfil que abre la vista del otro. NO se modifica.
- Cada vista de views/ tiene <body data-raiz="../" data-vista="..."> (dashboard, pedidos, pedidos-ingresados, productos, producto-form o procesamiento) y contiene <header id="app-header">, <main id="contenido" class="contenido-principal"> y <footer id="app-footer">. Los scripts van al final del <body>.
- Vistas ya existentes a las que enlazarán las tarjetas: views/productos.html (Productos, P10) y views/procesamiento.html (Procesamiento de Pedido, P13).
- css/styles.css ya define los tokens y las clases del dashboard: .panel-encabezado, .panel-bienvenida y, desde el P9, .panel-tarjetas (grilla de 2 columnas con gap de 24 px, una columna bajo 700 px), .tarjeta (borde 1 px #E5EBF3, radio 8 px, relleno 32 px), .tarjeta h2, .tarjeta__cifra (72 px, azul de marca), .tarjeta__texto y .tarjeta__enlace (16 px, azul, subrayado). Desde la corrección del P9, el dashboard usa todo el ancho disponible (body[data-vista="dashboard"] .contenido-principal sin ancho máximo), igual que el header. Los enlaces (a) ya tienen el anillo de foco global (a:focus-visible).
- js/app.js solo actúa en el dashboard (data-vista="dashboard") con sesión válida: cambia el <h1> a "Panel de usuario" o "Panel de administrador", lo agrupa en una fila .panel-encabezado con el saludo "Bienvenido, nombre" (.panel-bienvenida) y la inserta al principio de <main id="contenido">. Tiene la función crearTarjeta(titulo, idTitulo, cifra, texto, textoEnlace), que arma con createElement una <section class="tarjeta" aria-labelledby="..."> con su <h2>, la cifra, el texto y, si se entrega textoEnlace, un enlace <a class="tarjeta__enlace"> cuyo href hoy está fijo en "pedidos-ingresados.html". Para el perfil user, el bloque if (sesion.perfil === "user") crea las dos tarjetas del P9 y las inserta con principal.insertBefore(tarjetas, fila.nextSibling). Para el perfil admin todavía no se crea ninguna tarjeta. views/dashboard.html ya carga data.js antes de app.js y trae, después del <h1>, un <div class="contenedor-vacio"> que NO se modifica ni se elimina.

Módulos compartidos (ya existen; NO se reescriben ni se modifican):
- js/data.js expone window.Datos. Es el ÚNICO archivo que usa localStorage (claves "ms_productos" y "ms_pedidos"). Se usan solo estas funciones:
  Datos.listarProductos() devuelve una copia del arreglo de productos {numero, nombre, cantidad, valor, estado}; incluye los productos habilitados y los deshabilitados.
  Datos.listarPedidosPorProcesar() devuelve una copia de los pedidos que todavía no tienen el campo "procesamiento" (es decir, los que aún no se procesan), ordenados por número ascendente.
- js/validaciones.js (window.Validaciones) y js/modal.js (window.Modal) existen, pero este prompt no los usa.

Requerimientos que se implementan:
- RIU 2: una vez logado, se carga una vista tipo dashboard cuyo BODY muestra "Bienvenido USUARIO".
- Tarjetas informativas del perfil admin con acceso directo a Productos y a Procesamiento de Pedido.

Mockup de referencia:
- MK_05 (dashboard admin): título "Panel de administrador" a la izquierda y "Bienvenido, Administrador" a la derecha (ya implementados). Debajo, dos tarjetas lado a lado con el mismo estilo de MK_04. Tarjeta 1: título "Productos", cifra grande en azul (12), texto "registrados" y enlace subrayado "Ir a productos". Tarjeta 2: título "Procesamiento de Pedido", cifra grande en azul (5), texto "pedidos por procesar" y enlace subrayado "Ir a procesamiento". Las cifras del mockup corresponden a los datos de prueba (12 productos y 5 pedidos por procesar); en el código deben salir de Datos.

Restricciones técnicas:
- HTML5, CSS3 y JavaScript puro (ES6+). Prohibido usar frameworks, librerías o CDN. Sin módulos ES (type="module"): el proyecto se abre con doble clic o con Live Server y los archivos comparten objetos globales.
- Prohibido CSS o JS embebido: nada de <style>, <script> con código dentro del HTML, atributos onclick ni style="". Para cambiar estilos desde JS usa clases CSS.
- Prohibido usar fetch().
- Prohibido usar innerHTML: crea los elementos con createElement y textContent.
- Rutas relativas: las vistas están dentro de views/, por lo que el enlace a otra vista es solo el nombre del archivo (por ejemplo "productos.html").
- Tokens de diseño existentes; no agregues colores nuevos.
- Comentarios en español y código simple, con funciones pequeñas y nombres claros.

C – CLARIDAD EN LA TAREA
Programa las tarjetas del dashboard del perfil admin. El único archivo que se modifica es js/app.js (se extiende). No modifiques views/dashboard.html, css/styles.css, js/layout.js, js/auth.js, js/auth-guard.js ni los módulos compartidos del P4. No cambies el encabezado del dashboard, las tarjetas del perfil user (salvo lo que indica la condición 1) ni el modal de acceso restringido. Cumple estas condiciones verificables:

1. Cambio mínimo en crearTarjeta: agrega un sexto parámetro rutaEnlace (texto con el archivo de destino, por ejemplo "productos.html") y úsalo como href del enlace: crearTarjeta(titulo, idTitulo, cifra, texto, textoEnlace, rutaEnlace). Actualiza las dos llamadas del perfil user para que pasen "pedidos-ingresados.html" como sexto argumento, de modo que el resultado del perfil user sea idéntico al actual (mismos textos, ids, clases, enlaces y orden). Si textoEnlace viene vacío, sigue sin crearse el enlace.

2. En js/app.js: solo cuando data-vista es "dashboard" y el perfil de la sesión es "admin", crea con createElement un contenedor <div class="panel-tarjetas"> con dos tarjetas y colócalo dentro de <main id="contenido"> justo después de la fila .panel-encabezado, es decir, antes del marcador .contenedor-vacio, que se deja donde está (con principal.insertBefore(tarjetas, fila.nextSibling)). Agrégalo como un bloque else if (sesion.perfil === "admin") a continuación del bloque del perfil user, sin duplicar código: usa crearTarjeta para las dos tarjetas. Con el perfil user no se crea ninguna tarjeta del admin, y con el perfil admin no se crea ninguna del user.

3. Tarjeta "Productos" (id del <h2> y de aria-labelledby: "titulo-tarjeta-productos"): <h2> con el título, la cifra Datos.listarProductos().length, el texto "registrados" y un enlace "Ir a productos" con href "productos.html". Cuenta todos los productos, habilitados y deshabilitados (en los datos de prueba son 12).

4. Tarjeta "Procesamiento de Pedido" (id del <h2>: "titulo-tarjeta-procesamiento"): <h2> con el título, la cifra Datos.listarPedidosPorProcesar().length, el texto "pedidos por procesar" y un enlace "Ir a procesamiento" con href "procesamiento.html" (en los datos de prueba son 5).

5. Si una cifra es 0, la tarjeta muestra "0" con su mismo texto y su mismo enlace (ambas vistas permiten entrar aunque no haya datos). No cambies el texto a singular cuando la cifra sea 1: se mantienen los textos del mockup.

6. Datos al día: las cifras se calculan al cargar el dashboard y también cuando la página se restaura con el botón Atrás (el guardia ya recarga la página en ese caso; no repitas ese código). Llama a cada función de Datos una sola vez y no escribas cifras fijas. Si Datos no estuviera disponible o fallara la lectura, el dashboard no debe romperse: el encabezado debe mostrarse igual.

7. Visual y accesibilidad: las tarjetas deben verse como las de MK_05 usando solo las clases existentes (.panel-tarjetas, .tarjeta, .tarjeta__cifra, .tarjeta__texto, .tarjeta__enlace). No agregues CSS. Cada tarjeta es una región (section + aria-labelledby) con su título; el orden del teclado es "Ir a productos" y luego "Ir a procesamiento"; los enlaces se activan con Enter y muestran el anillo de foco global. Sin scroll horizontal en anchos de 375 y 320 px (en esos anchos las tarjetas van en una sola columna por la regla del P9). Contraste mínimo WCAG AA.

8. Verificación (no programes nada nuevo): confirma en la checklist que el encabezado ("Panel de administrador" y el saludo), las tarjetas del perfil user (idénticas a las del P9, con los mismos enlaces), el modal "Acceso restringido" (un user que abre productos o procesamiento), el menú del perfil admin y el botón Cerrar sesión siguen funcionando igual.

RAZONAMIENTO PASO A PASO
Antes de escribir el código, explica brevemente en una lista numerada:
1. Cómo reutilizas crearTarjeta con el nuevo parámetro rutaEnlace sin cambiar el resultado de las tarjetas del user.
2. De dónde sale cada cifra y qué muestras cuando una cifra es 0.
3. Cómo te aseguras de que cada perfil solo reciba sus propias tarjetas y de que el encabezado no se rompa si algo falla.
Después de esta explicación, entrega el código.

E – ESTRUCTURA (FORMATO DE SALIDA)
Entrega un único bloque de código con la ruta exacta js/app.js (archivo completo, con lo que ya tiene más lo nuevo). Confirma en una línea que no se modificó ningún otro archivo. Comentarios claros en español dentro del código. Al final agrega:
(a) Una lista breve de supuestos técnicos.
(b) Una checklist que verifique una por una las 8 condiciones de la sección C.

T – TONO
Profesional, claro y funcional. Explicaciones breves y directas, sin relleno. No agregues elementos, textos ni reglas que no estén justificados por los requerimientos, los mockups o este prompt.

A – AUDIENCIA
Estudiantes de segundo año de Ingeniería Informática, principiantes en desarrollo web, que van a leer, probar y corregir el código a mano. Por eso: simple y comentado. Los usuarios finales son personal de una cadena de supermercados con distintos niveles de experiencia tecnológica.
```

### Resultado generado
Copilot extendió js/app.js (40 líneas agregadas y 4 quitadas) para mostrar las tarjetas del dashboard del perfil admin. Cambios entregados:
- crearTarjeta recibe un sexto parámetro, rutaEnlace, que se usa como href del enlace (antes estaba fijo en "pedidos-ingresados.html"). Las dos llamadas del perfil user pasan ahora "pedidos-ingresados.html" como sexto argumento, así que sus tarjetas quedan iguales. Si textoEnlace viene vacío, el enlace sigue sin crearse.
- Se agregó un bloque else if (sesion.perfil === "admin") a continuación del bloque del perfil user. Lee Datos.listarProductos().length y Datos.listarPedidosPorProcesar().length (una sola vez cada una) dentro de un try/catch: si la lectura falla, escribe un console.error y termina sin crear tarjetas, de modo que el encabezado ya insertado (título y saludo) se muestra igual.
- Se crea un <div class="panel-tarjetas"> con dos tarjetas hechas con crearTarjeta: "Productos" (id titulo-tarjeta-productos, texto "registrados", enlace "Ir a productos" hacia productos.html) y "Procesamiento de Pedido" (id titulo-tarjeta-procesamiento, texto "pedidos por procesar", enlace "Ir a procesamiento" hacia procesamiento.html). El contenedor se inserta con principal.insertBefore(tarjetasAdmin, fila.nextSibling), es decir, entre la fila .panel-encabezado y el marcador .contenedor-vacio, que no se toca.
No se modificó ningún otro archivo: views/dashboard.html, css/styles.css, js/layout.js, js/auth.js, js/auth-guard.js, js/data.js, js/validaciones.js y js/modal.js quedaron sin cambios (verificado con git diff --ignore-space-at-eol). El código no usa <style>, onclick, style="", fetch ni innerHTML, y js/app.js quedó en CRLF.

### Problemas detectados al probarlo

- No se detectaron errores en el código generado: se cumplieron las 8 condiciones del prompt, el dashboard admin coincide con MK_05 y no hubo errores en consola en ninguna de las pruebas (perfil admin y user, cifras en 12 / 5, 1 y 0, lectura de datos fallida, teclado, Atrás, 375 y 320 px).


### Correcciones manuales

No fueron necesarias: el código generado por Copilot cumplió las condiciones del prompt y no hubo que modificar ningún archivo después del commit del código de la IA. Por eso este prompt no tiene el commit de "correciones manuales".

| N° | Problema | Archivo | Corrección | Por qué |
|----|----------|---------|------------|---------|
| – | Sin problemas que corregir | – | Sin cambios | El resultado cumple las condiciones 1 a 8 y coincide con MK_05 |

### Validación

Las capturas de cada prueba se guardan en `docs/evidencias/` con el formato `P14-CPxx-nombre.png`. Se incluyen solo 4 capturas; una misma captura puede cubrir varios casos y el resto de los resultados se deja por escrito.

| ID | Tipo | Caso | RIU | Prueba | Resultado esperado | Resultado real | OK |
|----|------|------|-----|--------|--------------------|----------------|----|
| CP01 | Validación | Positivo | 2 | Entrar como `admin` y abrir el dashboard (con los datos de prueba) | Como MK_05: "Panel de administrador" y el saludo en la fila superior y, debajo, dos tarjetas lado a lado: Productos con 12 "registrados" e "Ir a productos", y Procesamiento de Pedido con 5 "pedidos por procesar" e "Ir a procesamiento" | Se vio el título, el saludo "Bienvenido, Administrador Mercado Sur" (el nombre completo viene de la sesión) y las dos tarjetas con 12 y 5, sus textos y sus enlaces; las tarjetas quedaron entre el encabezado y el marcador vacío, sin ids repetidos. Captura `P14-CP01-dashboard-admin.png` | Sí |
| CP02 | Validación | Positivo | 2 | Revisar la cifra de Productos con los datos de prueba (12 productos, uno de ellos Deshabilitado) | La cifra cuenta todos los productos, habilitados y deshabilitados: 12 | La tarjeta Productos mostró 12 aunque el producto 3004 está Deshabilitado. Sin captura | Sí |
| CP03 | Validación | Límite | 2 | Dejar 1 solo pedido por procesar (los otros 4 con el campo `procesamiento`) y recargar el dashboard | La cifra pasa a 1 y el texto no cambia a singular: "1" y "pedidos por procesar" (condición 5 del prompt); Productos sigue en 12 | La tarjeta mostró "1" con "pedidos por procesar" y Productos siguió en 12. Sin captura | Sí |
| CP04 | Validación | Límite | 2 | Dejar vacíos los productos y los pedidos (`ms_productos` y `ms_pedidos` en `[]`) y recargar el dashboard | Ambas tarjetas muestran "0" con su mismo texto y su mismo enlace | Las dos tarjetas mostraron "0" con "registrados" y "pedidos por procesar", y los enlaces "Ir a productos" y "Ir a procesamiento" siguieron con sus rutas. Captura `P14-CP04-cifras-cero.png` | Sí |
| CP05 | Validación | Positivo | 2 | Desde el dashboard abrir Productos, quitar un producto de `ms_productos` desde la consola y volver con Atrás | La cifra de Productos se actualiza al volver (12 → 11) | Al volver con Atrás la tarjeta Productos mostró 11. Prueba automática en Chromium. Sin captura | Sí |
| CP06 | Validación | Negativo | 2 | Simular una falla de datos: bloquear la carga de `data.js` y, en otra prueba, hacer que `listarPedidosPorProcesar` lance un error | El encabezado se muestra igual y no se rompe el dashboard (sin tarjetas) | En ambos casos se vieron "Panel de administrador" y el saludo, no se creó ninguna tarjeta y solo apareció el `console.error` "No se pudieron cargar las cifras del dashboard admin." escrito por el código. Sin captura | Sí |
| CP07 | Validación | Positivo | 2 | Con teclado: foco en el título del dashboard, presionar Tab y luego Enter sobre "Ir a productos" | El orden es "Ir a productos", "Ir a procesamiento" y luego el menú; el enlace con foco muestra el anillo global y Enter abre `productos.html` | Tab llevó a "Ir a productos", luego a "Ir a procesamiento" y luego a Home; el enlace con foco mostró un anillo continuo de 3 px azul (#0057B8) y Enter abrió `productos.html`. Captura `P14-CP07-foco-enlace.png` | Sí |
| CP08 | Validación | Positivo | 2 | Hacer clic en "Ir a procesamiento" y revisar la consola en las dos vistas de destino | Abre `procesamiento.html` y ninguna de las dos vistas muestra errores | El clic abrió `procesamiento.html`; `productos.html` y `procesamiento.html` cargaron sin errores en consola. Sin captura | Sí |
| CP09 | Validación | Positivo | 2 | Entrar como `user` y comparar el dashboard con el de antes del P14 | Tarjetas del perfil user idénticas (mismos textos, ids, clases, enlaces y orden) y sin tarjetas del admin | El contenido del dashboard user quedó idéntico, carácter por carácter, al del código anterior: Pedidos Ingresados 5 "registrados" con "Ver pedidos" y Último pedido 1005 "ingresado" con "Ver pedido 1005", ambos hacia `pedidos-ingresados.html`. Sin captura | Sí |
| CP10 | Validación | Negativo | 2 y 10 | Como `user`, abrir `productos.html` y `procesamiento.html` por URL | Redirige al dashboard y muestra el modal "Acceso restringido" | En ambos casos se redirigió al dashboard con el modal "Acceso restringido" y las tarjetas del user. Con servidor http el modal apareció en 30 de 30 intentos; abriendo con doble clic (`file://`) en Chromium sin interfaz faltó en 5 de 30, un comportamiento que ya existía antes del P14 (ver "Problemas detectados"). Sin captura | Sí |
| CP11 | Validación | Positivo | 2 y 3 | Como `admin`, revisar el menú y presionar Cerrar sesión | Menú Home, Productos y Procesamiento de Pedido con Home como vista actual; Cerrar sesión borra la sesión y vuelve a `index.html` | El menú mostró esas tres opciones con Home resaltado; Cerrar sesión borró la sesión y llevó a `index.html`. Sin captura | Sí |
| CP12 | Validación | Límite | 2 | Abrir el dashboard admin a 375 px y a 320 px | Sin scroll horizontal; las tarjetas en una sola columna | A 375 px y a 320 px el ancho de la página fue igual al de la ventana (sin scroll horizontal) y las tarjetas quedaron en una columna de 343 px y 288 px. Captura a 375 px `P14-CP12-responsivo-375.png` | Sí |
| CP13 | Verificación | Positivo | 2 | `git diff HEAD~1 HEAD --ignore-space-at-eol --stat` y búsqueda de `<style`, `onclick`, `style="`, `fetch(` e `innerHTML` en `js/app.js`; consola abierta en todas las pruebas | Solo cambia `js/app.js`; 0 coincidencias; consola sin errores | Solo `js/app.js` tuvo cambios (`dashboard.html`, `styles.css`, `layout.js`, `auth.js`, `auth-guard.js`, `data.js`, `validaciones.js` y `modal.js` sin cambios); 0 coincidencias de los patrones prohibidos; consola sin errores en todas las pruebas. Sin captura | Sí |
---

