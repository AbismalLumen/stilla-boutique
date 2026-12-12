# Stilla Boutique — Web (v3.2)

Tienda online de **Stilla Boutique** (Araure, Portuguesa, Venezuela). Proyecto de **Abismal Lumen**.

## Ejecutar en local
```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```
También funciona abriendo `index.html` directamente.

## Estructura
| Ruta | Contenido |
|---|---|
| `index.html` | Estructura y estilos |
| `app.js` | Lógica (catálogo, bolsa, búsqueda, menú) |
| `data.js` | **Catálogo: se edita solo este archivo** |
| `assets/` | Imágenes, logo y tipografías (SIL OFL) |
| `docs/INFORME_ENTREGA.md` | Informe de entrega de la versión |
| `evidencias/` | Capturas de verificación |
| `backup_estado_inicial/` | Copia del estado inicial |

## Flujo de trabajo
1. Cambios en una rama o directo en `main`.
2. `git push` → el hosting conectado (Cloudflare) publica automáticamente.

© Abismal Lumen. Código y diseño sujetos al contrato de servicio con Stilla Boutique.
