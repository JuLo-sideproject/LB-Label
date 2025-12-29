/**
 * Validation schemas using Zod
 */

import { z } from 'zod';
import { VALIDATION, SCHEMA_VERSION } from './constants';

export const ResidentSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1, 'Le nom est requis').max(VALIDATION.MAX_NAME_LENGTH, `Le nom ne doit pas dépasser ${VALIDATION.MAX_NAME_LENGTH} caractères`),
  order: z.number().int().nonnegative(),
});

export const ApartmentInfoSchema = z.object({
  number: z.string().min(1, 'Le numéro d\'appartement est requis').max(VALIDATION.MAX_APARTMENT_LENGTH),
  building: z.string().max(VALIDATION.MAX_BUILDING_LENGTH),
  floor: z.string().max(VALIDATION.MAX_FLOOR_LENGTH),
});

export const LabelConfigurationSchema = z.object({
  id: z.string().min(1).optional(),
  apartment: ApartmentInfoSchema,
  residents: z.array(ResidentSchema)
    .min(1, 'Au moins un résident est requis')
    .max(VALIDATION.MAX_RESIDENTS, `Maximum ${VALIDATION.MAX_RESIDENTS} résidents`),
  createdAt: z.string().datetime(),
  version: z.string(),
});

/**
 * Validate if data matches the LabelConfiguration schema
 */
export function isValidConfig(data: unknown): boolean {
  const result = LabelConfigurationSchema.safeParse(data);
  return result.success;
}

/**
 * Validate and parse configuration data
 * @throws ZodError if validation fails
 */
export function validateConfig(data: unknown) {
  return LabelConfigurationSchema.parse(data);
}

/**
 * Create a new empty configuration
 */
export function createEmptyConfig() {
  return {
    apartment: {
      number: '',
      building: '',
      floor: '',
    },
    residents: [],
    createdAt: new Date().toISOString(),
    version: SCHEMA_VERSION,
  };
}
