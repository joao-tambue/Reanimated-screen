import React, { useEffect, useRef, useState } from "react";
import { Animated, ImageSourcePropType, StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";

type Props = {
  source: ImageSourcePropType;
  style?: object;
  label?: string;
  onLongPress?: () => void;
};

export default function AnimatedAvatar({ source, style, label, onLongPress }: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const [showLabel, setShowLabel] = useState(false);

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

  const handlePress = () => {
    setShowLabel(true);
    Animated.sequence([
      Animated.spring(scale, { toValue: 1.3, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1.1, useNativeDriver: true }),
    ]).start(() => {
      setTimeout(() => setShowLabel(false), 1500);
    });
  };

  return (
    <TouchableWithoutFeedback 
      onPress={handlePress}
      onLongPress={onLongPress}
      delayLongPress={1000}
    >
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
