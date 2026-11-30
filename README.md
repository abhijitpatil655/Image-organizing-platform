# 📸 Image Organizer

A full-stack MERN application that helps users organize, manage, and store their photos and videos in one place. Users can upload media, create albums, mark favorites, search their media library, and manage deleted files through a dedicated trash section.

## 🚀 Features

- **User Authentication:** Secure user registration and login using JWT authentication.
- **Media Upload:** Upload multiple photos and videos.
- **Media Management:** View, organize, and manage uploaded media.
- **Favorites:** Mark photos and videos as favorites for quick access.
- **Album Management:** Create albums, add photos, remove photos, and delete albums.
- **Search & Filtering:** Search media and filter by media type.
- **Trash Management:** Move media to trash, restore deleted media, or permanently delete it.
- **Image Storage:** Store and manage media using ImageKit.
- **Image Thumbnails:** Generate optimized image thumbnails.
- **AI Auto Tagging:** Automatically detect and organize image objects using ImageKit's auto-tagging extension.
- **Responsive UI:** User-friendly interface for managing media.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React
- React Hot Toast
- ImageKit React SDK

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt.js
- Multer
- ImageKit Node SDK

### Database & Storage
- MongoDB Atlas
- ImageKit

## 📂 Project Structure

```text
Image-Organizer/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── config/
│   │   ├── context/
│   │   ├── pages/
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/image-organizer.git
```

```bash
cd image-organizer
```

### 2. Setup Backend

Navigate to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

Start the backend server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:3000
```

### 3. Setup Frontend

Open another terminal and navigate to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_BASE_URL=http://localhost:3000
VITE_IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run at the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 🔑 Environment Variables

### Backend Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGODB_URI` | MongoDB database connection string |
| `JWT_SECRET` | Secret key used for JWT authentication |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private API key |
| `IMAGEKIT_URL_ENDPOINT` | ImageKit media URL endpoint |

### Frontend Environment Variables

| Variable | Description |
|---|---|
| `VITE_BASE_URL` | Backend API base URL |
| `VITE_IMAGEKIT_URL_ENDPOINT` | ImageKit URL endpoint for media display |

**Important:** Never upload your `.env` files or expose private API keys and JWT secrets on GitHub.

## 🔗 API Routes

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/me` | Get authenticated user |

### Media Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/media/upload` | Upload photos and videos |
| GET | `/api/media` | Get user media |
| GET | `/api/media/trash` | Get trashed media |
| GET | `/api/media/stats` | Get storage statistics |
| PATCH | `/api/media/:id/favorite` | Toggle favorite status |
| PATCH | `/api/media/:id/trash` | Move to trash or restore |
| DELETE | `/api/media/:id` | Permanently delete media |
| DELETE | `/api/media/trash/empty` | Empty trash |

### Album Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/album` | Create a new album |
| GET | `/api/album` | Get user albums |
| GET | `/api/album/:id` | Get album details |
| DELETE | `/api/album/:id` | Delete an album |
| POST | `/api/album/:id/:photos` | Add photos to album |
| DELETE | `/api/album/:id/photos/:photoId` | Remove photo from album |

**Note:** Protected routes require JWT authentication.

## ☁️ Deployment

The application can be deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas
- **Media Storage:** ImageKit

Configure the production environment variables before deployment.

## 👨‍💻 Author

**Abhijit**

Full Stack Developer | MERN Stack Developer

## 📄 License

This project is developed for learning and portfolio purposes.