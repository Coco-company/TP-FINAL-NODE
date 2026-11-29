# Trabajo practico correspondiente al curso Backend/Node.js
### En el marco del programa Talento Tech BA
## Profesor: Jean Paul, Ferreira
## Tutora: Sofia Victoria, Tarabusi
### Alumno: Viacava, Guillermo
### Comisión: 26226

## Requerimientos del Proyecto (Resumen)

Requerimiento #1:   Configuraciones Iniciales: index.js etc

Requerimiento #2:   Instalación de dependencias necesarias
```shell
                    npm i express cors dotenv firebase jsonwebtoken bcryptjs
```

Requerimiento #3:   Configuración del servidor express, cors, parsers,
                    middlewares y variables de entorno*.

                    *Crear cuenta en Firebase y completar un .env acorde al .env.example


Requerimiento #4:   Capas de Rutas y login:
    
    products.routes.js:
    GET /api/products           devuelve todos los productos.
    GET /api/products/:id       devuelve el producto con el ID indicado.
    POST /api/products/create   recibe la información sobre el nuevo producto
                                para ser guardado en el servicio de datos en la nube.
    DELETE /api/products/:id    elimina el producto con el ID indicado.
    
    auth.routes.js:
    POST /auth/login            recibe las credenciales de usuario.

Requerimiento #5:   Crear la capa de controladores y la capa de servicios.

Requerimiento #6:   Acceso a la base de datos remota desde modelos a través la 
                    interaccion con Firestore en Firebase integrada al proyecto.
                    Y Conectar los servicios con los modelos.

Requerimiento #7:   Proteger las rutas

## Inicio

### Para desarrollo
```shell
npm run dev 
```

### Para producción
```shell
npm run start
```