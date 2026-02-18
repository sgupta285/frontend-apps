import React, { useState } from 'react';
import { Card, Button, Carousel, Container, Row, Col } from 'react-bootstrap';

export default function BadgerBudSummary({ buddy, onSave, onUnselect, onAdopt, showDetailsButton = true, showSaveButton = true }) {
    // Track show/hide details
    const [showDetails, setShowDetails] = useState(false);

    // First image URL
    const imageURL = `https://raw.githubusercontent.com/CS571-S25/hw5-api-static-content/main/cats/${buddy.imgIds[0]}`;

    // Toggle details visibility
    const MoreLessHandle = () => {
        setShowDetails(!showDetails);
    };

    // Handle saving cat
    const SavingHandle = () => {
        if (onSave) {
            alert(`${buddy.name} has been added to your basket!`);
            onSave(buddy.id);
        }
    };

    // Handle removing from basket
    const DeselectingClickHandle = () => {
        if (onUnselect) {
            alert(`${buddy.name} has been removed from your basket!`);
            onUnselect(buddy.id);
        }
    };

    // Handle adopting cat
    const AdoptingClickHandle = () => {
        if (onAdopt) {
            alert(`Thank you for adopting ${buddy.name}!`);
            onAdopt(buddy.id);
        }
    };

    return (
        <Container className="d-flex flex-column align-items-start">
            <Row className="w-100">
                <Col className="mb-4">
                    <Card style={{ width: '18rem', marginBottom: '2rem' }}>
                        {showDetails ? (
                            <Carousel>
                                {/* Display all images in carousel */}
                                {buddy.imgIds.map((url, index) => (
                                    <Carousel.Item key={index}>
                                        <img
                                            className="cat-image"
                                            src={`https://raw.githubusercontent.com/CS571-S25/hw5-api-static-content/main/cats/${url}`}
                                            alt="Cat Image"
                                            style={{
                                                width: '80%',
                                                height: '300px',
                                                objectFit: 'contain',
                                            }}
                                        />
                                    </Carousel.Item>
                                ))}
                            </Carousel>
                        ) : (
                            // Show single image when collapsed
                            <Card.Img
                                variant='top'
                                src={imageURL}
                                alt={`Picture Of ${buddy.name}`}
                                style={{
                                    width: '80%',
                                    height: '300px',
                                    objectFit: 'contain',
                                }}
                            />
                        )}
                        <Card.Body>
                            <Card.Title>{buddy.name}</Card.Title>

                            {/* Show additional details */}
                            {showDetails && (
                                <>
                                    <Card.Text>{buddy.age}</Card.Text>
                                    <Card.Text>{buddy.breed}</Card.Text>
                                    <Card.Text>{buddy.gender}</Card.Text>
                                    {buddy.description && <Card.Text>{buddy.description}</Card.Text>}
                                </>
                            )}

                            {/* Toggle details button */}
                            {showDetailsButton && (
                                <Button variant="primary" onClick={MoreLessHandle}>
                                    {showDetails ? 'Show Less' : 'Show More'}
                                </Button>
                            )}

                            {/* Save button (only in available cats) */}
                            {showSaveButton && (
                                <Button variant="outline-danger" style={{ marginLeft: '0.5rem' }} onClick={SavingHandle}>Save</Button>
                            )}

                            {/* Unselect button (only in basket) */}
                            {!showSaveButton && onUnselect && (
                                <Button variant="secondary" style={{ marginLeft: '0.5rem' }} onClick={DeselectingClickHandle}>Unselect</Button>
                            )}

                            {/* Adopt button (only in basket) */}
                            {!showSaveButton && onAdopt && (
                                <Button variant="success" style={{ marginLeft: '0.5rem' }} onClick={AdoptingClickHandle}>Adopt</Button>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
