import React, { useEffect, useContext } from "react"
import BadgerLoginStatusContext from "../contexts/BadgerLoginStatusContext"

export default function BadgerLogout() {
  const [loginStatus, setLoginStatus] = useContext(BadgerLoginStatusContext)

  useEffect(() => {
    fetch("https://cs571api.cs.wisc.edu/rest/s25/hw6/logout", {
      method: "POST",
      headers: {
        "X-CS571-ID": CS571.getBadgerId()
      },
      credentials: "include"
    }).then(() => {
      setLoginStatus(false)
      sessionStorage.setItem("loggedIn", "false")
      sessionStorage.setItem("username", "")
      alert("You have been logged out!")
    })
  }, [])

  return (
    <>
      <h1>Logout</h1>
      <p>You have been successfully logged out.</p>
    </>
  )
}
