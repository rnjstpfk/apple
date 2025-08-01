import Header from "./components/Header";
import MobileHeader from "./components/MobileHeader";
import { Routes, Route } from "react-router-dom";
import Store from "./pages/Store";
import Home from "./pages/Home";
import Mac from "./pages/Mac";
import Ipad from "./pages/Ipad";
import Iphone from "./pages/Iphone";
import Support from "./pages/Support";

const App = () => {
  return (
    <>
      <Header />  {/* ✅ Navbar 대신 Header를 렌더링 */}
      <MobileHeader />  {/* ✅ 모바일에서만 보임 */}
      <div className="page-content">
        <Routes>
          <Route path="/" element={<Store />} />
          <Route path="/store" element={<Store />} />
          <Route path="/home" element={<Home />} />
          <Route path="/mac" element={<Mac />} />
          <Route path="/ipad" element={<Ipad />} />
          <Route path="/iphone" element={<Iphone />} />
          <Route path="/support" element={<Support />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
