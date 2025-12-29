'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { nanoid } from 'nanoid';
import { LabelConfiguration, Resident } from '@/lib/types';
import { decodeLabels } from '@/lib/url-encoding';

interface LabelContextType {
  labels: LabelConfiguration[];
  addLabel: (apartmentNumber: string, namesText: string) => void;
  removeLabel: (index: number) => void;
  loadFromURL: (encoded: string) => boolean;
  reset: () => void;
}

const LabelContext = createContext<LabelContextType | undefined>(undefined);

// Utility: Create a label configuration from apartment number and resident names
const createLabel = (apartmentNumber: string, residentNames: string[]): LabelConfiguration => ({
  id: nanoid(),
  apartment: {
    number: apartmentNumber,
    building: '',
    floor: '',
  },
  residents: residentNames.map((name, index) => ({
    id: nanoid(),
    name: name.trim(),
    order: index,
  })),
  createdAt: new Date().toISOString(),
  version: '1.0',
});

// Demo data for testing - showcases different label configurations
const createDemoLabels = (): LabelConfiguration[] => [
  createLabel('B101', ['Jean Dupont', 'Marie Dupont']),
  createLabel('B102', ['Pierre Martin']),
  createLabel('B103', ['Sophie Durand', 'Luc Durand', 'Emma Durand']),
  createLabel('B104', ['Alice Rousseau']),
  createLabel('B105', ['Thomas Petit', 'Julie Petit']),
  createLabel('B106', ['François Bernard']),
  createLabel('B201', ['Isabelle Moreau', 'Michel Moreau']),
  createLabel('B202', ['Claire Simon']),
];

export function LabelProvider({ children }: { children: ReactNode }) {
  const [labels, setLabels] = useState<LabelConfiguration[]>(createDemoLabels());

  const addLabel = useCallback((apartmentNumber: string, namesText: string) => {
    const names = namesText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    const newLabel = createLabel(apartmentNumber, names);
    setLabels((prev) => [...prev, newLabel]);
  }, []);

  const removeLabel = useCallback((index: number) => {
    setLabels((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const loadFromURL = useCallback((encoded: string): boolean => {
    try {
      const decoded = decodeLabels(encoded);
      if (decoded) {
        setLabels(decoded);
        return true;
      }
    } catch (error) {
      console.error('Failed to decode URL:', error);
    }
    return false;
  }, []);

  const reset = useCallback(() => {
    setLabels([]);
  }, []);

  const value: LabelContextType = {
    labels,
    addLabel,
    removeLabel,
    loadFromURL,
    reset,
  };

  return <LabelContext.Provider value={value}>{children}</LabelContext.Provider>;
}

export function useLabelContext() {
  const context = useContext(LabelContext);
  if (context === undefined) {
    throw new Error('useLabelContext must be used within a LabelProvider');
  }
  return context;
}
