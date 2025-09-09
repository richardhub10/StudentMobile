
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';

export default function FormScreen({ navigation }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const [year, setYear] = useState('');

  const onSubmit = () => {
    if (!firstName || !lastName || !studentId) {
      Alert.alert('Validation', 'Please fill in First name, Last name, and Student ID');
      return;
    }

    const data = { firstName, lastName, studentId, email, course, year };
    navigation.navigate('Confirmation', { data });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>First Name</Text>
        <TextInput style={styles.input} value={firstName} onChangeText={setFirstName} placeholder="First name" autoCapitalize="words" autoCorrect={false} />

        <Text style={styles.label}>Last Name</Text>
        <TextInput style={styles.input} value={lastName} onChangeText={setLastName} placeholder="Last name" autoCapitalize="words" autoCorrect={false} />

        <Text style={styles.label}>Student ID</Text>
        <TextInput style={styles.input} value={studentId} onChangeText={setStudentId} placeholder="e.g. S2025001" autoCapitalize="characters" />

        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="email@example.com" keyboardType="email-address" />

        <Text style={styles.label}>Course</Text>
        <TextInput style={styles.input} value={course} onChangeText={setCourse} placeholder="Course" />

        <Text style={styles.label}>Year</Text>
        <TextInput style={styles.input} value={year} onChangeText={setYear} placeholder="Year" keyboardType="numeric" />

        <View style={styles.buttonContainer}>
          <Button title="Submit" onPress={onSubmit} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    marginTop: 12,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 10,
    marginTop: 6,
  },
  buttonContainer: {
    marginTop: 20,
  },
});
