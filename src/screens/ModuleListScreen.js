import React, { useEffect, useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BrandHeader from '../components/BrandHeader';
import Card from '../components/Card';
import CustomButton from '../components/CustomButton';
import InputField from '../components/InputField';
import { useAuth } from '../hooks/useAuth';
import { exportModuleEntries } from '../services/exportService';
import {
  canCreateEntry,
  canDeleteEntry,
  canEditEntry,
  deleteModuleEntry,
  filterEntriesForContext,
  formatTimestamp,
  getModuleDefinition,
  getModuleSummary,
  searchModuleEntries,
  subscribeToModuleEntries,
} from '../services/moduleService';
import commonStyles from '../styles/commonStyles';
import { colors, spacing } from '../styles/theme';

export default function ModuleListScreen({ navigation, route, moduleId: fixedModuleId, titleOverride }) {
  const insets = useSafeAreaInsets();
  const { user, userProfile } = useAuth();
  const moduleId = fixedModuleId || route.params?.moduleId;
  const moduleDefinition = getModuleDefinition(moduleId);
  const [entries, setEntries] = useState([]);
  const [search, setSearch] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [hasLoadError, setHasLoadError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setHasLoadError(false);

    const unsubscribe = subscribeToModuleEntries(
      moduleId,
      (nextEntries) => {
        setEntries(nextEntries);
        setLoading(false);
      },
      () => {
        setEntries([]);
        setLoading(false);
        setHasLoadError(true);
      }
    );
    return unsubscribe;
  }, [moduleId]);

  const visibleEntries = useMemo(
    () =>
      filterEntriesForContext(moduleId, entries, {
        role: userProfile?.role,
        user,
        userProfile,
      }),
    [entries, moduleId, user, userProfile]
  );

  const filteredEntries = useMemo(
    () => searchModuleEntries(moduleId, visibleEntries, search),
    [moduleId, search, visibleEntries]
  );

  const handleDelete = (entryId) => {
    Alert.alert(
      `Delete ${moduleDefinition.singularTitle.toLowerCase()}`,
      'This will be removed permanently.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              setDeletingId(entryId);
              await deleteModuleEntry(moduleId, entryId);
            } catch (error) {
              Alert.alert('Could not delete', 'Please try again in a moment.');
            } finally {
              setDeletingId(null);
            }
          },
        },
      ]
    );
  };

  const handleExport = async () => {
    try {
      setExporting(true);
      await exportModuleEntries(moduleId, filteredEntries);
    } catch (error) {
      Alert.alert('Export unavailable', 'Please try again in a moment.');
    } finally {
      setExporting(false);
    }
  };

  const canCreate = canCreateEntry(moduleId, {
    role: userProfile?.role,
    user,
    userProfile,
  });

  return (
    <ScrollView
      style={commonStyles.screen}
      contentContainerStyle={[
        commonStyles.content,
        {
          paddingTop: insets.top + spacing.md,
          paddingBottom: insets.bottom + spacing.xl,
        },
      ]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <BrandHeader subtitle="Stay organised and keep your work up to date." />
      <View style={styles.headerRow}>
        <View style={styles.headerCopy}>
          <Text style={commonStyles.title}>{titleOverride || moduleDefinition.title}</Text>
          <Text style={commonStyles.subtitle}>{moduleDefinition.description}</Text>
        </View>
        <View style={styles.headerActions}>
          <CustomButton
            title="Export"
            variant="secondary"
            loading={exporting}
            onPress={handleExport}
            style={styles.headerButton}
            icon={<Ionicons name="download-outline" size={18} color={colors.text} />}
          />
          {canCreate ? (
            <CustomButton
              title={moduleDefinition.createButtonLabel || 'New'}
              onPress={() =>
                navigation.navigate('ModuleForm', {
                  moduleId,
                })
              }
              style={styles.headerButton}
              icon={<Ionicons name="add" size={18} color="#101114" />}
            />
          ) : null}
        </View>
      </View>

      <InputField
        label={`Search ${moduleDefinition.title}`}
        value={search}
        onChangeText={setSearch}
        placeholder={moduleDefinition.searchPlaceholder}
        autoCapitalize="none"
      />

      {loading ? (
        <Card style={commonStyles.emptyCard}>
          <Text style={commonStyles.emptyTitle}>Loading {moduleDefinition.title.toLowerCase()}</Text>
          <Text style={commonStyles.emptyText}>Please wait a moment.</Text>
        </Card>
      ) : hasLoadError ? (
        <Card style={commonStyles.emptyCard}>
          <Text style={commonStyles.emptyTitle}>Something went wrong</Text>
          <Text style={commonStyles.emptyText}>
            We could not load this section right now. Please reopen it and try again.
          </Text>
        </Card>
      ) : filteredEntries.length ? (
        filteredEntries.map((entry) => {
          const summary = getModuleSummary(moduleId, entry);
          const canEdit = canEditEntry(moduleId, {
            role: userProfile?.role,
            user,
            userProfile,
            entry,
          });
          const canDelete = canDeleteEntry(moduleId, {
            role: userProfile?.role,
            user,
            userProfile,
            entry,
          });

          return (
            <Card key={entry.id} style={styles.entryCard}>
              <View style={styles.topRow}>
                <Text style={styles.badge}>{summary.badge}</Text>
                <Text style={styles.timestamp}>{formatTimestamp(entry.createdAt, true)}</Text>
              </View>

              <Text style={styles.entryTitle}>{summary.title}</Text>

              {summary.lines.filter(Boolean).map((line, index) => (
                <Text
                  key={`${entry.id}-${index}`}
                  style={[styles.entryLine, index === summary.lines.length - 1 && styles.entryBody]}
                >
                  {line}
                </Text>
              ))}

              {canEdit || canDelete ? (
                <View style={styles.actionRow}>
                  {canEdit ? (
                    <CustomButton
                      title={moduleDefinition.editButtonLabel || 'Edit'}
                      variant="secondary"
                      style={styles.actionButton}
                      onPress={() =>
                        navigation.navigate('ModuleForm', {
                          moduleId,
                          entry,
                        })
                      }
                    />
                  ) : null}
                  {canDelete ? (
                    <CustomButton
                      title="Delete"
                      variant="danger"
                      loading={deletingId === entry.id}
                      style={styles.actionButton}
                      onPress={() => handleDelete(entry.id)}
                    />
                  ) : null}
                </View>
              ) : null}
            </Card>
          );
        })
      ) : (
        <Card style={commonStyles.emptyCard}>
          <Text style={commonStyles.emptyTitle}>
            {search.trim() ? `No matches in ${moduleDefinition.title.toLowerCase()}` : moduleDefinition.emptyTitle}
          </Text>
          <Text style={commonStyles.emptyText}>
            {search.trim()
              ? 'Try a different word or clear your search to see everything in this section.'
              : moduleDefinition.emptyText}
          </Text>
        </Card>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  headerCopy: {
    gap: 4,
  },
  headerActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  headerButton: {
    flex: 1,
  },
  entryCard: {
    marginTop: spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  badge: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '700',
  },
  timestamp: {
    color: colors.mutedText,
    fontSize: 12,
  },
  entryTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginTop: spacing.sm,
  },
  entryLine: {
    color: colors.mutedText,
    fontSize: 13,
    marginTop: 6,
  },
  entryBody: {
    color: colors.text,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  actionButton: {
    flex: 1,
  },
});
