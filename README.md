# 🤖 AI Visa Assistant

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

Asistente inteligente para consultas y gestión de procesos de visas con IA.

## ✨ Características Principales

### 🤖 Asistente IA
- **Consultas inteligentes** sobre procesos de visas
- **Respuestas contextuales** personalizadas
- **Recomendaciones** basadas en perfil
- **Multi-idioma** (Español/Inglés)

### 📋 Gestión de Aplicaciones
- **Tracking** de aplicaciones de visa
- **Documentación** requerida por tipo
- **Checklist** automático
- **Recordatorios** de fechas importantes

### 📊 Dashboard Informativo
- **Estado** de aplicaciones
- **Timeline** del proceso
- **Documentos** pendientes
- **Notificaciones** en tiempo real

### 📚 Base de Conocimiento
- **Guías** por tipo de visa
- **Requisitos** actualizados
- **FAQs** comunes
- **Recursos** útiles

## 🛠️ Stack Tecnológico

```
Frontend
├── React 18.3          # UI Library
├── TypeScript 5.8      # Type safety
├── Vite 5.4           # Build tool
├── React Router 6.30   # Routing
└── TanStack Query 5.83 # Data management

UI/UX
├── shadcn/ui          # High-quality components
├── Radix UI           # Accessible primitives
├── Tailwind CSS 3.4   # Styling framework
├── Lucide React       # Modern icons
└── Framer Motion      # Smooth animations

Forms & Validation
├── React Hook Form 7.61
└── Zod 3.25           # Schema validation
```

## 🚀 Instalación

### Prerrequisitos
- Node.js 18.x o superior
- npm o yarn
- API key de servicio de IA (opcional)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/AlvarinoAeaM/ia-visa-assistant.git
cd ia-visa-assistant
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno** (opcional)
```bash
# Crear .env.local
VITE_AI_API_KEY=tu_api_key_aqui
```

4. **Ejecutar en desarrollo**
```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

### Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build para producción
npm run preview      # Preview del build
npm run lint         # Linter ESLint
```

## 📖 Guía de Uso

### 1. Consultar al Asistente IA

1. Abre el chat del asistente
2. Escribe tu consulta sobre visas
3. Recibe recomendaciones personalizadas
4. Guarda información importante

### 2. Gestionar Aplicación de Visa

1. **Crear aplicación**
   - Click en "Nueva Aplicación"
   - Selecciona tipo de visa
   - Completa información

2. **Seguir progreso**
   - Ve al dashboard
   - Revisa estado actual
   - Completa documentos pendientes

3. **Subir documentos**
   - Click en la aplicación
   - Sección "Documentos"
   - Sube archivos requeridos

### 3. Explorar Base de Conocimiento

1. Navega a "Recursos"
2. Filtra por tipo de visa
3. Lee guías y requisitos
4. Descarga checklists

## 📁 Estructura del Proyecto

```
ia-visa-assistant/
│
├── src/
│   ├── components/
│   │   ├── chat/           # Chat del asistente IA
│   │   ├── applications/   # Gestión de aplicaciones
│   │   ├── documents/      # Manejo de documentos
│   │   ├── dashboard/      # Dashboard principal
│   │   ├── knowledge/      # Base de conocimiento
│   │   ├── layout/         # Layout components
│   │   └── ui/             # UI components (shadcn)
│   │
│   ├── hooks/              # Custom React hooks
│   │   ├── useChat.ts      # Hook del chat IA
│   │   └── useApplications.ts
│   │
│   ├── types/              # TypeScript interfaces
│   ├── lib/                # Utilities
│   │   └── ai.ts           # Integración IA
│   │
│   ├── pages/              # App pages
│   │   ├── Index.tsx       # Home
│   │   └── NotFound.tsx    # 404
│   │
│   ├── App.tsx             # Root component
│   └── main.tsx            # Entry point
│
├── public/                 # Static assets
├── .env.local             # Environment variables
├── package.json           # Dependencies
└── vite.config.ts         # Vite config
```

## 🔧 Integración con IA

### Configurar API

```typescript
// src/lib/ai.ts
export const chatWithAI = async (message: string) => {
  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ message })
  });
  return response.json();
};
```

### Servicios Soportados
- OpenAI GPT
- Anthropic Claude
- Custom API

## 💾 Persistencia de Datos

Los datos se guardan en:
- **localStorage**: Datos locales temporales
- **Backend API**: Datos permanentes (próximamente)

## 🎨 Personalización

### Temas
Modo claro/oscuro con `next-themes`

### Idiomas
Agrega traducciones en `src/locales/`

### Colores
Personaliza en `tailwind.config.ts`

## 🔒 Seguridad

- Todas las API keys deben estar en `.env.local`
- Nunca commitear información sensible
- Usar HTTPS en producción
- Validar inputs con Zod

## 📝 Roadmap

### Próximas Funcionalidades
- [ ] Backend con autenticación
- [ ] Base de datos para aplicaciones
- [ ] Integración con más APIs de IA
- [ ] Notificaciones push
- [ ] Chat en tiempo real
- [ ] Soporte multi-usuario
- [ ] App móvil nativa
- [ ] Integración con calendarios

### Mejoras Técnicas
- [ ] Testing con Vitest
- [ ] CI/CD con GitHub Actions
- [ ] Docker containerization
- [ ] PWA para uso offline
- [ ] Internacionalización (i18n)

## 🚢 Deployment

### Vercel (Recomendado)

```bash
vercel
```

Configura variables de entorno en el dashboard de Vercel.

### Netlify

```bash
npm run build
# Deploy carpeta dist/
```

### Variables de Entorno en Producción

Asegúrate de configurar:
```
VITE_AI_API_KEY=tu_api_key
VITE_API_URL=tu_backend_url
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas:

1. Fork el proyecto
2. Crea tu rama (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## ⚠️ Disclaimer

Esta aplicación es una herramienta de asistencia y consulta. La información proporcionada no constituye asesoría legal. Para asuntos específicos de visa, consulta con un abogado de inmigración certificado.

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👤 Autor

**Enrique Alvarino**
- LinkedIn: [Enrique Alvarino](https://www.linkedin.com/in/abdenago-enrique-alvarino-medina-a1882814b/)
- GitHub: [@AlvarinoAeaM](https://github.com/AlvarinoAeaM)
- Email: alvarinomedina@gmail.com

## 🙏 Agradecimientos

- shadcn/ui por los componentes
- Radix UI por los primitivos
- Tailwind CSS por el framework
- OpenAI/Anthropic por las APIs de IA
- La comunidad de React

---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub!

**Última actualización**: Febrero 2026
