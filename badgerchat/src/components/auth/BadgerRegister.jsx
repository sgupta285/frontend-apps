import React, { useState, useContext } from "react"
import { Form, Button } from "react-bootstrap"
import { useNavigate } from "react-router-dom"
import BadgerLoginStatusContext from "../contexts/BadgerLoginStatusContext"

export default function BadgerRegister() {
  const [username, setUsername] = useState("")
  const [pin, setPin] = useState("")
  const [confirmPin, setConfirmPin] = useState("")
  const navigate = useNavigate()
  const [loginStatus, setLoginStatus] = useContext(BadgerLoginStatusContext)

  async function register(e) {
    e.preventDefault()
    if (!username || !pin) {
      alert("You must provide both a username and pin!")
      return
    }
    if (!/^\d{7}$/.test(pin) || !/^\d{7}$/.test(confirmPin)) {
      alert("Your pin must be a 7-digit number!")
      return
    }
    if (pin !== confirmPin) {
      alert("Your pins do not match!")
      return
    }

    const r = await fetch("https://cs571api.cs.wisc.edu/rest/s25/hw6/register", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CS571-ID": CS571.getBadgerId()
      },
      body: JSON.stringify({ username, pin })
    })

    if (!r.ok) {
      if (r.status === 409) {
        alert("That username has already been taken!")
      }
    } else {
      alert("Registration was successful!")
      setLoginStatus(true)
      sessionStorage.setItem("loggedIn", "true")
      sessionStorage.setItem("username", username)
      navigate("/")
    }
  }

  return (
    <Form onSubmit={register}>
      <h1>Register</h1>
      <Form.Group className="mb-3">
        <Form.Label htmlFor="register-username">Username</Form.Label>
        <Form.Control
          id="register-username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label htmlFor="register-pin">Pin</Form.Label>
        <Form.Control
          id="register-pin"
          type="password"
          value={pin}
          onChange={e => setPin(e.target.value)}
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label htmlFor="register-confirm">Repeat Pin</Form.Label>
        <Form.Control
          id="register-confirm"
          type="password"
          value={confirmPin}
          onChange={e => setConfirmPin(e.target.value)}
        />
      </Form.Group>
      <Button type="submit">Register</Button>
    </Form>
  )
}
