import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 10,
    backgroundColor: "#ffffff",
  },

  title: { fontSize: 22, fontWeight: "700", color: "#111827" },
  subTitle: { fontSize: 12, color: "#374151" },

  card: {
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 14,
    gap: 8,
    borderWidth: 1,
    borderColor: "#111827", // darker border
  },

  label: { color: "#111827", fontSize: 13, marginBottom: 6 },

  segmentRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  segment: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#111827", // darker border
  },
  segmentSelected: {
    backgroundColor: "#E5E7EB",
    borderColor: "#111827",
  },
  segmentText: { color: "#111827", fontSize: 12 },
  segmentTextSelected: { color: "#111827", fontWeight: "700" },

  primaryBtn: {
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 12,
    marginTop: 6,
    borderWidth: 1,
    borderColor: "#111827",
  },
  primaryBtnText: { color: "white", fontWeight: "700", textAlign: "center" },

  quizTopRow: { flexDirection: "row", justifyContent: "space-between" },
  quizText: { color: "#111827", fontSize: 14, fontWeight: "700" },

  actionsRow: { flexDirection: "row", gap: 8, flexWrap: "wrap" },

  secondaryBtn: {
    backgroundColor: "#F3F4F6",
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#111827",
  },
  secondaryBtnText: { color: "#111827", fontWeight: "700", fontSize: 12 },

  dangerBtn: {
    backgroundColor: "#FEE2E2",
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#111827",
  },
  dangerBtnText: { color: "#7F1D1D", fontWeight: "800", fontSize: 12 },

  optionsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  optionBtn: {
    width: "48%",
    padding: 14,
    borderRadius: 14,
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#111827",
  },
  optionText: {
    color: "#111827",
    fontWeight: "800",
    textAlign: "center",
    fontSize: 16,
  },

  optionCorrect: { borderColor: "#16A34A" },
  optionDim: { opacity: 0.9 },

  resultText: { marginTop: 6, fontSize: 14, fontWeight: "800" },
  ok: { color: "#16A34A" },
  no: { color: "#DC2626" },

  hint: { color: "#374151", fontSize: 12, marginTop: 4 },
  footer: { color: "#6B7280", fontSize: 11, marginTop: 4 },

  // NEW: a clean spacer line if you want it
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginTop: 8,
    marginBottom: 8,
  },
});
