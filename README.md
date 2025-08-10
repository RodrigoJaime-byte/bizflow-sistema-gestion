# GestorPro - Control Empresarial

## 📋 Descripción

Plataforma empresarial desarrollada en **React** para la administración integral de equipos comerciales y control de inventarios. Solución moderna que combina gestión de personal y seguimiento de productos con una interfaz intuitiva y responsive.

## ✨ Características

### 🧑‍💼 Administración de Personal
- ✅ Registro de empleados con validación completa
- ✅ Control de documentos de identidad
- ✅ Panel de visualización responsive
- ✅ Gestión segura de registros
- ✅ Sincronización automática de datos

### 📦 Control de Inventario
- ✅ Catálogo de productos con responsables asignados
- ✅ Cálculos automáticos de valores
- ✅ Validación de stock y precios
- ✅ Dashboard con métricas generales
- ✅ Seguimiento por responsable
- ✅ Respaldo automático de información

### 🎨 Interfaz de Usuario
- ✅ Diseño moderno y responsive
- ✅ Navegación por pestañas
- ✅ Iconos de Font Awesome
- ✅ Efectos hover y transiciones
- ✅ Mensajes de error y confirmación

## 🚀 Tecnologías Utilizadas

- **React 18** - Framework principal
- **Firebase Firestore** - Base de datos en tiempo real
- **CSS3** - Estilos modernos con variables CSS
- **Font Awesome** - Iconografía
- **LocalStorage** - Persistencia local como fallback

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── VendedorModule.js     # Módulo de administración de personal
│   ├── VendedorModule.css    # Estilos del módulo de personal
│   ├── StockModule.js        # Módulo de control de inventario
│   └── StockModule.css       # Estilos del módulo de inventario
├── hooks/
│   ├── useVendedores.js      # Hook para gestión de empleados
│   └── useStock.js           # Hook para control de productos
├── services/
│   └── firebase.js           # Configuración de Firebase
├── App.js                    # Componente principal
├── App.css                   # Estilos globales
└── index.js                  # Punto de entrada
```

## ⚙️ Instalación y Configuración

### 1. Obtener el código fuente
```bash
git clone [url-del-repositorio]
cd gestorpro-react
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar Base de Datos
1. Crear un proyecto en [Firebase Console](https://console.firebase.google.com/)
2. Habilitar Firestore Database
3. Obtener las credenciales del proyecto
4. Actualizar `src/services/firebase.js` con tu configuración:

```javascript
const firebaseConfig = {
  apiKey: "tu-api-key",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "tu-app-id"
};
```

### 4. Ejecutar el proyecto
```bash
npm start
```

El proyecto se abrirá en `http://localhost:3000`

## 🔧 Scripts Disponibles

- `npm start` - Ejecuta la aplicación en modo desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm test` - Ejecuta las pruebas
- `npm run eject` - Expone la configuración de webpack

## 📱 Responsive Design

La aplicación está optimizada para diferentes dispositivos:
- 📱 **Móviles** (< 480px)
- 📱 **Tablets** (< 768px)
- 💻 **Desktop** (> 768px)

## 🎯 Funcionalidades Destacadas

### Hooks Especializados
- **useVendedores**: Administra el estado y operaciones del personal
- **useStock**: Controla el inventario y cálculos automáticos

### Sistema de Validación
- Verificación de campos obligatorios
- Control de formato de documentos
- Validación de valores numéricos
- Prevención de duplicados

### Almacenamiento Robusto
- **Principal**: Firebase Firestore
- **Respaldo**: LocalStorage automático

## 🚀 Roadmap de Desarrollo

- [ ] Sistema de autenticación
- [ ] Dashboard con métricas
- [ ] Exportación de reportes
- [ ] Filtros inteligentes
- [ ] Notificaciones en tiempo real
- [ ] Funcionalidad offline
- [ ] Suite de testing completa

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Desarrollo

**Equipo de Desarrollo** - Solución empresarial integral

---

🚀 **GestorPro** - Transformando la gestión empresarial
