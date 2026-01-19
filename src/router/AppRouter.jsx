import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import FeatureDetails from "../pages/FeatureDetails";
import Checkout from "../pages/Checkout";
import PaymentSuccess from "../pages/PaymentSuccess";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/feature/:id" element={<FeatureDetails />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
