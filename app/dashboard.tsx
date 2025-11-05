import { Colors } from '@/contants/colors';
import { AntDesign } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, ToastAndroid, View } from "react-native";


export default function Dashboard() {
    function onPress() {
        ToastAndroid.show('Add Item Functionality UnderWorking', ToastAndroid.SHORT)
    }
    return (
        <View style={styles.container}>
            <Text
            style={{
                fontSize: 24,
                fontWeight: 'bold',
                marginBottom: 16,
                alignSelf: 'center'
            }}
            >Switch Up Dashboard</Text>

            <View style={{
                display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 8,
            }}>
                <Pressable
                    onPress={onPress}
                    style={{
                        flex: 1,
                        gap: 8,
                        backgroundColor: Colors.primary,
                        padding: 16,
                        borderRadius: 8
                    }}
                >
                    <AntDesign name="addfile" size={24} color="white" />
                    <Text style={{
                        color: 'white'
                    }}>Add Item</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24
    }
})