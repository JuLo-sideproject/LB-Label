import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { LABEL_DIMENSIONS, TYPOGRAPHY, LAYOUT } from '@/lib/constants';

interface PDFLabelProps {
  apartmentNumber: string;
  residentNames: string[];
}

// Adaptive sizing with reasonable range (10-13px)
const createStyles = (residentCount: number) => {
  // Reasonable font size adaptation
  let namesFontSize: number;

  if (residentCount === 1) {
    namesFontSize = 13; // Comfortable for single name
  } else if (residentCount === 2) {
    namesFontSize = 12; // Slightly smaller
  } else if (residentCount === 3) {
    namesFontSize = 11; // Standard
  } else {
    namesFontSize = 10; // Compact for 4 names
  }

  return StyleSheet.create({
    label: {
      width: `${LABEL_DIMENSIONS.WIDTH}mm`,
      height: `${LABEL_DIMENSIONS.HEIGHT}mm`,
      border: '1pt solid #000',
      marginBottom: `${LAYOUT.LABEL_SPACING_VERTICAL}mm`,
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      paddingLeft: 7,
      paddingRight: 7,
      paddingTop: 4,
      paddingBottom: 4,
      backgroundColor: '#ffffff',
    },
    namesContainer: {
      flex: 1,
      marginRight: 8,
      justifyContent: 'center',
    },
    residentName: {
      fontSize: namesFontSize,
      fontFamily: TYPOGRAPHY.FONT_FAMILY,
      fontWeight: 'bold',
      color: '#000',
      lineHeight: 1.35,
      letterSpacing: 0.15,
    },
    apartmentNumber: {
      fontSize: 11, // Fixed at 11px for visual anchor
      fontFamily: TYPOGRAPHY.FONT_FAMILY,
      fontWeight: 'bold',
      color: '#000',
      textAlign: 'right',
      minWidth: 40,
      letterSpacing: 0.2,
    },
  });
};

export default function PDFLabel({ apartmentNumber, residentNames }: PDFLabelProps) {
  const styles = createStyles(residentNames.length);

  return (
    <View style={styles.label}>
      {/* Left side - Resident names (takes available space) */}
      <View style={styles.namesContainer}>
        {residentNames.length > 0 ? (
          residentNames.map((name, index) => (
            <Text key={index} style={styles.residentName}>
              {name}
            </Text>
          ))
        ) : (
          <Text style={styles.residentName}>___</Text>
        )}
      </View>

      {/* Right side - Apartment number */}
      <Text style={styles.apartmentNumber}>
        {apartmentNumber}
      </Text>
    </View>
  );
}
