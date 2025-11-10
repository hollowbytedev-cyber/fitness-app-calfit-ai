import React, { Component, ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CustomText } from '../custom-text/CustomText';
import { CustomView } from '../custom-view/CustomView';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class HeightPickerErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('HeightPicker Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <CustomView style={styles.errorContainer}>
          <CustomText type="secondaryDefault" textAlignment="center">
            Unable to load height picker. Please try again.
          </CustomText>
        </CustomView>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  errorContainer: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
});

