import { Fonts } from "@/config/fonts";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Props = {
  visible: boolean;
  onClose: () => void;
  profile: any;
  onExpandChat?: (profile: any) => void;
};

export default function ProfileModal({ visible, onClose, profile, onExpandChat }: Props) {
  const [showQuickMsg, setShowQuickMsg] = useState(false);
  const [message, setMessage] = useState("");

  if (!profile) return null;

  const handleSendMessage = () => {
    if (!message.trim()) return;
    console.log(`Mensagem rápida para ${profile.label}: ${message}`);
    setMessage("");
    setShowQuickMsg(false);
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeText}>×</Text>
          </TouchableOpacity>

          <View style={styles.avatarWrapper}>
            <Image source={profile.src} style={styles.avatar} />
          </View>

          <Text style={styles.name}>{profile.label}</Text>
          <View style={styles.statusRow}>
            <View style={styles.statusDot} />
            <Text style={styles.status}>Online</Text>
          </View>

          <View style={styles.interests}>
            <Text style={styles.interest}>🎮 Gaming</Text>
            <Text style={styles.interest}>💻 Coding</Text>
            <Text style={styles.interest}>🎶 Music</Text>
          </View>

          <View style={styles.actions}>
            <Pressable style={[styles.actionBtn, styles.followBtn]}>
              <Text style={styles.btnText}>Seguir</Text>
            </Pressable>
            <Pressable style={[styles.actionBtn, styles.addBtn]}>
              <Text style={styles.btnText}>Adicionar</Text>
            </Pressable>
          </View>

          <View style={styles.footer}>
            <TouchableOpacity onPress={() => setShowQuickMsg(!showQuickMsg)}>
              <Ionicons name="chatbubble-ellipses" size={26} color="#7B61FF" />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => onExpandChat?.(profile)}>
              <Ionicons name="expand" size={26} color="#7449F0" />
            </TouchableOpacity>
          </View>

          {/* mensagem rápida */}
          {showQuickMsg && (
            <View style={styles.quickMsgBox}>
              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Escreva uma mensagem..."
                style={styles.input}
                placeholderTextColor="#aaa"
              />
              <TouchableOpacity onPress={handleSendMessage} style={styles.sendBtn}>
                <Ionicons name="send" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#fff",
    width: 320,
    borderRadius: 24,
    padding: 20,
    alignItems: "center",
    position: "relative",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6,
  },
  closeBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "#eee",
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  closeText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#444",
  },
  avatarWrapper: {
    borderWidth: 3,
    borderColor: "#7B61FF",
    borderRadius: 60,
    padding: 3,
    marginBottom: 12,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  name: {
    fontFamily: Fonts.bold,
    fontSize: 22,
    color: "#222",
    marginTop: 4,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "green",
    marginRight: 6,
  },
  status: {
    fontSize: 14,
    color: "#555",
  },
  interests: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginVertical: 16,
    justifyContent: "center",
  },
  interest: {
    backgroundColor: "#F3F0FF",
    color: "#7B61FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    fontSize: 13,
    fontWeight: "500",
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  followBtn: {
    backgroundColor: "#7B61FF",
  },
  addBtn: {
    backgroundColor: "#7449F0",
  },
  btnText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "50%",
    marginTop: 16,
  },
  quickMsgBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    backgroundColor: "#F3F0FF",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    width: "100%",
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#333",
  },
  sendBtn: {
    marginLeft: 10,
    backgroundColor: "#7B61FF",
    padding: 8,
    borderRadius: 20,
  },
});
