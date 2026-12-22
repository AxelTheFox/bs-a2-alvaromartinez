# Inscripción a Cursos
Aplicación web de inscripción a cursos desarrollada con **Angular y Bootstrap 5**.

## Características
- Formulario de inscripción con datos personales.
- Validación de nombre, apellidos, DNI, correo electrónico y teléfono.
- Comprobación de edad mínima de 17 años.
- Selección de curso y modalidad (presencial u online).
- Aceptación obligatoria de las condiciones.
- Confirmación de la inscripción mediante una ventana modal.
- Listado de inscripciones realizadas.
- Posibilidad de eliminar inscripciones.
- Diseño responsive para móviles, tablets y ordenadores.

## Tecnologías
- Angular
- TypeScript
- Bootstrap 5
- Bootstrap Icons
- HTML5
- CSS3

## Instalación y ejecución
Clonar el repositorio:

```bash
git clone https://github.com/AxelTheFox/bs-a2-alvaromartinez.git
cd bs-a2-alvaromartinez
```

Instalar dependencias:
```bash
npm install
```

Iniciar el proyecto:
```bash
ng serve
```

## Estructura de componentes
- **app.ts:** componente principal; gestiona las inscripciones y la ventana de confirmación.
- **formulario.ts:** contiene el formulario y sus validaciones.
- **listado.ts:** muestra las inscripciones y permite eliminarlas.
- **inscripcion.model.ts:** define la estructura de los datos de una inscripción.
- **inscripcion.service.ts:** gestiona las inscripciones.
- **styles.css:** contiene los estilos globales de la aplicación.
