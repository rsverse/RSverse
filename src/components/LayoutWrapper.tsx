import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const LayoutWrapper = () => (
  <div className="min-h-screen w-full flex flex-col overflow-x-clip">
    <Header />
    <main className="flex-1 w-full">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default LayoutWrapper;
