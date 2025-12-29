'use client';

import { useState, useCallback } from 'react';
import { pdf } from '@react-pdf/renderer';
import { LabelConfiguration } from '@/lib/types';
import PDFDocumentComponent from '@/components/pdf/PDFDocument';

export function usePDFGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generatePDF = useCallback(async (labels: LabelConfiguration[]) => {
    setIsGenerating(true);
    setError(null);

    try {
      // Validate that we have data
      if (labels.length === 0) {
        throw new Error('Veuillez ajouter au moins une étiquette');
      }

      // Create the PDF document component
      const doc = PDFDocumentComponent({ labels });

      // Generate the PDF blob
      const blob = await pdf(doc).toBlob();

      // Create download link
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `etiquettes-boites-aux-lettres-${Date.now()}.pdf`;

      // Trigger download
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Une erreur est survenue lors de la génération du PDF';
      setError(errorMessage);
      console.error('PDF generation error:', err);
      return false;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  return {
    generatePDF,
    isGenerating,
    error,
  };
}
