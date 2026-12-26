import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import type { Announcement } from "../types";
export default function AnnouncementCard({item,onPress}:{item:Announcement;onPress:()=>void}) { return <Pressable onPress={onPress} style={s.card}><Text style={s.title}>{item.title}</Text><Text numberOfLines={1}>{item.body}</Text></Pressable>; }
const s=StyleSheet.create({card:{padding:14,marginHorizontal:16,marginVertical:7,borderRadius:10,backgroundColor:"white",elevation:2},title:{fontSize:16,fontWeight:"700",marginBottom:6}});
