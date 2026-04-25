import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Card from '../components/Card';
import CustomButton from '../components/CustomButton';
import InputField from '../components/InputField';
import { useAuth } from '../hooks/useAuth';
import { ROLE_LABELS, ROLE_OPTIONS } from '../services/userService';
import commonStyles from '../styles/commonStyles';
import { colors, radius, spacing } from '../styles/theme';

const logo = require('../../assets/images/limkokwing logo.jpg');

const initialRegisterForm = {
  name: '',
  email: '',
  password: '',
  role: 'student',
};

function formatAuthError(error) {
  const messages = {
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/weak-password': 'Password should be at least 6 characters.',
  };

  return messages[error.code] || 'Please try again.';
}

export default function AuthScreen() {
  const insets = useSafeAreaInsets();
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState('login');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState(initialRegisterForm);
  const [loading, setLoading] = useState(false);

  const isRegister = mode === 'register';
  const selectedRole = useMemo(
    () => ROLE_LABELS[registerForm.role] || 'Student',
    [registerForm.role]
  );

  const handleLogin = async () => {
    if (!loginForm.email.trim() || !loginForm.password.trim()) {
      Alert.alert('Missing details', 'Enter your email and password to continue.');
      return;
    }

    setLoading(true);

    try {
      await signIn(loginForm.email, loginForm.password);
    } catch (error) {
      Alert.alert('Sign in failed', formatAuthError(error));
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (
      !registerForm.name.trim() ||
      !registerForm.email.trim() ||
      !registerForm.password.trim()
    ) {
      Alert.alert('Missing details', 'Complete your name, email, and password first.');
      return;
    }

    setLoading(true);

    try {
      await signUp(registerForm);
    } catch (error) {
      Alert.alert('Account setup failed', formatAuthError(error));
    } finally {
      setLoading(false);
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
          styles.content,
          {
            paddingTop: insets.top + spacing.md,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Image source={logo} style={styles.logo} resizeMode="cover" />
          <View style={styles.heroCopy}>
            <Text style={styles.heroTag}>LIMKOKWING</Text>
            <Text style={commonStyles.title}>Academic Hub</Text>
            <Text style={commonStyles.subtitle}>
              Keep up with classes, reports, updates, and feedback in one simple place.
            </Text>
          </View>
        </View>

        <Card style={styles.formCard}>
          <View style={styles.modeRow}>
            <Pressable
              style={[styles.modeButton, !isRegister && styles.modeButtonActive]}
              onPress={() => setMode('login')}
            >
              <Text style={[styles.modeText, !isRegister && styles.modeTextActive]}>
                Sign In
              </Text>
            </Pressable>
            <Pressable
              style={[styles.modeButton, isRegister && styles.modeButtonActive]}
              onPress={() => setMode('register')}
            >
              <Text style={[styles.modeText, isRegister && styles.modeTextActive]}>
                Create Account
              </Text>
            </Pressable>
          </View>

          {isRegister ? (
            <>
              <InputField
                label="Full Name"
                value={registerForm.name}
                onChangeText={(value) =>
                  setRegisterForm((current) => ({ ...current, name: value }))
                }
                placeholder="Your full name"
                autoCapitalize="words"
              />
              <InputField
                label="Email"
                value={registerForm.email}
                onChangeText={(value) =>
                  setRegisterForm((current) => ({ ...current, email: value }))
                }
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <InputField
                label="Password"
                value={registerForm.password}
                onChangeText={(value) =>
                  setRegisterForm((current) => ({ ...current, password: value }))
                }
                placeholder="Create a password"
                secureTextEntry
                autoCapitalize="none"
              />

              <Text style={styles.roleLabel}>Choose your account type</Text>
              <View style={styles.roleGrid}>
                {ROLE_OPTIONS.map((option) => {
                  const selected = option.value === registerForm.role;

                  return (
                    <Pressable
                      key={option.value}
                      style={[styles.roleCard, selected && styles.roleCardSelected]}
                      onPress={() =>
                        setRegisterForm((current) => ({
                          ...current,
                          role: option.value,
                        }))
                      }
                    >
                      <Text style={[styles.roleTitle, selected && styles.roleTitleSelected]}>
                        {option.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <View style={styles.summaryBox}>
                <Text style={styles.summaryLabel}>You are joining as</Text>
                <Text style={styles.summaryTitle}>{selectedRole}</Text>
              </View>

              <CustomButton
                title="Create Account"
                onPress={handleRegister}
                loading={loading}
              />
            </>
          ) : (
            <>
              <InputField
                label="Email"
                value={loginForm.email}
                onChangeText={(value) =>
                  setLoginForm((current) => ({ ...current, email: value }))
                }
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <InputField
                label="Password"
                value={loginForm.password}
                onChangeText={(value) =>
                  setLoginForm((current) => ({ ...current, password: value }))
                }
                placeholder="Your password"
                secureTextEntry
                autoCapitalize="none"
              />
              <CustomButton title="Sign In" onPress={handleLogin} loading={loading} />
            </>
          )}
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
    minHeight: '100%',
  },
  hero: {
    marginBottom: spacing.lg,
  },
  logo: {
    width: '100%',
    height: 180,
    borderRadius: radius.xl,
    marginBottom: spacing.md,
  },
  heroCopy: {
    gap: spacing.xs,
  },
  heroTag: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  formCard: {
    gap: spacing.sm,
  },
  modeRow: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: 4,
    marginBottom: spacing.sm,
  },
  modeButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  modeButtonActive: {
    backgroundColor: colors.accent,
  },
  modeText: {
    color: colors.mutedText,
    fontSize: 14,
    fontWeight: '600',
  },
  modeTextActive: {
    color: colors.background,
  },
  roleLabel: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  roleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  roleCard: {
    width: '47%',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  roleCardSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
  },
  roleTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  roleTitleSelected: {
    color: colors.accent,
  },
  summaryBox: {
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    color: colors.mutedText,
    fontSize: 12,
    marginBottom: 4,
  },
  summaryTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
});
