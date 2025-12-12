import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import { Map, Satellite } from "lucide-react-native";
import { useState } from "react";
import { Alert, Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import { MAP_TYPES } from 'react-native-maps';
import Fab from './components/fab';
import MapViewer from './components/map-viewer';
import TimeLine from './components/time-line';
import { useMap } from './hooks/map';
import { Location } from './types';

const deviceHeight = Dimensions.get("window").height;

export default function Index() {
  const { mapType, setMapType } = useMap();
  const [geoLocation, setGeoLocation] = useState<Location[]>();

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert('Permission required', 'Permission to access the media library is required.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      exif: true,
      quality: 1,
      allowsMultipleSelection: true
    })

    if (result.canceled) {
      return;
    }

    if (result.assets && result.assets.length > 0) {
      const assets = result.assets

      try {
        // Store list of lat/long with timestamps
        const locations: Array<Location & { creationTime: number }> = [];

        for (const asset of assets) {
          const assetRef = asset.assetId;

          if (assetRef) {
            const assetInfo = await MediaLibrary.getAssetInfoAsync(assetRef);

            if (assetInfo.location) {
              const { latitude, longitude } = assetInfo.location;

              // console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
              // Alert.alert('Location Found', `Lat: ${latitude}, Lng: ${longitude}`);

              locations.push({
                latitude,
                longitude,
                creationTime: assetInfo.creationTime
              })
            }
          } else {
            console.warn('Asset reference is missing, skipping function call.');
            Alert.alert('Error', 'Could not retrieve image information.');
          }
        }

        // Sort by creation time (earliest first)
        locations.sort((a, b) => a.creationTime - b.creationTime);

        setGeoLocation(locations);
      } catch (error) {
        console.error(error)
      }
    }
  }

  return (
    <View style={styles.container}>
      <MapViewer locations={geoLocation} />

      {geoLocation ?
        <View style={styles.buttonContainer}>
          <TimeLine locations={geoLocation} />
          <Fab onPress={() => { setMapType(mapType === MAP_TYPES.SATELLITE ? MAP_TYPES.STANDARD : MAP_TYPES.SATELLITE) }}>
            <Text>{mapType == MAP_TYPES.SATELLITE ? <Satellite color='#FFF' /> : <Map color='#FFF' />}</Text>
          </Fab>
        </View>
        :
        <View style={styles.buttonContainer}>
          <Pressable
            style={styles.button}
            onPress={pickImage}
          >
            <Text style={styles.buttonText}>Pick an image from camera roll</Text>
          </Pressable>
        </View>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    flex: 1,
    height: deviceHeight,
    justifyContent: 'flex-start',
    alignItems: 'stretch',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 60,
    right: 10,
    left: 10,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  }
})
