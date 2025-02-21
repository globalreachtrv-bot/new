
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RotateCw } from "lucide-react";
import { ServiceInputGroup } from "./ServiceInputGroup";
import { ServicesData, ServiceData } from "../types/headers";

interface ServicesContentProps {
  services: ServicesData;
  onServiceChange: (service: keyof ServicesData, field: keyof ServiceData, value: string) => void;
  onUpdate: () => void;
}

export const ServicesContent = ({ services, onServiceChange, onUpdate }: ServicesContentProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold font-tajawal">Our Services Section</CardTitle>
        <CardDescription>Edit the services content displayed on the home page</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <ServiceInputGroup
          id="special-requests"
          title="Special Requests"
          values={services.specialRequests}
          onChange={(field, value) => onServiceChange('specialRequests', field, value)}
          placeholder="/special-requests"
        />
        <ServiceInputGroup
          id="cruise-trips"
          title="Cruise Trips"
          values={services.cruiseTrips}
          onChange={(field, value) => onServiceChange('cruiseTrips', field, value)}
          placeholder="/cruise"
        />
        <ServiceInputGroup
          id="visa-services"
          title="Visa Services"
          values={services.visaServices}
          onChange={(field, value) => onServiceChange('visaServices', field, value)}
          placeholder="/visas"
        />
        <ServiceInputGroup
          id="car-rental"
          title="Car Rental"
          values={services.carRental}
          onChange={(field, value) => onServiceChange('carRental', field, value)}
          placeholder="/cars"
        />
        <ServiceInputGroup
          id="tour-packages"
          title="Tourist Packages"
          values={services.tourPackages}
          onChange={(field, value) => onServiceChange('tourPackages', field, value)}
          placeholder="/packages"
        />
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button 
          onClick={onUpdate}
          className="bg-primary hover:bg-primary/90"
        >
          <RotateCw className="w-4 h-4 ml-2" />
          Update
        </Button>
      </CardFooter>
    </Card>
  );
};
