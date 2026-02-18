import React from 'react';
import { Text, View, Image, TouchableOpacity } from 'react-native';

export default function BadgerSaleItem({ details, quantity, onAdd, onRemove, upperLimit }) {
    if (!details) {
        console.log('No details to display yet');
        return (
            <View>
                <Text>Loading...</Text>
            </View>
        );
    }

    // destructure properly
    const { name, imgSrc, price = 0 } = details;

    // log the image URL
    console.log("Item image URL:", imgSrc);

    // format price
    const formattedPrice = `$${price.toFixed(2)}`;

    // label for upperLimit
    const limitLabel =
        upperLimit === -1 ? 'Unlimited' : `You can order up to ${upperLimit} units!`;

    // disable logic for +/-
    const disableAdd = upperLimit !== -1 && quantity >= upperLimit;
    const disableRemove = quantity === 0;

    return (
        <View style={{ alignItems: 'center', margin: 10 }}>
            <Text style={{ fontWeight: 'bold', fontSize: 18 }}>{name}</Text>

            <Image 
            style={{ width: 250, height: 250 }}
            source={{ uri: imgSrc }}
            resizeMode="contain"
            />


            <Text>{formattedPrice}</Text>
            <Text>{limitLabel}</Text>

            <View style={{ flexDirection: 'row', margin: 10 }}>
                <TouchableOpacity
                    onPress={onRemove}
                    disabled={disableRemove}
                    style={[
                        styles.button,
                        { opacity: disableRemove ? 0.5 : 1 }
                    ]}
                >
                    <Text style={styles.buttonText}>-</Text>
                </TouchableOpacity>

                <Text style={{ marginHorizontal: 20, fontSize: 16 }}>
                    {quantity}
                </Text>

                <TouchableOpacity
                    onPress={onAdd}
                    disabled={disableAdd}
                    style={[
                        styles.button,
                        { opacity: disableAdd ? 0.5 : 1 }
                    ]}
                >
                    <Text style={styles.buttonText}>+</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = {
    button: {
        backgroundColor: '#2196F3',
        borderRadius: 6,
        paddingVertical: 6,
        paddingHorizontal: 12,
        marginHorizontal: 5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
};
