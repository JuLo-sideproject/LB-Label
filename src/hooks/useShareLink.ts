'use client';

import { useState, useCallback } from 'react';
import { LabelConfiguration } from '@/lib/types';
import { encodeLabels } from '@/lib/url-encoding';

export function useShareLink() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState<string | null>(null);

  const generateShareLink = useCallback(async (labels: LabelConfiguration[]): Promise<string | null> => {
    setIsGenerating(true);
    setError(null);
    setShareUrl(null);

    try {
      // Validate that we have data
      if (labels.length === 0) {
        throw new Error('Veuillez ajouter au moins une étiquette');
      }

      // Encode the labels
      const { url } = encodeLabels(labels);

      // Copy to clipboard if available
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(url);
        } catch (clipboardErr) {
          console.warn('Failed to copy to clipboard:', clipboardErr);
          // Continue anyway - we'll return the URL
        }
      }

      setShareUrl(url);
      return url;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Une erreur est survenue lors de la génération du lien';
      setError(errorMessage);
      console.error('Share link generation error:', err);
      return null;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const resetShare = useCallback(() => {
    setShareUrl(null);
    setError(null);
  }, []);

  return {
    generateShareLink,
    resetShare,
    isGenerating,
    error,
    shareUrl,
  };
}
