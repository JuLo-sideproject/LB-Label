/**
 * Physical dimensions and layout constants for label printing
 */

// Label size in mm (RENZ transparent holders - post 2014 models)
export const LABEL_DIMENSIONS = {
  WIDTH: 99,    // 9.9 cm - optimized for modern RENZ holders
  HEIGHT: 24,   // 2.4 cm
} as const;

// A4 paper dimensions in mm
export const A4_DIMENSIONS = {
  WIDTH: 210,
  HEIGHT: 297,
} as const;

// Printer margins in mm (reduced for 2-column layout)
export const PRINTER_MARGINS = {
  TOP: 5,
  BOTTOM: 5,
  LEFT: 5,
  RIGHT: 5,
} as const;

// Calculated printable area
export const PRINTABLE_AREA = {
  WIDTH: A4_DIMENSIONS.WIDTH - (PRINTER_MARGINS.LEFT + PRINTER_MARGINS.RIGHT),  // 200mm
  HEIGHT: A4_DIMENSIONS.HEIGHT - (PRINTER_MARGINS.TOP + PRINTER_MARGINS.BOTTOM), // 287mm
} as const;

// Layout calculations - 2 columns layout
export const LAYOUT = {
  COLUMNS: 2,            // 2 columns for optimal space usage
  LABELS_PER_COLUMN: 11, // 11 labels per column
  LABELS_PER_PAGE: 22,   // 2 columns × 11 rows = 22 labels per page
  LABEL_SPACING_VERTICAL: 2,   // Gap between labels vertically in mm
  COLUMN_SPACING: 2,     // Gap between columns in mm
} as const;

// PDF dimensions (72 DPI standard: 1 inch = 72 points, 1 mm = 2.834645 points)
export const PDF_POINT_PER_MM = 2.834645;

export const PDF_DIMENSIONS = {
  A4: {
    WIDTH: A4_DIMENSIONS.WIDTH * PDF_POINT_PER_MM,   // ~595 points
    HEIGHT: A4_DIMENSIONS.HEIGHT * PDF_POINT_PER_MM,  // ~842 points
  },
  LABEL: {
    WIDTH: LABEL_DIMENSIONS.WIDTH * PDF_POINT_PER_MM,
    HEIGHT: LABEL_DIMENSIONS.HEIGHT * PDF_POINT_PER_MM,
  },
  MARGINS: {
    TOP: PRINTER_MARGINS.TOP * PDF_POINT_PER_MM,
    BOTTOM: PRINTER_MARGINS.BOTTOM * PDF_POINT_PER_MM,
    LEFT: PRINTER_MARGINS.LEFT * PDF_POINT_PER_MM,
    RIGHT: PRINTER_MARGINS.RIGHT * PDF_POINT_PER_MM,
  },
} as const;

// Typography - Optimized for readability
export const TYPOGRAPHY = {
  FONT_FAMILY: 'Helvetica',  // Available in @react-pdf/renderer by default
  APARTMENT_NUMBER: {
    SIZE: 17,  // Larger for better visibility
    WEIGHT: 'bold' as const,
  },
  RESIDENT_NAMES: {
    SIZE: 14,  // Larger and bolder for professional look
    WEIGHT: 'bold' as const,
  },
  BUILDING_FLOOR: {
    SIZE: 10,
    WEIGHT: 'normal' as const,
  },
  LINE_HEIGHT: 1.25,  // Tighter for better space usage
} as const;

// Configuration schema version
export const SCHEMA_VERSION = '1.0' as const;

// Validation limits
export const VALIDATION = {
  MAX_RESIDENTS: 50,        // Maximum number of residents in total
  MAX_RESIDENTS_PER_LABEL: 4,  // Maximum names that fit on one label
  MAX_NAME_LENGTH: 100,
  MAX_APARTMENT_LENGTH: 10,
  MAX_BUILDING_LENGTH: 20,
  MAX_FLOOR_LENGTH: 20,
} as const;
