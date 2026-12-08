# Práctica 8 - Evidencia del pipeline de CI

- **Repositorio:** https://github.com/Jazzon001/isw2-practicas
- **App pública (HTTPS):** https://jazzon001.github.io/isw2-practicas/

## Qué corre el pipeline

- `.github/workflows/ci.yml`: en cada push y pull request ejecuta `npm test` (pruebas con `node --test` sobre `site/index.html`) con Node 20.
- `.github/workflows/pages.yml`: al hacer push a `main` publica la carpeta `site/` en GitHub Pages.

## Captura del run verde

<!-- Pegar aquí la captura del run en verde de GitHub Actions -->
![Run verde](captura-run-verde.png)
