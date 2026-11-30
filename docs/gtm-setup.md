# Configuración de Google Tag Manager y GA4

Contenedor: `GTM-NG4FV2RZ`. El sitio ya empuja eventos al `dataLayer`; esta guía deja GTM leyéndolos y enviándolos a GA4.

## Qué hace el sitio

| Evento (`dataLayer`) | Cuándo se dispara | Parámetros |
|---|---|---|
| `click_cta` | Botones del hero (Contactar, Ver experiencia) | `cta` |
| `click_social` | Tarjetas de contacto | `network` (`email`, `phone`, `linkedin`, `github`) |
| `click_nav` | Enlaces del menú | `section` |
| `click_project` | "Visitar sitio" en un proyecto | `project` |
| `download_cv` | Botón Descargar CV | — |
| `scroll_depth` | Primera vez que una sección entra en pantalla | `section` |
| `section_engagement` | Al salir de una sección tras 3 s o más | `section`, `time_spent_seconds` |
| `virtual_page_view` | Solo al **cambiar de idioma** (ES/EN) | `page_title`, `page_location` |

Todos incluyen además `locale` (`es` o `en`).

`virtual_page_view` no se envía en la carga inicial: el `page_view` de esa carga lo manda la etiqueta de Google. Así no se duplican las vistas de página.

### Consent Mode v2

`index.html` define el consentimiento por defecto en **denegado** (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`) antes de cargar GTM. El `ConsentBanner` pide permiso y llama a `gtag('consent', 'update', …)`; la elección se guarda en `localStorage['consent']`. La etiqueta de Google respeta ese estado por sí sola.

## 1. Importar el contenedor

1. Edita `docs/gtm-container.json` solo si cambiaste algo en `scripts/build-gtm-container.mjs` (se regenera con `node scripts/build-gtm-container.mjs`).
2. En GTM: **Administrador → Importar contenedor**.
3. Elige el archivo, el contenedor `GTM-NG4FV2RZ` y un **espacio de trabajo nuevo**.
4. Opción **Combinar** → **Cambiar el nombre de los elementos en conflicto**. Así no pisa nada que ya tengas.
5. Revisa el resumen de cambios y confirma.

Lo que crea:

- **1 etiqueta de Google** (`Google tag - GA4`), en *Initialization - All Pages*.
- **9 etiquetas de evento GA4** (una por evento, más `generate_lead`).
- **9 activadores** de tipo *Evento personalizado*.
- **9 variables**: la constante `GA4 Measurement ID` y 8 variables de la capa de datos (`DLV - …`).

## 2. Poner tu ID de medición

1. En GA4: **Administrador → Flujos de datos → tu flujo web → ID de medición** (formato `G-XXXXXXXXXX`).
2. En GTM: **Variables → `GA4 Measurement ID`** y reemplaza `G-XXXXXXXXXX` por el tuyo.

Si ya tienes una etiqueta GA4 o de Google que usa el mismo ID, **pausa o borra la antigua**. Dos etiquetas con el mismo ID duplican todo.

## 3. Probar antes de publicar

1. En GTM, **Vista previa** e ingresa la URL del sitio (`https://portfolio-jennifer-arabel.vercel.app`).
2. En la página, elige **Rechazar** en el aviso de cookies. En Tag Assistant, la etiqueta de Google debe dispararse con `analytics_storage: denied`.
3. Recarga, elige **Aceptar** y comprueba que `consent update` aparece como evento.
4. Haz clic en Contactar, un enlace del menú, "Visitar sitio", el correo y Descargar CV. Cada clic debe mostrar su etiqueta `GA4 - …` en estado *Fired*.
5. Cambia de idioma con ES/EN: debe dispararse `GA4 - page_view (language switch)`.
6. En GA4, **Administrar → DebugView**, verifica que llegan los eventos con sus parámetros.
7. Si todo está bien, **Enviar → Publicar**, con un nombre de versión como "Eventos portfolio + Consent Mode".

## 4. Configurar GA4

### Eventos clave

**Administrar → Eventos → Marcar como evento clave**:

- `generate_lead` (clic en correo, teléfono o LinkedIn): es tu conversión principal.
- `download_cv`.

### Dimensiones personalizadas

Sin esto, los parámetros llegan pero no se pueden usar en informes.
**Administrar → Definiciones personalizadas → Crear dimensión personalizada**, ámbito **Evento**:

| Nombre | Parámetro del evento |
|---|---|
| Sección | `section` |
| Proyecto | `project` |
| Red de contacto | `network` |
| CTA | `cta` |
| Idioma del sitio | `locale` |

Y una **métrica personalizada** (ámbito Evento, unidad *Segundos*): `time_spent_seconds`.

### Ajustes recomendados

- **Retención de datos**: 14 meses (Administrar → Configuración de datos → Retención de datos).
- **Medición mejorada**: puedes dejarla activa; el clic saliente (`click`) convive con `click_social` y `click_project`. Si quieres informes más limpios, desactiva *Clics de salida*.
- **Filtro de tráfico interno**: agrega tu IP para no contar tus propias visitas.
- **Búsqueda de Google Ads**: si vinculas Google Ads, importa `generate_lead` como conversión.

## 5. Opcional: Microsoft Clarity

Tu CV menciona Clarity. Para añadirlo con GTM:

1. Crea la etiqueta **Microsoft Clarity** (plantilla oficial de la galería) con tu ID de proyecto.
2. Actívala en *All Pages*.
3. En **Configuración avanzada → Configuración de consentimiento**, exige `analytics_storage`.

## 6. Mantenimiento

- Si agregas un evento nuevo en el código, crea su activador y su etiqueta o añádelo a `scripts/build-gtm-container.mjs` y vuelve a importar.
- Si cambias el nombre de un evento, actualiza el activador correspondiente; los nombres distinguen mayúsculas.
- Los IDs de secciones (`inicio`, `sobre-mi`, `experiencia`, `proyectos`, …) salen de `src/hooks/useScrollDepth.ts`. Si añades una sección, agrégala allí.
