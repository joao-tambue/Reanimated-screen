import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const avatars = [
  { src: require("../assets/avatares/1.png"), label: "João" },
  { src: require("../assets/avatares/2.png"), label: "Omar" },
  { src: require("../assets/avatares/3.png"), label: "Maria" },
  { src: require("../assets/avatares/4.png"), label: "Carlos" },
  { src: require("../assets/avatares/5.png"), label: "David" },
  { src: require("../assets/avatares/6.png"), label: "Gelson" },
  { src: require("../assets/avatares/7.png"), label: "Alfredo" },
  { src: require("../assets/avatares/8.png"), label: "Domingos" },
  { src: require("../assets/avatares/9.png"), label: "Eduardo" },
];

type Message = {
  id: string;
  text: string;
  sender: "me" | "other";
};

export default function ChatScreen() {
  const { user } = useLocalSearchParams();
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);

  const chatUser = avatars.find((a) => a.label === user);

  const [messages, setMessages] = useState<Message[]>([
    { id: "1", text: "Hey, tudo bem?", sender: "other" },
    { id: "2", text: "Tudo ótimo! E contigo?", sender: "me" },
    { id: "3", text: "Vamos jogar no sábado?", sender: "other" },
    { id: "4", text: "Sim, estou dentro!", sender: "me" },
    { id: "5", text: "Boa! Trago as bolas.", sender: "other" },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;
    const newMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "me",
    };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
  };

  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const renderMessage = ({ item, index }: { item: Message; index: number }) => {
    const isMe = item.sender === "me";
    const previous = messages[index - 1];
    const showHeader =
      !isMe &&
      (index === 0 || !previous || previous.sender !== item.sender);

    return (
      <View style={{ marginBottom: 10 }}>
        {showHeader && chatUser && (
          <View style={styles.userHeader}>
            <Image source={chatUser.src} style={styles.avatarHeader} />
            <Text style={styles.userName}>{chatUser.label}</Text>
          </View>
        )}

        <View
          style={[
            styles.messageRow,
            isMe ? { justifyContent: "flex-end" } : { justifyContent: "flex-start" },
          ]}
        >
          {!isMe && (
            <Image source={chatUser?.src} style={styles.avatarSmall} />
          )}

          <View
            style={[
              styles.messageContainer,
              isMe ? styles.myMessage : styles.otherMessage,
            ]}
          >
            <Text
              style={[
                styles.messageText,
                isMe ? { color: "#fff" } : { color: "#000" },
              ]}
            >
              {item.text}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          {chatUser && (
            <Image source={chatUser.src} style={styles.headerAvatar} />
          )}
          <Text style={styles.headerTitle}>
            {chatUser ? chatUser.label : "Contato"}
          </Text>
        </View>

        <View style={styles.headerActions}>
          <Ionicons name="call-outline" size={22} color="#000" style={{ marginRight: 15 }} />
          <Ionicons name="videocam-outline" size={22} color="#000" />
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={{ padding: 16 }}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({ animated: true })
        }
      />

      <View style={styles.inputContainer}>
        <TouchableOpacity>
          <Ionicons name="happy-outline" size={24} color="#555" />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Write your message"
          placeholderTextColor="#777"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity>
          <Ionicons name="attach-outline" size={24} color="#555" />
        </TouchableOpacity>
        <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    paddingTop: 40,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    justifyContent: "space-between",
  },
  headerCenter: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginLeft: 12,
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
  },

  userHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
    marginLeft: 4,
  },
  avatarHeader: {
    width: 22,
    height: 22,
    borderRadius: 11,
    marginRight: 6,
  },
  userName: {
    fontSize: 13,
    fontWeight: "500",
    color: "#555",
  },

  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  avatarSmall: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 6,
  },
  messageContainer: {
    maxWidth: "70%",
    padding: 10,
    borderRadius: 12,
  },
  myMessage: {
    backgroundColor: "#5A4BFF",
    borderTopRightRadius: 0,
  },
  otherMessage: {
    backgroundColor: "#f0f0f0",
    borderTopLeftRadius: 0,
  },
  messageText: {
    fontSize: 14,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingBottom: 40,
  },
  input: {
    flex: 1,
    color: "#000",
    fontSize: 14,
    paddingHorizontal: 12,
    marginHorizontal: 8,
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  sendButton: {
    marginLeft: 6,
    backgroundColor: "#5A4BFF",
    padding: 10,
    borderRadius: 20,
  },
});
