import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../styles/theme';

const logo = require('../../assets/images/limkokwing logo.jpg');

export default function BrandHeader({ subtitle }) {
  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} resizeMode="cover" />
      <View style={styles.copy}>
        <Text style={styles.name}>LIMKOKWING</Text>
        <Text style={styles.title}>Academic Hub</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
  },
  copy: {
    flex: 1,
  },
  name: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 2,
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 2,
  },
});
