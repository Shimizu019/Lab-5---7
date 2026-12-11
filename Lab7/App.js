import { useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

const favoriteFoods = [
  { id: '1', name: 'Chicken adobo', note: 'Savory and comforting' },
  { id: '2', name: 'Sinigang', note: 'A little sour, a lot of heart' },
  { id: '3', name: 'Pancit canton', note: 'Best shared with friends' },
  { id: '4', name: 'Mangoes', note: 'Sweet and sunny' },
  { id: '5', name: 'Halo-halo', note: 'A colorful afternoon treat' },
];

const lightColors = {
  background: '#f5f1e8',
  surface: '#fffdf7',
  soft: '#ebe6da',
  ink: '#203a33',
  muted: '#64736a',
  border: '#ded8cc',
  accent: '#b2764c',
  forest: '#173c35',
  input: '#fffdf7',
};

const darkColors = {
  background: '#101b19',
  surface: '#1a2925',
  soft: '#253833',
  ink: '#f2f0e7',
  muted: '#b4c2b8',
  border: '#354a43',
  accent: '#e7b77e',
  forest: '#173c35',
  input: '#1a2925',
};

export default function App() {
  const [name, setName] = useState('Benju');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  const [note, setNote] = useState('');
  const [count, setCount] = useState(3);
  const [darkMode, setDarkMode] = useState(false);
  const colors = darkMode ? darkColors : lightColors;

  function showWelcomeAlert() {
    Alert.alert(
      `Hello, ${name.trim() || 'friend'}!`,
      'Thanks for trying the Lab 7 interactive profile. Keep exploring and have fun learning.',
      [{ text: 'OK' }],
    );
  }

  function renderFood({ item, index }) {
    return (
      <View
        style={[
          styles.foodRow,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.foodNumber, { color: colors.accent }]}>
          0{index + 1}
        </Text>
        <View style={styles.foodCopy}>
          <Text style={[styles.foodName, { color: colors.ink }]}>{item.name}</Text>
          <Text style={[styles.foodNote, { color: colors.muted }]}>{item.note}</Text>
        </View>
        <Text style={[styles.foodMark, { color: colors.accent }]}>+</Text>
      </View>
    );
  }

  const header = (
    <View>
      <View style={[styles.hero, { backgroundColor: colors.forest }]}>
        <View style={styles.heroTop}>
          <Text style={styles.brand}>FIELD NOTES</Text>
          <Text style={styles.heroTag}>LAB 07  /  INTERACTION</Text>
        </View>
        <Text style={styles.kicker}>A SMALL SPACE TO</Text>
        <Text style={styles.heroTitle}>Try something.</Text>
        <Text style={styles.heroSub}>Type, tap, toggle, and make it yours.</Text>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>INPUT PLAYGROUND  /  01</Text>
        </View>
      </View>

      <View style={styles.pageIntro}>
        <Text style={[styles.eyebrow, { color: colors.accent }]}>YOUR PROFILE</Text>
        <Text style={[styles.greeting, { color: colors.ink }]}>Hello, {name.trim() || 'friend'}!</Text>
        <Text style={[styles.introCopy, { color: colors.muted }]}>Change the fields below and watch your screen respond.</Text>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={[styles.sectionIndex, { color: colors.accent }]}>01</Text>
        <Text style={[styles.sectionTitle, { color: colors.ink }]}>A few details</Text>
      </View>

      <Text style={[styles.label, { color: colors.ink }]}>NAME</Text>
      <TextInput
        accessibilityLabel="Your name"
        value={name}
        onChangeText={setName}
        placeholder="Type your name"
        placeholderTextColor={colors.muted}
        style={[styles.input, { backgroundColor: colors.input, borderColor: colors.border, color: colors.ink }]}
        returnKeyType="done"
      />

      <Text style={[styles.label, styles.fieldGap, { color: colors.ink }]}>AGE</Text>
      <TextInput
        accessibilityLabel="Your age"
        value={age}
        onChangeText={setAge}
        placeholder="Enter your age"
        placeholderTextColor={colors.muted}
        keyboardType="numeric"
        style={[styles.input, { backgroundColor: colors.input, borderColor: colors.border, color: colors.ink }]}
      />

      <View style={styles.optionalTitleRow}>
        <Text style={[styles.label, { color: colors.ink }]}>EXTRA INPUT PRACTICE</Text>
        <Text style={[styles.optional, { color: colors.muted }]}>OPTIONAL</Text>
      </View>
      <TextInput
        accessibilityLabel="Password practice field"
        value={password}
        onChangeText={setPassword}
        placeholder="Secure entry example"
        placeholderTextColor={colors.muted}
        secureTextEntry
        style={[styles.input, { backgroundColor: colors.input, borderColor: colors.border, color: colors.ink }]}
      />
      <TextInput
        accessibilityLabel="Multiline note practice field"
        value={note}
        onChangeText={setNote}
        placeholder="Write a short note..."
        placeholderTextColor={colors.muted}
        multiline
        numberOfLines={3}
        textAlignVertical="top"
        style={[styles.input, styles.multiline, { backgroundColor: colors.input, borderColor: colors.border, color: colors.ink }]}
      />

      <View style={[styles.divider, { backgroundColor: colors.border }]} />
      <View style={styles.sectionHeading}>
        <Text style={[styles.sectionIndex, { color: colors.accent }]}>02</Text>
        <Text style={[styles.sectionTitle, { color: colors.ink }]}>Counter lab</Text>
      </View>
      <Text style={[styles.helper, { color: colors.muted }]}>Use the native buttons to change the number.</Text>
      <View style={[styles.counterCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.counterButton}>
          <Button title="-" onPress={() => setCount((current) => current - 1)} color={colors.forest} />
        </View>
        <Text accessibilityLabel={`Counter value ${count}`} style={[styles.count, { color: colors.ink }]}>{count}</Text>
        <View style={styles.counterButton}>
          <Button title="+" onPress={() => setCount((current) => current + 1)} color={colors.forest} />
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Reset counter to zero"
        onPress={() => setCount(0)}
        style={({ pressed }) => [styles.resetButton, pressed && styles.resetPressed]}
      >
        {({ pressed }) => (
          <Text style={styles.resetText}>{pressed ? 'RELEASING...' : 'PRESS TO RESET TO ZERO'}</Text>
        )}
      </Pressable>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />
      <View style={styles.sectionHeading}>
        <Text style={[styles.sectionIndex, { color: colors.accent }]}>03</Text>
        <Text style={[styles.sectionTitle, { color: colors.ink }]}>Make it yours</Text>
      </View>
      <View style={[styles.modeCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.modeCopy}>
          <Text style={[styles.modeTitle, { color: colors.ink }]}>Dark Mode</Text>
          <Text style={[styles.modeDescription, { color: colors.muted }]}>Switch the whole screen palette.</Text>
        </View>
        <Switch
          accessibilityLabel="Toggle Dark Mode"
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: '#c6c1b5', true: '#b2764c' }}
          thumbColor={darkMode ? '#fffaf0' : '#fffdf7'}
        />
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Show welcome alert"
        onPress={showWelcomeAlert}
        style={({ pressed }) => [styles.alertButton, pressed && styles.alertPressed]}
      >
        <Text style={styles.alertButtonText}>SHOW ALERT</Text>
        <Text style={styles.alertArrow}>&gt;</Text>
      </Pressable>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />
      <View style={styles.sectionHeading}>
        <Text style={[styles.sectionIndex, { color: colors.accent }]}>04</Text>
        <Text style={[styles.sectionTitle, { color: colors.ink }]}>Favorite foods</Text>
      </View>
      <Text style={[styles.helper, styles.foodHelper, { color: colors.muted }]}>A short list rendered with FlatList.</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar style={darkMode ? 'light' : 'dark'} />
      <FlatList
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={styles.listContent}
        data={favoriteFoods}
        renderItem={renderFood}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={header}
        ListFooterComponent={(
          <View style={styles.footer}>
            <Text style={[styles.footerLabel, { color: colors.muted }]}>MADE WITH CURIOSITY</Text>
            <Text style={[styles.footerPage, { color: colors.accent }]}>LAB 07 / 2026</Text>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  listContent: { paddingBottom: 18 },
  hero: { paddingHorizontal: 24, paddingTop: 18, paddingBottom: 26 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 27 },
  brand: { color: '#e7b77e', fontSize: 11, fontWeight: '800', letterSpacing: 2.2 },
  heroTag: { color: '#bdc9bd', fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  kicker: { color: '#e7b77e', fontSize: 10, fontWeight: '800', letterSpacing: 2.1 },
  heroTitle: { color: '#fffaf0', fontSize: 33, fontWeight: '800', marginTop: 4 },
  heroSub: { color: '#d5ded5', fontSize: 13, marginTop: 6 },
  heroBadge: { alignSelf: 'flex-start', borderWidth: 1, borderColor: '#55756a', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginTop: 19 },
  heroBadgeText: { color: '#e7b77e', fontSize: 9, fontWeight: '800', letterSpacing: 1.2 },
  pageIntro: { paddingHorizontal: 24, paddingTop: 23, paddingBottom: 18 },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1.8 },
  greeting: { fontSize: 25, fontWeight: '800', marginTop: 4 },
  introCopy: { fontSize: 13, lineHeight: 19, marginTop: 4 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, marginTop: 10, marginBottom: 14 },
  sectionIndex: { fontSize: 11, fontWeight: '800', letterSpacing: 1, marginRight: 11 },
  sectionTitle: { fontSize: 19, fontWeight: '800' },
  label: { paddingHorizontal: 24, fontSize: 10, fontWeight: '800', letterSpacing: 1.4, marginBottom: 7 },
  fieldGap: { marginTop: 15 },
  input: { minHeight: 49, marginHorizontal: 24, borderWidth: 1, borderRadius: 11, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14 },
  optionalTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 24, marginTop: 19, marginBottom: 8 },
  optional: { fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  multiline: { minHeight: 82, marginTop: 10 },
  divider: { height: 1, marginHorizontal: 24, marginTop: 25, marginBottom: 19 },
  helper: { paddingHorizontal: 24, fontSize: 12, lineHeight: 18, marginTop: -5, marginBottom: 12 },
  counterCard: { marginHorizontal: 24, borderWidth: 1, borderRadius: 14, minHeight: 76, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  counterButton: { minWidth: 54, alignItems: 'center' },
  count: { fontSize: 30, fontWeight: '800', minWidth: 54, textAlign: 'center' },
  resetButton: { minHeight: 48, backgroundColor: '#b2764c', marginHorizontal: 24, marginTop: 11, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  resetPressed: { backgroundColor: '#173c35', transform: [{ scale: 0.985 }] },
  resetText: { color: '#fffaf0', fontSize: 10, fontWeight: '800', letterSpacing: 1.3 },
  modeCard: { marginHorizontal: 24, borderWidth: 1, borderRadius: 13, minHeight: 76, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  modeCopy: { flex: 1, paddingRight: 12 },
  modeTitle: { fontSize: 15, fontWeight: '800' },
  modeDescription: { fontSize: 11, marginTop: 3 },
  alertButton: { marginHorizontal: 24, marginTop: 11, borderRadius: 11, minHeight: 50, paddingHorizontal: 16, backgroundColor: '#173c35', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  alertPressed: { backgroundColor: '#315b50' },
  alertButtonText: { color: '#fffaf0', fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  alertArrow: { color: '#e7b77e', fontSize: 18, fontWeight: '700' },
  foodHelper: { marginBottom: 8 },
  foodRow: { marginHorizontal: 24, marginBottom: 8, borderWidth: 1, borderRadius: 12, minHeight: 65, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center' },
  foodNumber: { fontSize: 10, fontWeight: '800', letterSpacing: 1, width: 38 },
  foodCopy: { flex: 1 },
  foodName: { fontSize: 14, fontWeight: '700' },
  foodNote: { fontSize: 11, marginTop: 3 },
  foodMark: { fontSize: 20, fontWeight: '400', marginLeft: 10 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, paddingTop: 20, paddingBottom: 12 },
  footerLabel: { fontSize: 9, fontWeight: '800', letterSpacing: 1.3 },
  footerPage: { fontSize: 9, fontWeight: '800', letterSpacing: 1 },
});
