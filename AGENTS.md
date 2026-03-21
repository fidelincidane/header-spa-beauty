# AGENTS

Guia para agentes/colaboradores que trabajen en este repositorio.

## Objetivo del proyecto

Mantener y mejorar una landing page de spa con foco en:

- diseno limpio
- carga rapida
- estructura Sass ordenada
- despliegue sencillo en GitHub Pages

## Convenciones de trabajo

- Mantener HTML semantico.
- Reutilizar variables y mixins en `sass/abstracts/`.
- Evitar estilos duplicados entre archivos de `sass/layout/` y `sass/pages/`.
- No romper la estructura visual existente sin justificacion.
- Mantener nombres de clases consistentes en ingles.

## Flujo recomendado

1. Instalar dependencias: `npm install`
2. Levantar entorno local: `npm run dev`
3. Realizar cambios pequeños y verificables
4. Validar build de produccion: `npm run build`
5. Publicar cuando corresponda: `npm run deploy`

## Checklist antes de commit

- [ ] La pagina carga sin errores
- [ ] El build termina correctamente
- [ ] No hay rutas rotas de imagenes o assets
- [ ] README y documentacion actualizados si aplica

## Notas

Si se agregan nuevas secciones, documentar brevemente el cambio en `README.md` y mantener el estilo visual del proyecto.
