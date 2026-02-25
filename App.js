import React, { useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  Text,
  Animated,
  Easing,
  Dimensions,
  StatusBar,
} from "react-native";
import Svg, { Defs, RadialGradient, Stop, Ellipse, Filter, FeGaussianBlur, Circle } from "react-native-svg";

const { width, height } = Dimensions.get("window");

const AnimatedEllipse = Animated.createAnimatedComponent(Ellipse);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

function createLoopAnim(from, to, duration, delay = 0, easing = Easing.inOut(Easing.sin)) {
  const anim = new Animated.Value(from);
  const loop = () => {
    Animated.sequence([
      Animated.timing(anim, { toValue: to, duration, delay, easing, useNativeDriver: false }),
      Animated.timing(anim, { toValue: from, duration, easing, useNativeDriver: false }),
    ]).start(loop);
  };
  loop();
  return anim;
}

export default function App() {
  const b1y = createLoopAnim(height * 0.75, height * 0.18, 5200, 0);
  const b1rx = createLoopAnim(70, 95, 3800, 0);
  const b1ry = createLoopAnim(80, 55, 4200, 0);

  const b2y = createLoopAnim(height * 0.65, height * 0.1, 4000, 500);
  const b2rx = createLoopAnim(50, 75, 3200, 0);
  const b2ry = createLoopAnim(60, 45, 3600, 0);

  const b3y = createLoopAnim(height * 0.8, height * 0.25, 3100, 1200);
  const b3rx = createLoopAnim(35, 55, 2800, 0);
  const b3ry = createLoopAnim(40, 30, 3000, 0);

  const b4y = createLoopAnim(height * 0.55, height * 0.08, 6000, 800);
  const b4rx = createLoopAnim(80, 60, 4500, 0);
  const b4ry = createLoopAnim(45, 70, 5000, 0);

  const b5y = createLoopAnim(height * 0.9, height * 0.35, 3700, 300);
  const b5x = createLoopAnim(width * 0.35, width * 0.6, 4800, 0);
  const b5r = createLoopAnim(30, 50, 3300, 0);

  const glowOpacity = createLoopAnim(0.3, 0.7, 2500, 0);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.bgBase} />
      <Svg style={StyleSheet.absoluteFill} width={width} height={height}>
        <Defs>
          <RadialGradient id="grad1" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#FF6B00" stopOpacity="1" />
            <Stop offset="100%" stopColor="#FF2200" stopOpacity="0.5" />
          </RadialGradient>
          <RadialGradient id="grad2" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#FFB300" stopOpacity="1" />
            <Stop offset="100%" stopColor="#FF6B00" stopOpacity="0.4" />
          </RadialGradient>
          <RadialGradient id="grad3" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#FF3D00" stopOpacity="1" />
            <Stop offset="100%" stopColor="#FF6B00" stopOpacity="0.3" />
          </RadialGradient>
          <RadialGradient id="grad4" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#FF8C00" stopOpacity="0.9" />
            <Stop offset="100%" stopColor="#FF2200" stopOpacity="0.2" />
          </RadialGradient>
          <RadialGradient id="grad5" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#FFCA28" stopOpacity="1" />
            <Stop offset="100%" stopColor="#FF8C00" stopOpacity="0.3" />
          </RadialGradient>
        </Defs>
        <AnimatedEllipse cx={width * 0.5} cy={b1y} rx={b1rx} ry={b1ry} fill="url(#grad2)" />
        <AnimatedEllipse cx={width * 0.3} cy={b2y} rx={b2rx} ry={b2ry} fill="url(#grad3)" />
        <AnimatedEllipse cx={width * 0.72} cy={b3y} rx={b3rx} ry={b3ry} fill="url(#grad1)" />
        <AnimatedEllipse cx={width * 0.6} cy={b4y} rx={b4rx} ry={b4ry} fill="url(#grad4)" />
        <AnimatedCircle cx={b5x} cy={b5y} r={b5r} fill="url(#grad5)" />
      </Svg>
      <View style={styles.lampOverlay} pointerEvents="none" />
      <View style={styles.content}>
        <Text style={styles.label}>LAVA</Text>
        <Text style={styles.sublabel}>LAMP</Text>
        <View style={styles.divider} />
        <Text style={styles.tagline}>liquid in motion</Text>
      </View>
      <View style={styles.capBottom} />
      <View style={styles.capTop} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0000" },
  bgBase: { ...StyleSheet.absoluteFillObject, backgroundColor: "#0D0000" },
  lampOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
    borderLeftWidth: 3,
    borderRightWidth: 3,
    borderColor: "rgba(255,100,0,0.12)",
  },
  content: { flex: 1, alignItems: "center", justifyContent: "center", paddingBottom: 60 },
  label: {
    fontSize: 72, fontWeight: "900", color: "#FFF0E0", letterSpacing: 20,
    textShadowColor: "#FF6B00", textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 30,
  },
  sublabel: {
    fontSize: 72, fontWeight: "100", color: "#FF8C00", letterSpacing: 30, marginTop: -16,
    textShadowColor: "#FF4400", textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 20,
  },
  divider: { width: 80, height: 1, backgroundColor: "#FF6B00", marginVertical: 18, opacity: 0.6 },
  tagline: { fontSize: 13, color: "#FFB36B", letterSpacing: 8, textTransform: "uppercase", opacity: 0.7 },
  capBottom: {
    position: "absolute", bottom: 0, left: 0, right: 0, height: 50,
    backgroundColor: "#1A0800", borderTopWidth: 2, borderTopColor: "#FF6B0040",
  },
  capTop: {
    position: "absolute", top: 0, left: 0, right: 0, height: 50,
    backgroundColor: "#1A0800", borderBottomWidth: 2, borderBottomColor: "#FF6B0040",
  },
});