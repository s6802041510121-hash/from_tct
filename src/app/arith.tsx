import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Operation = "ADD" | "SUB" | "MUL" | "DIV";

const OPERATOR_SYMBOL: Record<Operation, string> = {
  ADD: "+",
  SUB: "−",
  MUL: "×",
  DIV: "÷",
};

export default function Arith() {
  const [firstNumber, setFirstNumber] = useState("");
  const [secondNumber, setSecondNumber] = useState("");
  const [result, setResult] = useState("0");
  const [expression, setExpression] = useState("Enter two numbers");
  const [error, setError] = useState("");

  const calculate = (operation: Operation) => {
    setError("");

    if (firstNumber.trim() === "" || secondNumber.trim() === "") {
      setError("Please enter both numbers.");
      return;
    }

    const first = Number(firstNumber);
    const second = Number(secondNumber);

    if (!Number.isFinite(first) || !Number.isFinite(second)) {
      setError("Please enter valid numbers.");
      return;
    }

    if (operation === "DIV" && second === 0) {
      setError("Cannot divide by zero.");
      return;
    }

    let answer = 0;

    switch (operation) {
      case "ADD":
        answer = first + second;
        break;

      case "SUB":
        answer = first - second;
        break;

      case "MUL":
        answer = first * second;
        break;

      case "DIV":
        answer = first / second;
        break;
    }

    const formattedAnswer = Number.isInteger(answer)
      ? String(answer)
      : String(Number(answer.toFixed(6)));

    setExpression(
      `${firstNumber} ${OPERATOR_SYMBOL[operation]} ${secondNumber} =`,
    );

    setResult(formattedAnswer);
  };

  const swapNumbers = () => {
    setFirstNumber(secondNumber);
    setSecondNumber(firstNumber);
    setResult("0");
    setExpression("Numbers swapped");
    setError("");
  };

  const reset = () => {
    setFirstNumber("");
    setSecondNumber("");
    setResult("0");
    setExpression("Enter two numbers");
    setError("");
  };

  return (
    <LinearGradient
      colors={["#C9C9FF", "#E4D6FF", "#F8D6EA"]}
      locations={[0, 0.5, 1]}
      style={styles.pageBackground}
    >
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Header />

            <View style={styles.mainCard}>
              <View style={styles.sectionHeading}>
                <View style={styles.headingIcon}>
                  <Text style={styles.headingIconText}>✎</Text>
                </View>

                <Text style={styles.headingText}>Enter two numbers</Text>
              </View>

              <View style={styles.inputsRow}>
                <NumberInput
                  label="Number 1"
                  placeholder="Enter number 1"
                  value={firstNumber}
                  onChangeText={setFirstNumber}
                  accentColor="#9564F8"
                  backgroundColor="#F5ECFF"
                  shadowColor="#8551DB"
                />

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Swap numbers"
                  onPress={swapNumbers}
                  style={({ pressed }) => [
                    styles.swapButtonOuter,
                    pressed && styles.smallButtonPressed,
                  ]}
                >
                  <View style={styles.swapButton}>
                    <Text style={styles.swapButtonText}>⇄</Text>
                  </View>
                </Pressable>

                <NumberInput
                  label="Number 2"
                  placeholder="Enter number 2"
                  value={secondNumber}
                  onChangeText={setSecondNumber}
                  accentColor="#438FF3"
                  backgroundColor="#EDF5FF"
                  shadowColor="#2D78D1"
                />
              </View>

              <Text style={styles.inputHint}>
                You can type integer or decimal numbers.
              </Text>

              {error ? (
                <View style={styles.errorBox}>
                  <Text style={styles.errorText}>⚠ {error}</Text>
                </View>
              ) : null}

              <View style={[styles.sectionHeading, styles.resultHeading]}>
                <View style={styles.resultHeadingIcon}>
                  <Text style={styles.resultHeadingIconText}>▥</Text>
                </View>

                <Text style={styles.headingText}>Result</Text>
              </View>

              <LinearGradient
                colors={["#FFE9F5", "#FADCF1", "#FFEAF7"]}
                style={styles.resultCard}
              >
                <Text style={styles.resultExpression}>{expression}</Text>

                <Text
                  style={styles.resultValue}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {result}
                </Text>

                <Text style={styles.leafDecoration}>❧</Text>
                <Text style={styles.sparkleOne}>✦</Text>
                <Text style={styles.sparkleTwo}>✦</Text>
                <Text style={styles.sparkleThree}>✦</Text>
              </LinearGradient>

              <View style={[styles.sectionHeading, styles.operationsHeading]}>
                <View style={styles.headingIcon}>
                  <Text style={styles.headingIconText}>⚙</Text>
                </View>

                <Text style={styles.headingText}>Operations</Text>
              </View>

              <View style={styles.operationsGrid}>
                <ThreeDButton
                  label="ADD"
                  symbol="+"
                  topColors={["#F7E9FF", "#EAD7FF"]}
                  topBorder="#D8B8FF"
                  baseColor="#A779EC"
                  shadowColor="#7350AD"
                  textColor="#7550DF"
                  onPress={() => calculate("ADD")}
                />

                <ThreeDButton
                  label="SUB"
                  symbol="−"
                  topColors={["#FFF1E7", "#FFE0CF"]}
                  topBorder="#FFB993"
                  baseColor="#F18D5D"
                  shadowColor="#B95A32"
                  textColor="#ED5B16"
                  onPress={() => calculate("SUB")}
                />

                <ThreeDButton
                  label="MUL"
                  symbol="×"
                  topColors={["#E8F5FF", "#CCE8FF"]}
                  topBorder="#9ED4FF"
                  baseColor="#55A9EC"
                  shadowColor="#2778B9"
                  textColor="#318EE2"
                  onPress={() => calculate("MUL")}
                />

                <ThreeDButton
                  label="DIV"
                  symbol="÷"
                  topColors={["#ECFFF5", "#D4F5E5"]}
                  topBorder="#A2E2C3"
                  baseColor="#66C997"
                  shadowColor="#329366"
                  textColor="#31AE6E"
                  onPress={() => calculate("DIV")}
                />
              </View>

              <ThreeDResetButton onPress={reset} />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

function Header() {
  return (
    <View style={styles.header}>
      <LinearGradient
        colors={["#C8D5FF", "#DAD1FF", "#F5CDEA"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={StyleSheet.absoluteFill}
      />

      <Text style={styles.headerDotOne}>●</Text>
      <Text style={styles.headerDotTwo}>●</Text>
      <Text style={styles.headerSparkleOne}>✦</Text>
      <Text style={styles.headerSparkleTwo}>✦</Text>
      <Text style={styles.headerPlus}>＋</Text>
      <Text style={styles.headerMultiply}>×</Text>

      <View style={styles.headerTextContainer}>
        <Text style={styles.headerTitle}>Arith</Text>
        <Text style={styles.headerSubtitle}>Calculator</Text>
      </View>
    </View>
  );
}

type NumberInputProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  accentColor: string;
  backgroundColor: string;
  shadowColor: string;
};

function NumberInput({
  label,
  placeholder,
  value,
  onChangeText,
  accentColor,
  backgroundColor,
  shadowColor,
}: NumberInputProps) {
  return (
    <View
      style={[
        styles.inputPanel,
        {
          borderColor: accentColor,
          backgroundColor,
          shadowColor,
        },
      ]}
    >
      <View style={styles.inputLabelRow}>
        <View
          style={[
            styles.calculatorIcon,
            {
              backgroundColor: accentColor,
            },
          ]}
        >
          <Text style={styles.calculatorIconText}>▦</Text>
        </View>

        <Text
          style={[
            styles.inputLabel,
            {
              color: accentColor,
            },
          ]}
        >
          {label}
        </Text>
      </View>

      <View style={styles.inputFieldBase}>
        <TextInput
          style={styles.inputField}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#747CA9"
          keyboardType="decimal-pad"
          returnKeyType="done"
          selectionColor={accentColor}
        />
      </View>
    </View>
  );
}

type ThreeDButtonProps = {
  label: string;
  symbol: string;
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
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.threeDButtonWrapper,
        {
          backgroundColor: baseColor,
          shadowColor,
        },
        pressed && styles.threeDButtonPressed,
      ]}
    >
      <LinearGradient
        colors={topColors}
        style={[
          styles.threeDButtonFace,
          {
            borderColor: topBorder,
          },
        ]}
      >
        <View style={styles.buttonHighlight} />

        <Text
          style={[
            styles.operationSymbol,
            {
              color: textColor,
            },
          ]}
        >
          {symbol}
        </Text>

        <Text
          style={[
            styles.operationLabel,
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

function ThreeDResetButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Reset calculator"
      onPress={onPress}
      style={({ pressed }) => [
        styles.resetButtonWrapper,
        pressed && styles.threeDButtonPressed,
      ]}
    >
      <LinearGradient
        colors={["#FFE3EF", "#FFC7DD"]}
        style={styles.resetButtonFace}
      >
        <View style={styles.buttonHighlight} />

        <Text style={styles.resetSymbol}>↻</Text>
        <Text style={styles.resetLabel}>RESET</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  pageBackground: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },

  header: {
    minHeight: 210,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderBottomLeftRadius: 42,
    borderBottomRightRadius: 42,
  },

  headerTextContainer: {
    alignItems: "center",
    marginTop: 10,
  },

  headerTitle: {
    color: "#281A83",
    fontSize: 53,
    fontWeight: "900",
    letterSpacing: 0.2,
    textShadowColor: "rgba(255,255,255,0.65)",
    textShadowOffset: {
      width: 0,
      height: 3,
    },
    textShadowRadius: 3,
  },

  headerSubtitle: {
    marginTop: 1,
    color: "#7061CC",
    fontSize: 24,
    fontWeight: "600",
  },

  headerPlus: {
    position: "absolute",
    right: 92,
    bottom: 30,
    color: "#FF88B9",
    fontSize: 49,
    fontWeight: "900",
    transform: [{ rotate: "-13deg" }],
    textShadowColor: "#DF5C91",
    textShadowOffset: {
      width: 0,
      height: 4,
    },
    textShadowRadius: 2,
  },

  headerMultiply: {
    position: "absolute",
    right: 30,
    bottom: 21,
    color: "#65B9F7",
    fontSize: 35,
    fontWeight: "900",
    transform: [{ rotate: "10deg" }],
  },

  headerDotOne: {
    position: "absolute",
    left: 70,
    top: 48,
    color: "#FFE2EF",
    fontSize: 15,
  },

  headerDotTwo: {
    position: "absolute",
    right: 82,
    top: 42,
    color: "#FFE1EC",
    fontSize: 16,
  },

  headerSparkleOne: {
    position: "absolute",
    left: 42,
    top: 24,
    color: "#FFFFFF",
    fontSize: 27,
  },

  headerSparkleTwo: {
    position: "absolute",
    right: 140,
    top: 29,
    color: "#FFF5FC",
    fontSize: 22,
  },

  mainCard: {
    flex: 1,
    marginTop: -5,
    marginHorizontal: 12,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 30,
    borderWidth: 1.5,
    borderColor: "#EEE8FF",
    borderRadius: 40,
    backgroundColor: "#F5F0FF",
    shadowColor: "#7767B7",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 12,
  },

  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  headingIcon: {
    width: 35,
    height: 35,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#9762F7",
    shadowColor: "#6B42B7",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 4,
  },

  headingIconText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "900",
  },

  headingText: {
    color: "#202C69",
    fontSize: 20,
    fontWeight: "900",
  },

  inputsRow: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    marginTop: 21,
  },

  inputPanel: {
    flex: 1,
    minWidth: 0,
    padding: 13,
    borderWidth: 2,
    borderRadius: 25,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.22,
    shadowRadius: 7,
    elevation: 7,
  },

  inputLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 11,
  },

  calculatorIcon: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9,
  },

  calculatorIconText: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
  },

  inputLabel: {
    flexShrink: 1,
    fontSize: 16,
    fontWeight: "900",
  },

  inputFieldBase: {
    paddingBottom: 6,
    borderRadius: 20,
    backgroundColor: "#D9D3ED",
  },

  inputField: {
    height: 112,
    paddingHorizontal: 18,
    paddingTop: 26,
    paddingBottom: 10,
    borderWidth: 1,
    borderColor: "#E3DEF1",
    borderRadius: 20,
    backgroundColor: "#FCFAFF",
    color: "#19176F",
    fontSize: 31,
    fontWeight: "900",
    shadowColor: "#8F86B2",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 7,
    elevation: 5,
  },

  swapButtonOuter: {
    position: "absolute",
    zIndex: 20,
    left: "50%",
    top: "50%",
    width: 62,
    height: 68,
    marginLeft: -31,
    marginTop: -15,
    paddingBottom: 7,
    borderRadius: 32,
    backgroundColor: "#D6CDEB",
    shadowColor: "#72689A",
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.25,
    shadowRadius: 7,
    elevation: 8,
  },

  swapButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#EEEAF8",
    borderRadius: 32,
    backgroundColor: "#FFFFFF",
  },

  swapButtonText: {
    color: "#6845DB",
    fontSize: 33,
    fontWeight: "900",
  },

  smallButtonPressed: {
    transform: [{ translateY: 4 }],
    paddingBottom: 3,
  },

  inputHint: {
    marginTop: 18,
    marginLeft: 10,
    color: "#6666A8",
    fontSize: 15,
    fontWeight: "500",
  },

  errorBox: {
    marginTop: 14,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#F5A8C7",
    borderRadius: 14,
    backgroundColor: "#FFEAF3",
  },

  errorText: {
    color: "#CF437A",
    fontSize: 14,
    fontWeight: "700",
  },

  resultHeading: {
    marginTop: 28,
    marginBottom: 15,
  },

  resultHeadingIcon: {
    width: 35,
    height: 35,
    alignItems: "center",
    justifyContent: "center",
  },

  resultHeadingIconText: {
    color: "#8661F3",
    fontSize: 28,
    fontWeight: "900",
  },

  resultCard: {
    position: "relative",
    minHeight: 184,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 22,
    overflow: "hidden",
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#F28BC1",
    borderRadius: 28,
    shadowColor: "#D585B0",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.24,
    shadowRadius: 8,
    elevation: 7,
  },

  resultExpression: {
    marginBottom: 5,
    color: "#5C537D",
    fontSize: 23,
    fontWeight: "700",
  },

  resultValue: {
    maxWidth: "88%",
    color: "#F13E91",
    fontSize: 71,
    fontWeight: "900",
    lineHeight: 80,
    textShadowColor: "#F6A5C8",
    textShadowOffset: {
      width: 0,
      height: 4,
    },
    textShadowRadius: 1,
  },

  leafDecoration: {
    position: "absolute",
    left: 18,
    bottom: 15,
    color: "#F4A7CB",
    fontSize: 46,
    transform: [{ rotate: "-18deg" }],
  },

  sparkleOne: {
    position: "absolute",
    right: 28,
    top: 37,
    color: "#F28FC0",
    fontSize: 28,
  },

  sparkleTwo: {
    position: "absolute",
    right: 63,
    top: 82,
    color: "#F39AC7",
    fontSize: 22,
  },

  sparkleThree: {
    position: "absolute",
    right: 27,
    bottom: 34,
    color: "#F5A7CD",
    fontSize: 18,
  },

  operationsHeading: {
    marginTop: 28,
    marginBottom: 20,
  },

  operationsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 24,
  },

  threeDButtonWrapper: {
    width: "48%",
    height: 101,
    paddingBottom: 13,
    borderRadius: 25,
    shadowOffset: {
      width: 0,
      height: 11,
    },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 12,
  },

  threeDButtonFace: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
    overflow: "hidden",
    borderWidth: 2,
    borderRadius: 25,
  },

  buttonHighlight: {
    position: "absolute",
    top: 6,
    left: 12,
    right: 12,
    height: 3,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.75)",
  },

  operationSymbol: {
    fontSize: 37,
    fontWeight: "900",
    textShadowColor: "rgba(255,255,255,0.85)",
    textShadowOffset: {
      width: 0,
      height: 2,
    },
    textShadowRadius: 2,
  },

  operationLabel: {
    fontSize: 23,
    fontWeight: "900",
    textShadowColor: "rgba(255,255,255,0.7)",
    textShadowOffset: {
      width: 0,
      height: 1,
    },
    textShadowRadius: 1,
  },

  threeDButtonPressed: {
    height: 94,
    marginTop: 7,
    paddingBottom: 6,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.22,
  },

  resetButtonWrapper: {
    height: 101,
    marginTop: 27,
    paddingBottom: 13,
    borderRadius: 25,
    backgroundColor: "#E65B96",
    shadowColor: "#B63E72",
    shadowOffset: {
      width: 0,
      height: 11,
    },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 12,
  },

  resetButtonFace: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 17,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#FFA2C9",
    borderRadius: 25,
  },

  resetSymbol: {
    color: "#E83C80",
    fontSize: 37,
    fontWeight: "900",
    textShadowColor: "#FFFFFF",
    textShadowOffset: {
      width: 0,
      height: 2,
    },
    textShadowRadius: 2,
  },

  resetLabel: {
    color: "#E83C80",
    fontSize: 24,
    fontWeight: "900",
    textShadowColor: "#FFFFFF",
    textShadowOffset: {
      width: 0,
      height: 1,
    },
    textShadowRadius: 1,
  },
});