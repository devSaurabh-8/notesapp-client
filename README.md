# Notes App Frontend 🚀

Frontend for the Notes Application built using React.js and Vite.

---

## Tech Stack

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white)

---

# Features

- Show all notes
- Create a new note
- View note details
- Edit existing notes
- Delete notes
- Loading and error handling

---

# Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# Environment Variables

Create a `.env` file inside the `client` folder and add:

```env
VITE_API_URL=http://localhost:5000/api/notes
```

---

# Folder Structure

```bash
client/
│
├── src/
│   │
│   ├── components/
│   │   ├── NoteCard.jsx
│   │   ├── NoteForm.jsx
│   │   └── Loader.jsx
│   │
│   ├── services/
│   │   └── noteService.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
```

---

# Decisions Made

- Used functional components and React hooks
- Used lifting state up for state management
- Used Fetch API for backend communication
- Used reusable components for clean structure
- Kept the UI simple and readable

---

# Notes

- Frontend connected with Express backend APIs
- State managed using `useState`
- Notes fetched using `useEffect`
- API requests handled inside `noteService.js`