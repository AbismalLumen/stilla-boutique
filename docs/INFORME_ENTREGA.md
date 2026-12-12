# Stilla Boutique · Informe de entrega (versión candidata v3)
Fecha: 6 dic 2026 · Estado: **demo local verificable, NO publicada**. Datos, precios, tallas y disponibilidad son de demostración (`demo_data: true`).

## 1. Resumen ejecutivo
Se evolucionó la demo existente (sin reconstruirla) siguiendo el paquete STILLA MASTER EVOLUTION v2. Se reorganizó en tres archivos (`index.html` presentación, `data.js` datos, `app.js` lógica), se rehízo la navegación, el catálogo, las fichas, la bolsa y el pedido por WhatsApp, y se probó en escritorio, tablet y móvil con un navegador automatizado (41 comprobaciones, 41 correctas).

## 2. Arquitectura
- `index.html`: estructura, estilos, cabecera, panel Catálogo, búsqueda.
- `data.js`: categorías oficiales y productos (modelo: id, confia_code, name, category, subcategory, price_eur, sizes, status [available|sold_out], photos, description, entry_date, is_new, demo_data; extras de demo: was_eur, accent).
- `app.js`: rutas (#/, #/catalogo[/categoría], #/nuevos, #/ofertas, #/prenda/ID, #/carrito), bolsa, mensaje de WhatsApp, búsqueda.
- Sin backend, sin pagos y sin dependencias externas: las tipografías Bodoni Moda y Hanken Grotesk (SIL OFL) están alojadas en `assets/fonts`. Imágenes en WebP.

## 3. Cumplimiento del paquete
- Cabecera exacta: Buscar · Nuevos · Catálogo · Special Prices · Mi bolsa (barra fija al bajar).
- Catálogo: panel en escritorio y menú lateral en móvil con las 14 categorías al mismo nivel, sin agrupadores. «Ropa» no existe.
- Home: las 14 categorías como secciones del mismo tamaño y peso.
- Hero: CLASSIC · HIPPIE · ELEGANT, «Your Style, Your Story.», subtítulo y botones aprobados, franja de confianza marcada «Por confirmar», sin raya bajo el H1.
- Bolsa: cantidades, quitar, subtotales y total en EUR (cálculo en céntimos), agotadas excluidas y envío bloqueado hasta quitarlas.
- WhatsApp: plantilla del paquete; **la cédula y el comprobante no se piden ni se guardan en la web**; en el navegador solo se guarda id, talla y cantidad.
- Búsqueda con tolerancia a errores y estado sin resultados. Filtros: categoría, talla, disponibilidad; orden por novedades y precio.

## 4. Decisiones y conflictos (revisar)
1. **Hero:** el paquete pide fotografía horizontal; Josué pidió (6 dic) conservar la ventana en arco. Se mantuvo el arco. El carrusel (flechas, pausa, reduced-motion) está listo y se activa al añadir más de una foto en `SL` de `app.js`.
2. **Código Confía:** el paquete no lo incluye en el mensaje; Josué lo pidió antes. Se incluye solo si el producto tiene `confia_code` real (hoy ninguno).
3. **Special Prices en fresa y crema:** fue pedido por Josué; el paquete sugiere neutros. Se mantuvo.
4. Se **eliminó el formulario** de nombre y cédula de la bolsa (el paquete lo prohíbe).
5. Nombre de categoría: «Carteras y Monederos» (nombre del paquete).
6. Los suéteres de demo se clasificaron en «Blusas» de forma provisional.

## 5. Pruebas (navegador automatizado, archivo local)
| Resultado | Prueba |
|---|---|
| ✅ | Cabecera: Buscar · Nuevos · Catálogo · Special Prices · Mi bolsa |
| ✅ | Home: 14 secciones de categoría |
| ✅ | Hero: etiqueta y título |
| ✅ | Panel Catálogo: 14 categorías al mismo nivel |
| ✅ | Esc cierra el panel |
| ✅ | Catálogo: contador y 8 prendas demo |
| ✅ | Catálogo: prenda agotada marcada |
| ✅ | Orden precio menor a mayor |
| ✅ | Filtro por categoría (Blusas=2) |
| ✅ | Categoría vacía: estado vacío |
| ✅ | Sin talla: avisa y no añade |
| ✅ | Añadir 2 uds: contador de bolsa = 2 |
| ✅ | Agotada: botón deshabilitado |
| ✅ | Bolsa: total €64,00 |
| ✅ | WhatsApp: plantilla, total y placeholders |
| ✅ | WhatsApp: solo EUR (sin Bs) |
| ✅ | Almacenamiento: solo id/talla/cantidad (sin cédula ni datos) |
| ✅ | Bolsa: sin formularios de datos personales |
| ✅ | Agotada en bolsa: aviso, total excluido y envío bloqueado |
| ✅ | Búsqueda tolerante a errores ("vestdo") |
| ✅ | Búsqueda sin resultados: mensaje |
| ✅ | Special Prices: 2 ofertas, página en fresa |
| ✅ | Ruta #/nuevos |
| ✅ | Menú flotante: la barra queda fija al bajar |
| ✅ | movil #/: sin desborde ni imágenes rotas |
| ✅ | movil #/catalogo: sin desborde ni imágenes rotas |
| ✅ | movil #/ofertas: sin desborde ni imágenes rotas |
| ✅ | movil #/prenda/ST-0101: sin desborde ni imágenes rotas |
| ✅ | movil #/carrito: sin desborde ni imágenes rotas |
| ✅ | Móvil: menú lateral visible con 14 categorías |
| ✅ | tablet #/: sin desborde ni imágenes rotas |
| ✅ | tablet #/catalogo: sin desborde ni imágenes rotas |
| ✅ | tablet #/ofertas: sin desborde ni imágenes rotas |
| ✅ | tablet #/prenda/ST-0101: sin desborde ni imágenes rotas |
| ✅ | tablet #/carrito: sin desborde ni imágenes rotas |
| ✅ | escritorio 1920 #/: sin desborde ni imágenes rotas |
| ✅ | escritorio 1920 #/catalogo: sin desborde ni imágenes rotas |
| ✅ | escritorio 1920 #/ofertas: sin desborde ni imágenes rotas |
| ✅ | escritorio 1920 #/prenda/ST-0101: sin desborde ni imágenes rotas |
| ✅ | escritorio 1920 #/carrito: sin desborde ni imágenes rotas |
| ✅ | Sin errores de consola/JS |

No se probó en teléfonos reales, ni con lector de pantalla, ni con Lighthouse.

## 6. Mediciones (móvil 390×844, local, sin red, con las tipografías incluidas)
LCP 1.7 s · CLS 0.00. Peso de `assets/` 1394 KB; JS+HTML 0 KB. No son cifras de producción real.

## 7. Pendiente / datos que debe aportar Gabriela o Marian
Datos de Confía (códigos, precios, tallas, existencias); fotos originales en alta resolución (hero horizontal y las categorías sin foto: Chaquetas, Bragas, Trajes de baño, Pijamas); descripciones; autorización de uso de las fotos; número oficial de WhatsApp de la tienda (si el actual es el personal de Gabriela, no publicarlo); tarifas, tiempos y política de devoluciones; dirección y horario; origen de la frase «Your Style, Your Story».
No hechos: sitemap y datos estructurados (la demo usa rutas con #), carga masiva real de 500+ prendas, publicación, dominio.

## 8. Cómo ejecutar
Abrir `index.html` con doble clic o, dentro de la carpeta: `python3 -m http.server 8000` y entrar a http://localhost:8000. Las tipografías van incluidas (no hace falta internet).

## 9. Cómo actualizar el catálogo
Editar solo `data.js`: añadir un objeto en `PRODUCTS` (id nuevo y único, nunca reutilizado), con `photos` apuntando a archivos `.webp` de `assets/`. Para marcar una prenda como agotada: `status:'sold_out'`. Cuando lleguen los datos de Marian, completar `confia_code`.

## 10. Registro de cambios
Se conservó el estado inicial en `backup_estado_inicial/`. No hubo Git. Cambios: reorganización en 3 archivos; cabecera, panel y menú lateral nuevos; 14 categorías en el home; hero revisado; fichas con cantidad y estados; bolsa y mensaje de WhatsApp nuevos; búsqueda nueva; fotos a WebP; accesibilidad básica (saltar al contenido, foco visible, etiquetas, Esc); correcciones del icono de la bolsa y de la mini bolsa.

## 11. Ajustes del 9 dic 2026 (v3.2)
- Special Prices: «Prices» ahora es de relleno sólido (sin contorno ni cambio de color al pasar el cursor).
- Franja de confianza y envíos/devoluciones: se quitó «Por confirmar» (confirmado por Josué: envíos nacionales por Zoom o MRW, delivery Araure/Acarigua, retiro en tienda; prendas blancas sin devolución, demás hasta 3 días).
- Dirección y horario reales: Av. 13 de Junio (Av. Las Lágrimas), Araure, Portuguesa; lunes a sábado 9:00 a. m.–12:00 m. y 2:00–5:30 p. m.; domingo cerrado.
- Se eliminó la línea negra al final de la página (era el contorno de foco del contenedor principal).
- «Mi bolsa»: etiqueta en Bodoni cursiva y el icono se inclina al pasar el cursor.
- Bolsa: vuelven nombre, apellido, cédula, tipo de entrega y ubicación (no se guardan; solo viajan en el mensaje de WhatsApp) y el Código Confía en cada prenda (en la demo son códigos DEMO-0101…; los reales los entregará Marian).
- Categorías: frase «Catorce maneras de contar tu historia.»
- Logo: reemplazado por SVG vectorizado desde LOGOTIPOO.PNG (565 px). Para un vector profesional, usar el archivo original de Gaby.
