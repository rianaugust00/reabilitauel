import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Exercicios from "./pages/Exercicios";
import ATQ from "./pages/ATQ";
import Amputacao from "./pages/Amputacao";
import FixadoresExternos from "./pages/FixadoresExternos";
import Condutas from "./pages/Condutas";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/exercicios" element={<Exercicios />} />
            <Route path="/atq" element={<ATQ />} />
            <Route path="/amputacao" element={<Amputacao />} />
            <Route path="/fixadores-externos" element={<FixadoresExternos />} />
            <Route path="/condutas" element={<Condutas />} />
            <Route path="/contato" element={<Contato />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
