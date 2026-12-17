import { useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useLanguage } from "./context/LanguageContext";
import { AuthProvider } from "./hooks/use-auth";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import { NoelBanner, useNoelActive } from "@/components/site/Noel";
import Home from "@/pages/Home";
import History from "@/pages/History";
import Schedule from "@/pages/Schedule";
import Sacraments from "@/pages/Sacraments";
import Gallery from "@/pages/Gallery";
import Contact from "@/pages/Contact";
import Calendar from "@/pages/Calendar";
import EventDetails from "@/pages/EventDetails";
import News from "@/pages/News";
import { LegalNotice, Privacy } from "@/pages/Legal";
import AdminLogin from "@/pages/AdminLogin";
import AdminEvents from "@/pages/AdminEvents";
import NotFound from "@/pages/not-found";

function PublicRouter() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/histoire" component={History} />
      <Route path="/history" component={History} />
      <Route path="/horaires" component={Schedule} />
      <Route path="/sacrements" component={Sacraments} />
      <Route path="/galerie" component={Gallery} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/contact" component={Contact} />
      <Route path="/calendar" component={Calendar} />
      <Route path="/calendrier" component={Calendar} />
      <Route path="/actualites" component={News} />
      <Route path="/news" component={News} />
      <Route path="/events/:id" component={EventDetails} />
      <Route path="/mentions-legales" component={LegalNotice} />
      <Route path="/confidentialite" component={Privacy} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppLayout() {
  const [location] = useLocation();
  const isAdminRoute = location.startsWith("/admin");
  const noel = useNoelActive();

  useEffect(() => {
    document.body.classList.toggle("ndt-body", !isAdminRoute);
    return () => document.body.classList.remove("ndt-body");
  }, [isAdminRoute]);

  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [location]);

  if (isAdminRoute) {
    return (
      <Switch>
        <Route path="/admin-login" component={AdminLogin} />
        <ProtectedRoute path="/admin" component={AdminEvents} adminOnly={true} />
        <Route component={NotFound} />
      </Switch>
    );
  }

  return (
    <div className={noel ? "ndt noel-on" : "ndt"}>
      <NoelBanner />
      <SiteNav />
      <main>
        <PublicRouter />
      </main>
      <SiteFooter />
    </div>
  );
}

function App() {
  const { language } = useLanguage();
  const { i18n } = useTranslation();

  useEffect(() => {
    i18n.changeLanguage(language);
    document.documentElement.lang = language;
  }, [language, i18n]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <AppLayout />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
