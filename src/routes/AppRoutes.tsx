import { Routes, Route } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";

import Home from "../pages/Home";
import Exhibitions from "../pages/Exhibitions";
import Products from "../pages/Products";
import Artisans from "../pages/Artisans";
import StockMovements from "../pages/StockMovements";
import Sales from "../pages/Sales";
import GlobalInvoice from "../pages/GlobalInvoice";
import Contracts from "../pages/Contracts";
import DiscountHistory from "../pages/DiscountHistory";
import PaymentHistory from "../pages/PaymentHistory";
import Inventory from "../pages/Inventory";
import WarehouseStaff from "../pages/WarehouseStaff";
import Requisitions from "../pages/Requisitions";
import MonthlyProfit from "../pages/MonthlyProfit";
import MonthlyReport from "../pages/MonthlyReport";
import About from "../pages/About";
import Feedback from "../pages/Feedback";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Home has its own design, so it goes outside MainLayout. */}
      <Route path="/" element={<Home />} />

      <Route element={<MainLayout />}>
        <Route path="/products" element={<Products />} />
        <Route path="/artisans" element={<Artisans />} />
        <Route path="/stock-movements" element={<StockMovements />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/global-invoice" element={<GlobalInvoice />} />
        <Route path="/contracts" element={<Contracts />} />
        <Route path="/discount-history" element={<DiscountHistory />} />
        <Route path="/payment-history" element={<PaymentHistory />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/warehouse-staff" element={<WarehouseStaff />} />
        <Route path="/requisitions" element={<Requisitions />} />
        <Route path="/monthly-profit" element={<MonthlyProfit />} />
        <Route path="/monthly-report" element={<MonthlyReport />} />
        <Route path="/exhibitions" element={<Exhibitions />} />
        <Route path="/about" element={<About />} />
        <Route path="/feedback" element={<Feedback />} />
      </Route>
    </Routes>
  );
}
