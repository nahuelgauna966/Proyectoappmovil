import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ESTADO_COLORS } from '../services/constants';

export default function EstadoBadge({ estado }) {
  const colors = ESTADO_COLORS[estado] || { background: '#E0E0E0', text: '#757575' };

  return (
    <View style={[styles.badge, { backgroundColor: colors.background }]}>
      <Text style={[styles.text, { color: colors.text }]}>{estado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 13,
    fontWeight: '600',
  },
});
