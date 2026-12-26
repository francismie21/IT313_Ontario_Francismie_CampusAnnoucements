import React from "react";
import {ActivityIndicator,ScrollView,StyleSheet,Text,View} from "react-native";
import {useQuery} from "@tanstack/react-query";
import type {NativeStackScreenProps} from "@react-navigation/native-stack";
import type {RootStackParamList} from "../types";
import {getAnnouncement,getReplies} from "../services/api";
type Props=NativeStackScreenProps<RootStackParamList,"Details">;
export default function DetailsScreen({route}:Props) {
 const {id}=route.params;
 const post=useQuery({queryKey:["announcement",id],queryFn:()=>getAnnouncement(id),staleTime:60000});
 const replies=useQuery({queryKey:["replies",id],queryFn:()=>getReplies(id),staleTime:60000});
 return <ScrollView contentContainerStyle={s.container}>
 {post.isPending?<ActivityIndicator/>:post.isError?<Text>Could not load this announcement. Check the ID or connection.</Text>:<View style={s.section}><Text style={s.title}>{post.data.title}</Text><Text>{post.data.body}</Text></View>}
 <Text style={s.heading}>Replies ({replies.data?.length??0})</Text>
 {replies.isPending?<ActivityIndicator/>:replies.isError?<Text>Could not load replies.</Text>:replies.data.map(r=><View key={r.id} style={s.reply}><Text style={s.email}>{r.email}</Text><Text>{r.body}</Text></View>)}
 </ScrollView>;
}
const s=StyleSheet.create({container:{padding:16},section:{backgroundColor:"white",padding:16,borderRadius:10,gap:10},title:{fontSize:20,fontWeight:"700"},heading:{fontSize:18,fontWeight:"700",marginTop:20,marginBottom:10},reply:{padding:12,backgroundColor:"white",borderRadius:8,marginBottom:8,gap:5},email:{fontWeight:"700"}});
