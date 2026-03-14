import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartSidebar from "../components/CartSidebar";

function MainLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50">
      
      <Navbar />
      <CartSidebar />

      <main className="pt-20">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;