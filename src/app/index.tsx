import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increase = (amount: number) => {
    setCount((previousCount) => previousCount + amount);
  };

  const decrease = (amount: number) => {
    setCount((previousCount) => previousCount - amount);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <LinearGradient
      colors={["#C9D4FF", "#E1D2FF", "#F8CEE8"]}
      locations={[0, 0.5, 1]}
      style={styles.pageBackground}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Header />

          <View style={styles.mainCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.titleGroup}>
                <View style={styles.timerIcon}>
                  <Text style={styles.timerIconText}>⏱</Text>
                </View>

                <Text style={styles.sectionTitle}>Current Count</Text>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Reset counter"
                onPress={reset}
                style={({ pressed }) => [
                  styles.smallResetButton,
                  pressed && styles.smallResetPressed,
                ]}
              >
                <Text style={styles.smallResetSymbol}>↻</Text>
                <Text style={styles.smallResetText}>Reset</Text>
              </Pressable>
            </View>

            <LinearGradient
              colors={["#FFE8F4", "#F8DDF1", "#FCE9F7"]}
              style={styles.countCard}
            >
              <View style={styles.countCardHighlight} />

              <Text style={styles.countSparkleLeft}>✦</Text>
              <Text style={styles.countSparkleRight}>✦</Text>

              <Text
                style={styles.countText}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {count}
              </Text>
            </LinearGradient>

            <View style={styles.mainActions}>
              <ThreeDButton
                label="- 1"
                accessibilityLabel="Decrease counter by one"
                topColors={["#FF9CC7", "#F66EAD"]}
                topBorder="#FFB5D4"
                baseColor="#C52C78"
                shadowColor="#A81C62"
                textColor="#FFFFFF"
                onPress={() => decrease(1)}
              />

              <ThreeDButton
                label="Reset"
                symbol="↻"
                accessibilityLabel="Reset counter"
                topColors={["#B795FF", "#8D62EF"]}
                topBorder="#CBB4FF"
                baseColor="#6139C5"
                shadowColor="#4C27A5"
                textColor="#FFFFFF"
                onPress={reset}
              />

              <ThreeDButton
                label="+ 1"
                accessibilityLabel="Increase counter by one"
                topColors={["#78CAFF", "#3FA9F5"]}
                topBorder="#A6DEFF"
                baseColor="#167ECF"
                shadowColor="#1069B0"
                textColor="#FFFFFF"
                onPress={() => increase(1)}
              />
            </View>

            <View style={styles.quickActionsHeader}>
              <View style={styles.lightningIcon}>
                <Text style={styles.lightningText}>ϟ</Text>
              </View>

              <Text style={styles.quickActionsTitle}>Quick Actions</Text>
            </View>

            <View style={styles.quickActionsRow}>
              <WideThreeDButton
                symbol="+10"
                label="Add 10"
                accessibilityLabel="Increase counter by ten"
                topColors={["#FF9DC9", "#F86EAD"]}
                topBorder="#FFB6D5"
                baseColor="#C92C7B"
                shadowColor="#A71D63"
                onPress={() => increase(10)}
              />

              <WideThreeDButton
                symbol="-10"
                label="Subtract 10"
                accessibilityLabel="Decrease counter by ten"
                topColors={["#83C9FF", "#4A9FF2"]}
                topBorder="#A9DCFF"
                baseColor="#276FCA"
                shadowColor="#1857A8"
                onPress={() => decrease(10)}
              />
            </View>

          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

function Header() {
  return (
    <View style={styles.header}>
      <LinearGradient
        colors={["#AEBEFF", "#D5C2FF", "#F5BFE0"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={StyleSheet.absoluteFill}
      />

      <Text style={styles.headerCloudLeft}>☁</Text>
      <Text style={styles.headerCloudRight}>☁</Text>

      <Text style={styles.headerSparkleOne}>✦</Text>
      <Text style={styles.headerSparkleTwo}>✦</Text>
      <Text style={styles.headerSparkleThree}>✦</Text>

      <Text style={styles.headerPlusPink}>＋</Text>
      <Text style={styles.headerPlusBlue}>＋</Text>

      <View style={styles.headerTextContainer}>
        <Text style={styles.headerTitle}>Counter</Text>
        <Text style={styles.headerSubtitle}>Count up and down</Text>
      </View>
    </View>
  );
}

type ThreeDButtonProps = {
  label: string;
  symbol?: string;
  accessibilityLabel: string;
  topColors: [string, string];
  topBorder: string;
  baseColor: string;
  shadowColor: string;
  textColor: string;
  onPress: () => void;
};

function ThreeDButton({
  label,
  symbol,
  accessibilityLabel,
  topColors,
  topBorder,
  baseColor,
  shadowColor,
  textColor,
  onPress,
}: ThreeDButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionButtonBase,
        {
          backgroundColor: baseColor,
          shadowColor,
        },
        pressed && styles.actionButtonPressed,
      ]}
    >
      <LinearGradient
        colors={topColors}
        style={[
          styles.actionButtonFace,
          {
            borderColor: topBorder,
          },
        ]}
      >
        <View style={styles.buttonHighlight} />

        {symbol ? (
          <Text
            style={[
              styles.actionButtonSymbol,
              {
                color: textColor,
              },
            ]}
          >
            {symbol}
          </Text>
        ) : null}

        <Text
          style={[
            styles.actionButtonText,
            {
              color: textColor,
            },
          ]}
        >
          {label}
        </Text>
      </LinearGradient>
    </Pressable>
  );
}

type WideThreeDButtonProps = {
  symbol: string;
  label: string;
  accessibilityLabel: string;
  topColors: [string, string];
  topBorder: string;
  baseColor: string;
  shadowColor: string;
  onPress: () => void;
};

function WideThreeDButton({
  symbol,
  label,
  accessibilityLabel,
  topColors,
  topBorder,
  baseColor,
  shadowColor,
  onPress,
}: WideThreeDButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.quickButtonBase,
        {
          backgroundColor: baseColor,
          shadowColor,
        },
        pressed && styles.quickButtonPressed,
      ]}
    >
      <LinearGradient
        colors={topColors}
        style={[
          styles.quickButtonFace,
          {
            borderColor: topBorder,
          },
        ]}
      >
        <View style={styles.buttonHighlight} />

        <View style={styles.quickButtonSymbolCircle}>
          <Text style={styles.quickButtonSymbol}>{symbol}</Text>
        </View>

        <View style={styles.quickButtonTextGroup}>
          <Text style={styles.quickButtonMainText}>{symbol}</Text>
          <Text style={styles.quickButtonSubText}>{label}</Text>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pageBackground: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 135,
  },

  header: {
    minHeight: 215,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderBottomLeftRadius: 42,
    borderBottomRightRadius: 42,
  },

  headerTextContainer: {
    zIndex: 2,
    alignItems: "center",
    marginTop: 8,
  },

  headerTitle: {
    color: "#332087",
    fontSize: 50,
    fontWeight: "900",
    letterSpacing: 0.3,
    textShadowColor: "rgba(255,255,255,0.6)",
    textShadowOffset: {
      width: 0,
      height: 3,
    },
    textShadowRadius: 3,
  },

  headerSubtitle: {
    marginTop: 2,
    color: "#6554B1",
    fontSize: 21,
    fontWeight: "700",
  },

  headerCloudLeft: {
    position: "absolute",
    left: -30,
    bottom: -25,
    color: "rgba(226,235,255,0.65)",
    fontSize: 115,
  },

  headerCloudRight: {
    position: "absolute",
    right: -32,
    bottom: -30,
    color: "rgba(255,232,247,0.7)",
    fontSize: 115,
  },

  headerSparkleOne: {
    position: "absolute",
    left: 65,
    top: 34,
    color: "#FFF2FA",
    fontSize: 28,
  },

  headerSparkleTwo: {
    position: "absolute",
    right: 70,
    top: 38,
    color: "#FFF5FC",
    fontSize: 24,
  },

  headerSparkleThree: {
    position: "absolute",
    right: 40,
    bottom: 53,
    color: "#FFEAF6",
    fontSize: 21,
  },

  headerPlusPink: {
    position: "absolute",
    left: 54,
    bottom: 36,
    color: "#FF8EBB",
    fontSize: 49,
    fontWeight: "900",
    transform: [{ rotate: "-14deg" }],
    textShadowColor: "#DD5A91",
    textShadowOffset: {
      width: 0,
      height: 5,
    },
    textShadowRadius: 2,
  },

  headerPlusBlue: {
    position: "absolute",
    right: 58,
    bottom: 40,
    color: "#62B9FA",
    fontSize: 47,
    fontWeight: "900",
    transform: [{ rotate: "12deg" }],
    textShadowColor: "#3186CE",
    textShadowOffset: {
      width: 0,
      height: 5,
    },
    textShadowRadius: 2,
  },

  mainCard: {
    flex: 1,
    marginTop: -6,
    marginHorizontal: 12,
    paddingHorizontal: 20,
    paddingTop: 26,
    paddingBottom: 30,
    borderWidth: 1.5,
    borderColor: "#EEE7FF",
    borderRadius: 38,
    backgroundColor: "#F3EDFF",
    shadowColor: "#7563B1",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.27,
    shadowRadius: 17,
    elevation: 11,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  titleGroup: {
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 1,
    gap: 11,
  },

  timerIcon: {
    width: 39,
    height: 39,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    backgroundColor: "#9060F5",
    shadowColor: "#633AAE",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.28,
    shadowRadius: 4,
    elevation: 5,
  },

  timerIconText: {
    color: "#FFFFFF",
    fontSize: 22,
  },

  sectionTitle: {
    flexShrink: 1,
    color: "#242E78",
    fontSize: 21,
    fontWeight: "900",
  },

  smallResetButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 7,
    borderRadius: 12,
  },

  smallResetPressed: {
    opacity: 0.65,
    transform: [{ scale: 0.96 }],
  },

  smallResetSymbol: {
    color: "#EF5597",
    fontSize: 23,
    fontWeight: "900",
  },

  smallResetText: {
    color: "#E94D91",
    fontSize: 16,
    fontWeight: "800",
  },

  countCard: {
    position: "relative",
    minHeight: 190,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    paddingHorizontal: 22,
    paddingVertical: 20,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#F38BBC",
    borderRadius: 28,
    shadowColor: "#CB4B8B",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.34,
    shadowRadius: 8,
    elevation: 10,
  },

  countCardHighlight: {
    position: "absolute",
    top: 7,
    left: 15,
    right: 15,
    height: 4,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.72)",
  },

  countText: {
    maxWidth: "86%",
    color: "#371686",
    fontSize: 92,
    fontWeight: "900",
    lineHeight: 105,
    textShadowColor: "rgba(255,255,255,0.8)",
    textShadowOffset: {
      width: 0,
      height: 4,
    },
    textShadowRadius: 2,
  },

  countSparkleLeft: {
    position: "absolute",
    left: 35,
    top: 55,
    color: "#F278B2",
    fontSize: 33,
  },

  countSparkleRight: {
    position: "absolute",
    right: 32,
    bottom: 42,
    color: "#F278B2",
    fontSize: 29,
  },

  mainActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 11,
    marginTop: 29,
  },

  actionButtonBase: {
    flex: 1,
    height: 101,
    paddingBottom: 13,
    borderRadius: 24,
    shadowOffset: {
      width: 0,
      height: 11,
    },
    shadowOpacity: 0.36,
    shadowRadius: 7,
    elevation: 11,
  },

  actionButtonFace: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    overflow: "hidden",
    borderWidth: 2,
    borderRadius: 24,
  },

  buttonHighlight: {
    position: "absolute",
    top: 6,
    left: 11,
    right: 11,
    height: 3,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.75)",
  },

  actionButtonSymbol: {
    fontSize: 28,
    fontWeight: "900",
    textShadowColor: "rgba(0,0,0,0.18)",
    textShadowOffset: {
      width: 0,
      height: 2,
    },
    textShadowRadius: 2,
  },

  actionButtonText: {
    fontSize: 21,
    fontWeight: "900",
    textShadowColor: "rgba(0,0,0,0.18)",
    textShadowOffset: {
      width: 0,
      height: 2,
    },
    textShadowRadius: 2,
  },

  actionButtonPressed: {
    height: 94,
    marginTop: 7,
    paddingBottom: 6,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.22,
  },

  quickActionsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 34,
    marginBottom: 18,
  },

  lightningIcon: {
    width: 35,
    height: 35,
    alignItems: "center",
    justifyContent: "center",
  },

  lightningText: {
    color: "#8558ED",
    fontSize: 35,
    fontWeight: "900",
  },

  quickActionsTitle: {
    color: "#252F78",
    fontSize: 21,
    fontWeight: "900",
  },

  quickActionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
  },

  quickButtonBase: {
    flex: 1,
    height: 116,
    paddingBottom: 13,
    borderRadius: 25,
    shadowOffset: {
      width: 0,
      height: 11,
    },
    shadowOpacity: 0.36,
    shadowRadius: 8,
    elevation: 11,
  },

  quickButtonFace: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 13,
    overflow: "hidden",
    borderWidth: 2,
    borderRadius: 25,
    paddingHorizontal: 13,
  },

  quickButtonSymbolCircle: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.8)",
    borderRadius: 23,
    backgroundColor: "rgba(255,255,255,0.18)",
  },

  quickButtonSymbol: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },

  quickButtonTextGroup: {
    alignItems: "flex-start",
    flexShrink: 1,
  },

  quickButtonMainText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
    textShadowColor: "rgba(0,0,0,0.18)",
    textShadowOffset: {
      width: 0,
      height: 2,
    },
    textShadowRadius: 2,
  },

  quickButtonSubText: {
    marginTop: 2,
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  quickButtonPressed: {
    height: 109,
    marginTop: 7,
    paddingBottom: 6,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

});