Conversation opened. 1 unread message.

Skip to content
Using RK University Mail with screen readers

1 of 2,729
Hands-on
Inbox

Nikunj Vadher <nikunj.vadher@rku.ac.in>
Attachments
2:39 PM (2 minutes ago)
to adanak016, aashif549, gborad317, rkumar846, vsharma210, RAJ, ryadav832, pkumar052, skumari805, vtiwari956, rkumar430, sbist987, mjjemba414, rsah942, nyadav862, rkurmi101, kpradhan321, rsah819, HEET, jbhanderi976, cbhuva932, dchanchiya565, jchauhan713, schotaliya273, kchovatiya336, adadhaniya129, bdav716, dgohil451, pgohil931, mgorasa914, kjethwa779, kkalariya174, dkanani984, nkanani627, skathiriya284, kkhimsuriya805, ymakwana259, amandhat276, anakum729, hnananiya813, npandya757, vparmar738, hrasiya212, travaliya519, drughani480, tsangani418, ksolanki700, nsolanki711, hteravadiya467, sthumbar512, dvaishnav527, spandit341, pravindrakumar566, pdhungana001, rmandal528, ssingh480, me, mchaudhary962, drudakiya003, mbhanderi437, vbhimani272, kdayatar544, vgol604, ykacha243, ykanzariya970, dkariya196, mkariyani376, gpandya713, vpandya108, MOHIN, rpurohit646, araythatha048, rshiyal632, ttrivedi684, rvyas396, rvyas087

PFA
 2 Attachments
  •  Scanned by Gmail
# React Router DOM – Complete Hands-On Guide (Fundamental to Project Level)

## Course Overview

This guide teaches **React Router DOM** from the ground up: setup, project structure, where and how to create components, basic routing, nested routes, and **private/protected routes**. Every step is hands-on with full code and clear instructions so you can build multi-page React apps and protect routes that require login.

---

## Table of Contents

1. [Learning Objectives](#learning-objectives)
2. [Prerequisites](#prerequisites)
3. [What is React Router?](#what-is-react-router)
4. [Setup and Installation](#setup-and-installation)
5. [Project Structure: Where to Create Components](#project-structure-where-to-create-components)
6. [How to Create Components and Where They Live](#how-to-create-components-and-where-they-live)
7. [Basic Routing: First Routes](#basic-routing-first-routes)
8. [Navigation: Link, NavLink, useNavigate](#navigation-link-navlink-usenavigate)
9. [Dynamic Routes and useParams](#dynamic-routes-and-useparams)
10. [Nested Routes and Outlet](#nested-routes-and-outlet)
11. [Private and Protected Routes](#private-and-protected-routes)
12. [Full Project Example](#full-project-example)
13. [Common Problems and Solutions](#common-problems-and-solutions)
14. [Lab Activities](#lab-activities)
15. [Assignment](#assignment)
16. [Solutions](#solutions)
17. [Additional Resources](#additional-resources)

---

## Learning Objectives

By the end of this guide, you will be able to:

- ✅ Install React Router and wrap your app with `BrowserRouter`
- ✅ Organize the project: know **where** to create page components vs reusable components
- ✅ Define routes with `Routes` and `Route` and render the correct component per URL
- ✅ Navigate with `Link`, `NavLink`, and `useNavigate`
- ✅ Use dynamic segments (`:id`) and read them with `useParams`
- ✅ Build **nested routes** with `Outlet` and nested `Route` definitions
- ✅ Implement **private/protected routes** that redirect unauthenticated users to login

---

## Prerequisites

Before starting, you should have:

- ✅ A React app (Create React App or Vite): `npx create-react-app my-app` or `npm create vite@latest my-app -- --template react`
- ✅ Basic React: components, JSX, `useState`
- ✅ Node.js and npm (or yarn) installed

---

## What is React Router?

**React Router** lets you build a **single-page application (SPA)** where the URL path determines which component is shown. The browser URL changes (e.g. `/`, `/about`, `/users/5`) but the page does not fully reload; React swaps the component tree. This is called **client-side routing**.

**Why use it?**

- Multiple “pages” (Home, About, Dashboard) with clear URLs
- Shareable and bookmarkable links
- Back/forward browser buttons work as expected
- Optional: protect some routes (e.g. Dashboard) so only logged-in users can see them

We use the package **react-router-dom** (for web apps).

---

## Setup and Installation

### Step 1: Install the package

In your project root (where `package.json` is), run:

```bash
npm install react-router-dom
```

**Instruction:** Open a terminal in your project folder and run the command above. Wait until it finishes without errors.

### Step 2: Wrap the app with BrowserRouter

The router must wrap the part of the app that uses routes. The standard place is **at the top of your component tree**, in `main.jsx` (Vite) or `index.js` (CRA).

**File to edit:** `src/main.jsx` (Vite) or `src/index.js` (CRA).

**Before (example for Vite):**

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

**After (add BrowserRouter):**

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
```

**Instruction:**

1. Open `src/main.jsx` (or `src/index.js`).
2. Add: `import { BrowserRouter } from 'react-router-dom';`
3. Wrap `<App />` with `<BrowserRouter>...</BrowserRouter>` exactly as above.
4. Save the file.

**Takeaway:** Every component inside `BrowserRouter` can use routing (e.g. `Link`, `useNavigate`, `Route`). Do **not** put `BrowserRouter` inside `App` if you define routes in `App`; put it in `main.jsx`/`index.js` so the whole app is inside the router.

---

## Project Structure: Where to Create Components

You must know **where** to put files so the app stays clear and scalable.

### Recommended folder structure

Use this structure for a small-to-medium app:

```
src/
├── main.jsx              ← Entry; wrap with BrowserRouter here
├── App.jsx               ← Define <Routes> and top-level <Route> here (or in a separate router file)
├── index.css
├── components/           ← Reusable UI pieces (buttons, cards, layout, header, footer)
│   ├── Layout.jsx
│   ├── Header.jsx
│   └── ...
├── pages/                ← One component per “page” (screen) that has a URL
│   ├── Home.jsx          ← Route: /
│   ├── About.jsx         ← Route: /about
│   ├── UserList.jsx      ← Route: /users
│   ├── UserDetail.jsx    ← Route: /users/:id
│   ├── Dashboard.jsx     ← Route: /dashboard (e.g. protected)
│   └── Login.jsx         ← Route: /login
└── context/ or hooks/   ← Optional: auth context for protected routes
    └── AuthContext.jsx
```

### Rules to follow

| What | Where | Example |
|------|--------|---------|
| **Page components** (one per URL) | `src/pages/` | `Home.jsx`, `About.jsx`, `Dashboard.jsx` |
| **Reusable UI components** | `src/components/` | `Layout.jsx`, `Header.jsx`, `Button.jsx` |
| **Route definitions** | Usually `App.jsx` (or `src/App.jsx`) | `<Routes>` and `<Route>` |
| **Auth / global state for protection** | `src/context/` or `src/hooks/` | `AuthContext.jsx` |

**Instruction:**

1. In `src/`, create two folders if they do not exist: **`pages`** and **`components`**.
2. Keep `App.jsx` in `src/`. We will define routes there in the next sections.

---

## How to Create Components and Where They Live

### Creating a page component

A **page** is a component that is rendered for a specific URL. Create one file per page in `src/pages/`.

**Example: Home page**

**File to create:** `src/pages/Home.jsx`

**Steps:**

1. Right-click the `src/pages` folder in your editor and choose “New File” (or create the file manually).
2. Name the file exactly: `Home.jsx`.
3. Paste the code below.

```jsx
// src/pages/Home.jsx

function Home() {
  return (
    <div>
      <h1>Home</h1>
      <p>Welcome to the home page.</p>
    </div>
  );
}

export default Home;
```

**Instruction:** Create the file `src/pages/Home.jsx` with the code above. Save.

**Example: About page**

**File to create:** `src/pages/About.jsx`

```jsx
// src/pages/About.jsx

function About() {
  return (
    <div>
      <h1>About</h1>
      <p>This is the about page.</p>
    </div>
  );
}

export default About;
```

**Instruction:** Create the file `src/pages/About.jsx` with the code above. Save.

### Creating a reusable component (e.g. layout)

Reusable pieces that are **not** tied to a single URL go in `src/components/`.

**Example: Layout with a simple header**

**File to create:** `src/components/Layout.jsx`

```jsx
// src/components/Layout.jsx
import { Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div>
      <header style={{ padding: 16, background: '#eee' }}>
        <h2>My App</h2>
      </header>
      <main style={{ padding: 16 }}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
```

**What this does:** `Layout` wraps child routes. The **`<Outlet />`** is where the child route’s component will be rendered. We use it for nested routes; you can also use `Layout` as a wrapper in a parent `Route` (see below).

**Instruction:** Create the file `src/components/Layout.jsx`. We will use `Outlet` when we set up nested routes.

### Summary: where to create what

| Goal | Folder | File name example |
|------|--------|--------------------|
| A screen that has its own URL | `src/pages/` | `Home.jsx`, `About.jsx`, `Dashboard.jsx` |
| A reusable piece (header, card, layout) | `src/components/` | `Layout.jsx`, `Header.jsx` |
| Top-level route list | `src/` | `App.jsx` |

---

## Basic Routing: First Routes

Routing means: “When the URL is X, render component Y.”

### Define routes in App.jsx

**File to edit:** `src/App.jsx`

**Steps:**

1. Import `Routes` and `Route` from `react-router-dom`.
2. Import the page components you created (`Home`, `About`).
3. Replace the default `App` content with a `<Routes>` block and one `<Route>` per path.

**Full example:**

```jsx
// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;
```

**Meaning:**

- `path="/"` → when the URL is exactly `/`, render `<Home />`.
- `path="/about"` → when the URL is `/about`, render `<About />`.

**Instruction:**

1. Open `src/App.jsx`.
2. Add the imports: `Routes`, `Route`, `Home`, `About`.
3. Replace the return with the `<Routes>...</Routes>` block above.
4. Save and run the app (`npm run dev` or `npm start`).
5. In the browser, open `http://localhost:5173/` — you should see the Home page. Change the URL to `http://localhost:5173/about` — you should see the About page.

**Takeaway:** Always use **`<Routes>`** (plural) as the parent and **`<Route>`** (singular) for each path. The `element` prop is the component to render for that path.

---

## Navigation: Link, NavLink, useNavigate

Users need a way to change the URL without a full page reload. Use **Link** or **NavLink** for links, and **useNavigate** for programmatic navigation (e.g. after login).

### Using Link

**Link** renders an `<a>` that changes the URL in the router without reloading the page.

**Example: add a simple nav in Layout**

**File to edit:** `src/components/Layout.jsx`

```jsx
// src/components/Layout.jsx
import { Outlet, Link } from 'react-router-dom';

function Layout() {
  return (
    <div>
      <header style={{ padding: 16, background: '#eee' }}>
        <h2>My App</h2>
        <nav style={{ marginTop: 8 }}>
          <Link to="/" style={{ marginRight: 16 }}>Home</Link>
          <Link to="/about" style={{ marginRight: 16 }}>About</Link>
        </nav>
      </header>
      <main style={{ padding: 16 }}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
```

**Instruction:** In `Layout.jsx`, add `Link` to the imports from `react-router-dom`, and add the `<nav>` with two `<Link to="...">` as above. Do **not** use `<a href="/">` for in-app navigation — use `<Link to="/">` so React Router handles it.

### Using NavLink (for “active” style)

**NavLink** is like `Link` but you can style the link that matches the current URL (e.g. bold or different color).

**Example:**

```jsx
import { NavLink } from 'react-router-dom';

<NavLink
  to="/"
  style={({ isActive }) => ({ marginRight: 16, fontWeight: isActive ? 'bold' : 'normal' })}
>
  Home
</NavLink>
<NavLink to="/about" style={({ isActive }) => ({ marginRight: 16, fontWeight: isActive ? 'bold' : 'normal' })}>
  About
</NavLink>
```

**Instruction:** Optionally replace `Link` with `NavLink` in `Layout.jsx` and use `isActive` in the style function to make the current page’s link bold.

### Using useNavigate (programmatic navigation)

When you want to go to a path from code (e.g. after form submit or login), use **useNavigate**.

**Example: button that redirects to /about**

```jsx
import { useNavigate } from 'react-router-dom';

function SomeComponent() {
  const navigate = useNavigate();

  const goToAbout = () => {
    navigate('/about');
  };

  return <button onClick={goToAbout}>Go to About</button>;
}
```

**Important:** `navigate('/path')` pushes a new entry. Use `navigate('/path', { replace: true })` to replace the current history entry (e.g. after login so Back doesn’t return to the login page).

**Instruction:** In any component, import `useNavigate`, call `const navigate = useNavigate()`, and call `navigate('/about')` or `navigate('/login', { replace: true })` when needed.

---

## Dynamic Routes and useParams

Sometimes the URL contains a variable part, e.g. **user id** or **post id**: `/users/5`, `/posts/42`.

### Define a route with a parameter

Use a colon (`:id`) in the path. Only one `Route` should match a given path; order matters (more specific first).

**Example in App.jsx:**

```jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/users" element={<UserList />} />
  <Route path="/users/:id" element={<UserDetail />} />
</Routes>
```

Here, `/users` shows `UserList`, and `/users/123` shows `UserDetail` with `id` = `"123"`.

### Read the parameter in the component: useParams

**File to create:** `src/pages/UserDetail.jsx`

```jsx
// src/pages/UserDetail.jsx
import { useParams } from 'react-router-dom';

function UserDetail() {
  const { id } = useParams();

  return (
    <div>
      <h1>User Detail</h1>
      <p>User ID from URL: <strong>{id}</strong></p>
    </div>
  );
}

export default UserDetail;
```

**Instruction:**

1. Create `src/pages/UserDetail.jsx` with the code above.
2. In `App.jsx`, add the route: `<Route path="/users/:id" element={<UserDetail />} />`.
3. Create a simple `UserList.jsx` in `src/pages/` that links to `/users/1`, `/users/2`, etc., and add `<Route path="/users" element={<UserList />} />`.
4. Run the app, go to `/users/5`, and confirm the page shows “User ID from URL: 5”.

**Takeaway:** The name after the colon in `path="/users/:id"` is the key you get from `useParams()` — here `id`. It is always a string.

---

## Nested Routes and Outlet

**Nested routes** mean a route has “child” routes, and the parent layout stays visible while the child content is shown in a specific place. That place is **`<Outlet />`**.

### Example structure

- `/dashboard` → show Dashboard layout; inside it, an `<Outlet />`.
- `/dashboard/profile` → same layout; in `<Outlet />` show Profile content.
- `/dashboard/settings` → same layout; in `<Outlet />` show Settings content.

### Step 1: Create a layout component that renders Outlet

**File to create:** `src/pages/Dashboard.jsx` (this will act as the layout for `/dashboard` and its children).

```jsx
// src/pages/Dashboard.jsx
import { Outlet, NavLink } from 'react-router-dom';

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <nav style={{ marginBottom: 16 }}>
        <NavLink to="/dashboard" end style={({ isActive }) => ({ marginRight: 16, fontWeight: isActive ? 'bold' : 'normal' })}>
          Overview
        </NavLink>
        <NavLink to="/dashboard/profile" style={({ isActive }) => ({ marginRight: 16, fontWeight: isActive ? 'bold' : 'normal' })}>
          Profile
        </NavLink>
        <NavLink to="/dashboard/settings" style={({ isActive }) => ({ marginRight: 16, fontWeight: isActive ? 'bold' : 'normal' })}>
          Settings
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
}

export default Dashboard;
```

**Note:** `end` on the “Overview” `NavLink` makes it match only `/dashboard` exactly, not `/dashboard/profile`.

### Step 2: Create the child page components

**File to create:** `src/pages/DashboardOverview.jsx`

```jsx
// src/pages/DashboardOverview.jsx
function DashboardOverview() {
  return <p>Dashboard overview content.</p>;
}
export default DashboardOverview;
```

**File to create:** `src/pages/DashboardProfile.jsx`

```jsx
// src/pages/DashboardProfile.jsx
function DashboardProfile() {
  return <p>Profile settings go here.</p>;
}
export default DashboardProfile;
```

**File to create:** `src/pages/DashboardSettings.jsx`

```jsx
// src/pages/DashboardSettings.jsx
function DashboardSettings() {
  return <p>App settings go here.</p>;
}
export default DashboardSettings;
```

### Step 3: Define nested routes in App.jsx

Child routes are defined **inside** the parent `Route` as nested `<Route>` elements. The parent route uses an `element` that includes `<Outlet />` (here, `<Dashboard />`). The default child can be an `index` route.

**File to edit:** `src/App.jsx`

```jsx
// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import DashboardOverview from './pages/DashboardOverview';
import DashboardProfile from './pages/DashboardProfile';
import DashboardSettings from './pages/DashboardSettings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<DashboardOverview />} />
        <Route path="profile" element={<DashboardProfile />} />
        <Route path="settings" element={<DashboardSettings />} />
      </Route>
    </Routes>
  );
}

export default App;
```

**Meaning:**

- `path="/dashboard"` with `element={<Dashboard />}`: for any URL starting with `/dashboard`, render `Dashboard`. Inside `Dashboard`, `<Outlet />` will render the matched child.
- `<Route index element={<DashboardOverview />} />`: when the URL is exactly `/dashboard`, render `DashboardOverview` in the `<Outlet />`.
- `path="profile"` (no leading slash): full path is `/dashboard/profile`. Same for `path="settings"` → `/dashboard/settings`.

**Instruction:**

1. Create the four files: `Dashboard.jsx`, `DashboardOverview.jsx`, `DashboardProfile.jsx`, `DashboardSettings.jsx` in `src/pages/`.
2. Update `App.jsx` with the nested `Route` structure above.
3. Run the app. Open `/dashboard` — you should see “Dashboard” and “Dashboard overview content.” Click “Profile” — URL becomes `/dashboard/profile` and the outlet shows “Profile settings go here.” Same for Settings.

**Takeaway:** Nested routes = parent `Route` with `element` that contains `<Outlet />`, and children as nested `<Route>` elements. Child `path` is relative (e.g. `profile`) so the full path is parent + child. Use `index` for the default child at the parent’s path.

---

## Private and Protected Routes

Some routes should only be visible to **logged-in** users. If the user is not logged in, we **redirect** them to a login page. This is a **protected (private) route**.

### What we need

1. A way to know “is the user logged in?” (e.g. React Context or state).
2. A **wrapper component** that:
   - If logged in → render the requested page (children).
   - If not logged in → render `<Navigate to="/login" />` (or redirect via `useNavigate`).

We use **React Router’s `Navigate`** component for redirecting.

### Step 1: Simple auth context (optional but recommended)

So that “is logged in” and “login/logout” can be used from any component, we use a small context.

**File to create:** `src/context/AuthContext.jsx`

```jsx
// src/context/AuthContext.jsx
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = not logged in, or { name: 'John' } etc.

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
```

**Instruction:** Create the folder `src/context/` and the file `AuthContext.jsx` with the code above.

### Step 2: Wrap the app with AuthProvider

**File to edit:** `src/main.jsx` (or `index.js`)

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
```

**Instruction:** Import `AuthProvider` and wrap `<App />` with `<AuthProvider>`. Order: `BrowserRouter` → `AuthProvider` → `App`.

### Step 3: Create the ProtectedRoute component

This component checks auth. If not logged in, it redirects to `/login`; otherwise it renders the child (the actual page).

**File to create:** `src/components/ProtectedRoute.jsx`

```jsx
// src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
```

**Instruction:** Create `src/components/ProtectedRoute.jsx` with the code above. It uses `useAuth()` to read `user`; if `user` is null, it renders `<Navigate to="/login" replace />` so the user is sent to login and the current URL is replaced in history.

### Step 4: Create a Login page

**File to create:** `src/pages/Login.jsx`

```jsx
// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [username, setUsername] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      login({ name: username });
      navigate('/dashboard', { replace: true });
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
```

**Instruction:** Create `src/pages/Login.jsx`. On submit, it calls `login({ name: username })` and then `navigate('/dashboard', { replace: true })`.

### Step 5: Protect the dashboard route

We want `/dashboard` (and its nested routes) to be protected. Wrap the dashboard route’s element in `<ProtectedRoute>`.

**File to edit:** `src/App.jsx`

```jsx
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DashboardOverview from './pages/DashboardOverview';
import DashboardProfile from './pages/DashboardProfile';
import DashboardSettings from './pages/DashboardSettings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
        <Route index element={<DashboardOverview />} />
        <Route path="profile" element={<DashboardProfile />} />
        <Route path="settings" element={<DashboardSettings />} />
      </Route>
    </Routes>
  );
}

export default App;
```

**Instruction:** Import `ProtectedRoute` and `Login`. Add the `/login` route. Wrap `<Dashboard />` with `<ProtectedRoute>...</ProtectedRoute>` so that when the user is not logged in, they are redirected to `/login` instead of seeing the dashboard.

**How to test:**

1. Run the app. Go to `http://localhost:5173/dashboard` — you should be redirected to `/login`.
2. Enter a username and click Login — you should land on `/dashboard` and see the dashboard content.
3. Log out (you can add a “Logout” button that calls `logout()` from `useAuth()` and then `navigate('/')`). After logout, visiting `/dashboard` again should redirect to `/login`.

**Takeaway:** Private/protected route = wrap the route’s `element` in a component that checks auth and returns `<Navigate to="/login" />` when not logged in; otherwise return `children`. Use context to provide `user` and `login`/`logout` across the app.

---

## Full Project Example

Here is a minimal but complete `App.jsx` that ties together: basic routes, a layout with links, nested dashboard, and protected dashboard with login.

**Assumed files:**

- `src/pages/Home.jsx`, `About.jsx`, `Login.jsx`, `Dashboard.jsx`, `DashboardOverview.jsx`, `DashboardProfile.jsx`, `DashboardSettings.jsx`
- `src/components/Layout.jsx` (with `Outlet` and `Link`/`NavLink`), `ProtectedRoute.jsx`
- `src/context/AuthContext.jsx`
- `main.jsx`: `BrowserRouter` + `AuthProvider` wrapping `App`

**App.jsx:**

```jsx
// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DashboardOverview from './pages/DashboardOverview';
import DashboardProfile from './pages/DashboardProfile';
import DashboardSettings from './pages/DashboardSettings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="login" element={<Login />} />
        <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
          <Route index element={<DashboardOverview />} />
          <Route path="profile" element={<DashboardProfile />} />
          <Route path="settings" element={<DashboardSettings />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
```

Here, `Layout` wraps all top-level pages and renders `<Outlet />` so the child route (Home, About, Login, or the protected Dashboard subtree) appears in the layout. Dashboard itself is protected and has its own nested routes.

---

## Common Problems and Solutions

### 1. “Nothing renders” or blank page

- **Check:** Is `BrowserRouter` wrapping the app in `main.jsx`/`index.js`?
- **Check:** Do you have `<Routes>` and `<Route>` with correct `path` and `element`?
- **Check:** Are imports correct? (e.g. `import Home from './pages/Home'` and `Home.jsx` exists.)

### 2. Clicking a Link does nothing or full page reloads

- **Cause:** Using `<a href="/about">` instead of `<Link to="/about">`.
- **Fix:** Use `Link` or `NavLink` from `react-router-dom` for in-app navigation.

### 3. useParams() returns undefined

- **Cause:** The component is not rendered by a route that has `:id` (or the param name doesn’t match).
- **Fix:** Ensure the route is defined, e.g. `<Route path="/users/:id" element={<UserDetail />} />`, and that you read `const { id } = useParams();` (name matches the segment name after the colon).

### 4. Nested route content not showing (Outlet empty)

- **Cause:** Parent route’s component doesn’t render `<Outlet />`, or child routes are not defined as nested `<Route>` inside the parent.
- **Fix:** In the parent component (e.g. `Dashboard`), add `<Outlet />`. In `App.jsx`, define children inside the parent: `<Route path="dashboard" element={<Dashboard />}><Route index ... /><Route path="profile" ... /></Route>`.

### 5. Protected route doesn’t redirect to login

- **Cause:** The route is not wrapped in `ProtectedRoute`, or `AuthProvider` is not above the app, or `useAuth()` is used outside `AuthProvider`.
- **Fix:** Wrap the protected `element` in `<ProtectedRoute>...</ProtectedRoute>`. Ensure `AuthProvider` wraps `App` in `main.jsx`. Use `useAuth()` only inside components that are under `AuthProvider`.

---

## Lab Activities

### Lab 1: Basic routes and links

**Objective:** Create a small app with three pages: Home, Contact, FAQ. Use `Link` in a header to switch between them.

**Requirements:**

- Create `src/pages/Home.jsx`, `Contact.jsx`, `FAQ.jsx`.
- In `App.jsx`, define routes for `/`, `/contact`, `/faq`.
- Add a simple nav (in `App.jsx` or a `Layout` component) with `Link` to each path.
- Run and verify each URL shows the correct page.

---

### Lab 2: Dynamic route and useParams

**Objective:** Add a route `/product/:id`. Create `ProductDetail.jsx` that shows the product id from the URL. Add a list page that links to `/product/1`, `/product/2`, `/product/3`.

**Requirements:**

- `Route path="/product/:id" element={<ProductDetail />}`.
- In `ProductDetail`, use `useParams()` and display the `id`.
- A simple `ProductList` with three links to `/product/1`, `/product/2`, `/product/3`.

---

### Lab 3: Nested routes

**Objective:** Under `/account`, show a layout with tabs “Info” and “Orders”. `/account` shows Info; `/account/orders` shows Orders.

**Requirements:**

- `Account.jsx` with nav and `<Outlet />`.
- `AccountInfo.jsx` and `AccountOrders.jsx`.
- Nested routes: `<Route path="account" element={<Account />}><Route index element={<AccountInfo />} /><Route path="orders" element={<AccountOrders />} /></Route>`.

---

### Lab 4: Protected route

**Objective:** Protect `/account` so that if the user is not logged in, they are redirected to `/login`. Use a simple context with `user` and `login`/`logout`, and a `ProtectedRoute` that renders `<Navigate to="/login" />` when `!user`.

**Requirements:**

- `AuthContext` with `user`, `login`, `logout`.
- `ProtectedRoute` using `useAuth()` and `<Navigate to="/login" />`.
- Login page that sets user and navigates to `/account` with `replace: true`.
- Wrap the account route with `ProtectedRoute`.

---

## Assignment

Build a small “App” that includes:

1. **Layout:** A layout component (with header and `<Outlet />`) used for all main pages.
2. **Public routes:** Home (`/`), About (`/about`), Login (`/login`).
3. **Dynamic route:** `/users/:id` — a page that displays “User ID: …” using `useParams()`.
4. **Nested routes under `/dashboard`:** Layout “Dashboard” with `<Outlet />` and links to `/dashboard`, `/dashboard/profile`, `/dashboard/settings`. Default `/dashboard` shows an overview; profile and settings show simple placeholder content.
5. **Protected routes:** `/dashboard` and its nested routes wrapped in `ProtectedRoute`. If not logged in, redirect to `/login`.
6. **Auth:** Context with `user`, `login`, `logout`. Login page: input + button; on submit call `login({ name: value })` and `navigate('/dashboard', { replace: true })`. Optional: add “Logout” in the dashboard that calls `logout()` and navigates to `/`.

Provide the list of files you created and the exact route structure (which path renders which component).

---

## Solutions

### ProtectedRoute and Auth (recap)

**`src/components/ProtectedRoute.jsx`:**

```jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
export default ProtectedRoute;
```

**`src/context/AuthContext.jsx`:** (as in [Private and Protected Routes](#private-and-protected-routes) section.)

**`src/pages/Login.jsx`:** (as in same section — form, `login()`, `navigate('/dashboard', { replace: true })`.)

### App.jsx with layout, nested dashboard, and protection

**`src/App.jsx`:**

```jsx
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import UserDetail from './pages/UserDetail';
import Dashboard from './pages/Dashboard';
import DashboardOverview from './pages/DashboardOverview';
import DashboardProfile from './pages/DashboardProfile';
import DashboardSettings from './pages/DashboardSettings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="login" element={<Login />} />
        <Route path="users/:id" element={<UserDetail />} />
        <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
          <Route index element={<DashboardOverview />} />
          <Route path="profile" element={<DashboardProfile />} />
          <Route path="settings" element={<DashboardSettings />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
```

**Layout** must render `<Outlet />` so child routes appear. **Dashboard** also renders `<Outlet />` for its nested routes. **main.jsx** must wrap the app with `BrowserRouter` and `AuthProvider`.

---

## Additional Resources

- [React Router v6 – Official docs](https://reactrouter.com/en/main)
- [React Router – Tutorial](https://reactrouter.com/en/main/start/tutorial)
- [Navigate component](https://reactrouter.com/en/main/components/navigate)
- [Outlet](https://reactrouter.com/en/main/components/outlet)
- [useParams, useNavigate](https://reactrouter.com/en/main/hooks/use-params)

---

## Conclusion

You now know how to:

- **Set up** React Router and **where** to create components (`pages/` vs `components/`).
- **Define** basic and dynamic routes and **nested** routes with **Outlet**.
- **Navigate** with **Link**, **NavLink**, and **useNavigate**.
- **Protect** routes with a **ProtectedRoute** wrapper and **AuthContext**, redirecting to login when the user is not authenticated.

Use this guide step-by-step: create the folders and files as instructed, then extend with your own pages and protection logic.

**Happy coding!**
React_Router_DOM_Complete_Guide.md