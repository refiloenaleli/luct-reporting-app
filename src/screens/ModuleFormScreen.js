import React, { useEffect, useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Card from '../components/Card';
import CustomButton from '../components/CustomButton';
import InputField from '../components/InputField';
import OptionField from '../components/OptionField';
import { useAuth } from '../hooks/useAuth';
import {
  buildSuggestedReportValues,
  canCreateEntry,
  canEditEntry,
  createEmptyModuleData,
  createModuleEntry,
  findCourseAssignmentByCodeForLecturer,
  getModuleDefinition,
  mapEntryToFormData,
  updateModuleEntry,
  validateModuleData,
} from '../services/moduleService';
import commonStyles from '../styles/commonStyles';
import { colors, spacing } from '../styles/theme';

export default function ModuleFormScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { user, userProfile } = useAuth();
  const { moduleId, entry } = route.params;
  const moduleDefinition = getModuleDefinition(moduleId);
  const [formData, setFormData] = useState(
    entry ? mapEntryToFormData(moduleId, entry) : createEmptyModuleData(moduleId, user, userProfile)
  );
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isEditing = Boolean(entry);
  const canCreate = canCreateEntry(moduleId, {
    role: userProfile?.role,
    user,
    userProfile,
  });
  const canEdit = canEditEntry(moduleId, {
    role: userProfile?.role,
    user,
    userProfile,
    entry,
  });

  const title = useMemo(
    () => (isEditing ? `Edit ${moduleDefinition.singularTitle}` : `New ${moduleDefinition.singularTitle}`),
    [isEditing, moduleDefinition.singularTitle]
  );

  const subtitle = useMemo(
    () =>
      isEditing
        ? `Make any changes below and save when you are ready.`
        : `Fill in the details below to continue.`,
    [isEditing, moduleDefinition.singularTitle]
  );

  useEffect(() => {
    if (moduleId !== 'lecturerReports') {
      return undefined;
    }

    let active = true;

    async function applyAssignmentDefaults() {
      if (!formData.courseCode || !user?.email) {
        return;
      }

      const assignment = await findCourseAssignmentByCodeForLecturer(formData.courseCode, user.email);

      if (!active || !assignment) {
        return;
      }

      const suggestedValues = buildSuggestedReportValues(assignment, userProfile);

      setFormData((current) => {
        const nextValues = { ...current };

        Object.entries(suggestedValues).forEach(([key, value]) => {
          if (!String(current[key] ?? '').trim()) {
            nextValues[key] = value;
          }
        });

        return nextValues;
      });
    }

    applyAssignmentDefaults();

    return () => {
      active = false;
    };
  }, [formData.courseCode, moduleId, user?.email, userProfile]);

  const handleChange = (key, value) => {
    setFormData((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const handleSubmit = async () => {
    const validationErrors = validateModuleData(moduleId, formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) {
      Alert.alert('Check your details', 'Please review the highlighted fields and try again.');
      return;
    }

    try {
      setSubmitting(true);

      if (isEditing) {
        await updateModuleEntry(moduleId, entry.id, formData);
        Alert.alert('Saved', 'Your changes have been updated.');
      } else {
        await createModuleEntry(moduleId, formData, user, userProfile);
        Alert.alert('Saved', `${moduleDefinition.singularTitle} added successfully.`);
      }

      navigation.goBack();
    } catch (error) {
      Alert.alert('Could not save', 'Please try again in a moment.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={commonStyles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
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
        <Text style={commonStyles.title}>{title}</Text>
        <Text style={commonStyles.subtitle}>{subtitle}</Text>

        {!isEditing && !canCreate ? (
          <Card style={styles.formCard}>
            <Text style={styles.lockedTitle}>View only</Text>
            <Text style={styles.lockedText}>
              This section is available to view, but it cannot be updated from this account.
            </Text>
            <CustomButton title="Go Back" variant="secondary" onPress={() => navigation.goBack()} />
          </Card>
        ) : isEditing && !canEdit ? (
          <Card style={styles.formCard}>
            <Text style={styles.lockedTitle}>This item cannot be changed here</Text>
            <Text style={styles.lockedText}>
              Only the right account can make changes to this item.
            </Text>
            <CustomButton title="Go Back" variant="secondary" onPress={() => navigation.goBack()} />
          </Card>
        ) : (
          <Card style={styles.formCard}>
            {(moduleDefinition.fields || []).map((field) =>
              field.type === 'select' ? (
                <OptionField
                  key={field.key}
                  label={field.label}
                  value={formData[field.key]}
                  options={field.options}
                  onChange={(value) => handleChange(field.key, value)}
                  error={errors[field.key]}
                />
              ) : (
                <InputField
                  key={field.key}
                  label={field.label}
                  value={formData[field.key]}
                  onChangeText={(value) => handleChange(field.key, value)}
                  placeholder={field.placeholder}
                  keyboardType={field.keyboardType}
                  multiline={field.multiline}
                  autoCapitalize={field.autoCapitalize}
                  error={errors[field.key]}
                />
              )
            )}

            <CustomButton
              title={isEditing ? 'Save Changes' : moduleDefinition.createButtonLabel || 'Save'}
              onPress={handleSubmit}
              loading={submitting}
            />
          </Card>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  formCard: {
    marginTop: spacing.md,
  },
  lockedTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  lockedText: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
});
