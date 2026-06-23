import './App.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Shop from './Pages/Shop';
import Product from './Pages/Product';
import CartDetails from './Components/CartDetails/CartDetails';
import LoginSignup from './Pages/LoginSignup';
import AddProduct from "./Pages/AddProduct";
import { CartProvider } from "./Context/CartContext";
import SyncMasterPublishToPanel from './Components/SyncMasterPublishToPanel/SyncMasterPublishToPanel';

function AppRoutes() {
  const location = useLocation();
  const isPublishPanel = location.pathname === "/publish-to-server";

  return (
    <>
      {!isPublishPanel && <Navbar />}
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/product" element={<Product />}>
          <Route path=":productId" element={<Product />} />
        </Route>
        <Route path="/cart" element={<CartDetails />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/login" element={<LoginSignup />} />
        <Route path="/publish-to-server" element={<SyncMasterPublishToPanel />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <div>
      <CartProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </CartProvider>
    </div>
  );
}

export default App;
