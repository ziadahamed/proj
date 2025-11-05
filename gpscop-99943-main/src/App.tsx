
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import WhoWeAre from "./pages/WhoWeAre";
import Contact from "./pages/Contact";
import B2CPage from "./pages/B2CPage";
import ShopNow from "./pages/ShopNow";
import ATMTracking from "./pages/solutions/ATMTracking";
import FuelMonitoring from "./pages/solutions/FuelMonitoring";
import FleetManagement from "./pages/solutions/FleetManagement";
import StudentTracking from "./pages/solutions/StudentTracking";
import WorkforceTracking from "./pages/solutions/WorkforceTracking";
import VehicleTracking from "./pages/solutions/VehicleTracking";
import NotFound from "./pages/NotFound";
import ImageTest from "./pages/ImageTest";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/who-we-are" element={<WhoWeAre />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/b2c" element={<B2CPage />} />
        <Route path="/shop-now" element={<ShopNow />} />
        <Route path="/solutions/atm-tracking" element={<ATMTracking />} />
        <Route path="/solutions/fuel-monitoring" element={<FuelMonitoring />} />
        <Route path="/solutions/fleet-management" element={<FleetManagement />} />
        <Route path="/solutions/student-tracking" element={<StudentTracking />} />
        <Route path="/solutions/workforce-tracking" element={<WorkforceTracking />} />
        <Route path="/solutions/vehicle-tracking" element={<VehicleTracking />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
