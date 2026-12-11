# Lab 7 React Native Input and Interaction Components

An Expo app demonstrating controlled text inputs, native buttons, a pressed-state `Pressable`, a dark-mode `Switch`, a native `Alert`, and a five-item `FlatList`.

## Run the app

1. Install Node.js LTS and Expo Go on your phone.
2. In PowerShell, open this folder and run `npm install` if dependencies are not installed yet.
3. Run `npx expo start`.
4. Scan the terminal QR code with Expo Go. Keep the phone and computer on the same Wi-Fi network.
5. Try editing the name and age, entering a password and multiline note, changing the counter, holding the reset button, toggling Dark Mode, opening the alert, and scrolling to the food list.

The screen starts with the name Benju and a counter value of 3 to match the assignment sample. Change these initial values in `App.js` if you prefer different sample data.

## Written answers

### Q1. What is the difference between Button and Pressable? When would you choose Pressable?

`Button` is a simple native button with platform-provided appearance and limited styling. `Pressable` gives more control over layout and appearance, including styles that respond to whether it is being pressed. I would choose `Pressable` for a custom-designed control or when the UI needs visible touch feedback.

### Q2. When would you use FlatList instead of ScrollView?

Use `FlatList` for long or changing lists because it renders items as they are needed and reuses views, which can save memory and improve performance. `ScrollView` is suitable for shorter content because it renders all its children at once.

### Q3. Why does TextInput use onChangeText instead of onChange with event.target.value?

React Native `TextInput` is a native component rather than an HTML input element. Its `onChangeText` callback provides the updated text string directly, so there is no browser event object or `event.target.value` to read.

## Submission reminders

- Capture the default screen, Dark Mode enabled, and the native alert on your phone.
- Create a GitHub repository and push this project if required by your instructor.
- Do not include `node_modules` when zipping; it is excluded by `.gitignore`.
