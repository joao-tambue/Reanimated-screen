import React, { useEffect, useRef, useState } from "react";
import { Animated, ImageSourcePropType, StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";

type Props = {
  source: ImageSourcePropType;
  style?: object;
  label?: string;
};

export default function AnimatedAvatar({ source, style, label }: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const [showLabel, setShowLabel] = useState(false);

  // Animação de pulsar
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // Quando toca, cresce + tooltip
  const handlePress = () => {
    setShowLabel(true);
    Animated.sequence([
      Animated.spring(scale, { toValue: 1.3, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1.1, useNativeDriver: true }),
    ]).start(() => {
      setTimeout(() => setShowLabel(false), 1500); // esconde tooltip dps de 1.5s
    });
  };

  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <Animated.View style={[{ transform: [{ scale }] }, style]}>
        <View>
          <Animated.Image source={source} />
          {showLabel && (
            <View style={styles.tooltip}>
              <Text style={styles.tooltipText}>{label}</Text>
            </View>
          )}
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  tooltip: {
    position: "absolute",
    bottom: 60,
    left: "50%",
    transform: [{ translateX: -30 }],
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: "rgba(0,0,0,0.7)",
    borderRadius: 6,
  },
  tooltipText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
  },
});
