# Blog Técnico: Tablas Hash

Contenido: un pequeño sitio estático con tres posts sobre Tablas Hash (introducción, manejo de colisiones e implementación/operaciones).

Estructura del proyecto:

- `index.html` — página principal
- `css/styles.css` — estilos
- `posts/post1.html` — Introducción
- `posts/post2.html` — Manejo de colisiones
- `posts/post3.html` — Implementación y operaciones

Cómo publicar en GitHub Pages (sugerencia rápida):

1. Inicializar repo o usar el existente y añadir los archivos. Desde PowerShell (ejecutar en la carpeta `proyecto-copilot`):

```powershell
cd "d:\Clases Incca\Estructuras de Datos I\git hub\proyecto-copilot"
git status
git add blog-hash-tables
git commit -m "Agregar blog sobre Tablas Hash con 3 posts"
git push origin main
```

2. Ir al repositorio en GitHub y activar GitHub Pages: Settings → Pages → Source: `main` branch → root (o `gh-pages` si prefieres rama separada).

3. Opcional: usar la carpeta `docs/` si así lo prefieres. En ese caso mueve los archivos a `docs/` y publica desde `main / docs`.

Notas finales:

- Los diagramas están embebidos en SVG dentro de los posts para facilitar la edición.
- Si quieres que yo haga el commit por ti, dime y puedo preparar el commit (requiere acceso a tus credenciales para hacer push, por lo general lo harás tú).
