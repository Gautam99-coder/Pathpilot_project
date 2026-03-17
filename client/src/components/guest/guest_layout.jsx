import GuestNavbar from "./guest_navbar";
import GuestFooter from "./guest_footer";
import { Outlet } from "react-router-dom";

export default function GuestLayout() {
  return (
    <>
      <GuestNavbar />

      <main>
        <Outlet />
      </main>

      <GuestFooter />
    </>
  );
}