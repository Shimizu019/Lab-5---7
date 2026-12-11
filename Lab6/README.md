# Lab 6 React Native Profile Card

An Expo profile screen demonstrating `View`, `Text`, local and online `Image` components, `StyleSheet.create()`, Flexbox, `ScrollView`, `SafeAreaView`, and `StatusBar`.

## Run the app

1. Install Node.js LTS and install Expo Go on your phone.
2. From this folder, run `npm install` if dependencies are not installed yet.
3. Start Expo with `npx expo start`.
4. Scan the terminal QR code with Expo Go. Keep the phone and computer on the same Wi-Fi network.
5. Scroll the app to see the hobbies, online image, and closing note.

The displayed name is Benju Guzman. Update the course, biography, and `assets/profile.png` in `App.js` to match your own details before submitting. The second image loads from Unsplash and needs an internet connection.

## Written answers

### Q1. Why does React Native use View and Text instead of div and p?

React Native renders native interface elements instead of HTML. `View` is the basic container for arranging content, while `Text` displays text and supports text styling. Using these components lets React Native create platform-native UI on Android and iOS.

### Q2. Why do we use StyleSheet.create() instead of plain JavaScript objects?

`StyleSheet.create()` keeps styles organized separately from the screen layout, makes styles easier to reuse and maintain, and helps catch invalid style properties during development. It also makes the intended styling structure clear.

### Q3. What is the default flexDirection in React Native, and how is it different from the web?

React Native defaults to `flexDirection: 'column'`, so children are laid out vertically. On the web, Flexbox defaults to `flex-direction: row`, so children are laid out horizontally.

## Submission reminders

- Capture a screenshot of the app running on your phone and another after scrolling down.
- Create a GitHub repository and push this project if your instructor requires an online repository.
- Do not commit `node_modules`; it is excluded by `.gitignore`.
