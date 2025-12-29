/**
 * URL encoding/decoding utilities for sharing configurations
 */

import { nanoid } from 'nanoid';
import { LabelConfiguration, EncodedConfig } from './types';
import { isValidConfig } from './validation';

/**
 * Encode a label configuration to a URL-safe base64 string
 *
 * @param config - The label configuration to encode
 * @returns An object containing the full URL and the encoded data
 */
export function encodeConfig(config: LabelConfiguration): EncodedConfig {
  try {
    // Serialize to JSON
    const json = JSON.stringify(config);

    // Encode to base64 (browser-safe)
    const base64 = btoa(json);

    // Make URL-safe by replacing characters
    const urlSafe = base64
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');

    // Get base URL from environment or window
    const baseUrl = typeof window !== 'undefined'
      ? window.location.origin
      : process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    // Create full URL with the config parameter
    const url = `${baseUrl}/?c=${urlSafe}`;

    return { url, data: urlSafe };
  } catch (error) {
    console.error('Failed to encode configuration:', error);
    throw new Error('Impossible d\'encoder la configuration');
  }
}

/**
 * Decode a URL-safe base64 string back to a label configuration
 *
 * @param encoded - The URL-safe base64 encoded string
 * @returns The decoded label configuration, or null if decoding fails
 */
export function decodeConfig(encoded: string): LabelConfiguration | null {
  try {
    // Reverse the URL-safe encoding
    let base64 = encoded
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    // Add padding if needed
    while (base64.length % 4) {
      base64 += '=';
    }

    // Decode from base64
    const json = atob(base64);

    // Parse JSON
    const config = JSON.parse(json);

    // Validate the configuration
    if (!isValidConfig(config)) {
      console.error('Invalid configuration schema');
      return null;
    }

    // Ensure the config has an ID (migration for old configs)
    const labelConfig = config as LabelConfiguration;
    if (!labelConfig.id) {
      labelConfig.id = nanoid();
    }

    return labelConfig;
  } catch (error) {
    console.error('Failed to decode configuration:', error);
    return null;
  }
}

/**
 * Extract the encoded configuration from a URL
 *
 * @param url - The full URL or search params string
 * @returns The encoded configuration string, or null if not found
 */
export function extractConfigFromURL(url: string): string | null {
  try {
    // Parse URL or use as search params directly
    const params = url.includes('?')
      ? new URLSearchParams(url.split('?')[1])
      : new URLSearchParams(url);

    return params.get('c');
  } catch (error) {
    console.error('Failed to extract config from URL:', error);
    return null;
  }
}

/**
 * Encode an array of label configurations to a URL-safe base64 string
 *
 * @param labels - The array of label configurations to encode
 * @returns An object containing the full URL and the encoded data
 */
export function encodeLabels(labels: LabelConfiguration[]): EncodedConfig {
  try {
    // Serialize to JSON
    const json = JSON.stringify(labels);

    // Encode to base64 (browser-safe)
    const base64 = btoa(json);

    // Make URL-safe by replacing characters
    const urlSafe = base64
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');

    // Get base URL from environment or window
    const baseUrl = typeof window !== 'undefined'
      ? window.location.origin
      : process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    // Create full URL with the config parameter
    const url = `${baseUrl}/?c=${urlSafe}`;

    return { url, data: urlSafe };
  } catch (error) {
    console.error('Failed to encode labels:', error);
    throw new Error('Impossible d\'encoder les étiquettes');
  }
}

/**
 * Decode a URL-safe base64 string back to an array of label configurations
 *
 * @param encoded - The URL-safe base64 encoded string
 * @returns The decoded array of label configurations, or null if decoding fails
 */
export function decodeLabels(encoded: string): LabelConfiguration[] | null {
  try {
    // Reverse the URL-safe encoding
    let base64 = encoded
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    // Add padding if needed
    while (base64.length % 4) {
      base64 += '=';
    }

    // Decode from base64
    const json = atob(base64);

    // Parse JSON
    const data = JSON.parse(json);

    // Check if it's an array
    if (Array.isArray(data)) {
      // Ensure all labels have IDs (migration for old configs)
      const labels = data as LabelConfiguration[];
      labels.forEach(label => {
        if (!label.id) {
          label.id = nanoid();
        }
      });
      return labels;
    }

    // If it's a single config (old format), wrap it in an array
    if (isValidConfig(data)) {
      const labelConfig = data as LabelConfiguration;
      if (!labelConfig.id) {
        labelConfig.id = nanoid();
      }
      return [labelConfig];
    }

    console.error('Invalid data format');
    return null;
  } catch (error) {
    console.error('Failed to decode labels:', error);
    return null;
  }
}
