// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FormScreen from './FormScreen';
import ConfirmationScreen from './ConfirmationScreen';



const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Form">
        <Stack.Screen 
          name="Form" 
          component={FormScreen} 
          options={{ title: 'Student Form' }} 
        />
        <Stack.Screen 
          name="Confirmation" 
          component={ConfirmationScreen} 
          options={{ title: 'Confirmation' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
