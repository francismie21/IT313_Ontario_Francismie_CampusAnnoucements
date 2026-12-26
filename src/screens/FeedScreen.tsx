import React,{useMemo,useState} from "react";
import {ActivityIndicator,Alert,Button,FlatList,RefreshControl,StyleSheet,Text,TextInput,View} from "react-native";
import {useMutation,useQuery,useQueryClient} from "@tanstack/react-query";
import type {NativeStackScreenProps} from "@react-navigation/native-stack";
import type {RootStackParamList} from "../types";
import {createAnnouncement,getAnnouncements} from "../services/api";
import AnnouncementCard from "../components/AnnouncementCard";
type Props=NativeStackScreenProps<RootStackParamList,"Feed">;
export default function FeedScreen({navigation}:Props) {
 const [search,setSearch]=useState(""); const [title,setTitle]=useState(""); const [body,setBody]=useState(""); const qc=useQueryClient();
 const q=useQuery({queryKey:["announcements"],queryFn:getAnnouncements});
 const filtered=useMemo(()=>(q.data??[]).filter(x=>x.title.toLowerCase().includes(search.toLowerCase())),[q.data,search]);
 const mutation=useMutation({mutationFn:createAnnouncement,onSuccess:r=>{Alert.alert("Posted",`Server response ID: ${r.id}`);setTitle("");setBody("");qc.invalidateQueries({queryKey:["announcements"]});},onError:()=>Alert.alert("Error","Could not post announcement.")});
 if(q.isPending)return <View style={s.center}><ActivityIndicator size="large"/><Text>Loading announcements...</Text></View>;
 if(q.isError)return <View style={s.center}><Text>Could not load announcements. Check your connection.</Text><Button title="Retry" onPress={()=>q.refetch()}/></View>;
 return <FlatList data={filtered} keyExtractor={x=>String(x.id)} renderItem={({item})=><AnnouncementCard item={item} onPress={()=>navigation.navigate("Details",{id:item.id})}/>} ListHeaderComponent={<View style={s.header}><TextInput value={search} onChangeText={setSearch} placeholder="Search by title" style={s.input}/><Text style={s.formTitle}>Post announcement</Text><TextInput value={title} onChangeText={setTitle} placeholder="Title" style={s.input}/><TextInput value={body} onChangeText={setBody} placeholder="Announcement body" multiline style={[s.input,s.body]}/><Button title={mutation.isPending?"Posting...":"Post announcement"} disabled={mutation.isPending||!title.trim()||!body.trim()} onPress={()=>mutation.mutate({title:title.trim(),body:body.trim(),userId:1})}/></View>} ListEmptyComponent={<Text style={s.empty}>No announcements match your search</Text>} refreshControl={<RefreshControl refreshing={q.isRefetching} onRefresh={()=>q.refetch()}/>} contentContainerStyle={filtered.length===0?s.emptyContainer:{paddingBottom:20}}/>;
}
const s=StyleSheet.create({center:{flex:1,alignItems:"center",justifyContent:"center",padding:24,gap:12},header:{padding:16,gap:10},input:{borderWidth:1,borderColor:"#bbb",borderRadius:8,padding:11,backgroundColor:"white"},body:{minHeight:70,textAlignVertical:"top"},formTitle:{fontSize:18,fontWeight:"700",marginTop:8},empty:{textAlign:"center",padding:24},emptyContainer:{flexGrow:1}});
