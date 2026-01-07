import { View, Text, Button, TextInput} from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
export default function Cal() {

const router = useRouter()
const [side, setSide] =useState(0)
const [area, setArea] =useState(0)

function CalSquare() {
    var result = side * side 
    setArea(result) 
}

  return (
    
    
    <SafeAreaView style={{ gap:5,width:'100%',height:'100%',justifyContent:'center',backgroundColor:"#C"}}>
      <Text>คำนสณพื่นที่สี่เหลี่ยมจัคุรัส</Text>
      <Text>ด้าน : {side}, พื้นที่ : {area}</Text>
      <TextInput 
      style={{borderWidth: 1}}
      placeholder='กรอกขนาดของด้าน'
      value={side.toString()}
      onChangeText={(e) => setSide(Number(e))}
      />
      <Button title='คำนวณ' onPress={() => CalSquare()}/>
      <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
      
    </SafeAreaView>
    
    

  )
}