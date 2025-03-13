
import { Link } from "react-router-dom";

interface Destinations {
  russia: string;
  mauritius: string;
  thailand: string;
  poland: string;
  malaysia: string;
}

interface DestinationsSectionProps {
  title: string;
  destinations: Destinations;
}

export const DestinationsSection = ({ title, destinations }: DestinationsSectionProps) => {
  return (
    <div>
      <h3 className="text-white font-tajawal font-bold text-lg mb-4">
        {title}
      </h3>
      <div className="space-y-2">
        <Link 
          to="/russia-tour" 
          className="block text-white/80 hover:text-white transition-colors font-tajawal"
        >
          {destinations.russia}
        </Link>
        <Link 
          to="/mauritius-magic" 
          className="block text-white/80 hover:text-white transition-colors font-tajawal"
        >
          {destinations.mauritius}
        </Link>
        <Link 
          to="/thailand-packages" 
          className="block text-white/80 hover:text-white transition-colors font-tajawal"
        >
          {destinations.thailand}
        </Link>
        <Link 
          to="/poland-tour" 
          className="block text-white/80 hover:text-white transition-colors font-tajawal"
        >
          {destinations.poland}
        </Link>
        <Link 
          to="/malaysia-packages" 
          className="block text-white/80 hover:text-white transition-colors font-tajawal"
        >
          {destinations.malaysia}
        </Link>
      </div>
    </div>
  );
};
