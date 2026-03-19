import React from "react";
import { Pressable, Text, View } from "react-native";
import { styles } from "../styles/styles";

type SegmentsProps = {
  title: string;
  values: string[];
  selectedIndex: number;
  onSelect: (i: number) => void;
};

export function Segments({
  title,
  values,
  selectedIndex,
  onSelect,
}: SegmentsProps) {
  return (
    <View style={{ marginBottom: 10 }}>
      <Text style={styles.label}>{title}</Text>
      <View style={styles.segmentRow}>
        {values.map((v, i) => (
          <Pressable
            key={`${title}-${v}`}
            onPress={() => onSelect(i)}
            style={[
              styles.segment,
              selectedIndex === i && styles.segmentSelected,
            ]}
          >
            <Text
              style={[
                styles.segmentText,
                selectedIndex === i && styles.segmentTextSelected,
              ]}
            >
              {v}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
