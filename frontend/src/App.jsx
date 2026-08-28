import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Books from "./pages/Books";
import PrivateRoute from "./components/PrivateRoute";
import StaffRoute from "./components/StaffRoute";
import { Toaster } from "react-hot-toast";
import About from "./pages/About";
import ReadBook from "./components/ReadBook";
import StaffLayout from "./pages/StaffLayout";
import ManageBooks from "./pages/ManageBooks";
import BookPage from "./pages/BookPage";
import Categories from "./pages/Categories";
import AllUsers from "./pages/AllUsers";
import Notifications from "./pages/Notifications";
import StaffProfile from "./pages/StaffProfile";

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Student area */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          >
            <Route index element={<Home />} />
            <Route path="books" element={<Books />} />
            <Route path="about" element={<About />} />
            <Route path="read-book/:id" element={<ReadBook />} />
          </Route>

          {/* Staff console (teachers + admins) */}
          <Route
            path="/manage"
            element={
              <StaffRoute>
                <StaffLayout />
              </StaffRoute>
            }
          >
            <Route index element={<Navigate to="/manage/books" replace />} />
            <Route path="books" element={<ManageBooks />} />
            <Route path="books/add" element={<BookPage />} />
            <Route path="edit-book/:id" element={<BookPage />} />
            <Route path="categories" element={<Categories />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="users" element={<AllUsers />} />
            <Route path="profile" element={<StaffProfile />} />
          </Route>

          {/* Redirect to home*/}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;