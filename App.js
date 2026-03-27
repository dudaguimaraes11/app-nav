import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';
import essagesScreen from './screens/MessagesScreen';

const Stack = createNativeStackNavigator(); 
const tab = createBottomTabNavigator();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }}></Stack.Screen>
      <Stack.Screen name="Perfil" component={ProfileScreen} options={{ headerShown: false }}></Stack.Screen>
    </Stack.Navigator>
  ); 
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          let iconName; 

          if (route.name === 'HomeTab') {
            iconName
          }

        })}
    </NavigationContainer>
  )
}