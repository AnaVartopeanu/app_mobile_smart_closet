import React, { useState } from "react";
import { View } from "react-native";
import { Appbar, TextInput, Button, Snackbar } from "react-native-paper";
import { router } from "expo-router";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [snack, setSnack] = useState<{ visible: boolean; msg: string }>({ visible: false, msg: "" });

  const handleSubmit = async () => {
    if (!email.includes("@")) {
      setSnack({ visible: true, msg: "Te rog introdu un email valid." });
      return;
    }
    if (newPassword.length < 6) {
      setSnack({ visible: true, msg: "Parola trebuie să aibă minim 6 caractere." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setSnack({ visible: true, msg: "Parolele nu coincid." });
      return;
    }

    setLoading(true);
    // TODO: API call pentru schimbare parolă
    await new Promise((r) => setTimeout(r, 800)); // mock request
    setLoading(false);
    setSnack({ visible: true, msg: "Parola a fost schimbată cu succes." });

    setTimeout(() => {
      router.replace("/auth/login");
    }, 1000);
  };

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="Change Password" />
      </Appbar.Header>

      <View style={{ padding: 16, gap: 12 }}>
        <TextInput
          label="Email"
          mode="outlined"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          label="New Password"
          mode="outlined"
          secureTextEntry
          value={newPassword}
          onChangeText={setNewPassword}
        />
        <TextInput
          label="Confirm Password"
          mode="outlined"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
        <Button
          mode="contained"
          loading={loading}
          disabled={loading}
          onPress={handleSubmit}
        >
          Reset Password
        </Button>
        <Button onPress={() => router.push("/auth/login")}>
          Back to Login
        </Button>
      </View>

      <Snackbar
        visible={snack.visible}
        onDismiss={() => setSnack({ visible: false, msg: "" })}
        duration={3000}
      >
        {snack.msg}
      </Snackbar>
    </>
  );
}
