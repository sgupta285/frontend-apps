import { useState, useEffect } from "react";
import FeaturedItem from "./FeaturedItem";

export default function BadgerMart() {
    
    // State to store the featured item
    const [feature, setFeature] = useState(null);

    useEffect(() => {
        // Fetch featured item from API
        fetch("https://cs571api.cs.wisc.edu/rest/s25/hw3/featured-item", {
            headers: {
                'X-CS571-ID': 'bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8'
            }
        })
        .then(response => response.json()) // Convert response to JSON
        .then(data => {
            console.log("Fetched feature:", data); // Log fetched data
            setFeature(data); // Store data in state
        })
        .catch(error => console.error("Error fetching data:", error)); // Handle errors
    }, []);

    return (
        <div>
            <h1>Welcome to BadgerMart!</h1>
            <div style={{ maxWidth: "40rem", margin: "auto", textWrap: "pretty" }}>
                <p>
                    BadgerMart, located at the heart of the UW-Madison campus, is the go-to grocery store for students, faculty, and staff. Offering a wide range of products, including fresh produce, dairy, bakery items, meat, seafood, and pantry essentials, BadgerMart ensures that the university community has access to everything they need. With exclusive student discounts, convenient online ordering, and meal kits designed for busy schedules, shopping at BadgerMart is both affordable and effortless.
                </p>
            </div>
            <h2>Today's Special</h2>
            {/* Render FeaturedItem if data is available, else show loading message */}
            {feature ? <FeaturedItem {...feature} /> : <p>Today's feature is still loading...</p>}
        </div>
    );
}
