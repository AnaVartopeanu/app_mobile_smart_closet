import React, { useState } from "react";
import { View } from "react-native";
import { Appbar, TextInput, Button } from "react-native-paper";
import { useAuth } from "../../providers/AuthProvider";
import { router } from "expo-router";

export default function SignUpScreen() {
  const { signUp } = useAuth();
  const [email, setEmail] = useState(""); const [pass,setPass] = useState("");
  const onSign = async () => { await signUp(email, pass); router.replace("/(tabs)"); };

  return (
    <>
      <Appbar.Header><Appbar.Content title="Sign up" /></Appbar.Header>
      <View style={{ padding: 16, gap: 12 }}>
        <TextInput mode="outlined" label="Email" value={email} onChangeText={setEmail} />
        <TextInput mode="outlined" label="Password" value={pass} onChangeText={setPass} secureTextEntry />
        <Button mode="contained" onPress={onSign}>Create an account</Button>
      </View>
    </>
  );
}
