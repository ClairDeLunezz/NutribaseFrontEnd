import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../theme';


export default function BrandHeader() {
  return (
    <View style={styles.header}>
      <Image source={require('../assets/logo-nutribase.png')} style={styles.logo} resizeMode="contain" />
      <Text style={styles.brand}>NUTRIBASE</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.headerBg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 28,
    paddingBottom: 28,
    paddingHorizontal: spacing.lg,
  },
  logo: {
    width: 48,
    height: 48,
    marginRight: spacing.md,
  },
  brand: {
    ...typography.brand,
    color: colors.inputBg,
    // letterSpacing adiciona espaço após a última letra; compensa para centralizar de verdade
    marginRight: -typography.brand.letterSpacing,
  },
});
