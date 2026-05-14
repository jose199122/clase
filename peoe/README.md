# API REST - Institución Académica

Proyecto desarrollado con Node.js, Express y SQLite para gestionar:
- Alumnos
- Profesores
- Padres de familia o encargados

## Instalación local

```bash
npm install
npm start
```

## URL local
http://localhost:3000

## Endpoints

### Alumnos
- GET /api/alumnos
- GET /api/alumnos/:id
- POST /api/alumnos
- PUT /api/alumnos/:id
- DELETE /api/alumnos/:id

Ejemplo JSON:
```json
{
  "nombre": "Juan",
  "apellido": "Pérez",
  "grado": "5to Primaria",
  "edad": 11
}
```

### Profesores
```json
{
  "nombre": "Ana",
  "apellido": "López",
  "materia": "Matemática"
}
```

### Encargados
```json
{
  "nombre": "Carlos",
  "apellido": "Pérez",
  "telefono": "5555-1234",
  "parentesco": "Padre"
}
```

## Despliegue en Render

1. Subir el proyecto a GitHub.
2. Crear una cuenta en https://render.com
3. Seleccionar "New Web Service".
4. Conectar el repositorio.
5. Render detectará automáticamente el archivo `render.yaml`.

## Evidencias sugeridas
- Capturas del código en Visual Studio Code.
- Capturas de pruebas en Postman.
- Captura de la URL funcionando en Render.
