import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    View,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { RadioButton } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

type FormData = {
  name: string;
  gender: string;
  dept: string;
  comment: string;
  isAgree: boolean;
};

const DEPARTMENTS = [
  {
    label: "Please Select Department",
    value: "",
  },
  {
    label: "Civil Engineering",
    value: "CE",
  },
  {
    label: "Computer Education",
    value: "CED",
  },
  {
    label: "Electrical Engineering",
    value: "EE",
  },
  {
    label: "Mechanical Engineering",
    value: "ME",
  },
  {
    label: "Teaching Training",
    value: "IT",
  },
];

const INITIAL_DATA: FormData = {
  name: "",
  gender: "",
  dept: "",
  comment: "",
  isAgree: false,
};

export default function Form() {
  const [data, setData] = useState<FormData>(INITIAL_DATA);
  const [submitted, setSubmitted] = useState(false);

  const updateData = <K extends keyof FormData>(
    key: K,
    value: FormData[K],
  ) => {
    setData((previousData) => ({
      ...previousData,
      [key]: value,
    }));

    setSubmitted(false);
  };

  const clearForm = () => {
    setData(INITIAL_DATA);
    setSubmitted(false);
  };

  const submitForm = () => {
    setSubmitted(true);
  };

  const selectedDepartment =
    DEPARTMENTS.find((item) => item.value === data.dept)?.label ||
    "Not selected";

  return (
    <LinearGradient
      colors={["#C7D3FF", "#DDD0FF", "#F8CEE8"]}
      locations={[0, 0.5, 1]}
      style={styles.pageBackground}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Header />

          <View style={styles.formContainer}>
            <SectionHeader
              icon="●"
              title="Personal Information"
              iconBackground="#8F5BF4"
            />

            <Text style={styles.fieldLabel}>Name</Text>

            <View style={styles.inputBase}>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputIcon}>♙</Text>

                <TextInput
                  style={styles.input}
                  value={data.name}
                  onChangeText={(text) => updateData("name", text)}
                  placeholder="Enter your name"
                  placeholderTextColor="#8289AD"
                  returnKeyType="done"
                  selectionColor="#9360F4"
                />
              </View>
            </View>

            <Text style={[styles.fieldLabel, styles.fieldSpacing]}>
              Gender
            </Text>

            <RadioButton.Group
              value={data.gender}
              onValueChange={(value) => updateData("gender", value)}
            >
              <View style={styles.genderRow}>
                <GenderOption
                  label="Male"
                  value="Male"
                  selected={data.gender === "Male"}
                />

                <GenderOption
                  label="Female"
                  value="Female"
                  selected={data.gender === "Female"}
                />
              </View>
            </RadioButton.Group>
          </View>

          <View style={styles.formContainer}>
            <SectionHeader
              icon="▣"
              title="CED Information"
              iconBackground="#3C96F4"
            />

            <Text style={styles.fieldLabel}>Department</Text>

            <View style={styles.dropdownBase}>
              <Dropdown
                style={styles.dropdown}
                containerStyle={styles.dropdownContainer}
                itemTextStyle={styles.dropdownItemText}
                selectedTextStyle={styles.dropdownSelectedText}
                placeholderStyle={styles.dropdownPlaceholder}
                activeColor="#EEE7FF"
                data={DEPARTMENTS}
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder="Select Department"
                value={data.dept}
                onChange={(item) => updateData("dept", item.value)}
              />
            </View>
          </View>

          <View style={styles.formContainer}>
            <SectionHeader
              icon="✎"
              title="Additional Information"
              iconBackground="#F05B9D"
            />

            <Text style={styles.fieldLabel}>Comment</Text>

            <View style={styles.commentBase}>
              <TextInput
                style={styles.commentInput}
                multiline
                textAlignVertical="top"
                value={data.comment}
                onChangeText={(text) => updateData("comment", text)}
                placeholder="Enter your comment"
                placeholderTextColor="#8289AD"
                selectionColor="#F05B9D"
              />
            </View>

            <View style={styles.agreementCard}>
              <View style={styles.agreementTextGroup}>
                <Text style={styles.agreementTitle}>Do you agree?</Text>
                <Text style={styles.agreementDescription}>
                  Confirm that the information is correct.
                </Text>
              </View>

              <Switch
                value={data.isAgree}
                onValueChange={(value) => updateData("isAgree", value)}
                trackColor={{
                  false: "#C5C7D8",
                  true: "#B79AF5",
                }}
                thumbColor={data.isAgree ? "#7544DD" : "#F7F7FB"}
              />
            </View>

            <View style={styles.actionRow}>
              <ThreeDButton
                label="CLEAR"
                symbol="↻"
                topColors={["#D8C8FF", "#A984F6"]}
                borderColor="#DCCEFF"
                baseColor="#7448CE"
                shadowColor="#58329F"
                onPress={clearForm}
              />

              <ThreeDButton
                label="SUBMIT"
                symbol="✓"
                topColors={["#FF92BE", "#F45F9F"]}
                borderColor="#FFB0CF"
                baseColor="#C82D75"
                shadowColor="#A51E5C"
                onPress={submitForm}
              />
            </View>
          </View>

          <View style={styles.previewContainer}>
            <SectionHeader
              icon="▤"
              title="Form Summary"
              iconBackground="#7860E8"
            />

            <View style={styles.summaryCard}>
              <SummaryRow
                label="Name"
                value={data.name || "Not entered"}
              />

              <SummaryRow
                label="Gender"
                value={data.gender || "Not selected"}
              />

              <SummaryRow
                label="Department"
                value={selectedDepartment}
              />

              <SummaryRow
                label="Comment"
                value={data.comment || "No comment"}
                multiline
              />

              <View style={styles.summaryLastRow}>
                <Text style={styles.summaryLabel}>Agree</Text>

                <View
                  style={[
                    styles.statusBadge,
                    data.isAgree
                      ? styles.statusBadgeAccepted
                      : styles.statusBadgePending,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      data.isAgree
                        ? styles.statusTextAccepted
                        : styles.statusTextPending,
                    ]}
                  >
                    {data.isAgree ? "Yes" : "No"}
                  </Text>
                </View>
              </View>
            </View>

            {submitted ? (
              <View
                style={[
                  styles.submissionMessage,
                  data.isAgree
                    ? styles.submissionSuccess
                    : styles.submissionWarning,
                ]}
              >
                <Text style={styles.submissionIcon}>
                  {data.isAgree ? "✓" : "!"}
                </Text>

                <View style={styles.submissionTextGroup}>
                  <Text style={styles.submissionTitle}>
                    {data.isAgree
                      ? "Form submitted"
                      : "Agreement required"}
                  </Text>

                  <Text style={styles.submissionDescription}>
                    {data.isAgree
                      ? "Your CED form information has been recorded."
                      : "Please accept the agreement before submission."}
                  </Text>
                </View>
              </View>
            ) : null}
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
        colors={["#B8C6FF", "#D7C4FF", "#F6BFDF"]}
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
        <Text style={styles.headerTitle}>CED Form</Text>
        <Text style={styles.headerSubtitle}>
          Fill CED information
        </Text>
      </View>
    </View>
  );
}

type SectionHeaderProps = {
  icon: string;
  title: string;
  iconBackground: string;
};

function SectionHeader({
  icon,
  title,
  iconBackground,
}: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <View
        style={[
          styles.sectionIcon,
          {
            backgroundColor: iconBackground,
            shadowColor: iconBackground,
          },
        ]}
      >
        <Text style={styles.sectionIconText}>{icon}</Text>
      </View>

      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

type GenderOptionProps = {
  label: string;
  value: string;
  selected: boolean;
};

function GenderOption({
  label,
  value,
  selected,
}: GenderOptionProps) {
  return (
    <View
      style={[
        styles.genderOption,
        selected && styles.genderOptionSelected,
      ]}
    >
      <RadioButton
        value={value}
        color="#8250E8"
        uncheckedColor="#9A9FBB"
      />

      <Text
        style={[
          styles.genderLabel,
          selected && styles.genderLabelSelected,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

type ThreeDButtonProps = {
  label: string;
  symbol: string;
  topColors: [string, string];
  borderColor: string;
  baseColor: string;
  shadowColor: string;
  onPress: () => void;
};

function ThreeDButton({
  label,
  symbol,
  topColors,
  borderColor,
  baseColor,
  shadowColor,
  onPress,
}: ThreeDButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.buttonBase,
        {
          backgroundColor: baseColor,
          shadowColor,
        },
        pressed && styles.buttonPressed,
      ]}
    >
      <LinearGradient
        colors={topColors}
        style={[
          styles.buttonFace,
          {
            borderColor,
          },
        ]}
      >
        <View style={styles.buttonHighlight} />

        <Text style={styles.buttonSymbol}>{symbol}</Text>
        <Text style={styles.buttonLabel}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

type SummaryRowProps = {
  label: string;
  value: string;
  multiline?: boolean;
};

function SummaryRow({
  label,
  value,
  multiline = false,
}: SummaryRowProps) {
  return (
    <View
      style={[
        styles.summaryRow,
        multiline && styles.summaryMultilineRow,
      ]}
    >
      <Text style={styles.summaryLabel}>{label}</Text>

      <Text
        style={[
          styles.summaryValue,
          multiline && styles.summaryMultilineValue,
        ]}
      >
        {value}
      </Text>
    </View>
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
    minHeight: 210,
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
    color: "#29167E",
    fontSize: 46,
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
    marginTop: 2,
    color: "#6554AF",
    fontSize: 20,
    fontWeight: "700",
  },

  headerCloudLeft: {
    position: "absolute",
    left: -33,
    bottom: -32,
    color: "rgba(226,235,255,0.65)",
    fontSize: 118,
  },

  headerCloudRight: {
    position: "absolute",
    right: -34,
    bottom: -32,
    color: "rgba(255,231,246,0.7)",
    fontSize: 118,
  },

  headerSparkleOne: {
    position: "absolute",
    left: 65,
    top: 35,
    color: "#FFF6FC",
    fontSize: 26,
  },

  headerSparkleTwo: {
    position: "absolute",
    right: 70,
    top: 38,
    color: "#FFFFFF",
    fontSize: 24,
  },

  headerSparkleThree: {
    position: "absolute",
    right: 42,
    bottom: 52,
    color: "#FFEAF6",
    fontSize: 20,
  },

  headerPlusPink: {
    position: "absolute",
    left: 55,
    bottom: 36,
    color: "#FF8EBA",
    fontSize: 48,
    fontWeight: "900",
    transform: [{ rotate: "-14deg" }],
    textShadowColor: "#DB5A91",
    textShadowOffset: {
      width: 0,
      height: 5,
    },
    textShadowRadius: 2,
  },

  headerPlusBlue: {
    position: "absolute",
    right: 57,
    bottom: 39,
    color: "#61B9FA",
    fontSize: 47,
    fontWeight: "900",
    transform: [{ rotate: "12deg" }],
    textShadowColor: "#3185CB",
    textShadowOffset: {
      width: 0,
      height: 5,
    },
    textShadowRadius: 2,
  },

  formContainer: {
    marginTop: 16,
    marginHorizontal: 12,
    paddingHorizontal: 20,
    paddingTop: 23,
    paddingBottom: 25,
    borderWidth: 1.5,
    borderColor: "#E9E2FC",
    borderRadius: 30,
    backgroundColor: "#F6F1FF",
    shadowColor: "#7564AD",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.23,
    shadowRadius: 14,
    elevation: 8,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 21,
  },

  sectionIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.28,
    shadowRadius: 4,
    elevation: 5,
  },

  sectionIconText: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "900",
  },

  sectionTitle: {
    flexShrink: 1,
    color: "#232C78",
    fontSize: 21,
    fontWeight: "900",
  },

  fieldLabel: {
    marginBottom: 9,
    color: "#252E6D",
    fontSize: 15,
    fontWeight: "800",
  },

  fieldSpacing: {
    marginTop: 20,
  },

  inputBase: {
    paddingBottom: 7,
    borderRadius: 18,
    backgroundColor: "#C8B8EB",
    shadowColor: "#7866AA",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },

  inputWrapper: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    borderWidth: 1.5,
    borderColor: "#CDB7FF",
    borderRadius: 18,
    backgroundColor: "#FCFAFF",
  },

  inputIcon: {
    width: 34,
    color: "#9565F2",
    fontSize: 25,
    textAlign: "center",
  },

  input: {
    flex: 1,
    height: 59,
    paddingHorizontal: 9,
    color: "#252D6F",
    fontSize: 16,
    fontWeight: "600",
  },

  genderRow: {
    flexDirection: "row",
    gap: 13,
  },

  genderOption: {
    flex: 1,
    minHeight: 61,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    borderWidth: 1.5,
    borderColor: "#D5C8F0",
    borderRadius: 18,
    backgroundColor: "#FCFAFF",
  },

  genderOptionSelected: {
    borderColor: "#9A6AEE",
    backgroundColor: "#EEE3FF",
    shadowColor: "#8B64CB",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.16,
    shadowRadius: 5,
    elevation: 3,
  },

  genderLabel: {
    color: "#5E638B",
    fontSize: 15,
    fontWeight: "700",
  },

  genderLabelSelected: {
    color: "#5F35BB",
  },

  dropdownBase: {
    paddingBottom: 7,
    borderRadius: 18,
    backgroundColor: "#71A6E8",
    shadowColor: "#476EAD",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },

  dropdown: {
    height: 62,
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: "#7EB7FA",
    borderRadius: 18,
    backgroundColor: "#F8FBFF",
  },

  dropdownContainer: {
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#B7CBF2",
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
  },

  dropdownItemText: {
    color: "#303A78",
    fontSize: 15,
  },

  dropdownSelectedText: {
    color: "#293273",
    fontSize: 15,
    fontWeight: "700",
  },

  dropdownPlaceholder: {
    color: "#7D87AF",
    fontSize: 15,
  },

  commentBase: {
    paddingBottom: 7,
    borderRadius: 19,
    backgroundColor: "#DA75AA",
    shadowColor: "#A74B7C",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },

  commentInput: {
    minHeight: 115,
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 15,
    borderWidth: 1.5,
    borderColor: "#F39BC8",
    borderRadius: 19,
    backgroundColor: "#FFF8FC",
    color: "#30336E",
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 22,
  },

  agreementCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
    marginTop: 22,
    paddingHorizontal: 17,
    paddingVertical: 15,
    borderWidth: 1.5,
    borderColor: "#D7C8F2",
    borderRadius: 20,
    backgroundColor: "#EEE5FF",
  },

  agreementTextGroup: {
    flex: 1,
  },

  agreementTitle: {
    color: "#302476",
    fontSize: 16,
    fontWeight: "900",
  },

  agreementDescription: {
    marginTop: 3,
    color: "#74729B",
    fontSize: 12,
    lineHeight: 17,
  },

  actionRow: {
    flexDirection: "row",
    gap: 15,
    marginTop: 24,
  },

  buttonBase: {
    flex: 1,
    height: 84,
    paddingBottom: 11,
    borderRadius: 22,
    shadowOffset: {
      width: 0,
      height: 9,
    },
    shadowOpacity: 0.34,
    shadowRadius: 7,
    elevation: 9,
  },

  buttonFace: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    overflow: "hidden",
    borderWidth: 2,
    borderRadius: 22,
  },

  buttonHighlight: {
    position: "absolute",
    top: 6,
    left: 11,
    right: 11,
    height: 3,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.72)",
  },

  buttonSymbol: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900",
    textShadowColor: "rgba(0,0,0,0.16)",
    textShadowOffset: {
      width: 0,
      height: 2,
    },
    textShadowRadius: 2,
  },

  buttonLabel: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "900",
    textShadowColor: "rgba(0,0,0,0.16)",
    textShadowOffset: {
      width: 0,
      height: 2,
    },
    textShadowRadius: 2,
  },

  buttonPressed: {
    height: 78,
    marginTop: 6,
    paddingBottom: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
  },

  previewContainer: {
    marginTop: 16,
    marginHorizontal: 12,
    paddingHorizontal: 20,
    paddingTop: 23,
    paddingBottom: 25,
    borderWidth: 1.5,
    borderColor: "#E7DEFA",
    borderRadius: 30,
    backgroundColor: "#F3ECFF",
    shadowColor: "#7663AE",
    shadowOffset: {
      width: 0,
      height: 9,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 7,
  },

  summaryCard: {
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "#D8C9F1",
    borderRadius: 20,
    backgroundColor: "#FCFAFF",
  },

  summaryRow: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE8F7",
  },

  summaryMultilineRow: {
    alignItems: "flex-start",
  },

  summaryLastRow: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },

  summaryLabel: {
    color: "#555B87",
    fontSize: 14,
    fontWeight: "700",
  },

  summaryValue: {
    flex: 1,
    color: "#292E70",
    fontSize: 14,
    fontWeight: "800",
    textAlign: "right",
  },

  summaryMultilineValue: {
    lineHeight: 19,
  },

  statusBadge: {
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 12,
  },

  statusBadgeAccepted: {
    backgroundColor: "#D8F4E4",
  },

  statusBadgePending: {
    backgroundColor: "#FFE1EC",
  },

  statusText: {
    fontSize: 13,
    fontWeight: "900",
  },

  statusTextAccepted: {
    color: "#238454",
  },

  statusTextPending: {
    color: "#C64273",
  },

  submissionMessage: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    marginTop: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderRadius: 18,
  },

  submissionSuccess: {
    borderColor: "#9DD7B7",
    backgroundColor: "#E5F8ED",
  },

  submissionWarning: {
    borderColor: "#F0ADC7",
    backgroundColor: "#FFF0F5",
  },

  submissionIcon: {
    width: 34,
    height: 34,
    lineHeight: 34,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    color: "#7245D0",
    fontSize: 20,
    fontWeight: "900",
    textAlign: "center",
  },

  submissionTextGroup: {
    flex: 1,
  },

  submissionTitle: {
    color: "#302777",
    fontSize: 15,
    fontWeight: "900",
  },

  submissionDescription: {
    marginTop: 3,
    color: "#6F7095",
    fontSize: 12,
    lineHeight: 17,
  },
});