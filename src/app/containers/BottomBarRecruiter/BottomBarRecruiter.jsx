import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import COLORS from 'constants/colors';
import { RecruiterHome } from '../RecruiterHome/RecruiterHome';
// import RecruiterProfile from '../Profile/RecruiterProfile';
import CVTheque from '../CVTheque/CVTheque';



const Tab = createBottomTabNavigator();

const BottomBarRecruiter = () => {
  return (
    <Tab.Navigator
      tabBarOptions={{
        inactiveTintColor: COLORS.DARK_GREY,
        activeTintColor: COLORS.BLUE,
      }}
    >
      <Tab.Screen
        name="RecruiterHome"
        component={RecruiterHome}
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="home"
              color={color}
              size={35}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Test"
        component={RecruiterHome}
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="message"
              color={color}
              size={35}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Test2"
        component={RecruiterHome}
        options={{

          tabBarLabel: () => null,
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="file"
              color={color}
              size={35}
            />
          ),
          tabBarOptions: {
            showLabel: false,
          },
        }}
      />
      <Tab.Screen
        name="Test3"
        component={CVTheque}
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="bookshelf"
              color={color}
              size={35}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomBarRecruiter;
