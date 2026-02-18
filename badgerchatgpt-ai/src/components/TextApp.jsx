import React, { useEffect, useRef, useState } from "react";  
import { Button, Form } from "react-bootstrap";              
import { BeatLoader } from "react-spinners";                
import TextAppMessageList from "./TextAppMessageList";    
import Constants from "../constants/Constants";            

// Local storage key for chat persistence
const CHAT_STORAGE_KEY = "chat";
// API endpoint for streaming completions
const API_URL = "https://cs571api.cs.wisc.edu/rest/s25/hw11/completions-stream";
const BADGER_ID = "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8";

export default function TextApp({ persona }) {
  const inputRef = useRef(null);  // Reference to the input field 
  
  // State for full chat history, loaded from localStorage or seeded with developer+assistant messages
  const [history, setHistory] = useState(loadInitialHistory);

  // State for UI messages 
  const [messages, setMessages] = useState(() =>
    history.filter(({ role }) => role !== Constants.Roles.Developer)
  );

  // Loading spinner flag
  const [isLoading, setIsLoading] = useState(false);

  // Load history from localStorage or initialize if none exists
  function loadInitialHistory() {
    const saved = localStorage.getItem(CHAT_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);  // JSON.parse usage https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
      } catch {
        // If parse fails, fall through to fresh seed
      }
    }
    // Seed with persona developer prompt + initial assistant message
    return [
      { role: Constants.Roles.Developer, content: persona.prompt },
      { role: Constants.Roles.Assistant, content: persona.initialMessage },
    ];
  }

  // Reinitialize whenever persona changes
  useEffect(() => {
    const initial = loadInitialHistory();
    setHistory(initial);
    setMessages(initial.filter(({ role }) => role !== Constants.Roles.Developer));
  }, [persona]);

  // Persist chat history to localStorage on every change 
  useEffect(() => {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  // Handler for sending messages and streaming AI response
  const handleSend = async (event) => {
    event.preventDefault();  // Prevent form reload ( https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)

    const userInput = inputRef.current.value.trim();
    if (!userInput) return;
    inputRef.current.value = "";  // Clear input
    setIsLoading(true);

    // Build new history snapshot with user message + placeholder for assistant
    const updatedHistory = [
      ...history,
      { role: Constants.Roles.User, content: userInput },
      { role: Constants.Roles.Assistant, content: "" },
    ];

    // Update React state instantly for snappy UI
    setHistory(updatedHistory);
    setMessages((msgs) => [
      ...msgs,
      { role: Constants.Roles.User, content: userInput },
      { role: Constants.Roles.Assistant, content: "" },
    ]);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CS571-ID": BADGER_ID,
        },
        body: JSON.stringify(updatedHistory),  // Request body format from API docs
      });

      const reader = response.body.getReader();  // ReadableStream reader
      const decoder = new TextDecoder();        // Text decoding https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder
      let done = false;

      // Stream response chunks
      while (!done) {
        const { value, done: streamDone } = await reader.read();
        done = streamDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          chunk
            .split("\n")
            .filter((line) => line.trim())
            .forEach((line) => {
              const { delta } = JSON.parse(line);

              // Append delta to UI
              setMessages((msgs) => {
                const last = msgs[msgs.length - 1];
                return [
                  ...msgs.slice(0, -1),
                  { ...last, content: last.content + delta },
                ];
              });

              // Append delta to history
              setHistory((hst) => {
                const last = hst[hst.length - 1];
                return [
                  ...hst.slice(0, -1),
                  { role: last.role, content: last.content + delta },
                ];
              });
            });
        }
      }
    } catch (error) {
      console.error("Streaming error:", error);
      // Show error in last assistant bubble
      setMessages((msgs) => [
        ...msgs.slice(0, -1),
        {
          role: Constants.Roles.Assistant,
          content: "😞 Oops—something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <TextAppMessageList messages={messages} />
      {isLoading && <BeatLoader color="#36d7b7" />}
      <div className="input-area">
        <Form inline onSubmit={handleSend} className="d-flex">
          <Form.Control
            ref={inputRef}
            placeholder="Type a message..."
            aria-label="Type and submit to send a message."
            className="me-2 flex-grow-1"
          />
          <Button type="submit" disabled={isLoading}>
            Send
          </Button>
        </Form>
      </div>
    </div>
  );
}
