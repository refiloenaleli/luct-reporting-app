import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BrandHeader from '../components/BrandHeader';
import Card from '../components/Card';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../hooks/useAuth';
import { getRoleWorkspaceModules } from '../services/moduleService';
import { ROLE_LABELS } from '../services/userService';
import commonStyles from '../styles/commonStyles';
import { colors, spacing } from '../styles/theme';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { signOut, user, userProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const accessibleModules = useMemo(
    () => getRoleWorkspaceModules(userProfile?.role || ''),
    [userProfile?.role]
  );

  const handleSignOut = async () => {
    try {
      setLoading(true);
      await signOut();
    } catch (error) {
      Alert.alert('Sign out failed', 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={commonStyles.screen}
      contentContainerStyle={[
        commonStyles.content,
        {
          paddingTop: insets.top + spacing.md,
          paddingBottom: insets.bottom + 88,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <BrandHeader subtitle="Manage your details and keep track of what is available to you." />
      <Text style={commonStyles.title}>My Account</Text>
      <Text style={commonStyles.subtitle}>Your details and the tools available to you.</Text>

      <Card style={styles.profileCard}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Name</Text>
          <Text style={styles.detailValue}>{userProfile?.name || 'Not available'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Email</Text>
          <Text style={styles.detailValue}>{user?.email || 'Not available'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Role</Text>
          <Text style={styles.detailValue}>{ROLE_LABELS[userProfile?.role] || 'Not assigned'}</Text>
        </View>
      </Card>

      <Card style={styles.moduleCard}>
        <Text style={styles.sectionTitle}>Available in your account</Text>
        {accessibleModules.map((moduleDefinition) => (
          <View key={moduleDefinition.id} style={styles.moduleRow}>
            <Text style={styles.moduleName}>{moduleDefinition.title}</Text>
            <Text style={styles.moduleHint}>{moduleDefinition.description}</Text>
          </View>
        ))}
      </Card>

      <CustomButton
        title="Sign Out"
        onPress={handleSignOut}
        loading={loading}
        variant="secondary"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  detailRow: {
    marginBottom: spacing.md,
  },
  detailLabel: {
    color: colors.mutedText,
    fontSize: 12,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  detailValue: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  moduleCard: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  moduleRow: {
    marginBottom: spacing.md,
  },
  moduleName: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  moduleHint: {
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
});
