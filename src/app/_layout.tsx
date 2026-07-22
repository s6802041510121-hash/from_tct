import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { Platform, StyleSheet, View } from "react-native";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: "#7B4DE2",
        tabBarInactiveTintColor: "#777A9E",

        tabBarHideOnKeyboard: true,

        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabBarItem,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Counter",

          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              focused={focused}
              activeBackground="#FFD2E5"
              inactiveBackground="#EEE9F8"
            >
              <Ionicons
                name={focused ? "timer" : "timer-outline"}
                size={23}
                color={color}
              />
            </TabIcon>
          ),
        }}
      />

      <Tabs.Screen
        name="arith"
        options={{
          title: "Arith",

          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              focused={focused}
              activeBackground="#E2D4FF"
              inactiveBackground="#EEE9F8"
            >
              <Ionicons
                name={focused ? "calculator" : "calculator-outline"}
                size={23}
                color={color}
              />
            </TabIcon>
          ),
        }}
      />

      <Tabs.Screen
        name="form"
        options={{
          title: "CED Form",

          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              focused={focused}
              activeBackground="#CFEAFF"
              inactiveBackground="#EEE9F8"
            >
              <Ionicons
                name={focused ? "document-text" : "document-text-outline"}
                size={23}
                color={color}
              />
            </TabIcon>
          ),
        }}
      />
    </Tabs>
  );
}

type TabIconProps = {
  children: React.ReactNode;
  focused: boolean;
  activeBackground: string;
  inactiveBackground: string;
};

function TabIcon({
  children,
  focused,
  activeBackground,
  inactiveBackground,
}: TabIconProps) {
  return (
    <View
      style={[
        styles.iconContainer,
        {
          backgroundColor: focused
            ? activeBackground
            : inactiveBackground,
        },
        focused && styles.activeIconContainer,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",

    left: 14,
    right: 14,
    bottom: Platform.OS === "ios" ? 18 : 12,

    height: Platform.OS === "ios" ? 80 : 72,

    paddingTop: 8,
    paddingBottom: Platform.OS === "ios" ? 14 : 8,
    paddingHorizontal: 8,

    borderTopWidth: 0,
    borderRadius: 25,

    backgroundColor: "#FFF7FC",

    shadowColor: "#71599A",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.26,
    shadowRadius: 12,

    elevation: 14,
  },

  tabBarItem: {
    borderRadius: 20,
  },

  tabBarLabel: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: "800",
  },

  iconContainer: {
    width: 40,
    height: 35,

    alignItems: "center",
    justifyContent: "center",

    borderRadius: 13,
  },

  activeIconContainer: {
    transform: [{ translateY: -2 }],

    shadowColor: "#7652B2",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.22,
    shadowRadius: 5,

    elevation: 4,
  },
});