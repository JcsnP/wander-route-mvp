import { Location } from "@/app/types";
import { useMemo, useState } from "react";
import { MapType } from "react-native-maps";
import { MapValueProps } from "../types";
import { MapContext } from "./map-context";

type Props = {
    children: any;
    defaultValue: MapValueProps;
}

export default function MapProvider({ children, defaultValue }: Props) {
    const [currentLocation, setCurrentLocation] = useState<Location | undefined>(defaultValue.currentLocation);
    const [mapType, setMapType] = useState<MapType>(defaultValue.mapType)

    const memoizedValue = useMemo(() => ({
        currentLocation,
        setCurrentLocation,
        mapType,
        setMapType
    }), [
        currentLocation,
        setCurrentLocation,
        mapType,
        setMapType
    ])

    return (
        <MapContext.Provider value={memoizedValue}>
            {children}
        </MapContext.Provider>
    )
}
