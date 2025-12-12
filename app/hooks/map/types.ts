import { Location } from "@/app/types";
import { MapType } from "react-native-maps";

export type MapValueProps = {
    currentLocation: Location | undefined;
    mapType: MapType;
}

export type MapContextProps = MapValueProps & {
    setCurrentLocation: (location: Location) => void;
    setMapType: (mapType: MapType) => void;
}
