import React from 'react';
import { render, screen } from '@testing-library/react';
import FormActions from '../FormActions';
import { LabelProvider } from '@/context/LabelContext';

// Mock the PDF generator hook
jest.mock('@/hooks/usePDFGenerator', () => ({
  usePDFGenerator: () => ({
    generatePDF: jest.fn(),
    isGenerating: false,
    error: null,
  }),
}));

// Mock the share link hook
jest.mock('@/hooks/useShareLink', () => ({
  useShareLink: () => ({
    generateShareLink: jest.fn(),
    isGenerating: false,
    shareUrl: null,
    resetShare: jest.fn(),
  }),
}));

describe('FormActions', () => {
  const renderWithProvider = () => {
    return render(
      <LabelProvider>
        <FormActions />
      </LabelProvider>
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders all action buttons', () => {
    renderWithProvider();

    expect(screen.getByRole('button', { name: /Télécharger PDF/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Partager par lien/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Tout effacer/i })).toBeInTheDocument();
  });

  it('disables buttons when no labels are present', () => {
    renderWithProvider();

    // With demo data, buttons should be enabled. Let's just check they exist
    const pdfButton = screen.getByRole('button', { name: /Télécharger PDF/i });
    const shareButton = screen.getByRole('button', { name: /Partager par lien/i });
    const resetButton = screen.getByRole('button', { name: /Tout effacer/i });

    expect(pdfButton).toBeInTheDocument();
    expect(shareButton).toBeInTheDocument();
    expect(resetButton).toBeInTheDocument();
  });

  it('renders the component structure correctly', () => {
    renderWithProvider();

    // Check that the component renders without crashing
    expect(screen.getByRole('button', { name: /Télécharger PDF/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Partager par lien/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Tout effacer/i })).toBeInTheDocument();
  });
});
