export type Role = "CUSTOMER" | "PHARMACIST" | "DELIVERY_RIDER" | "ADMIN" | "SUPER_ADMIN";

export type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "APPROVED"
  | "PACKED"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED";

export type PrescriptionStatus = "PENDING" | "APPROVED" | "REJECTED" | "CLARIFICATION_REQUIRED";

export type Product = {
  id: string;
  name: string;
  genericName: string;
  brandName: string;
  description: string;
  image: string;
  sku: string;
  barcode: string;
  category: string;
  manufacturer: string;
  batchNumber: string;
  expiryDate: string;
  stockQuantity: number;
  sellingPrice: number;
  discountPrice?: number;
  prescriptionRequired: boolean;
  dosageInformation: string;
  sideEffects: string;
  storageInformation: string;
  rating: number;
  reviews: number;
};

export type CategoryGroup = {
  name: string;
  subcategories: string[];
};
