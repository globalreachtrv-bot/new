
import { createBrowserRouter, RouteObject } from "react-router-dom";
import Index from "@/pages/Index";
import Package from "@/pages/Packages";
import Visas from "@/pages/Visas";
import Cars from "@/pages/Cars";
import CairoHotels from "@/pages/CairoHotels";
import NotFound from "@/pages/NotFound";
import Contact from "@/pages/Contact";
import ParisOffer from "@/pages/ParisOffer";
import LondonTour from "@/pages/LondonTour";
import MoscowOffers from "@/pages/MoscowOffers";
import AboutUs from "@/pages/AboutUs";
import MauritiusMagic from "@/pages/MauritiusMagic";
import ThailandPackages from "@/pages/ThailandPackages";
import MalaysiaPackages from "@/pages/MalaysiaPackages";
import SwitzerlandTour from "@/pages/SwitzerlandTour";
import AustriaTour from "@/pages/AustriaTour";
import ItalyTour from "@/pages/ItalyTour";
import SpainTour from "@/pages/SpainTour";
import PolandTour from "@/pages/PolandTour";
import RussiaTour from "@/pages/RussiaTour";
import CzechTour from "@/pages/CzechTour";
import NetherlandsTour from "@/pages/NetherlandsTour";
import TurkeyTour from "@/pages/TurkeyTour";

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
    element: <Contact />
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
    path: "/switzerland-tour",
    element: <SwitzerlandTour />
  },
  {
    path: "/austria-tour",
    element: <AustriaTour />
  },
  {
    path: "/italy-tour",
    element: <ItalyTour />
  },
  {
    path: "/spain-tour",
    element: <SpainTour />
  },
  {
    path: "/poland-tour",
    element: <PolandTour />
  },
  {
    path: "/russia-tour",
    element: <RussiaTour />
  },
  {
    path: "/czech-tour",
    element: <CzechTour />
  },
  {
    path: "/netherlands-tour",
    element: <NetherlandsTour />
  },
  {
    path: "/turkey-tour",
    element: <TurkeyTour />
  },
  {
    path: "*",
    element: <NotFound />
  }
];

export const router = createBrowserRouter(routes);
