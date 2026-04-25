import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BrandHeader from '../components/BrandHeader';
import Card from '../components/Card';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../hooks/useAuth';
import {
  canCreateEntry,
  filterEntriesForContext,
  getRoleWorkspaceModules,
  subscribeToModuleEntries,
} from '../services/moduleService';
import commonStyles from '../styles/commonStyles';
import { colors, spacing } from '../styles/theme';

export default function ModuleHubScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { user, userProfile } = useAuth();
  const [moduleCounts, setModuleCounts] = useState({});
  const [loadedModules, setLoadedModules] = useState({});
  const accessibleModules = useMemo(
    () => getRoleWorkspaceModules(userProfile?.role || ''),
    [userProfile?.role]
  );

  useEffect(() => {
    if (!accessibleModules.length) {
      setModuleCounts({});
      setLoadedModules({});
      return undefined;
    }

    setLoadedModules({});

    const unsubscribers = accessibleModules.map((moduleDefinition) =>
      subscribeToModuleEntries(
        moduleDefinition.id,
        (entries) => {
          const visibleEntries = filterEntriesForContext(moduleDefinition.id, entries, {
            role: userProfile?.role,
            user,
            userProfile,
          });

          setModuleCounts((current) => ({
            ...current,
            [moduleDefinition.id]: visibleEntries.length,
          }));
          setLoadedModules((current) => ({ ...current, [moduleDefinition.id]: true }));
        },
        () => {
          setModuleCounts((current) => ({
            ...current,
            [moduleDefinition.id]: 0,
          }));
          setLoadedModules((current) => ({ ...current, [moduleDefinition.id]: true }));
        }
      )
    );

    return () => unsubscribers.forEach((unsubscribe) => unsubscribe && unsubscribe());
  }, [accessibleModules, user, userProfile]);

  const isLoading =
    accessibleModules.length > 0 && Object.keys(loadedModules).length < accessibleModules.length;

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
      <BrandHeader subtitle="Everything available to your account, all in one place." />
      <Text style={commonStyles.title}>My Tools</Text>
      <Text style={commonStyles.subtitle}>
        Open the sections available in your account.
      </Text>

      {isLoading ? (
        <Card style={commonStyles.emptyCard}>
          <Text style={commonStyles.emptyTitle}>Loading your tools</Text>
          <Text style={commonStyles.emptyText}>
            This only takes a moment.
          </Text>
        </Card>
      ) : (
        <View style={styles.moduleList}>
          {accessibleModules.map((moduleDefinition) => {
            const canCreate = canCreateEntry(moduleDefinition.id, {
              role: userProfile?.role,
              user,
              userProfile,
            });

            return (
              <Card key={moduleDefinition.id} style={styles.moduleCard}>
                <View style={styles.moduleTopRow}>
                  <View style={styles.iconWrap}>
                    <Ionicons name={moduleDefinition.icon} size={20} color={colors.accent} />
                  </View>
                  <View style={styles.moduleCopy}>
                    <Text style={styles.moduleTitle}>{moduleDefinition.title}</Text>
                    <Text style={styles.moduleDescription}>{moduleDefinition.description}</Text>
                  </View>
                </View>

                <Text style={styles.moduleCount}>
                  {moduleCounts[moduleDefinition.id] ?? 0} items
                </Text>

                <View style={styles.actionRow}>
                  <CustomButton
                    title="Open"
                    variant="secondary"
                    style={styles.actionButton}
                    onPress={() =>
                      navigation.navigate('ModuleRecords', {
                        moduleId: moduleDefinition.id,
                        title: moduleDefinition.title,
                      })
                    }
                  />
                  {canCreate ? (
                    <CustomButton
                      title={moduleDefinition.createButtonLabel || 'New'}
                      style={styles.actionButton}
                      onPress={() =>
                        navigation.navigate('ModuleForm', {
                          moduleId: moduleDefinition.id,
                        })
                      }
                    />
                  ) : null}
                </View>
              </Card>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  moduleList: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  moduleCard: {
    gap: spacing.md,
  },
  moduleTopRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moduleCopy: {
    flex: 1,
  },
  moduleTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
  },
  moduleDescription: {
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  moduleCount: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: '700',
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
});
