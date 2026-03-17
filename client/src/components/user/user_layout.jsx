import { Outlet } from "react-router-dom";
import UserNavbar from "./user_navbar";
import UserFooter from "./user_footer";

export default function UserLayout() {
  return (
    <>
      <UserNavbar />

      <main>
        <Outlet />
      </main>

      <UserFooter />
    </>
  );
}