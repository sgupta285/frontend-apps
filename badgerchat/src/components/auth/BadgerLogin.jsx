import React, { useRef, useContext } from "react"
import { Form, Button } from "react-bootstrap"
import { useNavigate } from "react-router-dom"
import BadgerLoginStatusContext from "../contexts/BadgerLoginStatusContext"

export default function BadgerLogin() {
  const usernameRef = useRef()
  const pinRef = useRef()
  const navigate = useNavigate()
  const [loginStatus, setLoginStatus] = useContext(BadgerLoginStatusContext)

  async function login(e) {
    e.preventDefault()
    const username = usernameRef.current.value
    const pin = pinRef.current.value

    if (!username || !pin) {
      alert("You must provide both a username and pin!")
      return
    }
    if (!/^\d{7}$/.test(pin)) {
      alert("Your pin is a 7-digit number!")
      return
    }

    const r = await fetch("https://cs571api.cs.wisc.edu/rest/s25/hw6/login", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CS571-ID": CS571.getBadgerId()
      },
      body: JSON.stringify({ username, pin })
    })

    if (!r.ok) {
      if (r.status === 401) {
        alert("Incorrect username or pin!")
      }
    } else {
      alert("Login was successful!")
      setLoginStatus(true)
      sessionStorage.setItem("loggedIn", "true")
      sessionStorage.setItem("username", username)
      navigate("/")
    }
  }

  return (
    <Form onSubmit={login}>
      <h1>Login</h1>
      <Form.Group className="mb-3">
        <Form.Label htmlFor="login-username">Username</Form.Label>
        <Form.Control id="login-username" ref={usernameRef}/>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label htmlFor="login-pin">Pin</Form.Label>
        <Form.Control id="login-pin" type="password" ref={pinRef}/>
      </Form.Group>
      <Button type="submit">Login</Button>
    </Form>
  )
}
