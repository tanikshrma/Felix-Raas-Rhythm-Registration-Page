export interface RegistrationFormData {
  fullName: string;
  mobile: string;
  email: string;
  guests: string;
  city: string;
  whatsapp: string;
  isSameAsMobile?: boolean;
}

export interface RegistrationRecord extends RegistrationFormData {
  id: string;
  passCode: string;
  registeredAt: string;
  seatCategory: string;
}

export interface FormErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  guests?: string;
  city?: string;
  whatsapp?: string;
}
