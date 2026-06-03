# Cellsavers Web V5 Final

Sitio web estático listo para publicar en GitHub Pages.

## Estructura

```txt
cellsavers-web-v5-final/
├── index.html
├── estilos.css
├── funciones.js
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── img/
    ├── icons/
    └── brands/
```

## Cómo publicarlo en GitHub Pages

1. Crear un repositorio en GitHub, por ejemplo: `cellsavers-web-v5-final`.
2. Subir todos los archivos de esta carpeta a la raíz del repositorio.
3. Entrar a **Settings** del repositorio.
4. Ir a **Pages**.
5. En **Build and deployment**, elegir:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
6. Guardar.
7. Esperar a que GitHub genere la URL pública.

## Importante para SEO

El sitio ya incluye:

- `title`
- `meta description`
- keywords locales
- Open Graph para WhatsApp/Facebook
- `canonical`
- `robots.txt`
- `sitemap.xml`
- datos estructurados JSON-LD de negocio local

Si publicás el sitio con otra URL diferente a:

```txt
https://knotbileg3.github.io/cellsavers-web-v5-final/
```

actualizá esa URL en:

- `index.html` dentro de `canonical`, `og:url`, `og:image`, `twitter:image` y JSON-LD.
- `robots.txt` en la línea `Sitemap:`.
- `sitemap.xml` en la etiqueta `<loc>`.

## Google Search Console

Para acelerar la aparición en buscadores:

1. Entrar a Google Search Console.
2. Agregar la URL pública del sitio.
3. Verificar la propiedad si Google lo solicita.
4. Enviar el `sitemap.xml`.
5. Pedir inspección de la URL principal.

La indexación depende de Google. Publicar el sitio no garantiza aparición inmediata.

## Personalización rápida

- WhatsApp: buscar `595993514779` en `index.html` y `funciones.js`.
- Facebook: buscar `cellsaverspy` en `index.html`.
- Colores: modificar variables en `:root` dentro de `estilos.css`.
- Textos: modificar secciones directamente en `index.html`.

## Voz de marca

La comunicación está escrita para que Cellsavers hable como marca/taller en primera persona singular:

- En Cellsavers reviso tu celular.
- Te explico la solución.
- Te doy diagnóstico claro.
- Te aviso el costo.
- Trabajo con garantía escrita.
- Si no realizo ese servicio, te oriento.

No se usa voz de equipo grande ni voz personal de Carlos como protagonista.
