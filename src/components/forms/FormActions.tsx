'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { useLabelContext } from '@/context/LabelContext';
import { usePDFGenerator } from '@/hooks/usePDFGenerator';
import { useShareLink } from '@/hooks/useShareLink';
import Button from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import { Download, Share2, Trash2, Loader2, AlertTriangle } from 'lucide-react';

export default function FormActions() {
  const { labels, reset } = useLabelContext();
  const { generatePDF, isGenerating: isGeneratingPDF, error: pdfError } = usePDFGenerator();
  const { generateShareLink, isGenerating: isGeneratingLink, shareUrl, resetShare } = useShareLink();
  const [pendingReset, setPendingReset] = useState(false);

  const hasData = labels.length > 0;

  const handleDownloadPDF = async () => {
    await generatePDF(labels);
  };

  const handleShareLink = async () => {
    await generateShareLink(labels);
  };

  const handleReset = () => {
    if (!pendingReset) {
      setPendingReset(true);
      toast('Cliquez à nouveau pour confirmer la suppression', {
        icon: '⚠️',
        duration: 3000,
      });
      setTimeout(() => setPendingReset(false), 3000);
    } else {
      reset();
      resetShare();
      setPendingReset(false);
      toast.success('Toutes les étiquettes ont été supprimées');
    }
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-4">
          {/* Main actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              onClick={handleDownloadPDF}
              disabled={!hasData || isGeneratingPDF}
              className="w-full"
            >
              {isGeneratingPDF ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Génération...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Télécharger PDF
                </>
              )}
            </Button>

            <Button
              onClick={handleShareLink}
              disabled={!hasData || isGeneratingLink}
              variant="secondary"
              className="w-full"
            >
              {isGeneratingLink ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Génération...
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" />
                  Partager par lien
                </>
              )}
            </Button>
          </div>

          {/* Share URL display */}
          {shareUrl && (
            <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-lg p-4 space-y-2.5 animate-in fade-in slide-in-from-top-1 duration-300">
              <p className="text-sm text-emerald-700 dark:text-emerald-300 font-medium flex items-center gap-2">
                <span className="text-emerald-500">✓</span>
                Lien copié dans le presse-papier !
              </p>
              <Input
                value={shareUrl}
                readOnly
                className="text-xs font-mono bg-white dark:bg-gray-950 cursor-pointer select-all"
                onClick={(e) => (e.target as HTMLInputElement).select()}
              />
            </div>
          )}

          {/* Errors */}
          {pdfError && (
            <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 rounded-lg p-4 animate-in fade-in slide-in-from-top-1 duration-300">
              <p className="text-sm text-red-700 dark:text-red-300 flex items-center gap-2">
                <span className="text-red-500">⚠</span>
                {pdfError}
              </p>
            </div>
          )}

          {/* Reset button */}
          <Button
            onClick={handleReset}
            variant={pendingReset ? "destructive" : "outline"}
            className="w-full"
            disabled={!hasData}
          >
            {pendingReset ? (
              <>
                <AlertTriangle className="h-4 w-4" />
                Confirmer la suppression
              </>
            ) : (
              <>
                <Trash2 className="h-4 w-4" />
                Tout effacer
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
