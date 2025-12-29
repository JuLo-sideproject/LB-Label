import { Suspense } from 'react';
import { LabelProvider } from '@/context/LabelContext';
import ClientApp from './ClientApp';

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <LabelProvider>
      <Suspense fallback={<LoadingFallback />}>
        <ClientApp />
      </Suspense>
    </LabelProvider>
  );
}
