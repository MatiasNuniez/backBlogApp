# API de Blog Personal con Comentarios

## Descripción
Un blog completo con sistema de autores, posts, comentarios, categorías y búsqueda. Simple pero completo para aprender todos los fundamentos de Express.

---

## Funcionalidades (alcanzables en 2 semanas)

### Semana 1

#### Días 1-2: Setup y Autenticación
- Setup Express + PostgreSQL + Prisma 
- Registro de usuarios
- Login con JWT
- Middleware de autenticación
- Perfil de usuario

#### Días 3-4: Posts (CRUD completo)
- Crear post (solo autenticados)
- Editar/eliminar propios posts
- Listar todos los posts (público)
- Ver detalle de un post
- Borradores vs. Publicados
- Upload de imagen destacada

#### Días 5-7: Categorías y Tags
- CRUD de categorías
- Asignar múltiples tags a posts
- Filtrar posts por categoría
- Filtrar posts por tag
- Paginación de resultados

### Semana 2

#### Días 8-10: Sistema de Comentarios
- Comentar en posts (autenticados)
- Responder comentarios (threading)
- Editar/eliminar propios comentarios
- Moderación de comentarios (aprobar/rechazar)
- Conteo de comentarios por post

#### Días 11-12: Búsqueda y Features extras
- Búsqueda full-text en posts
- Posts más populares (por vistas)
- Posts relacionados
- Sistema de "likes" en posts
- Guardar posts como favoritos

#### Días 13-14: Polish y Testing
- Validaciones robustas
- Manejo de errores
- Variables de entorno
- Documentación básica
- Testing con Postman/Thunder Client

---

## Stack Tecnológico

```
- Node.js + Express
- PostgreSQL + Prisma
- JWT (jsonwebtoken)
- Bcrypt
- Multer (para imágenes)
- Express-validator
- Dotenv
- Morgan (logging)
- Cors
```

---

## Modelo de Datos (Prisma Schema)

```prisma
model User {
  id        Int       @id @default(autoincrement())
  email     String    @unique
  password  String
  name      String
  bio       String?
  avatar    String?
  role      Role      @default(USER)
  posts     Post[]
  comments  Comment[]
  likes     Like[]
  createdAt DateTime  @default(now())
}

model Post {
  id          Int       @id @default(autoincrement())
  title       String
  slug        String    @unique
  content     String    @db.Text
  excerpt     String?
  coverImage  String?
  published   Boolean   @default(false)
  views       Int       @default(0)
  authorId    Int
  author      User      @relation(fields: [authorId], references: [id])
  categoryId  Int
  category    Category  @relation(fields: [categoryId], references: [id])
  tags        Tag[]
  comments    Comment[]
  likes       Like[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

model Category {
  id    Int    @id @default(autoincrement())
  name  String @unique
  slug  String @unique
  posts Post[]
}

model Tag {
  id    Int    @id @default(autoincrement())
  name  String @unique
  posts Post[]
}

model Comment {
  id        Int       @id @default(autoincrement())
  content   String    @db.Text
  postId    Int
  post      Post      @relation(fields: [postId], references: [id])
  authorId  Int
  author    User      @relation(fields: [authorId], references: [id])
  parentId  Int?
  parent    Comment?  @relation("CommentReplies", fields: [parentId], references: [id])
  replies   Comment[] @relation("CommentReplies")
  approved  Boolean   @default(true)
  createdAt DateTime  @default(now())
}

model Like {
  id        Int      @id @default(autoincrement())
  userId    Int
  user      User     @relation(fields: [userId], references: [id])
  postId    Int
  post      Post     @relation(fields: [postId], references: [id])
  createdAt DateTime @default(now())
  
  @@unique([userId, postId])
}

enum Role {
  USER
  ADMIN
}
```

---

## Endpoints de la API

### Autenticación (Días 1-2)
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
PUT    /api/auth/me
```

### Posts (Días 3-4)
```
GET    /api/posts                    // Listar (público)
GET    /api/posts/:slug              // Ver uno (público)
POST   /api/posts                    // Crear (auth)
PUT    /api/posts/:id                // Editar (auth + owner)
DELETE /api/posts/:id                // Eliminar (auth + owner)
POST   /api/posts/:id/upload-cover   // Subir imagen
```

### Categorías (Días 5-6)
```
GET    /api/categories
POST   /api/categories               // Admin only
GET    /api/categories/:slug/posts
```

### Tags (Días 6-7)
```
GET    /api/tags
GET    /api/tags/:slug/posts
```

### Comentarios (Días 8-10)
```
GET    /api/posts/:id/comments
POST   /api/posts/:id/comments       // Crear (auth)
PUT    /api/comments/:id             // Editar (auth + owner)
DELETE /api/comments/:id             // Eliminar (auth + owner)
POST   /api/comments/:id/reply       // Responder
```

### Interacciones (Días 11-12)
```
POST   /api/posts/:id/like           // Like/Unlike
GET    /api/posts/popular            // Más vistos
GET    /api/search?q=...             // Búsqueda
```

### Admin (opcional)
```
GET    /api/admin/comments/pending
PUT    /api/admin/comments/:id/approve
```

---

## Estructura de Carpetas

```
src/
├── config/
│   └── database.js
├── controllers/
│   ├── authController.js
│   ├── postController.js
│   ├── commentController.js
│   └── categoryController.js
├── middlewares/
│   ├── auth.js
│   ├── errorHandler.js
│   └── upload.js
├── routes/
│   ├── authRoutes.js
│   ├── postRoutes.js
│   ├── commentRoutes.js
│   └── categoryRoutes.js
├── validators/
│   ├── authValidator.js
│   └── postValidator.js
├── utils/
│   ├── generateSlug.js
│   └── generateToken.js
├── prisma/
│   └── schema.prisma
├── app.js
└── server.js
```

---

## Plan Día a Día

| Día | Tarea |
|-----|-------|
| **1** | Setup + Auth (register/login) |
| **2** | Perfil de usuario + JWT middleware |
| **3** | CRUD de posts (crear, listar) |
| **4** | Editar/eliminar posts + upload imagen |
| **5** | Sistema de categorías |
| **6** | Sistema de tags + relaciones many-to-many |
| **7** | Paginación + filtros |
| **8** | CRUD de comentarios |
| **9** | Respuestas a comentarios (threading) |
| **10** | Moderación de comentarios |
| **11** | Sistema de likes + búsqueda |
| **12** | Posts populares + relacionados |
| **13** | Validaciones y manejo de errores |
| **14** | Testing y documentación |

---

## Features Opcionales (si sobra tiempo)

- Lectura estimada (palabras/minuto)
- RSS feed
- Compartir en redes sociales
- Email al publicar nuevo post
- Slug automático desde título
- Contador de views

---

## Conceptos que Aprenderás

✅ Express routing completo  
✅ Middleware personalizados  
✅ Autenticación con JWT  
✅ CRUD operations  
✅ Relaciones en BD (one-to-many, many-to-many)  
✅ Upload de archivos  
✅ Paginación  
✅ Búsqueda y filtros  
✅ Validación de datos  
✅ Manejo de errores centralizado  
✅ Authorization (roles y permisos)

---

## Setup Inicial

```bash
# Crear el proyecto
mkdir blog-api
cd blog-api

# Inicializar npm
npm init -y

# Instalar dependencias
npm install express prisma @prisma/client
npm install bcrypt jsonwebtoken express-validator
npm install multer morgan cors dotenv

# Instalar dependencias de desarrollo
npm install -D nodemon typescript @types/node @types/express

# Inicializar Prisma
npx prisma init

# Crear estructura de carpetas
mkdir -p src/{config,controllers,middlewares,routes,validators,utils}
```

### Configurar package.json

```json
{
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js"
  }
}
```

### Configurar .env

```env
DATABASE_URL="postgresql://usuario:password@localhost:5432/blog_db"
JWT_SECRET="tu_secreto_super_seguro"
PORT=3000
NODE_ENV=development
```

---

## Próximos Pasos

1. ✅ Guardar este documento
2. 🚀 Seguir el setup inicial
3. 📝 Comenzar con el día 1: Autenticación
4. 💪 Completar el roadmap día a día
5. 🎉 Tener tu primera API completa en 2 semanas

---

**¡Éxito con tu proyecto! 🚀**