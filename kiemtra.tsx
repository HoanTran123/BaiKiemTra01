import React, { useState } from 'react';
import { Text, View, StyleSheet, Pressable, TextInput } from 'react-native';

export default function App() {
    const [input, setInput] = useState('');
    const [result, setResult] = useState('');

    const handlePress = (value) => {
        setInput(input + value);
    };

    const handleClear = () => {
        setInput('');
        setResult('');
    };


    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={{ textAlign: "center" }}>May Tinh</Text>
                <TextInput
                    placeholder="moi nhap chu so"
                    style={{ height: 50, width: 400, borderWidth: 1, marginTop: 20 }}
                    value={input}
                    onChangeText={setInput}
                />
                <Text style={{ fontSize: 24, marginTop: 10 }}>Kết quả: </Text>
            </View>
            <View style={styles.footer}>
                <View style={styles.footerLeft}>
                    <Pressable onPress={() => handlePress('0')}>
                        <Text style={styles.button}>0</Text>
                    </Pressable>
                    <Pressable onPress={() => handlePress('1')}>
                        <Text style={styles.button}>1</Text>
                    </Pressable>
                    <Pressable onPress={() => handlePress('2')}>
                        <Text style={styles.button}>2</Text>
                    </Pressable>
                    <Pressable onPress={() => handlePress('3')}>
                        <Text style={styles.button}>3</Text>
                    </Pressable>
                    <Pressable onPress={() => handlePress('4')}>
                        <Text style={styles.button}>4</Text>
                    </Pressable>
                </View>
                <View style={styles.footerLeft}>
                    <Pressable onPress={() => handlePress('5')}>
                        <Text style={styles.button}>5</Text>
                    </Pressable>
                    <Pressable onPress={() => handlePress('6')}>
                        <Text style={styles.button}>6</Text>
                    </Pressable>
                    <Pressable onPress={() => handlePress('7')}>
                        <Text style={styles.button}>7</Text>
                    </Pressable>
                    <Pressable onPress={() => handlePress('8')}>
                        <Text style={styles.button}>8</Text>
                    </Pressable>
                    <Pressable onPress={() => handlePress('9')}>
                        <Text style={styles.button}>9</Text>
                    </Pressable>
                </View>
                <View style={styles.footerRight}>
                    <Pressable onPress={() => handlePress('+')}>
                        <Text style={styles.button}>+</Text>
                    </Pressable>
                    <Pressable onPress={() => handlePress('-')}>
                        <Text style={styles.button}>-</Text>
                    </Pressable>
                    <Pressable onPress={() => handlePress('*')}>
                        <Text style={styles.button}>*</Text>
                    </Pressable>
                    <Pressable onPress={() => handlePress('/')}>
                        <Text style={styles.button}>/</Text>
                    </Pressable>
                    <Pressable onPress={handleClear}>
                        <Text style={[styles.button, { backgroundColor: "red" }]}>Xoa</Text>
                    </Pressable>

                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
         flex: 1 
        },
    header: {
         flex: 6, backgroundColor: "#fff" 
        },
    footer: {
         flex: 7, flexDirection: "row" },
    footerLeft: { flex: 7, gap: 10, marginLeft: 20 

    },
    footerRight: { 
        flex: 3, gap: 10 
    },
    button: {
        height: 50,
        width: 50,
        backgroundColor: "#808080",
        textAlign: "center",
        textAlignVertical: "center",
        fontSize: 20,
        marginBottom: 5,
        borderRadius: 5,
        color: "#fff"
    }
});