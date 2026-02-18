import React, { useState, useEffect } from 'react';
import { Text, View, Button, Alert } from "react-native";
import BadgerSaleItem from "./BadgerSaleItem";

export default function BadgerMart() {
    // track current index
    const [presentIndex, setpresentIndex] = useState(0);
    // track items in cart
    const [cart, setcart] = useState({});
    // store fetched items
    const [items, setItems] = useState({});
    // store item keys
    const [keyItems, setkeyItems] = useState([]);

    // fetch item data
    useEffect(() => {
        fetch('https://cs571api.cs.wisc.edu/rest/s25/hw7/items', {
            method: 'GET',
            headers: {
                "X-CS571-ID": "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8"
            }
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            console.log("Fetched Data:", data);
            setItems(data);
            setkeyItems(Object.keys(data));
        })
        .catch(error => {
            console.error("Error loading data:", error);
        });
    }, []);

    // increment cart item
    const additionTocart = (itemId) => {
        setcart(prev => {
            const currentCount = prev[itemId] || 0;
            return { ...prev, [itemId]: currentCount + 1 };
        });
    };

    // decrement cart item
    const removalFromcart = (itemId) => {
        setcart(prev => {
            const currentCount = prev[itemId];
            if (currentCount > 1) {
                return { ...prev, [itemId]: currentCount - 1 };
            } else {
                const newCart = { ...prev };
                delete newCart[itemId];
                return newCart;
            }
        });
    };

    // move to next
    const nextItem = () => {
        if (presentIndex < keyItems.length - 1) {
            setpresentIndex(presentIndex + 1);
        }
    };

    // move to previous
    const prvItem = () => {
        if (presentIndex > 0) {
            setpresentIndex(presentIndex - 1);
        }
    };

    // total price
    const TotalAmount = () => {
        return Object.entries(cart).reduce((acc, [key, qty]) => {
            const itemCost = items[key]?.price || 0;
            return acc + itemCost * qty;
        }, 0);
    };

    // total number of items
    const TotalAmountItems = () => {
        return Object.values(cart).reduce((acc, qty) => acc + qty, 0);
    };

    // finalize order
    const OrderSubmitting = () => {
        const numOfItems = TotalAmountItems();
        const totalPrice = TotalAmount();
        Alert.alert(
            "Order Confirmed!",
            `Your order contains ${numOfItems} items and costs $${totalPrice.toFixed(2)}!`
        );
        setcart({});
        setpresentIndex(0);
    };

    // figure out current item
    const currentItemKey = keyItems[presentIndex];
    const currentDetails = items[currentItemKey];
    const cartQuantity = cart[currentItemKey] || 0;

    // totals
    const totalItems = TotalAmountItems();
    const totalCost = TotalAmount();
    const isCartEmpty = totalItems === 0;

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 22, fontWeight: 'bold' }}>
                Welcome to Badger Mart!
            </Text>

            {currentDetails ? (
                <>
                    <BadgerSaleItem
                        details={currentDetails}
                        quantity={cartQuantity}
                        onAdd={() => additionTocart(currentItemKey)}
                        onRemove={() => removalFromcart(currentItemKey)}
                        upperLimit={currentDetails.upperLimit}
                    />

                    <View style={{ flexDirection: 'row', marginTop: 20 }}>
                        <Button
                            title="Previous"
                            onPress={prvItem}
                            disabled={presentIndex === 0}
                        />
                        <Button
                            title="Next"
                            onPress={nextItem}
                            disabled={presentIndex === keyItems.length - 1}
                        />
                    </View>

                    <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
                        Order Total: ${totalCost.toFixed(2)}
                    </Text>

                    <Text style={{ fontSize: 16, marginVertical: 10 }}>
                        You have {totalItems} item(s) costing ${totalCost.toFixed(2)} in your cart!
                    </Text>

                    <View
                        style={{
                            borderWidth: 2,
                            borderColor: 'red',
                            borderRadius: 5,
                            overflow: 'hidden',
                            margin: 20
                        }}
                    >
                        <Button
                            title="Place Order"
                            onPress={OrderSubmitting}
                            disabled={isCartEmpty}
                            color={isCartEmpty ? 'grey' : 'blue'}
                        />
                    </View>
                </>
            ) : (
                <Text>Loading items...</Text>
            )}
        </View>
    );
}
