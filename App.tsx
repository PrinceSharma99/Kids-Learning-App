import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { AppNavigator } from './src/navigation/AppNavigator';
import { ProgressProvider } from './src/context/ProgressContext';
import { VoiceProvider } from './src/context/VoiceContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <ProgressProvider>
        <VoiceProvider>
          <NavigationContainer>
            <StatusBar style="auto" />
            <AppNavigator />
          </NavigationContainer>
        </VoiceProvider>
      </ProgressProvider>
    </SafeAreaProvider>
  );
}

