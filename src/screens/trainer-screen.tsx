import React, { useMemo, useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SA_CHOICES, SWARAS } from "../data/swaras";
import { midiToHz, saMidiFromChoice } from "../logic/tuning";
import { buildOptions, randInt } from "../logic/quiz";
import type { Option } from "../schema/schema";
import { Segments } from "../ui/segments";
import { styles } from "../styles/styles";
import { playTone, stopTone } from "../audio/tone";

type LastResult = { picked: string; correct: string; ok: boolean };

export function TrainerScreen() {
  // Settings
  const [saChoiceIndex, setSaChoiceIndex] = useState<number>(0);
  const [octave, setOctave] = useState<3 | 4 | 5>(4);

  // Quiz state
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [qNum, setQNum] = useState<number>(0); // 0..9
  const [correctCount, setCorrectCount] = useState<number>(0);

  const [currentCorrectIndex, setCurrentCorrectIndex] = useState<number | null>(
    null,
  );
  const [options, setOptions] = useState<Option[]>([]);
  const [locked, setLocked] = useState<boolean>(false);
  const [lastResult, setLastResult] = useState<LastResult | null>(null);

  const swaraLabels = useMemo(() => SWARAS.map((s) => s.name), []);

  const saMidi = useMemo(() => {
    const saOffset = SA_CHOICES[saChoiceIndex].midiOffset;
    return saMidiFromChoice(saOffset, octave);
  }, [saChoiceIndex, octave]);

  const saHz = useMemo(() => midiToHz(saMidi), [saMidi]);

  async function playHz(freq: number, ms: number = 5000) {
    await playTone(freq, ms / 1000);
  }

  async function playCurrentQuestion() {
    if (currentCorrectIndex == null) return;
    const semi = SWARAS[currentCorrectIndex].semi;
    await playHz(midiToHz(saMidi + semi), 5000);
  }

  async function playSwaraByIndex(index: number) {
    const semi = SWARAS[index].semi;
    await playTone(midiToHz(saMidi + semi), 5);
  }

  async function makeNextQuestion(resetScore: boolean = false) {
    const idx = randInt(0, SWARAS.length - 1);

    setCurrentCorrectIndex(idx);
    setOptions(buildOptions(idx, swaraLabels));
    setLocked(false);
    setLastResult(null);

    if (resetScore) {
      setCorrectCount(0);
      setQNum(0);
    }

    // Auto-play question (slightly more delay so UI settles)
    setTimeout(() => {
      playTone(midiToHz(saMidi + SWARAS[idx].semi), 5).catch(() => {});
    }, 350);
  }

  async function startQuiz() {
    setIsRunning(true);
    await makeNextQuestion(true);
  }

  async function stopQuiz() {
    setIsRunning(false);
    setLocked(false);
    setCurrentCorrectIndex(null);
    setOptions([]);
    setLastResult(null);
    await stopTone();
  }

  function pickOption(opt: Option) {
    if (locked || currentCorrectIndex == null) return;

    setLocked(true);

    const ok = opt.index === currentCorrectIndex;
    if (ok) setCorrectCount((c) => c + 1);

    setLastResult({
      picked: opt.label,
      correct: SWARAS[currentCorrectIndex].name,
      ok,
    });

    const NEXT_DELAY_MS = 1400;

    setTimeout(() => {
      if (qNum >= 9) {
        const finalScore = ok ? correctCount + 1 : correctCount;
        Alert.alert("Quiz complete!", `Score: ${finalScore}/10`, [
          {
            text: "Restart",
            onPress: () => {
              makeNextQuestion(true).catch(() => {});
            },
          },
          {
            text: "Close",
            style: "cancel",
            onPress: () => {
              stopQuiz().catch(() => {});
            },
          },
        ]);
      } else {
        setQNum((n) => n + 1);
        makeNextQuestion(false).catch(() => {});
      }
    }, NEXT_DELAY_MS);
  }

  const saLabels = SA_CHOICES.map((x) => x.label);

  const octaveLabels = ["Lower", "Middle", "Upper"];
  const octaveIndex = octave === 3 ? 0 : octave === 4 ? 1 : 2;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Swara Ear Trainer</Text>
      <Text style={styles.subTitle}>
        Sa = {SA_CHOICES[saChoiceIndex].label} | Octave ={" "}
        {octaveLabels[octaveIndex]} | Sa ≈ {saHz.toFixed(2)} Hz
      </Text>

      <View style={styles.card}>
        {/* SETTINGS */}
        <Segments
          title="Fix Sa"
          values={saLabels}
          selectedIndex={saChoiceIndex}
          onSelect={setSaChoiceIndex}
        />

        <Segments
          title="Octave"
          values={octaveLabels}
          selectedIndex={octaveIndex}
          onSelect={(i) => setOctave(i === 0 ? 3 : i === 1 ? 4 : 5)}
        />

        {/* Space between settings and quiz */}
        <View style={styles.divider} />
        <View style={{ height: 6 }} />

        {/* QUIZ */}
        {!isRunning ? (
          <Pressable
            style={styles.primaryBtn}
            onPress={() => startQuiz().catch(() => {})}
          >
            <Text style={styles.primaryBtnText}>Start 10-note Quiz</Text>
          </Pressable>
        ) : (
          <View style={{ gap: 12 }}>
            <View style={styles.quizTopRow}>
              <Text style={styles.quizText}>Q {qNum + 1}/10</Text>
              <Text style={styles.quizText}>Score {correctCount}/10</Text>
            </View>

            <View style={styles.actionsRow}>
              <Pressable
                style={styles.secondaryBtn}
                onPress={() => playCurrentQuestion().catch(() => {})}
              >
                <Text style={styles.secondaryBtnText}>Replay (5s)</Text>
              </Pressable>

              <Pressable
                style={styles.secondaryBtn}
                onPress={() => playTone(midiToHz(saMidi), 5).catch(() => {})}
              >
                <Text style={styles.secondaryBtnText}>Play Sa (5s)</Text>
              </Pressable>

              <Pressable
                style={styles.dangerBtn}
                onPress={() => stopQuiz().catch(() => {})}
              >
                <Text style={styles.dangerBtnText}>Stop</Text>
              </Pressable>
            </View>

            <Text style={styles.label}>Choose the swara:</Text>

            <View style={styles.optionsGrid}>
              {options.map((opt) => (
                <Pressable
                  key={opt.label}
                  onPress={() => pickOption(opt)}
                  style={[
                    styles.optionBtn,
                    locked &&
                      opt.index === currentCorrectIndex &&
                      styles.optionCorrect,
                    locked &&
                      opt.index !== currentCorrectIndex &&
                      styles.optionDim,
                  ]}
                >
                  <Text style={styles.optionText}>{opt.label}</Text>
                </Pressable>
              ))}
            </View>

            {lastResult && (
              <Text
                style={[
                  styles.resultText,
                  lastResult.ok ? styles.ok : styles.no,
                ]}
              >
                {lastResult.ok
                  ? `✅ Correct: ${lastResult.correct}`
                  : `❌ You chose ${lastResult.picked}. Correct: ${lastResult.correct}`}
              </Text>
            )}

            <Text style={styles.hint}>
              Tip: You can change Sa/Octave anytime; it applies immediately to
              the next note.
            </Text>
          </View>
        )}

        {/* Space between quiz and swara buttons */}
        <View style={{ height: 16 }} />
        <View style={styles.divider} />
        <View style={{ height: 10 }} />

        {/* SWARA REFERENCE SECTION */}
        <Text style={styles.label}>Play individual swaras (5s)</Text>
        <View style={styles.segmentRow}>
          {SWARAS.map((s, i) => (
            <Pressable
              key={s.name}
              onPress={() => playSwaraByIndex(i).catch(() => {})}
              style={styles.segment}
            >
              <Text style={styles.segmentText}>{s.name}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.hint}>
          (Uses current Sa + Octave. Great for comparing adjacent swaras.)
        </Text>
      </View>

      <Text style={styles.footer}>
        v1 uses keyboard-accurate 12-TET mapping. Raaga mode later (phrases +
        rules).
      </Text>
    </SafeAreaView>
  );
}
