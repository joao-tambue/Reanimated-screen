import AnimatedAvatar from "@/components/AnimatedAvatar";
import { Fonts } from "@/config/fonts";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.generalContainer}>
      <View style={styles.container}>

        <View style={styles.destaque} >
          <Image source={require("../assets/icon/Highlight_03.png")} />
        </View>

        <View style={styles.star}>
          <Image source={require("../assets/icon/Misc_01.png")} />
        </View>

        <Text style={styles.title}>
          Let’s start new chat with our {" "}
          <Image
            source={require("../assets/avatares/avatar1.png")}
          />
          <Image
            source={require("../assets/avatares/avatar2.png")}
            style={[ { marginLeft: -8 }]}
          /> {" "}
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
        <Svg height="400" width="400">
          <Circle
            cx="200"
            cy="200"
            r="60"
            stroke="#ccc"
            strokeWidth="2"
            strokeDasharray="8,8"
            fill="transparent"
          />
          <Circle
            cx="200"
            cy="200"
            r="100"
            stroke="#ccc"
            strokeWidth="2"
            strokeDasharray="8,8"
            fill="transparent"
          />
          <Circle
            cx="200"
            cy="200"
            r="140"
            stroke="#ccc"
            strokeWidth="2"
            strokeDasharray="8,8"
            fill="transparent"
          />
          <Circle
            cx="200"
            cy="200"
            r="170"
            stroke="#ccc"
            strokeWidth="2"
            strokeDasharray="8,8"
            fill="transparent"
          />
          <Circle
            cx="200"
            cy="200"
            r="200"
            stroke="#ccc"
            strokeWidth="2"
            strokeDasharray="8,8"
            fill="transparent"
          />
        </Svg>

        <AnimatedAvatar
          source={require("../assets/avatares/1.png")}
          style={[styles.avatar, { top: 150, left: 200,}]}
          label="João"
        />
        <AnimatedAvatar
          source={require("../assets/avatares/2.png")}
          style={[styles.avatar, { top: 70, left: 250,}]}
          label="Omar"
        />
        <AnimatedAvatar
          source={require("../assets/avatares/3.png")}
          style={[styles.avatar, { top: 230, left: 270,}]}
          label="Maria"
        />
        <AnimatedAvatar
          source={require("../assets/avatares/4.png")}
          style={[styles.avatar, { top: 265, left: 120}]}
          label="Carlos"
        />
        <AnimatedAvatar
          source={require("../assets/avatares/5.png")}
          style={[styles.avatar, { top: 40, left: 100, }]}
          label="David"
        />
        <AnimatedAvatar
          source={require("../assets/avatares/6.png")}
          style={[styles.avatar, { top: 150, left: 60, }]}
          label="Gelson"
        />
        <AnimatedAvatar
          source={require("../assets/avatares/7.png")}
          style={[styles.avatar, { top: 230, left: -20, }]}
          label="Alfredo"
        />
        <AnimatedAvatar
          source={require("../assets/avatares/8.png")}
          style={[styles.avatar, { top: 330, left: 20, }]}
          label="Domingos"
        />
        <AnimatedAvatar
          source={require("../assets/avatares/9.png")}
          style={[styles.avatar, { top: -10, left: 200, }]}
          label="Eduardo"
        />

        <View style={[styles.plusCircle, { top: 35, left: 10 }]}>
          <Text style={styles.plusText}>+6</Text>
        </View>
        <View style={[styles.plusCircle, { top: 340, left: 280 }]}>
          <Text style={styles.plusText}>+6</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  generalContainer: {
    flex: 1 ,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    paddingVertical: 30,
    paddingHorizontal: 20,
    marginTop: 30,
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontFamily: Fonts.bold,
    fontSize: 38,
    color: "#000",
    lineHeight: 55,
    marginTop: 15,
    textAlign: 'center'
  },
  highlight: {
    color: "#7449F0",
    fontWeight: "700",
  },
  star: {
    fontSize: 18,
    color: "#7B61FF",
    position: "absolute",
    top: 20,
    right: 40,
  },
  destaque: {
    fontSize: 18,
    color: "#7B61FF",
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
    textAlign: 'center'
  },
  button: {
    backgroundColor: "#7B61FF",
    paddingVertical: 18,
    paddingHorizontal: 80,
    borderRadius: 15,
    width: 'auto'
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
    textAlign: 'center'
  },
  Circlecontainer: {
    width: "100%",
    height: "50%",
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    position: "absolute",
    resizeMode: "cover",
  },
  plusCircle: {
    position: "absolute",
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3, // sombra no Android
    shadowColor: "#000", // sombra no iOS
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
