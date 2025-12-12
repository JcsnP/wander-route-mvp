import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useMap } from "../hooks/map";
import { Location } from "../types";

type Props = {
    locations: Location[],
}

export default function TimeLine({ locations }: Props) {
    const { setCurrentLocation } = useMap()
    return (
        <ScrollView horizontal={true}>
            {locations.map((location, index) => {
                return (
                    <Pressable key={index} onPress={() => setCurrentLocation(location)}>
                        <View style={styles.item} key={index}>
                            <Text style={styles.text}>{index + 1}</Text>
                        </View>
                    </Pressable>
                )
            })}
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    item: {
        width: 100,
        height: 50,
        backgroundColor: '#e0e0e0',
        margin: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8
    },
    text: {

    }
});
