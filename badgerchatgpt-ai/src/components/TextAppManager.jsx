import React, { useState } from "react";
import { Container, Dropdown, Nav, NavItem, NavLink } from "react-bootstrap";
import TextApp from "./TextApp";

const PERSONAS = [
  {
    name: "Bucky",
    prompt:
      "You are a helpful assistant named Bucky after the UW–Madison Mascot. Your goal is to help the user with whatever queries they have.",
    initialMessage: "Hello, my name is Bucky. How can I help you?",
  },
  {
    name: "Pirate Pete",
    prompt:
      "You are a helpful pirate assisting your mateys with their questions. Respond like a pirate would. Your goal is to help the user with whatever queries they have.",
    initialMessage: "Ahoy! I'm Pete the Pirate. What can I do for ye?",
  },
  {
    // Used ChatGPT to write the persona description and greeting to make it as similar as possinle to the provided example.
    name: "King Carl",
    prompt:
      "You are King Carl, a majestic and eloquent ruler. Speak in formal, archaic courtly language and offer counsel with royal grace.",
    initialMessage:
      "Greetings, noble subject! I am King Carl. How may this humble sovereign be of service to thee today?",
  },
];

export default function TextAppManager() {
  // 1) Load selected persona from localStorage (or default to the first)
  const [personaName, setPersonaName] = useState(
    () => localStorage.getItem("persona") || PERSONAS[0].name
  );
  // 2) chatKey forces <TextApp> to remount when we clear history
  const [chatKey, setChatKey] = useState(0);

  const persona = PERSONAS.find((p) => p.name === personaName);

  // "New Chat" clears only the chat history
  const handleNewChat = () => {
    localStorage.removeItem("chat");
    setChatKey((k) => k + 1);
  };

  // Switching personas persists the new persona, clears chat, and remounts <TextApp>
  const handleSwitchPersona = (newPersona) => {
    localStorage.setItem("persona", newPersona);
    setPersonaName(newPersona);
    localStorage.removeItem("chat");
    setChatKey((k) => k + 1);
  };

  return (
    <Container style={{ marginTop: "0.25rem" }}>
      <Nav justify variant="tabs">
        <Nav.Item>
          <Nav.Link onClick={handleNewChat}>New Chat</Nav.Link>
        </Nav.Item>
        <Dropdown as={NavItem} onSelect={handleSwitchPersona}>
          <Dropdown.Toggle as={NavLink}>Personas</Dropdown.Toggle>
          <Dropdown.Menu>
            {PERSONAS.map((p) => (
              <Dropdown.Item
                key={p.name}
                eventKey={p.name}
                active={p.name === personaName}
              >
                {p.name}
              </Dropdown.Item>
            ))}
          </Dropdown.Menu>
        </Dropdown>
      </Nav>

      {/* Remount <TextApp> whenever chatKey changes */}
      <TextApp key={chatKey} persona={persona} />
    </Container>
  );
}
