import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { RootStackParamList } from "./types";
import FeedScreen from "./screens/FeedScreen";
import DetailsScreen from "./screens/DetailsScreen";
const Stack = createNativeStackNavigator<RootStackParamList>();
export default function RootNavigator() { return <Stack.Navigator><Stack.Screen name="Feed" component={FeedScreen} options={{title:"Announcements"}} /><Stack.Screen name="Details" component={DetailsScreen} options={{title:"Announcement"}} /></Stack.Navigator>; }
