# React Native Expo — Learning Project

My hands-on journey learning **React Native with Expo** to build full-stack apps that run on **Android, iOS and the web** from a single codebase.

The app I'm building along the way is a **Reading List App** 📚.

## Tech Stack

- [Expo](https://expo.dev/) SDK 58
- React Native 0.88 / React 19
- [Expo Router](https://docs.expo.dev/router/introduction/): file-based navigation
- React Native Web: runs the same app in the browser

## Getting Started

```bash
npm install
npx expo start
```

Then press `a` for Android, `i` for iOS, `w` for web, or scan the QR code with the Expo Go app.

## Project Structure

```
app/            # Screens (Expo Router: every file is a route)
  _layout.jsx   # Root Stack navigator with themed header
  index.jsx     # Home screen
  about.jsx     # About screen
  contact.jsx   # Contact screen
components/     # Reusable themed UI components
constants/      # Theme colors (light and dark)
assets/img/     # Images and logos
```

## Learning Log

| Date | What I learned / built |
|------|------------------------|
| 2026-11-15 | Set up an Expo project, configured Expo Router, built the home screen with a logo and styling using `StyleSheet` |
| 2026-12-05 | Light and dark themes with `useColorScheme` and a shared color palette, reusable themed UI components (`ThemedView`, `ThemedText`, `ThemedCard`, `ThemedLogo`), Stack navigation with About and Contact screens |

## Roadmap

- [x] Multiple screens with stack navigation
- [ ] Tab navigation
- [x] Reusable components and theming (light/dark mode)
- [ ] Forms and user input
- [ ] Backend / database integration
- [ ] Authentication
- [ ] Build and deploy with EAS
