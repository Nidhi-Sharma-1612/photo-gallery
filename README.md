# 📸 Photo Gallery Web App

A responsive **Photo Gallery Web Application** built using **React + Vite + Tailwind CSS**.
The app fetches photos from a public API, displays them in a responsive grid, allows users to search by author name, and mark photos as favourites.

This project was created as part of the **Celebrare Frontend Intern Pre-Screening Assignment**.

---

## 🚀 Features

### 1. Fetch Photos from API

- Fetches **30 photos** from the Picsum API:

  ```
  https://picsum.photos/v2/list?limit=30
  ```

- Displays a **loading state** while fetching.

- Displays an **error message** if the API request fails.

---

### 2. Responsive Photo Grid

Photos are displayed in a responsive grid:

| Device  | Columns |
| ------- | ------- |
| Mobile  | 1       |
| Tablet  | 2       |
| Desktop | 4       |

Each photo card displays:

- Photo
- Author name
- Favourite toggle button

---

### 3. Real-Time Search Filter

- Users can **search photos by author name**.
- Filtering happens **instantly on the client side**.
- No additional API requests are made during search.

---

### 4. Favourites System

Users can mark photos as favourites using the heart icon.

Features:

- Favourite state managed using **useReducer**
- Favourites stored in **localStorage**
- Favourite photos **persist after page refresh**

---

### 5. Custom Hook

Data fetching logic is separated into a reusable custom hook:

```
useFetchPhotos
```

The hook returns:

```
photos
loading
error
```

This keeps UI and data logic separated.

---

### 6. Performance Optimization

Two React performance hooks are used:

**useCallback**

- Memoizes the search handler function
- Prevents unnecessary function re-creation

**useMemo**

- Memoizes the filtered photo list
- Prevents unnecessary recalculation during renders

---

## 🛠 Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript (ES6+)

---

## 📁 Project Structure

```
src
 ├── components
 │    ├── Gallery.jsx
 │    └── PhotoCard.jsx
 │
 ├── hooks
 │    └── useFetchPhotos.js
 │
 ├── reducers
 │    └── favouritesReducer.js
 │
 ├── App.jsx
 ├── main.jsx
 └── index.css
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone <your-repository-url>
```

### 2. Navigate to project folder

```
cd photo-gallery
```

### 3. Install dependencies

```
npm install
```

### 4. Run the development server

```
npm run dev
```

Open:

```
http://localhost:5173
```
