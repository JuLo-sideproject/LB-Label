/**
 * Type definitions for the Boitoletr application
 */

export interface Resident {
  /** Unique identifier for the resident */
  id: string;
  /** Full name of the resident */
  name: string;
  /** Display order in the list */
  order: number;
}

export interface ApartmentInfo {
  /** Apartment number (e.g., "301", "12A") */
  number: string;
  /** Building name or identifier (e.g., "A", "Building 1") */
  building: string;
  /** Floor information (e.g., "3", "2nd Floor") */
  floor: string;
}

export interface LabelConfiguration {
  /** Unique identifier for the label */
  id: string;
  /** Apartment information */
  apartment: ApartmentInfo;
  /** List of residents */
  residents: Resident[];
  /** ISO timestamp of when the configuration was created */
  createdAt: string;
  /** Schema version for future compatibility */
  version: string;
}

export interface EncodedConfig {
  /** Full shareable URL */
  url: string;
  /** Base64 encoded JSON data */
  data: string;
}
