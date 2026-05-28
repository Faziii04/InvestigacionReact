import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Platform } from 'react-native';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

interface TabBarIconProps {
  /** Nombre del icono SF Symbol (solo iOS) */
  sfSymbol: string;
  /** Nombre del icono Ionicons (Android/Web) */
  ionicon: IoniconsName;
  size?: number;
  color: string;
}

/**
 * Componente cross-platform para iconos de la barra de tabs.
 *
 * - iOS: usa SF Symbols (expo-symbols) para iconos nativos
 * - Android/Web: usa Ionicons (@expo/vector-icons) como fallback
 *
 * Esto asegura que los iconos se vean correctamente en TODAS las plataformas.
 */
export function TabBarIcon({ sfSymbol, ionicon, size = 28, color }: TabBarIconProps) {
  if (Platform.OS === 'ios') {
    // En iOS usamos SF Symbols nativos
    const { SymbolView } = require('expo-symbols');
    return (
      <SymbolView
        weight="regular"
        tintColor={color}
        resizeMode="scaleAspectFit"
        name={sfSymbol}
        style={{ width: size, height: size }}
      />
    );
  }

  // En Android/Web usamos Ionicons
  return <Ionicons name={ionicon} size={size} color={color} />;
}
