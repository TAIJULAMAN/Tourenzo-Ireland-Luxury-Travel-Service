export interface Vehicle {
  id: string;
  name: string;
  type?: string;
  price: number;
  capacity: number;
  luggageCapacity?: number;
  features?: string[];
  image?: string;
  description?: string;
}
