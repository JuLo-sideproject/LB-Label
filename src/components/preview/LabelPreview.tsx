'use client';

import { useLabelContext } from '@/context/LabelContext';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/Card';
import SingleLabel from './SingleLabel';
import { LAYOUT } from '@/lib/constants';
import { Eye, Info, FileText } from 'lucide-react';

export default function LabelPreview() {
  const { labels } = useLabelContext();

  const hasData = labels.length > 0;

  if (!hasData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Aperçu</CardTitle>
          <CardDescription>
            Les étiquettes apparaîtront ici une fois que vous aurez saisi des données
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center p-12 border-2 border-dashed border-border/60 rounded-xl bg-muted/10">
            <div className="text-center space-y-3">
              <div className="text-4xl opacity-20">📋</div>
              <p className="text-sm text-muted-foreground max-w-xs">
                Commencez par ajouter des étiquettes avec le formulaire à gauche
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Calculate number of labels and pages
  const labelCount = labels.length;
  const pageCount = Math.ceil(labelCount / LAYOUT.LABELS_PER_PAGE);

  // Split labels into pages for preview
  const pages: typeof labels[] = [];
  for (let i = 0; i < labels.length; i += LAYOUT.LABELS_PER_PAGE) {
    pages.push(labels.slice(i, i + LAYOUT.LABELS_PER_PAGE));
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-primary" />
          Aperçu
        </CardTitle>
        <CardDescription className="flex items-center gap-2">
          <FileText className="h-3.5 w-3.5" />
          {labelCount} étiquette(s) · {pageCount} page(s) A4 · Layout : 2 colonnes × 11 lignes
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Scale notice */}
          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/50 rounded-lg p-3.5">
            <p className="text-xs text-blue-700 dark:text-blue-300 flex items-start gap-2">
              <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
              <span>
                Aperçu réduit à l'écran. Dimensions réelles : 9.9 × 2.4 cm (RENZ post-2014) · 22 étiquettes par page
              </span>
            </p>
          </div>

          {/* Pages preview */}
          {pages.map((pageLabels, pageIdx) => {
            const leftColumn = pageLabels.filter((_, idx) => idx % 2 === 0);
            const rightColumn = pageLabels.filter((_, idx) => idx % 2 === 1);

            return (
              <div key={pageIdx} className="space-y-3">
                {pageCount > 1 && (
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-medium">
                    <FileText className="h-3 w-3" />
                    Page {pageIdx + 1} / {pageCount}
                  </div>
                )}

                {/* 2-column layout - scaled down */}
                <div
                  style={{
                    transform: 'scale(0.5)',
                    transformOrigin: 'top left',
                    width: `calc(100% / 0.5)`,
                  }}
                >
                  <div className="flex gap-[2mm]">
                    {/* Left column */}
                    <div className="space-y-[2mm]">
                      {leftColumn.map((label, index) => (
                        <SingleLabel
                          key={`${label.apartment.number}-left-${index}`}
                          apartmentNumber={label.apartment.number}
                          residentNames={label.residents.map(r => r.name)}
                        />
                      ))}
                    </div>

                    {/* Right column */}
                    <div className="space-y-[2mm]">
                      {rightColumn.map((label, index) => (
                        <SingleLabel
                          key={`${label.apartment.number}-right-${index}`}
                          apartmentNumber={label.apartment.number}
                          residentNames={label.residents.map(r => r.name)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
