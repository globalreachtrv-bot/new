
import { createBrowserRouter, RouteObject } from "react-router-dom";
import Index from "@/pages/Index";
import Package from "@/pages/Package";
import Visas from "@/pages/Visas";
import Cars from "@/pages/Cars";
import CairoHotels from "@/pages/CairoHotels";
import NotFound from "@/pages/NotFound";
import ContactUs from "@/pages/ContactUs";
import ParisOffer from "@/pages/ParisOffer";
import LondonTour from "@/pages/LondonTour";
import MoscowOffers from "@/pages/MoscowOffers";
import AboutUs from "@/pages/AboutUs";
import MauritiusMagic from "@/pages/MauritiusMagic";
import ThailandPackages from "@/pages/ThailandPackages";
import MalaysiaPackages from "@/pages/MalaysiaPackages";
import EnglandScotlandPackages from "@/pages/EnglandScotlandPackages";
import GeorgiaPackages from "@/pages/GeorgiaPackages";
import CaucasusPackages from "@/pages/CaucasusPackages";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Index />
  },
  {
    path: "/package",
    element: <Package />
  },
  {
    path: "/visas",
    element: <Visas />
  },
  {
    path: "/cars",
    element: <Cars />
  },
  {
    path: "/contact-us",
    element: <ContactUs />
  },
  {
    path: "/cairo-hotels",
    element: <CairoHotels />
  },
  {
    path: "/paris-offer",
    element: <ParisOffer />
  },
  {
    path: "/london-tour",
    element: <LondonTour />
  },
  {
    path: "/moscow-offers",
    element: <MoscowOffers />
  },
  {
    path: "/about-us",
    element: <AboutUs />
  },
  {
    path: "/mauritius-magic",
    element: <MauritiusMagic />
  },
  {
    path: "/thailand-packages",
    element: <ThailandPackages />
  },
  {
    path: "/malaysia-packages",
    element: <MalaysiaPackages />
  },
  {
    path: "/england-scotland-packages",
    element: <EnglandScotlandPackages />
  },
  {
    path: "/georgia-packages",
    element: <GeorgiaPackages />
  },
  {
    path: "/caucasus-packages",
    element: <CaucasusPackages />
  },
  {
    path: "*",
    element: <NotFound />
  }
];

export const router = createBrowserRouter(routes);
