import AnimatedAvatar from "@/components/AnimatedAvatar";
import ProfileModal from "@/components/ProfileModal";
import { Fonts } from "@/config/fonts";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, { Circle } from "react-native-svg";


const { width } = Dimensions.get("window");
const circleSize = width * 0.9;
const center = circleSize / 2;
const avatarSize = 60;

const avatars = [
  { src: require("../assets/avatares/1.png"), label: "João", circle: 4, angle: 0 },
  { src: require("../assets/avatares/2.png"), label: "Omar", circle: 3, angle: 45 },
  { src: require("../assets/avatares/3.png"), label: "Maria", circle: 2, angle: 90 },
  { src: require("../assets/avatares/4.png"), label: "Carlos", circle: 1, angle: 135 },
  { src: require("../assets/avatares/5.png"), label: "David", circle: 2, angle: 210 },
  { src: require("../assets/avatares/6.png"), label: "Gelson", circle: 3, angle: 270 },
  { src: require("../assets/avatares/7.png"), label: "Alfredo", circle: 4, angle: 315 },
  { src: require("../assets/avatares/8.png"), label: "Domingos", circle: 0, angle: 150 },
  { src: require("../assets/avatares/9.png"), label: "Eduardo", circle: 1, angle: 300 },
];

const extras = [
  { label: "+6", circle: 4, angle: 200 },
  { label: "+6", circle: 2, angle: 320 },
];

const radii = [60, 100, 140, 170, 200].map(r => (r / 400) * circleSize);

export default function App() {
  const [selectedP, setSelectedP] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.generalContainer}>
      <View style={styles.container}>
        <View style={styles.destaque}>
          <Image source={require("../assets/icon/Highlight_03.png")} />
        </View>

        <View style={styles.star}>
          <Image source={require("../assets/icon/Misc_01.png")} />
        </View>

        <Text style={styles.title}>
          Let’s start new chat with our{" "}
          <Image source={require("../assets/avatares/avatar1.png")} />
          <Image
            source={require("../assets/avatares/avatar2.png")}
            style={[{ marginLeft: -8 }]}
          />{" "}
          <Text style={styles.highlight}>team!</Text>
        </Text>

        <Text style={styles.subtitle}>
          Easy and free, you can get all that here.
          {"\n"}Interact with people with the same interest like you
        </Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.Circlecontainer}>
        <Svg height={circleSize} width={circleSize}>
          {radii.map((r, i) => (
            <Circle
              key={i}
              cx={center}
              cy={center}
              r={r}
              stroke="#ccc"
              strokeWidth="2"
              strokeDasharray="8,8"
              fill="transparent"
            />
          ))}
        </Svg>

        {/* Avatares calculados dinamicamente */}
        {avatars.map((a, i) => {
          const r = radii[a.circle];
          const rad = (a.angle * Math.PI) / 180; // converte para radianos
          const x = center + r * Math.cos(rad) - avatarSize / 2;
          const y = center + r * Math.sin(rad) - avatarSize / 2;

          return (
            <AnimatedAvatar
              key={i}
              source={a.src}
              style={[styles.avatar, { top: y, left: x, width: avatarSize, height: avatarSize }]}
              label={a.label}
               onLongPress={() => {
                setSelectedP(a);
                setModalVisible(true);
              }}
            />
          );
        })}

        <ProfileModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          profile={selectedP}
          onExpandChat={(p) => {
            console.log("Abrir tela de chat completa com:", p.label);
            setModalVisible(false);
            setTimeout(() => {
              router.push(`./chat?user=${p.label}`);
            }, 300);
          }}
        />

        {extras.map((e, i) => {
          const r = radii[e.circle];
          const rad = (e.angle * Math.PI) / 180;
          const x = center + r * Math.cos(rad) - 15; // 25 pq o círculo é 50x50
          const y = center + r * Math.sin(rad) - -35;

          return (
            <View
              key={`extra-${i}`}
              style={[
                styles.plusCircle,
                { top: y, left: x }
              ]}
            >
              <Text style={styles.plusText}>{e.label}</Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  generalContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    paddingVertical: 30,
    paddingHorizontal: 20,
    marginTop: 30,
    textAlign: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontFamily: Fonts.bold,
    fontSize: 38,
    color: "#000",
    lineHeight: 55,
    marginTop: 15,
    textAlign: "center",
  },
  highlight: {
    color: "#7449F0",
    fontWeight: "700",
  },
  star: {
    position: "absolute",
    top: 20,
    right: 40,
  },
  destaque: {
    position: "absolute",
    top: 20,
    left: 40,
  },
  subtitle: {
    fontFamily: Fonts.normal,
    fontSize: 16,
    color: "#555",
    lineHeight: 20,
    marginTop: 20,
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#7B61FF",
    paddingVertical: 18,
    paddingHorizontal: 80,
    borderRadius: 15,
    width: "auto",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
    textAlign: "center",
  },
  Circlecontainer: {
    width: "100%",
    height: circleSize,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    position: "absolute",
    resizeMode: "cover",
    borderRadius: avatarSize / 2,
  },
  plusCircle: {
    position: "absolute",
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  plusText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#555",
  },
});
