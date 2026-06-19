# Control de procesos — Cursos DGAPA

Checklist con CRUD sencillo para llevar el control de correos, materiales y
enlaces de cada curso DGAPA. El catálogo vive en `data/cursos_dgapa.json` y
se lee/escribe a través de un pequeño servidor Node (Express); la vista en
el navegador ya no necesita permisos de archivo ni localStorage.

## Estructura

```
dgapa-checklist/
├─ server.js              servidor Express (lee y escribe el JSON)
├─ package.json
├─ data/
│  └─ cursos_dgapa.json   catálogo de cursos (puedes editarlo a mano también)
└─ public/
   └─ index.html          la vista (checklist, CRUD, barra de progreso)
```

## Instalación y arranque local

```bash
cd dgapa-checklist
npm install
npm start
```

Abre `http://localhost:3000` en Chrome, Edge o cualquier navegador moderno.
El puerto se puede cambiar con la variable de entorno `PORT`:

```bash
PORT=4000 npm start
```

## Despliegue en tu servidor

1. Sube toda la carpeta `dgapa-checklist/` al servidor.
2. Instala dependencias: `npm install --omit=dev`.
3. Arranca el proceso. Para que siga corriendo aunque cierres la sesión SSH,
   usa un gestor de procesos como **pm2**:
   ```bash
   npm install -g pm2
   pm2 start server.js --name dgapa-checklist
   pm2 save
   ```
4. Si ya tienes Apache/Nginx sirviendo el dominio, configura un *reverse
   proxy* hacia el puerto de Node (por ejemplo `http://127.0.0.1:3000`) en
   lugar de exponer el puerto directamente.

## Edición manual del catálogo

`data/cursos_dgapa.json` se puede editar directamente por SFTP/SSH en
cualquier momento (agregar o quitar cursos, corregir un título, etc.).
Los cambios se reflejan al recargar la página o al pulsar
**"↻ Releer del servidor"** dentro de la vista. Mientras el servidor esté
corriendo, cualquier cambio hecho desde el navegador (marcar pasos, agregar,
editar o eliminar un curso) se guarda de inmediato en ese mismo archivo.

## Notas

- El servidor no tiene autenticación: si el sitio es de acceso público,
  agrega autenticación (usuario/contraseña, VPN, o restricción por IP) antes
  de exponerlo a internet, ya que cualquiera con acceso a la URL puede
  modificar el catálogo.
- El campo `steps` de cada curso es el checklist de 9 pasos del proceso
  (correo de invitación, confirmación, materiales, enlaces, cierre). Se
  agrega solo la primera vez que el curso se guarda desde la vista.
