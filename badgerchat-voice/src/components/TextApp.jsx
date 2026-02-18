import React, { useEffect, useRef, useState } from "react"
import { Button, Form } from "react-bootstrap"
import { BeatLoader } from "react-spinners"

import TextAppMessageList from "./TextAppMessageList"
import Constants from "../constants/Constants"

const CS571_WITAI_ACCESS_TOKEN = "76NWDX2LQXY4D3SFDPSCPCVRUPDGAZFZ"
const CS571_ID                   = "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8"
const API_ROOT                  = "https://cs571api.cs.wisc.edu/rest/s25/hw10"

const pick = arr => arr[Math.floor(Math.random() * arr.length)]

const HELP_LINES = [
  "Try asking me to list chatrooms or grab the latest messages!",
  "In BadgerChat you can fetch chatrooms or recent posts – give it a go!"
]

const CHATROOM_INTROS = [
  "You can visit… ",
  "Here are the active rooms: "
]

const MSG_TEMPLATES = [
  (m, t) => `${m.poster} created '${m.title}' in ${m.chatroom} saying '${m.content}'`,
  (m, t) => `At ${t}, ${m.poster} posted '${m.title}' in ${m.chatroom}: '${m.content}'`
]

export default function TextApp() {
  const [messages, setMessages]   = useState([])
  const [chatrooms, setChatrooms] = useState([])
  const [busy, setBusy]           = useState(false)
  const inputRef                  = useRef()

  const add = (role, content) =>
    setMessages(prev => [...prev, { role, content }])

  // Load chatrooms once
  useEffect(() => {
    add(Constants.Roles.Assistant, pick(HELP_LINES))
    fetch(`${API_ROOT}/chatrooms`, {
      headers: { "X-CS571-ID": CS571_ID }
    })
      .then(r => r.json())
      .then(setChatrooms)
      .catch(() => setChatrooms([]))
  }, [])

  const handleSend = async e => {
    e?.preventDefault()
    const raw = inputRef.current.value.trim()
    if (!raw) return

    add(Constants.Roles.User, raw)
    inputRef.current.value = ""
    setBusy(true)

    try {
      // 1) Ask Wit.AI
      const witResp = await fetch(
        `https://api.wit.ai/message?q=${encodeURIComponent(raw)}`,
        { headers: { Authorization: `Bearer ${CS571_WITAI_ACCESS_TOKEN}` } }
      )
      const wit = await witResp.json()
      const intent = wit.intents?.[0]?.name

      switch (intent) {
        case "get_help":
          add(Constants.Roles.Assistant, pick(HELP_LINES))
          break

        case "get_chatrooms":
          add(
            Constants.Roles.Assistant,
            pick(CHATROOM_INTROS) + chatrooms.join(", ")
          )
          break

        case "get_messages": {
          // **USE THE CORRECT ENTITY KEY** from your export
          const room = wit.entities["chatroom_name:chatroom_name"]?.[0]?.value
          const num  = wit.entities["wit$number:number"]?.[0]?.value ?? 1

          // Pre-validate chatroom
          if (room && !chatrooms.includes(room)) {
            add(
              Constants.Roles.Assistant,
              `I don’t know “${room}.” Try asking “chatrooms” first.`
            )
            break
          }

          // Fetch messages
          const params = new URLSearchParams()
          if (room) params.append("chatroom", room)
          params.append("num", num)
          const resp = await fetch(`${API_ROOT}/messages?${params}`, {
            headers: { "X-CS571-ID": CS571_ID }
          })

          if (!resp.ok) {
            const err = await resp.json()
            add(Constants.Roles.Assistant, err.msg)
          } else {
            const { messages: posts } = await resp.json()
            add(
              Constants.Roles.Assistant,
              `Here are the ${num} latest post(s):`
            )
            // send each as its own response
            posts.forEach(p => {
              const t = new Date(p.created).toLocaleTimeString()
              add(Constants.Roles.Assistant, pick(MSG_TEMPLATES)(p, t))
            })
          }
          break
        }

        default:
          add(Constants.Roles.Assistant, "I’m sorry, I didn’t catch that.")
      }
    } catch {
      add(
        Constants.Roles.Assistant,
        "Something went wrong; please try again."
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="app">
      <TextAppMessageList messages={messages} />
      {busy && <BeatLoader />}
      <div className="input-area">
        <Form className="inline-form" onSubmit={handleSend}>
          <Form.Control
            ref={inputRef}
            placeholder="Type a message..."
            aria-label="Type and hit enter"
            style={{ marginRight: "0.5rem", display: "flex" }}
          />
          <Button type="submit" disabled={busy}>
            Send
          </Button>
        </Form>
      </div>
    </div>
  )
}
