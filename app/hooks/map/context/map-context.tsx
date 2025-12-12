import { createContext, useContext } from "react";
import { MapContextProps } from "../types";


export const MapContext = createContext<MapContextProps>({} as MapContextProps);

export const useMap = () => {
    const context = useContext(MapContext);

    if (context === undefined) {
        throw new Error('useMap must be used within a MapProvider');
    }

    return context;
}
