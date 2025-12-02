import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Container, Card, Button } from '../../components/common';
import { Header } from '../../components/layout';
import { useAuth } from '../../hooks/useAuth';
import { theme } from '@infrastructure/theme';

const HomeScreen: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <Container>
      <Header title="Home" />
      <ScrollView style={styles.content}>
        <Card style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>Welcome, {user?.name || 'User'}!</Text>
          <Text style={styles.welcomeText}>
            This is your home screen. You can navigate to different sections using the bottom tabs.
          </Text>
        </Card>

        <Card style={styles.infoCard}>
          <Text style={styles.infoTitle}>User Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email:</Text>
            <Text style={styles.infoValue}>{user?.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Name:</Text>
            <Text style={styles.infoValue}>{user?.name}</Text>
          </View>
        </Card>

        <Card style={styles.actionsCard}>
          <Text style={styles.actionsTitle}>Quick Actions</Text>
          <Button
            title="View Products"
            onPress={() => {}}
            variant="primary"
            style={styles.actionButton}
          />
          <Button
            title="View Profile"
            onPress={() => {}}
            variant="outline"
            style={styles.actionButton}
          />
          <Button
            title="Logout"
            onPress={logout}
            variant="text"
            style={styles.actionButton}
          />
        </Card>
      </ScrollView>
    </Container>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: theme.spacing.md,
  },
  welcomeCard: {
    marginBottom: theme.spacing.md,
  },
  welcomeTitle: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  welcomeText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.fontSize.md * theme.typography.lineHeight.normal,
  },
  infoCard: {
    marginBottom: theme.spacing.md,
  },
  infoTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },
  infoLabel: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.secondary,
    fontWeight: theme.typography.fontWeight.medium,
  },
  infoValue: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
  },
  actionsCard: {
    marginBottom: theme.spacing.md,
  },
  actionsTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  actionButton: {
    marginBottom: theme.spacing.sm,
  },
});

export default HomeScreen;

