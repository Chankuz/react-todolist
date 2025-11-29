import React from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { Slide } from "react-toastify";
import { ToastContainer } from "react-toastify";
const MainLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar></NavBar>
      <main className="flex-1">
        <div className="px-4 md:px-6 pt-12 pb-24 w-full xl:w-[45%] space-y-6">
          <Outlet></Outlet>
        </div>
      </main>
      <Footer></Footer>
      <ToastContainer transition={Slide}></ToastContainer>
    </div>
  );
};

export default MainLayout;
