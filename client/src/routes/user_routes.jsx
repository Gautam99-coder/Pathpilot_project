import { Routes, Route } from "react-router-dom";
import UserLayout from "../components/user/user_layout";
import UserHome from "../pages/user/user_home";
import UserEnroll from "../pages/user/user_enroll";

export default function UserRoutes() {
  return (
    <Routes>
      <Route path="/user" element={<UserLayout />}>
        <Route path="home" element={<UserHome />} />
        <Route path="enroll" element={<UserEnroll />} />
      </Route>
    </Routes>
  );
}