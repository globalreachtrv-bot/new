
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ServiceInputGroup } from "./ServiceInputGroup";
import { HeadersData, ServiceData } from "../types/headers";

interface WebsiteHeadersProps {
  headers: HeadersData;
  onHeaderChange: (section: keyof HeadersData, field: keyof ServiceData, value: string) => void;
}

export const WebsiteHeaders = ({ headers, onHeaderChange }: WebsiteHeadersProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold font-tajawal">Section Headers</CardTitle>
        <CardDescription>Edit the headers and links for different sections of the website</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <ServiceInputGroup
          id="packages"
          title="Packages Header"
          values={headers.packages}
          onChange={(field, value) => onHeaderChange('packages', field, value)}
          placeholder="/packages"
        />
        <ServiceInputGroup
          id="cruise"
          title="Cruise Header"
          values={headers.cruise}
          onChange={(field, value) => onHeaderChange('cruise', field, value)}
          placeholder="/cruise"
        />
        <ServiceInputGroup
          id="visas"
          title="Visas Header"
          values={headers.visas}
          onChange={(field, value) => onHeaderChange('visas', field, value)}
          placeholder="/visas"
        />
        <ServiceInputGroup
          id="cars"
          title="Cars Header"
          values={headers.cars}
          onChange={(field, value) => onHeaderChange('cars', field, value)}
          placeholder="/cars"
        />
      </CardContent>
    </Card>
  );
};
