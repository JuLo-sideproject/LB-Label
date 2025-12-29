import { Document, Page, View, StyleSheet } from '@react-pdf/renderer';
import { LabelConfiguration } from '@/lib/types';
import { PRINTER_MARGINS, LAYOUT, LABEL_DIMENSIONS } from '@/lib/constants';
import PDFLabel from './PDFLabel';

interface PDFDocumentProps {
  labels: LabelConfiguration[];
}

const styles = StyleSheet.create({
  page: {
    padding: `${PRINTER_MARGINS.TOP}mm ${PRINTER_MARGINS.RIGHT}mm ${PRINTER_MARGINS.BOTTOM}mm ${PRINTER_MARGINS.LEFT}mm`,
    fontFamily: 'Helvetica',
  },
  container: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: `${LAYOUT.COLUMN_SPACING}mm`,
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    width: `${LABEL_DIMENSIONS.WIDTH}mm`,
  },
});

export default function PDFDocumentComponent({ labels }: PDFDocumentProps) {
  // Split labels into pages (22 labels per page: 2 columns × 11 rows)
  const pages: typeof labels[] = [];
  for (let i = 0; i < labels.length; i += LAYOUT.LABELS_PER_PAGE) {
    pages.push(labels.slice(i, i + LAYOUT.LABELS_PER_PAGE));
  }

  return (
    <Document
      title="Étiquettes de boîtes aux lettres"
      author="Boitoletr"
      subject="Étiquettes pour boîtes aux lettres RENZ"
      keywords="étiquettes, boîtes aux lettres, RENZ, 99x24mm"
    >
      {pages.map((pageLabels, pageIndex) => {
        // Split page labels into 2 columns
        const leftColumn = pageLabels.filter((_, idx) => idx % 2 === 0);
        const rightColumn = pageLabels.filter((_, idx) => idx % 2 === 1);

        return (
          <Page key={pageIndex} size="A4" style={styles.page}>
            <View style={styles.container}>
              {/* Left column */}
              <View style={styles.column}>
                {leftColumn.map((label, labelIndex) => (
                  <PDFLabel
                    key={`${label.apartment.number}-left-${labelIndex}`}
                    apartmentNumber={label.apartment.number}
                    residentNames={label.residents.map(r => r.name)}
                  />
                ))}
              </View>

              {/* Right column */}
              <View style={styles.column}>
                {rightColumn.map((label, labelIndex) => (
                  <PDFLabel
                    key={`${label.apartment.number}-right-${labelIndex}`}
                    apartmentNumber={label.apartment.number}
                    residentNames={label.residents.map(r => r.name)}
                  />
                ))}
              </View>
            </View>
          </Page>
        );
      })}
    </Document>
  );
}
