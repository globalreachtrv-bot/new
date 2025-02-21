
export interface ServiceData {
  titleEn: string;
  titleAr: string;
  link: string;
}

export interface HeadersData {
  packages: ServiceData;
  cruise: ServiceData;
  visas: ServiceData;
  cars: ServiceData;
}

export interface ServicesData {
  specialRequests: ServiceData;
  cruiseTrips: ServiceData;
  visaServices: ServiceData;
  carRental: ServiceData;
  tourPackages: ServiceData;
}
