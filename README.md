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
  (auth)/       # Login and Register screens
  (dashboard)/  # Bottom tabs: Profile, Books, Create
components/     # Reusable themed UI components
constants/      # Theme colors (light and dark)
assets/img/     # Images and logos
```

## Learning Log

| Date | What I learned / built |
|------|------------------------|
| 2026-11-15 | Set up an Expo project, configured Expo Router, built the home screen with a logo and styling using `StyleSheet` |
| 2026-12-05 | Light and dark themes with `useColorScheme` and a shared color palette, reusable themed UI components (`ThemedView`, `ThemedText`, `ThemedCard`, `ThemedLogo`), Stack navigation with About and Contact screens |
| 2026-12-13 | Route groups `(auth)` and `(dashboard)` with nested layouts, Login and Register screens, bottom Tab navigation with Ionicons (Profile, Books, Create), `ThemedButton`, and safe-area handling with `useSafeAreaInsets` |
| 2026-12-14 | Controlled form inputs with `ThemedTextInput` and `useState`, dismissing the keyboard on tap, React Context (`UserContext` + `useUser` hook) for auth state, connected the app to an Appwrite backend, set up ESLint |
| 2026-12-14 | Real user registration and login with Appwrite Auth (`account.create`, `createEmailPasswordSession`, `account.get`), storing the logged-in user in context, async error handling with try/catch |
| 2026-12-18 | Showing login/register errors on screen, logout with `account.deleteSession`, restoring the logged-in user on app start with `useEffect` + an `authChecked` flag, Profile screen showing the user's email with optional chaining |

## Roadmap

- [x] Multiple screens with stack navigation
- [x] Tab navigation and route groups
- [x] Reusable components and theming (light/dark mode)
- [x] Forms and user input
- [ ] Backend / database integration (Appwrite set up)
- [ ] Authentication (register, login, logout and session restore working; route protection next)
- [ ] Build and deploy with EAS
