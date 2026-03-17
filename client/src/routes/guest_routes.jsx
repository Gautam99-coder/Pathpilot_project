import { Routes, Route } from "react-router-dom";
import GuestLayout from "../components/guest/guest_layout";
import GuestHome from "../pages/guest/guest_home";
import GuestFeatures from "../pages/guest/guest_features";
import GuestAbout from "../pages/guest/guest_about";
import GuestResources from "../pages/guest/guest_resources";
import AuthLogin from "../pages/auth/auth_login";
import AuthRegister from "../pages/auth/auth_register";
import GuestCourseDetails from "../pages/guest/guest_course_details";
import GuestCareerPath from "../pages/guest/guest_career_path";

export default function GuestRoutes() {
  return (
    <Routes>

      <Route element={<GuestLayout />}>

        <Route path="/" element={<GuestHome />} />
        <Route path="/features" element={<GuestFeatures />} />
        <Route path="/about" element={<GuestAbout />} />
        <Route path="/resources" element={<GuestResources />} />

      </Route>
      <Route path="/login" element={<AuthLogin />} />
      <Route path="/register" element={<AuthRegister />} />
      <Route path="/course-details" element={<GuestCourseDetails/>} />
      <Route path="/career-paths" element={<GuestCareerPath />} />

    </Routes>
  );
}