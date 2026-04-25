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
  formatTimestamp,
  getModuleSummary,
  getRoleWorkspaceModules,
  subscribeToModuleEntries,
} from '../services/moduleService';
import { ROLE_LABELS } from '../services/userService';
import commonStyles from '../styles/commonStyles';
import { colors, spacing } from '../styles/theme';

function getTimestampNumber(value) {
  if (value && typeof value.toDate === 'function') {
    return value.toDate().getTime();
  }

  return 0;
}

const ROLE_COPY = {
  student: {
    title: 'Student Hub',
    text: 'Catch up on lecture updates, check attendance summaries, and share feedback on your learning experience.',
  },
  lecturer: {
    title: 'Lecturer Hub',
    text: 'Stay on top of your classes, submit weekly reports, and keep an eye on feedback and attendance.',
  },
  prl: {
    title: 'PRL Hub',
    text: 'Review teaching activity, follow up on reports, and keep delivery quality on track across the stream.',
  },
  pl: {
    title: 'Programme Hub',
    text: 'Manage course planning, monitor teaching activity, and keep the wider programme moving smoothly.',
  },
};

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { user, userProfile } = useAuth();
  const [workspaceEntries, setWorkspaceEntries] = useState({});
  const [loadedModules, setLoadedModules] = useState({});
  const accessibleModules = useMemo(
    () => getRoleWorkspaceModules(userProfile?.role || ''),
    [userProfile?.role]
  );

  useEffect(() => {
    if (!accessibleModules.length) {
      setWorkspaceEntries({});
      setLoadedModules({});
      return undefined;
    }

    setLoadedModules({});

    const unsubscribers = accessibleModules.map((moduleDefinition) =>
      subscribeToModuleEntries(
        moduleDefinition.id,
        (entries) => {
          setWorkspaceEntries((current) => ({
            ...current,
            [moduleDefinition.id]: filterEntriesForContext(moduleDefinition.id, entries, {
              role: userProfile?.role,
              user,
              userProfile,
            }),
          }));
          setLoadedModules((current) => ({ ...current, [moduleDefinition.id]: true }));
        },
        () => {
          setWorkspaceEntries((current) => ({
            ...current,
            [moduleDefinition.id]: [],
          }));
          setLoadedModules((current) => ({ ...current, [moduleDefinition.id]: true }));
        }
      )
    );

    return () => unsubscribers.forEach((unsubscribe) => unsubscribe && unsubscribe());
  }, [accessibleModules, user, userProfile]);

  const totalEntries = useMemo(
    () =>
      Object.values(workspaceEntries).reduce(
        (total, entries) => total + (Array.isArray(entries) ? entries.length : 0),
        0
      ),
    [workspaceEntries]
  );

  const myEntries = useMemo(
    () =>
      Object.values(workspaceEntries).reduce(
        (total, entries) =>
          total +
          (Array.isArray(entries)
            ? entries.filter((entry) => entry.createdBy === user?.uid).length
            : 0),
        0
      ),
    [user?.uid, workspaceEntries]
  );

  const recentActivity = useMemo(() => {
    const activity = accessibleModules.flatMap((moduleDefinition) =>
      (workspaceEntries[moduleDefinition.id] || []).map((entry) => ({
        ...entry,
        moduleTitle: moduleDefinition.title,
        moduleId: moduleDefinition.id,
      }))
    );

    return activity
      .sort((left, right) => getTimestampNumber(right.createdAt) - getTimestampNumber(left.createdAt))
      .slice(0, 4);
  }, [accessibleModules, workspaceEntries]);

  const primaryCreateModule = accessibleModules.find((moduleDefinition) =>
    canCreateEntry(moduleDefinition.id, {
      role: userProfile?.role,
      user,
      userProfile,
    })
  );
  const workspaceCopy = ROLE_COPY[userProfile?.role] || {
    title: 'Your Hub',
    text: 'Open your tools and keep everything up to date.',
  };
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
      <BrandHeader subtitle="Your academic space for classes, reports, updates, and feedback." />
      <Text style={commonStyles.title}>Welcome back</Text>
      <Text style={commonStyles.subtitle}>
        {userProfile?.name || 'User'} | {ROLE_LABELS[userProfile?.role] || 'Account'}
      </Text>

      <Card style={commonStyles.cardGap}>
        <Text style={styles.heroLabel}>Overview</Text>
        <Text style={styles.heroTitle}>{workspaceCopy.title}</Text>
        <Text style={styles.heroText}>{workspaceCopy.text}</Text>
        <View style={styles.heroActions}>
          <CustomButton
            title="Open My Tools"
            onPress={() => navigation.navigate('Workspace')}
            style={styles.heroButton}
            icon={<Ionicons name="grid-outline" size={18} color="#101114" />}
          />
          {primaryCreateModule ? (
            <CustomButton
              title={primaryCreateModule.createButtonLabel || 'Create'}
              variant="secondary"
              onPress={() =>
                navigation.navigate('ModuleForm', {
                  moduleId: primaryCreateModule.id,
                })
              }
              style={styles.heroButton}
            />
          ) : null}
        </View>
      </Card>

      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{accessibleModules.length}</Text>
          <Text style={styles.statLabel}>Tools</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{totalEntries}</Text>
          <Text style={styles.statLabel}>Available Items</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{myEntries}</Text>
          <Text style={styles.statLabel}>Added By You</Text>
        </Card>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={commonStyles.sectionTitle}>Your Tools</Text>
      </View>

      <View style={styles.moduleList}>
        {accessibleModules.map((moduleDefinition) => (
          <Card key={moduleDefinition.id} style={styles.moduleCard}>
            <View style={styles.moduleTopRow}>
              <Ionicons name={moduleDefinition.icon} size={18} color={colors.accent} />
              <Text style={styles.moduleTitle}>{moduleDefinition.title}</Text>
            </View>
            <Text style={styles.moduleDescription}>{moduleDefinition.description}</Text>
            <CustomButton
              title="Open"
              variant="secondary"
              onPress={() =>
                navigation.navigate('ModuleRecords', {
                  moduleId: moduleDefinition.id,
                  title: moduleDefinition.title,
                })
              }
            />
          </Card>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={commonStyles.sectionTitle}>Recent Activity</Text>
      </View>

      {isLoading ? (
        <Card style={[commonStyles.emptyCard, styles.loadingCard]}>
          <Ionicons name="time-outline" size={22} color={colors.accent} />
          <Text style={commonStyles.emptyTitle}>Getting things ready</Text>
          <Text style={commonStyles.emptyText}>
            Your latest updates will appear here in a moment.
          </Text>
        </Card>
      ) : recentActivity.length ? (
        recentActivity.map((entry) => {
          const summary = getModuleSummary(entry.moduleId, entry);

          return (
            <Card key={`${entry.moduleId}-${entry.id}`} style={styles.activityCard}>
              <Text style={styles.activityModule}>{entry.moduleTitle}</Text>
              <Text style={styles.activityTitle}>{summary.title}</Text>
              <Text style={styles.activityLine}>{summary.lines.find(Boolean)}</Text>
              <Text style={styles.activityMeta}>{formatTimestamp(entry.createdAt, true)}</Text>
            </Card>
          );
        })
      ) : (
        <Card style={commonStyles.emptyCard}>
          <Text style={commonStyles.emptyTitle}>No activity yet</Text>
          <Text style={commonStyles.emptyText}>
            Once you start using your tools, your recent updates will show up here.
          </Text>
        </Card>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  heroLabel: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  heroText: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.sm,
  },
  heroActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  heroButton: {
    flex: 1,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  statCard: {
    flex: 1,
  },
  statValue: {
    color: colors.accent,
    fontSize: 24,
    fontWeight: '700',
  },
  statLabel: {
    color: colors.mutedText,
    fontSize: 12,
    marginTop: spacing.xs,
  },
  sectionHeader: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  moduleList: {
    gap: spacing.sm,
  },
  moduleCard: {
    gap: spacing.sm,
  },
  moduleTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  moduleTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  moduleDescription: {
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 19,
  },
  activityCard: {
    marginBottom: spacing.sm,
  },
  loadingCard: {
    gap: spacing.xs,
  },
  activityModule: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  activityTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  activityLine: {
    color: colors.mutedText,
    fontSize: 13,
    marginTop: 6,
  },
  activityMeta: {
    color: colors.mutedText,
    fontSize: 12,
    marginTop: spacing.sm,
  },
});
