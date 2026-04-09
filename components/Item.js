import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Item({ nome }) {
  return (
    <View style={styles.item}>
      <Text>{nome}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 10,
    borderBottomWidth: 1,
  },
});
