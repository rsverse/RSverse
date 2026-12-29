import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen w-full flex flex-col overflow-x-clip">
    <Header />
    <main className="flex-1 w-full">{children}</main>
    <Footer />
  </div>
);

export default Layout;
