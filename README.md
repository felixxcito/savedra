# Configurador Web - Programación III

Configurador de paletas de colores para una página web, desarrollado como entrega de la materia **Programación III (PRO04405)** - Universidad José Antonio Páez, Facultad de Ingeniería, Carrera de Computación.

**Autor:** Felix Arocha

## Stack utilizado
- HTML5 semántico
- CSS3 (variables CSS para temas y paleta dinámica)
- JavaScript vanilla modular (sin pasos de build)
- `localStorage` para persistencia de usuarios, sesiones, paletas, daltonismo y tipografía

## Estructura del proyecto
```
.gitignore
index.html
README.md
css/
  variables.css
  styles.css
js/
  auth.js
  palette.js
  daltonism.js
  typography.js
  home.js
  main.js
```

## Características entregadas
1. **Home "Acrópolis" de Programación III**
   - Muestra la materia con su código, universidad, facultad y carrera.
   - Cuadro de Competencia General.
   - 4 Unidades de Aprendizaje (I: Conceptos Básicos POO, II: Herencia, III: Polimorfismo, IV: Ambiente Gráfico) con data del programa del profesor.

2. **Autenticación**
   - Registro solo para **profesor** y **estudiante**.
   - Login para **ambos roles**.
   - Sesión persistente con `localStorage`.

3. **Configurador de paletas de colores**
   - Formulario para crear una paleta (colores primario, secundario, fondo, superficie, texto, acento, error).
   - **Vista previa en tiempo real** que refleja los cambios al instante.
   - Guardar, editar y eliminar paletas creadas.
   - Cargar una paleta guardada en la vista previa.

4. **Tema claro / oscuro**
   - Botón para alternar tema en la vista previa y ver cómo se ven los colores en ambos modos.

5. **Test de daltonismo**
   - Select para elegir tipo de daltonismo (ninguno, protanopía, deuteranopía, tritanopía, acromatopsia).
   - Simulación visual mediante filtros SVG sobre la vista previa.
   - Indicador de contraste y resultado pasa/no pasa.

6. **Configuración de tipografía**
   - Selector de fuentes y tamaños aplicado a la vista previa en tiempo real.

7. **Armonización**
   - Estilos unificados (colores, tipografía, componentes, navbar, tarjetas, botones) en todas las vistas.

## Cómo ejecutar
1. Clona o descarga este repositorio.
2. Abre `index.html` en cualquier navegador moderno.
3. No se requiere servidor ni instalación de dependencias.

## Cómo inicializar el repositorio (si se desea subir a GitHub)
```bash
git init
git add .
git commit -m "Entrega: configurador de paletas de colores - Programación III"
git branch -M main
git remote add origin <URL_DE_TU_REPO>
git push -u origin main
```

## Notas
- Los datos de usuarios y paletas se guardan en `localStorage` del navegador. Si borras los datos del sitio, se perderán los registros y paletas creadas.
- Este proyecto fue construido para entregar rápidamente; no requiere backend ni framework.