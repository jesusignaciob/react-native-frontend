import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { theme } from '@infrastructure/theme';

interface HeaderProps {
  title: string;
  leftAction?: {
    icon?: React.ReactNode;
    onPress: () => void;
  };
  rightAction?: {
    icon?: React.ReactNode;
    onPress: () => void;
  };
  style?: ViewStyle;
}

const Header: React.FC<HeaderProps> = ({ title, leftAction, rightAction, style }) => {
  return (
    <View style={[styles.header, style]}>
      <View style={styles.leftSection}>
        {leftAction && (
          <TouchableOpacity onPress={leftAction.onPress} style={styles.actionButton}>
            {leftAction.icon}
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.rightSection}>
        {rightAction && (
          <TouchableOpacity onPress={rightAction.onPress} style={styles.actionButton}>
            {rightAction.icon}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.background.default,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  leftSection: {
    width: 40,
    alignItems: 'flex-start',
  },
  rightSection: {
    width: 40,
    alignItems: 'flex-end',
  },
  title: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    flex: 1,
    textAlign: 'center',
  },
  actionButton: {
    padding: theme.spacing.xs,
  },
});

export default Header;

