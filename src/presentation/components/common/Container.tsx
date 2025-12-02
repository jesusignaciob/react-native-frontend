import React from 'react';
import { View, StyleSheet, ViewStyle, SafeAreaView } from 'react-native';
import { theme } from '@infrastructure/theme';

interface ContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  safeArea?: boolean;
  padding?: keyof typeof theme.spacing;
}

const Container: React.FC<ContainerProps> = ({
  children,
  style,
  safeArea = true,
  padding = 'md',
}) => {
  const containerStyle = [
    styles.container,
    { padding: theme.spacing[padding] },
    style,
  ];

  if (safeArea) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={containerStyle}>{children}</View>
      </SafeAreaView>
    );
  }

  return <View style={containerStyle}>{children}</View>;
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background.paper,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.paper,
  },
});

export default Container;

