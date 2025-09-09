
import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
  const { data } = route.params || {};

  if (!data) {
    return (
      <View style={styles.container}>
        <Text>No data received.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Submitted Data</Text>
      <Text style={styles.item}>First Name: {data.firstName || 'N/A'}</Text>
      <Text style={styles.item}>Last Name: {data.lastName || 'N/A'}</Text>
      <Text style={styles.item}>Student ID: {data.studentId || 'N/A'}</Text>
      <Text style={styles.item}>Email: {data.email || 'N/A'}</Text>
      <Text style={styles.item}>Course: {data.course || 'N/A'}</Text>
      <Text style={styles.item}>Year: {data.year || 'N/A'}</Text>

      <View style={{ marginTop: 20, alignItems: 'flex-start' }}>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  item: {
    marginTop: 8,
  },
});
// End of ConfirmationScreen.js