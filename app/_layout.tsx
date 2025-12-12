import { Stack } from "expo-router";
import { MAP_TYPES } from "react-native-maps";
import MapProvider from "./hooks/map";

export default function RootLayout() {
  const defaultValue = {
    currentLocation: undefined,
    mapType: MAP_TYPES.STANDARD,
  }

  return (
    <MapProvider defaultValue={defaultValue}>
      <Stack screenOptions={{ headerShown: false }} />
    </MapProvider>
  );
}
