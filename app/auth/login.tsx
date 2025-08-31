import React, { useState } from "react";
import { View } from "react-native";
import { Appbar, TextInput, Button, Text } from "react-native-paper";
import { Link, router } from "expo-router";
import { useAuth } from "../../providers/AuthProvider";

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState(""); const [pass,setPass] = useState("");
  const onLogin = async () => { await login(email, pass); router.replace("/(tabs)"); };

  return (
    <>
      <Appbar.Header><Appbar.Content title="Authentication" /></Appbar.Header>
      <View style={{ padding: 16, gap: 12 }}>
        <TextInput mode="outlined" label="Email" value={email} onChangeText={setEmail} />
        <TextInput mode="outlined" label="Password" value={pass} onChangeText={setPass} secureTextEntry />
        <Button mode="contained" onPress={onLogin}> Log In</Button>
        <Link href="/auth/forgot-password" asChild><Button>Forgot Password</Button></Link>
        <Text>Don’t have an account?{" "}<Link href="/auth/sign-up">Create account</Link></Text>
      </View>
    </>
  );
}
