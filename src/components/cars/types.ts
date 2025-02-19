
export interface Airport {
  value: string;
  label: string;
}

export interface FormData {
  pickupAirport: string;
  returnAirport: string;
  passengers: string;
  name: string;
  mobile: string;
  email: string;
}

export interface Booking extends FormData {
  pickupDate: Date;
  returnDate: Date;
}
