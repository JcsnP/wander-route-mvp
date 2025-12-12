import * as GeoLocation from "expo-location";
import { useEffect, useRef, useState } from "react";
import { StyleSheet } from "react-native";
import MapView, { Marker, Polyline, Region } from 'react-native-maps';
import { Config } from "../config";
import { useMap } from "../hooks/map";
import { Location } from "../types";

type Props = {
    locations: Location[] | undefined;
    latitudeDelta?: number;
    longitudeDelta?: number;
}

export default function MapViewer({
    locations,
    latitudeDelta = Config.latitudeDelta,
    longitudeDelta = Config.longitudeDelta
}: Props) {
    const { currentLocation, mapType } = useMap()

    const mapRef = useRef<MapView>(null);

    const [initialRegion, setInitialRegion] = useState<Region | undefined>()

    useEffect(() => {
        // If locations passed, move camera to first location
        if (locations) {
            const initLatitude = locations[0].latitude;
            const initLongitude = locations[0].longitude;

            setInitialRegion({
                latitude: initLatitude,
                longitude: initLongitude,
                latitudeDelta,
                longitudeDelta
            });

            if (mapRef.current) {
                mapRef.current.animateToRegion({
                    latitude: currentLocation?.latitude ?? initLatitude,
                    longitude: currentLocation?.longitude ?? initLongitude,
                    latitudeDelta,
                    longitudeDelta
                }, 1000)
            }
        } else {
            // Move camera to user's current position
            (async () => {
                let { status } = await GeoLocation.requestForegroundPermissionsAsync()
                if (status !== 'granted') {
                    return
                }

                let currentLocation = await GeoLocation.getCurrentPositionAsync({});
                const { latitude, longitude } = currentLocation.coords;
                setInitialRegion({
                    latitude,
                    longitude,
                    latitudeDelta,
                    longitudeDelta
                })
            })()
        }
    }, [locations, currentLocation, latitudeDelta, longitudeDelta])

    return (
        <MapView
            ref={mapRef}
            style={styles.map}
            mapType={mapType}
            showsCompass={true}
            initialRegion={initialRegion}
            showsUserLocation={true}
            showsMyLocationButton={true}
        >
            {locations?.map(({ latitude, longitude }, index) => (
                <Marker
                    key={`${latitude}-${longitude}`}
                    coordinate={{ latitude, longitude }}
                    title={`${index + 1}`}
                    description="This is where you took the picture."
                />
            ))}
            {locations && (
                <Polyline
                    coordinates={locations}
                    strokeColor="#FF0000"
                    strokeWidth={4}
                />
            )}
        </MapView>
    )
}

const styles = StyleSheet.create({
    map: {
        ...StyleSheet.absoluteFillObject
    },
})
