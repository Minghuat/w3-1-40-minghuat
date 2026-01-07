import { View, Text,Button} from 'react-native'
import React from 'react'
import {useRouter } from 'expo-router'

export default function App() {
    
    const router = useRouter()

  return (
    <View style={{ gap:5 ,width:"100%",height:"100%",justifyContent:'center',backgroundColor:"skyblue"}}>
      <Text style={{color:"blue",fontSize:40,textAlign:"center"}}>Index</Text>
      <Button title= 'หน้าคำนวนพื้นที่สี่เหลี่ยมจัตุรัส' onPress={() => router.navigate("/Cal")}/>
        <Button title='Ming' onPress={() => router.navigate("/Ming")}/>
    </View>
  )
}