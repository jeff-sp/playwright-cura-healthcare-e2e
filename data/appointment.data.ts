import { getLastDayOfCurrentMonth } from '../utils/date.helper';

export interface AppointmentData {
  facility: string;
  readmission: boolean;
  program: 'Medicare' | 'Medicaid' | 'None';
  visitDate: string; // DD/MM/YYYY
  comment: string;
}

export const CREDENTIALS = {
  username: 'John Doe',
  password: 'ThisIsNotAPassword',
} as const;

export const DEFAULT_APPOINTMENT: AppointmentData = {
  facility: 'Hongkong CURA Healthcare Center',
  readmission: true,
  program: 'Medicaid',
  visitDate: getLastDayOfCurrentMonth(),
  comment: 'Routine check-up — automated test run',
};

export const HealthcareProgram = {
  MEDICARE: 'Medicare',
  MEDICAID: 'Medicaid',
  NONE: 'None',
} as const;
