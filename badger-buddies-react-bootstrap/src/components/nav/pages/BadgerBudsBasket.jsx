import React, { useContext, useEffect, useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import BadgerBudSummary from './BadgerBudSummary';
import BadgerBudsDataContext from '../../../contexts/BadgerBudsDataContext';

export default function BadgerBudsBasket(props) {
    // Get cat data
    const buddies = useContext(BadgerBudsDataContext);

    // Load saved cat IDs
    const [savedCatIds, setSavedCatIds] = useState(() => {
        const savedIds = sessionStorage.getItem('savedCatIds');
        return savedIds ? JSON.parse(savedIds) : [];
    });

    // Load adopted cat IDs
    const [adoptedCatIds, setAdoptedCatIds] = useState(() => {
        const adoptedIds = sessionStorage.getItem('adoptedCatIds');
        return adoptedIds ? JSON.parse(adoptedIds) : [];
    });

    // Filter saved but not adopted cats
    const savedBuddies = buddies.filter(buddy => savedCatIds.includes(buddy.id) && !adoptedCatIds.includes(buddy.id));

    // Update saved cats in sessionStorage
    useEffect(() => {
        sessionStorage.setItem('savedCatIds', JSON.stringify(savedCatIds));
    }, [savedCatIds]);

    // Update adopted cats in sessionStorage
    useEffect(() => {
        sessionStorage.setItem('adoptedCatIds', JSON.stringify(adoptedCatIds));
    }, [adoptedCatIds]);

    // Remove cat from saved list
    const DeselectingHandle = (id) => {
        const newSavedCatIds = savedCatIds.filter(savedId => savedId !== id);
        setSavedCatIds(newSavedCatIds);
    };

    // Move cat to adopted list
    const AdoptingHandle = (id, name) => {
        const newAdoptedCatIds = [...adoptedCatIds, id];
        setAdoptedCatIds(newAdoptedCatIds);
        DeselectingHandle(id); // Remove from saved list
        alert(`${name} has been adopted!`);
    };

    return (
        <div>
            <h1>Badger Buds Basket</h1>
            <p>These cute cats could be all yours!</p>
            {savedBuddies.length > 0 ? (
                <Row>
                    {/* Display saved cats */}
                    {savedBuddies.map(buddy => (
                        <Col xs={12} sm={6} md={4} lg={3} key={buddy.id}>
                            <BadgerBudSummary 
                                buddy={buddy}
                                onUnselect={() => DeselectingHandle(buddy.id)} // Unselect handler
                                onAdopt={() => AdoptingHandle(buddy.id, buddy.name)} // Adopt handler
                                showDetailsButton={false} 
                                showSaveButton={false} 
                            />
                        </Col>
                    ))}
                </Row>
            ) : (
                // Show message if no saved cats
                <p>You have no buds in your basket!</p>
            )}
        </div>
    );
}
