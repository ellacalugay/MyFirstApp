import React from 'react';
import { StatusBar } from 'expo-status-bar';

// Import your Onboarding component
import Onboarding from './components/Onboarding';

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <Onboarding />
    </>
  );
}