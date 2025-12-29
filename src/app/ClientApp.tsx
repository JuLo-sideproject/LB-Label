'use client';

import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useSearchParams } from 'next/navigation';
import { useLabelContext } from '@/context/LabelContext';
import { extractConfigFromURL } from '@/lib/url-encoding';
import ErrorBoundary from '@/components/ErrorBoundary';
import ResidentForm from '@/components/forms/ResidentForm';
import FormActions from '@/components/forms/FormActions';
import LabelPreview from '@/components/preview/LabelPreview';
import ThemeToggle from '@/components/ui/ThemeToggle';
import VersionBadge from '@/components/ui/VersionBadge';
import { Mail } from 'lucide-react';

export default function ClientApp() {
  const searchParams = useSearchParams();
  const { loadFromURL } = useLabelContext();

  // Load configuration from URL on mount
  useEffect(() => {
    const encoded = searchParams.get('c');
    if (encoded) {
      const success = loadFromURL(encoded);
      if (success) {
        toast.success('Configuration chargée depuis le lien de partage');
      } else {
        toast.error('Impossible de charger la configuration depuis l\'URL');
      }
    }
  }, [searchParams, loadFromURL]);

  return (
    <div className="min-h-screen bg-background">
      {/* Subtle gradient background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-blue-50/50 via-background to-purple-50/30 dark:from-blue-950/20 dark:via-background dark:to-purple-950/10" />

      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold">LB-Label</h1>
                <p className="text-xs text-muted-foreground">
                  Mailbox Label Generator
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main content - 2 column layout */}
      <main className="container mx-auto px-4 py-10">
        <ErrorBoundary>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {/* Left column - Form */}
            <div className="space-y-6">
              <ResidentForm />
              <FormActions />
            </div>

            {/* Right column - Preview */}
            <div className="space-y-6">
              <LabelPreview />
            </div>
          </div>
        </ErrorBoundary>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-20 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Mail className="h-4 w-4 text-primary" />
              <span>LB-Label</span>
            </div>
            <p className="text-center text-xs text-muted-foreground">
              Label generator for RENZ-compatible mailbox holders
            </p>
            <VersionBadge />
          </div>
        </div>
      </footer>
    </div>
  );
}
