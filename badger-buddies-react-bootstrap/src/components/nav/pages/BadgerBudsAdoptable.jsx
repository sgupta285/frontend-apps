import React, { useContext, useEffect, useState } from "react"
import { Container, Row, Col } from 'react-bootstrap';
import BadgerBudSummary from './BadgerBudSummary';
import BadgerBudsDataContext from '../../../contexts/BadgerBudsDataContext';

export default function BadgerBudsAdoptable(props) {
    // Get cat data
    const buddies = useContext(BadgerBudsDataContext);

    // Load saved/adopted cat IDs
    const [savedCatIds, setSavedCatIds] = useState(() => JSON.parse(sessionStorage.getItem('savedCatIds')) || []);
    const [adoptedCatIds, setAdoptedCatIds] = useState(() => JSON.parse(sessionStorage.getItem('adoptedCatIds')) || []);

    // Filter available cats
    const buddieshere = buddies.filter(buddy => 
        !savedCatIds.includes(buddy.id) && !adoptedCatIds.includes(buddy.id)
    );

    // Update sessionStorage
    useEffect(() => {
        sessionStorage.setItem('savedCatIds', JSON.stringify(savedCatIds));
    }, [savedCatIds]);

    // Save cat to basket
    const Savinghand = (id) => {
        setSavedCatIds(prevIds => {
            const newSavedIds = [...prevIds, id];
            sessionStorage.setItem('savedCatIds', JSON.stringify(newSavedIds));
            return newSavedIds;
        });
    };

    return (
        <Container>
            <h1>Available Badger Buds</h1>
            <p>The following cats are looking for a loving home! Could you help?</p>
            {buddieshere.length > 0 ? (
                <Row>
                    {/* Display available cats */}
                    {buddieshere.map(buddy => (
                        <Col xs={12} sm={6} md={4} lg={3} key={buddy.id}>
                            <BadgerBudSummary buddy={buddy} onSave={() => Savinghand(buddy.id)} />
                        </Col>
                    ))}
                </Row>
            ) : (
                // No available cats message
                <p>No buds are available for adoption!</p>
            )}
        </Container>
    );
}
