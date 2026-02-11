# 🖥️ Bank Onboarding - Frontend Web

Esta es la interfaz de usuario para el sistema de vinculación de clientes del **Banco de Bogotá**. La aplicación ha sido desarrollada en **Angular**, enfocándose en una experiencia de usuario fluida, validaciones robustas en tiempo real y una integración total con el API de Backend.

---

### 🛠️ Tecnologías y Herramientas
* **Framework**: Angular 17+ utilizando Componentes Standalone para una arquitectura moderna y ligera.
* **Estilos**: Bootstrap 5 para garantizar un diseño responsivo y profesional.
* **Comunicación**: Uso intensivo de HttpClient y RxJS para la gestión de flujos de datos asíncronos.
* **Gestor de Dependencias**: npm.

---

### ✨ Características Principales
* **CRUD de Clientes**: Gestión completa de la información del cliente con validaciones inmediatas en campos críticos.
* **Gestión Dinámica de Productos**: Interfaz intuitiva para la apertura, activación e inactivación de cuentas bancarias en una sola vista.
* **Cumplimiento de Seguridad**: El sistema bloquea visual y lógicamente la edición del tipo y número de documento una vez registrado el cliente, respetando la política de inmutabilidad del banco.
* **Consumo de Errores de Negocio**: Integración con el Global Exception Handler del Backend para mostrar alertas claras (mensajes dicientes) ante fallos de integridad o duplicidad.

---

### 🏗️ Arquitectura del Proyecto
* **Componentes Standalone**: Eliminación de módulos pesados para mejorar la carga y mantenibilidad.
* **Servicios Centralizados**: Capa dedicada exclusivamente a la comunicación con el API REST.
* **Manejo de Estado Reactivo**: Sincronización automática de la lista de productos al seleccionar o modificar un cliente.

---

### 🚀 Instalación y Ejecución

#### **Prerrequisitos**
* **Node.js**: Versión 18 o superior.
* **Angular CLI**: Instalado de forma global.

#### **Pasos para ejecutar**
1. Clonar el repositorio en tu máquina local.
2. Abrir una terminal en la carpeta raíz del proyecto.
3. Ejecutar el comando de instalación: `npm install`
4. Iniciar el servidor de desarrollo: `npx ng serve`
5. Abrir el navegador en la dirección: `http://localhost:4200`

---

### 🔗 Integración con Backend
Para el correcto funcionamiento de todas las características, es indispensable que el API de Backend esté arriba y respondiendo en: `http://localhost:8080/api`.

---

### 👨‍💻 Autor
**Cristian Muñoz** - *Backend Coordinator*