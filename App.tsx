import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { TouchableOpacity, Text } from "react-native";

import Home from "./Screens/home";
import UserList from "./Screens/userList";
import Profile from "./Screens/profile";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator initialRouteName="Home">
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen 
          name="UserList" 
          component={UserList} 
          options={({ navigation }) => ({
            headerLeft: () => (
              <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                <Text style={{ marginLeft: 10, color: 'blue' }}>Back</Text>
              </TouchableOpacity>
            ),
          })}
        />
        <Tab.Screen 
          name="Profile" 
          component={Profile} 
          options={({ navigation }) => ({
            headerLeft: () => (
              <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                <Text style={{ marginLeft: 10, color: 'blue' }}>Back</Text>
              </TouchableOpacity>
            ),
          })}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}