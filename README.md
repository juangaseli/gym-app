# 🏋️ Gym Routine Tracker

Una aplicación web mobile-first para seguimiento de rutinas de gimnasio, construida con Next.js 14 y diseñada para una experiencia de usuario optimizada en dispositivos móviles.

## ✨ Características

- **📱 Mobile-First**: Diseño optimizado para dispositivos móviles
- **✅ Seguimiento de Series**: Marca cada serie completada con checkboxes
- **📊 Progreso Visual**: Barras de progreso para cada ejercicio
- **🎥 Videos Instructivos**: Videos de YouTube embebidos para aprender la técnica correcta
- **🌙 Modo Oscuro**: Toggle entre tema claro y oscuro
- **💾 Persistencia Local**: Guarda tu progreso automáticamente en el navegador
- **📅 Rutinas Multi-día**: Organización por días de entrenamiento (Martes, Viernes, Sábado)
- **🔄 Reset Diario**: Reinicia el progreso cuando completes tu entrenamiento

## 🚀 Instalación

1. **Clona el repositorio**
   \`\`\`bash
   git clone <tu-repositorio>
   cd gym-routine-tracker
   \`\`\`

2. **Instala las dependencias**
   \`\`\`bash
   npm install
   \`\`\`

3. **Ejecuta el servidor de desarrollo**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Abre tu navegador**
   Visita [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

\`\`\`
├── app/
│   ├── layout.tsx          # Layout principal con tema y fuentes
│   ├── page.tsx            # Componente principal de la rutina
│   └── globals.css         # Estilos globales
├── components/
│   ├── theme-provider.tsx  # Proveedor de tema (dark/light)
│   └── ui/                 # Componentes UI de shadcn/ui
├── data/
│   └── routine.json        # Datos de tu rutina de gimnasio
└── README.md
\`\`\`

## 🏋️ Cómo Usar

### Seguimiento de Ejercicios
1. Selecciona el día de entrenamiento en las pestañas superiores
2. Marca cada serie completada haciendo clic en los checkboxes
3. Observa tu progreso en la barra de progreso de cada ejercicio
4. Usa el botón "Resetear día" cuando termines tu entrenamiento

### Videos de Ejemplo
- Haz clic en la flecha hacia abajo en ejercicios que tengan videos
- El video se expandirá dentro del mismo ejercicio
- Haz clic nuevamente para contraer el video

### Cambiar Tema
- Usa el botón de sol/luna en la esquina superior derecha
- El tema se guarda automáticamente en tu navegador

## ⚙️ Personalizar tu Rutina

Edita el archivo `data/routine.json` para personalizar tu rutina:

\`\`\`json
{
  "dias": {
    "Martes": {
      "calentamiento": [
        {
          "nombre": "Nombre del ejercicio",
          "series": 3,
          "repeticiones": "10-12",
          "ejemplo": "https://www.youtube.com/shorts/VIDEO_ID"
        }
      ],
      "fuerza": [...]
    }
  }
}
\`\`\`

### Campos Disponibles:
- **nombre**: Nombre del ejercicio
- **series**: Número de series
- **repeticiones**: Repeticiones por serie (puede ser texto como "10-12" o "30 seg")
- **ejemplo** (opcional): URL de YouTube para video instructivo

## 🛠️ Tecnologías

- **[Next.js 14](https://nextjs.org/)** - Framework de React
- **[React 19](https://react.dev/)** - Biblioteca de UI
- **[TypeScript](https://www.typescriptlang.org/)** - Tipado estático
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework de CSS
- **[shadcn/ui](https://ui.shadcn.com/)** - Componentes UI
- **[Radix UI](https://www.radix-ui.com/)** - Primitivos de UI
- **[Lucide React](https://lucide.dev/)** - Iconos
- **[next-themes](https://github.com/pacocoursey/next-themes)** - Gestión de temas

## 📱 Características Mobile

- Diseño responsive optimizado para móviles
- Interfaz táctil intuitiva
- Checkboxes grandes para fácil interacción
- Navegación por pestañas optimizada para dedos
- Videos que se adaptan al tamaño de pantalla

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🎯 Próximas Características

- [ ] Historial de entrenamientos
- [ ] Estadísticas de progreso
- [ ] Temporizador de descanso
- [ ] Exportar/importar rutinas
- [ ] Notas por ejercicio
- [ ] Calculadora de peso

---

¡Disfruta de tus entrenamientos! 💪
