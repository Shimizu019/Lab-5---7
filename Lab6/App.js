import { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

const hobbies = ['UI sketching', 'Reading', 'Coffee walks', 'Photography'];

export default function App() {
  const [remoteImageLoaded, setRemoteImageLoaded] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.screen}>
        <View style={styles.header}>
          <View style={styles.topline}>
            <Text style={styles.brand}>FIELD NOTES</Text>
            <Text style={styles.issue}>STUDENT PROFILE  /  01</Text>
          </View>

          <View style={styles.identity}>
            <Image
              accessibilityLabel="Local illustrated profile picture"
              source={require('./assets/profile.png')}
              style={styles.avatar}
            />
            <View style={styles.identityText}>
              <Text style={styles.eyebrow}>HELLO, I'M</Text>
              <Text style={styles.name}>Benju Guzman</Text>
              <Text style={styles.course}>BSIT  ·  INFORMATION TECHNOLOGY</Text>
            </View>
          </View>
          <View style={styles.headerRule} />
          <Text style={styles.headerNote}>Curious mind. Always learning.</Text>
        </View>

        <ScrollView
          style={styles.scrollArea}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.introRow}>
            <Text style={styles.sectionIndex}>01</Text>
            <Text style={styles.sectionTitle}>A little about me</Text>
          </View>
          <Text style={styles.bio}>
            I am an Information Technology student who enjoys turning ideas
            into useful, thoughtful digital experiences. I am learning how
            technology works, how people use it, and how a little curiosity can
            lead to a better solution.
          </Text>
          <Text style={styles.bioSecondary}>
            Outside class, I like exploring new places, collecting design
            inspiration, and making time for the small details that make a
            project feel considered. There is always something new to try and
            something useful to learn.
          </Text>

          <View style={styles.divider} />
          <View style={styles.introRow}>
            <Text style={styles.sectionIndex}>02</Text>
            <Text style={styles.sectionTitle}>Things I enjoy</Text>
          </View>
          <View style={styles.hobbyList}>
            {hobbies.map((hobby, index) => (
              <View style={styles.hobby} key={hobby}>
                <Text style={styles.hobbyNumber}>0{index + 1}</Text>
                <Text style={styles.hobbyText}>{hobby}</Text>
              </View>
            ))}
          </View>

          <View style={styles.divider} />
          <View style={styles.introRow}>
            <Text style={styles.sectionIndex}>03</Text>
            <Text style={styles.sectionTitle}>A little inspiration</Text>
          </View>
          {remoteImageLoaded ? (
            <Image
              accessibilityLabel="Online portrait used as a visual inspiration image"
              source={{
                uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
              }}
              onError={() => setRemoteImageLoaded(false)}
              style={styles.inspirationImage}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.inspirationImage, styles.imageFallback]}>
              <Text style={styles.fallbackText}>Image unavailable offline</Text>
            </View>
          )}
          <Text style={styles.imageCaption}>
            ONLINE IMAGE  ·  A reminder to keep looking around
          </Text>

          <View style={styles.lastNote}>
            <Text style={styles.lastNoteText}>
              “Stay curious. Make something useful.”
            </Text>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerLabel}>MADE WITH CURIOSITY</Text>
          <Text style={styles.footerPage}>01 — 03</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#173c35',
  },
  screen: {
    flex: 1,
    backgroundColor: '#f5f1e8',
  },
  header: {
    backgroundColor: '#173c35',
    paddingHorizontal: 25,
    paddingTop: 15,
    paddingBottom: 17,
  },
  topline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 21,
  },
  brand: {
    color: '#e7b77e',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2.4,
  },
  issue: {
    color: '#bdc9bd',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.1,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 2,
    borderColor: '#e7b77e',
    backgroundColor: '#f0d3bf',
  },
  identityText: {
    flex: 1,
    marginLeft: 17,
  },
  eyebrow: {
    color: '#e7b77e',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 4,
  },
  name: {
    color: '#fffaf0',
    fontSize: 27,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  course: {
    color: '#bdc9bd',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.7,
    marginTop: 5,
  },
  headerRule: {
    height: 1,
    backgroundColor: '#46655d',
    marginTop: 17,
  },
  headerNote: {
    color: '#dce4d8',
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 11,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 25,
    paddingTop: 23,
    paddingBottom: 30,
  },
  introRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionIndex: {
    color: '#b2764c',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginRight: 12,
  },
  sectionTitle: {
    color: '#203a33',
    fontSize: 19,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
  bio: {
    color: '#42544b',
    fontSize: 14,
    lineHeight: 22,
  },
  bioSecondary: {
    color: '#65736a',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 11,
  },
  divider: {
    height: 1,
    backgroundColor: '#d8d3c8',
    marginVertical: 22,
  },
  hobbyList: {
    backgroundColor: '#ebe6da',
    borderRadius: 12,
    paddingHorizontal: 15,
  },
  hobby: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#d8d3c8',
  },
  hobbyNumber: {
    color: '#b2764c',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    width: 37,
  },
  hobbyText: {
    color: '#203a33',
    fontSize: 14,
    fontWeight: '600',
  },
  inspirationImage: {
    width: '100%',
    height: 220,
    borderRadius: 13,
    backgroundColor: '#d8d3c8',
  },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackText: {
    color: '#42544b',
    fontSize: 13,
  },
  imageCaption: {
    color: '#748077',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.1,
    marginTop: 9,
  },
  lastNote: {
    backgroundColor: '#e7b77e',
    borderRadius: 12,
    padding: 17,
    marginTop: 22,
    alignItems: 'center',
  },
  lastNoteText: {
    color: '#173c35',
    fontSize: 14,
    fontWeight: '700',
    fontStyle: 'italic',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    paddingVertical: 13,
    backgroundColor: '#fffdf7',
    borderTopWidth: 1,
    borderTopColor: '#e7e1d5',
  },
  footerLabel: {
    color: '#53645a',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  footerPage: {
    color: '#b2764c',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
