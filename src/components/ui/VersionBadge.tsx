'use client';

import { useState } from 'react';
import { GitBranch, GitCommit, Calendar, Code2 } from 'lucide-react';
import versionInfo from '@/lib/version.json';

export default function VersionBadge() {
  const [showDetails, setShowDetails] = useState(false);

  const formatDate = (isoDate: string) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getEnvironmentColor = () => {
    switch (versionInfo.build.environment) {
      case 'production':
        return 'text-green-600 dark:text-green-400';
      case 'preview':
        return 'text-yellow-600 dark:text-yellow-400';
      default:
        return 'text-blue-600 dark:text-blue-400';
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowDetails(!showDetails)}
        className="group flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Informations de version"
      >
        <Code2 className="h-3 w-3" />
        <span className="font-mono">
          v{versionInfo.version}
        </span>
        <span className="opacity-50">•</span>
        <span className="font-mono opacity-75">
          {versionInfo.git.commitShort}
        </span>
      </button>

      {showDetails && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowDetails(false)}
          />

          {/* Details popup */}
          <div className="absolute bottom-full left-0 mb-2 z-50 min-w-[280px] rounded-lg border border-border bg-card p-3 shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="space-y-2.5">
              {/* Version */}
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <span className="text-xs font-medium text-muted-foreground">Version</span>
                <span className="text-sm font-bold font-mono">{versionInfo.version}</span>
              </div>

              {/* Git info */}
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <GitCommit className="h-3.5 w-3.5 mt-0.5 text-muted-foreground flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-muted-foreground">Commit</div>
                    <div className="text-xs font-mono break-all">
                      {versionInfo.git.commitShort}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 truncate">
                      {versionInfo.git.message}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <GitBranch className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-muted-foreground">Branche</div>
                    <div className="text-xs font-mono">{versionInfo.git.branch}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-muted-foreground">Build</div>
                    <div className="text-xs">{formatDate(versionInfo.build.date)}</div>
                  </div>
                </div>
              </div>

              {/* Environment badge */}
              <div className="pt-2 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Environnement</span>
                  <span className={`text-xs font-medium ${getEnvironmentColor()}`}>
                    {versionInfo.build.environment}
                  </span>
                </div>
              </div>

              {/* Author */}
              {versionInfo.git.author && (
                <div className="text-xs text-muted-foreground text-center pt-1 border-t border-border">
                  par {versionInfo.git.author}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
