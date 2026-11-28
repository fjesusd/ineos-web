export type VehicleVersion = 'fieldmaster' | 'trialmaster';

export interface CityLocation {
  id: string;
  city: string;
  showroom: string;
  address: string;
}

export interface BookingFormValues {
  version: VehicleVersion;
  cityId: string;
  date: string;
  timeSlot: string;
  fullName: string;
  phone: string;
  email: string;
}

export type BookingFormErrors = Partial<Record<keyof BookingFormValues, string>>;

export interface BookingConfirmation {
  confirmationCode: string;
  versionLabel: string;
  cityLabel: string;
  showroom: string;
  address: string;
  date: string;
  timeSlot: string;
  fullName: string;
  phone: string;
  email: string;
}

export const SHOWROOM_LOCATIONS: CityLocation[] = [
  {
    id: 'cdmx',
    city: 'CDMX',
    showroom: 'INEOS Polanco',
    address: 'Av. Presidente Masaryk 214, Polanco',
  },
  {
    id: 'gdl',
    city: 'GDL',
    showroom: 'INEOS Zapopan',
    address: 'Av. Patria 1890, Puerta de Hierro',
  },
  {
    id: 'mty',
    city: 'MTY',
    showroom: 'INEOS San Pedro',
    address: 'Av. Gómez Morín 920, San Pedro Garza García',
  },
  {
    id: 'saltillo',
    city: 'Saltillo',
    showroom: 'INEOS Saltillo',
    address: 'Blvd. Venustiano Carranza 4210, Saltillo',
  },
];

export const AVAILABLE_TIME_SLOTS: string[] = [
  '10:00',
  '12:00',
  '14:00',
  '16:30',
  '18:00',
];

export function getMinBookingDate(reference: Date = new Date()): string {
  const year = reference.getFullYear();
  const month = String(reference.getMonth() + 1).padStart(2, '0');
  const day = String(reference.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDefaultBookingDate(reference: Date = new Date()): string {
  const tomorrow = new Date(reference.getTime());
  tomorrow.setDate(tomorrow.getDate() + 1);
  return getMinBookingDate(tomorrow);
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function validateBookingForm(
  values: BookingFormValues,
  referenceDate: Date = new Date()
): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (values.version !== 'fieldmaster' && values.version !== 'trialmaster') {
    errors.version = 'Selecciona una versión válida.';
  }

  const cityExists = SHOWROOM_LOCATIONS.some((loc) => loc.id === values.cityId);
  if (!cityExists) {
    errors.cityId = 'Elige una ciudad disponible.';
  }

  const minDate = getMinBookingDate(referenceDate);
  if (!values.date || !/^\d{4}-\d{2}-\d{2}$/.test(values.date)) {
    errors.date = 'Selecciona una fecha válida.';
  } else if (values.date < minDate) {
    errors.date = 'La fecha no puede ser anterior a hoy.';
  }

  if (!AVAILABLE_TIME_SLOTS.includes(values.timeSlot)) {
    errors.timeSlot = 'Selecciona un horario disponible.';
  }

  const trimmedName = values.fullName.trim();
  if (trimmedName.length < 3) {
    errors.fullName = 'Ingresa tu nombre completo (mínimo 3 caracteres).';
  }

  const digits = normalizePhoneDigits(values.phone);
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Ingresa un teléfono válido de al menos 10 dígitos.';
  }

  const trimmedEmail = values.email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }

  return errors;
}

export function getVersionLabel(version: VehicleVersion): string {
  return version === 'fieldmaster'
    ? 'Grenadier Station Wagon Fieldmaster'
    : 'Grenadier Station Wagon Trialmaster';
}

export function generateConfirmationCode(values: BookingFormValues): string {
  const cityCode = values.cityId.toUpperCase().slice(0, 3);
  const versionCode = values.version === 'fieldmaster' ? 'FM' : 'TM';
  const seed = `${values.fullName.trim()}|${values.date}|${values.timeSlot}|${values.phone}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
  }
  const numeric = String(hash + 1000);
  return `IG-${cityCode}-${versionCode}-${numeric}`;
}

export function buildBookingConfirmation(values: BookingFormValues): BookingConfirmation {
  const location =
    SHOWROOM_LOCATIONS.find((loc) => loc.id === values.cityId) ?? SHOWROOM_LOCATIONS[0];
  return {
    confirmationCode: generateConfirmationCode(values),
    versionLabel: getVersionLabel(values.version),
    cityLabel: location.city,
    showroom: location.showroom,
    address: location.address,
    date: values.date,
    timeSlot: values.timeSlot,
    fullName: values.fullName.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
  };
}
