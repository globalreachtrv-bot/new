import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Index from './pages/Index'
import AboutUs from './pages/AboutUs'
import Contact from './pages/Contact'
import Visas from './pages/Visas'
import VisaApplication from './pages/VisaApplication'
import NotFound from './pages/NotFound'
import ParisOffer from './pages/ParisOffer'
import MaldivesOffer from './pages/MaldivesOffer'
import CairoHotels from './pages/CairoHotels'
import LondonTour from './pages/LondonTour'
import SpecialRequests from './pages/SpecialRequests'
import MoscowOffers from './pages/MoscowOffers'
import Cars from './pages/Cars'
import Flights from './pages/Flights'
import MauritiusMagic from './pages/MauritiusMagic'
import BaliMagic from './pages/BaliMagic'
import SeychellesMagic from './pages/SeychellesMagic'
import ItalyTour from './pages/ItalyTour'
import ItalyCruise from './pages/ItalyCruise'
import BarcelonaCruise from './pages/BarcelonaCruise'
import SingaporePackages from './pages/SingaporePackages'
import IndonesiaPackages from './pages/IndonesiaPackages'
import ThailandPackages from './pages/ThailandPackages'
import MalaysiaPackages from './pages/MalaysiaPackages'
import SpainTour from './pages/SpainTour'
import SwitzerlandTour from './pages/SwitzerlandTour'
import AustriaTour from './pages/AustriaTour'
import CzechTour from './pages/CzechTour'
import NetherlandsTour from './pages/NetherlandsTour'
import RussiaTour from './pages/RussiaTour'
import PolandTour from './pages/PolandTour'
import VietnamTour from './pages/VietnamTour'
import Packages from './pages/Packages'
import Packages2 from './pages/Packages2'
import Admin from './pages/Admin'
import AdminHome from './pages/AdminHome'
import AdminBookings from './pages/AdminBookings'
import AdminMonthlyOffers from './pages/AdminMonthlyOffers'
import AdminUsers from './pages/AdminUsers'
import AdminContent from './pages/AdminContent'
import AdminSettings from './pages/AdminSettings'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      {
        path: "",
        element: <Index />
      },
      {
        path: "about",
        element: <AboutUs />
      },
      {
        path: "contact",
        element: <Contact />
      },
      {
        path: "visas",
        element: <Visas />
      },
      {
        path: "visa-application",
        element: <VisaApplication />
      },
      {
        path: "paris-offer",
        element: <ParisOffer />
      },
      {
        path: "maldives-offer",
        element: <MaldivesOffer />
      },
      {
        path: "cairo-hotels",
        element: <CairoHotels />
      },
      {
        path: "london-tour",
        element: <LondonTour />
      },
      {
        path: "special-requests",
        element: <SpecialRequests />
      },
      {
        path: "moscow-offers",
        element: <MoscowOffers />
      },
      {
        path: "cars",
        element: <Cars />
      },
      {
        path: "flights",
        element: <Flights />
      },
      {
        path: "mauritius-magic",
        element: <MauritiusMagic />
      },
      {
        path: "bali-magic",
        element: <BaliMagic />
      },
      {
        path: "seychelles-magic",
        element: <SeychellesMagic />
      },
      {
        path: "italy-tour",
        element: <ItalyTour />
      },
      {
        path: "italy-cruise",
        element: <ItalyCruise />
      },
      {
        path: "barcelona-cruise",
        element: <BarcelonaCruise />
      },
      {
        path: "singapore-packages",
        element: <SingaporePackages />
      },
      {
        path: "indonesia-packages",
        element: <IndonesiaPackages />
      },
      {
        path: "thailand-packages",
        element: <ThailandPackages />
      },
      {
        path: "malaysia-packages",
        element: <MalaysiaPackages />
      },
      {
        path: "spain-tour",
        element: <SpainTour />
      },
      {
        path: "switzerland-tour",
        element: <SwitzerlandTour />
      },
      {
        path: "austria-tour",
        element: <AustriaTour />
      },
      {
        path: "czech-tour",
        element: <CzechTour />
      },
      {
        path: "netherlands-tour",
        element: <NetherlandsTour />
      },
      {
        path: "russia-tour",
        element: <RussiaTour />
      },
      {
        path: "poland-tour",
        element: <PolandTour />
      },
      {
        path: "vietnam-tour",
        element: <VietnamTour />
      },
      {
        path: "packages",
        element: <Packages />
      },
      {
        path: "packages2",
        element: <Packages2 />
      },
      {
        path: "admin",
        element: <Admin />
      },
      {
        path: "admin/home",
        element: <AdminHome />
      },
      {
        path: "admin/bookings",
        element: <AdminBookings />
      },
      {
        path: "admin/monthly-offers",
        element: <AdminMonthlyOffers />
      },
      {
        path: "admin/users",
        element: <AdminUsers />
      },
      {
        path: "admin/content",
        element: <AdminContent />
      },
      {
        path: "admin/settings",
        element: <AdminSettings />
      }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
