import { useState } from "react";
import { Card, Button, Table } from "react-bootstrap";

export default function FeaturedItem(props) {
  const [showFacts, setShowFacts] = useState(false);

  return (
    <Card style={{ maxWidth: "350px", margin: "auto" }}>
      <Card.Body>
        {/* Display item image */}
        <Card.Img
          variant="top"
          src={props.img}
          alt={props.name}
          style={{ 
            height: "300px",
            objectFit: "contain",
            marginBottom: "20px"
          }}
        />

        {/* Show item name */}
        <Card.Title style={{ textAlign: "center", fontSize: "1.5rem" }}>
          {props.name}
        </Card.Title>

        {/* Show item price */}
        <p style={{ textAlign: "center", fontSize: "1.2rem" }}>
          ${props.price} per unit
        </p>

        {/* Show item description */}
        <p style={{ textAlign: "center" }}>
          {props.description}
        </p>

        {/* Show nutrition info only when toggled */}
        {showFacts && (
          <>
            <h5 style={{ textAlign: "center", marginTop: "1rem" }}>
              Nutrition Facts
            </h5>
            <Table
              borderless
              style={{
                width: "100%",
                margin: "10px auto",
                textAlign: "center",
                borderCollapse: "collapse"
              }}
            >
              <thead>
                <tr>
                  <th>Calories</th>
                  <th>Fat</th>
                  <th>Carbs</th>
                  <th>Protein</th>
                </tr>
              </thead>
              <tbody>
                {/* Add top and bottom border only here */}
                <tr
                  style={{
                    borderTop: "1px solid #dee2e6",
                    borderBottom: "1px solid #dee2e6"
                  }}
                >
                  <td>{props.nutrition.calories}</td>
                  <td>{props.nutrition.fat || "0g"}</td>
                  <td>{props.nutrition.carbohydrates || "0g"}</td>
                  <td>{props.nutrition.protein || "0g"}</td>
                </tr>
              </tbody>
            </Table>
          </>
        )}

        {/* Button to toggle nutrition info */}
        <div style={{ textAlign: "center" }}>
          <Button
            style={{
              backgroundColor: "#6c757d",
              border: "none",
              marginTop: "10px"
            }}
            onClick={() => setShowFacts(!showFacts)}
          >
            {showFacts ? "Hide Nutrition Facts" : "Show Nutrition Facts"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
