import { StyleSheet, TouchableOpacity } from "react-native";

type Props = {
    children: any;
    onPress: () => void;
}

export default function Fab({ children, onPress }: Props) {
    return (
        <TouchableOpacity
            style={styles.fab}
            onPress={onPress}
        >
            {children}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    fab: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#007AFF',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3
    }
})
