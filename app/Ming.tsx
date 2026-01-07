
import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {

    const router = useRouter()
    const [volume, setVolume] = useState(0)
    const [radius, setRadius] = useState(0)
    function calculateSphereVolume() {
        const pi = Math.PI;
        const result = 4 * pi * Math.pow(radius, 2);

        setVolume(result);
    } return (<SafeAreaView>
        <Text>คำนวณปริมาณทรงกลม</Text>
        <Text> รัศมี:{volume}</Text>
        <TextInput style={{ borderWidth: 1 }} placeholder="กรอกรัศมี" value={radius.toString()} onChangeText={(text) => setRadius(Number(text))} />
        <Button title="คำนวณปริมาตร" onPress={() => calculateSphereVolume()} />
        <Button title='กลับหนาหลัก' onPress={() => router.navigate("/")} />

    </SafeAreaView>
    )
}