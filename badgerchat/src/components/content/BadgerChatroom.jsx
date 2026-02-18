import React, { useEffect, useState, useContext, useRef } from "react"
import { Row, Col, Form, Button, Pagination } from "react-bootstrap"
import BadgerMessage from "./BadgerMessage"
import BadgerLoginStatusContext from "../contexts/BadgerLoginStatusContext"

export default function BadgerChatroom(props) {
  const [messages, setMessages] = useState([])
  const [loginStatus] = useContext(BadgerLoginStatusContext)
  const [page, setPage] = useState(1)
  const titleRef = useRef()
  const contentRef = useRef()
  const currentUser = sessionStorage.getItem("username") || ""

  function loadMessages(p) {
    fetch(`https://cs571api.cs.wisc.edu/rest/s25/hw6/messages?chatroom=${props.name}&page=${p}`, {
      headers: { "X-CS571-ID": CS571.getBadgerId() }
    })
      .then(res => res.json())
      .then(json => {
        setMessages(json.messages)
      })
  }

  useEffect(() => {
    loadMessages(page)
  }, [props, page])

  async function createPost(e) {
    e.preventDefault()
    const title = titleRef.current.value
    const content = contentRef.current.value
    if (!title || !content) {
      alert("You must provide both a title and content!")
      return
    }
    const r = await fetch(`https://cs571api.cs.wisc.edu/rest/s25/hw6/messages?chatroom=${props.name}`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CS571-ID": CS571.getBadgerId()
      },
      body: JSON.stringify({ title, content })
    })
    if (r.ok) {
      alert("Successfully posted!")
      loadMessages(page)
      titleRef.current.value = ""
      contentRef.current.value = ""
    }
  }

  async function deletePost(id) {
    const r = await fetch(`https://cs571api.cs.wisc.edu/rest/s25/hw6/messages?id=${id}`, {
      method: "DELETE",
      credentials: "include",
      headers: { "X-CS571-ID": CS571.getBadgerId() }
    })
    if (r.ok) {
      alert("Successfully deleted the post!")
      loadMessages(page)
    }
  }

  return (
    <>
      <h1>{props.name} Chatroom</h1>
      {loginStatus
        ? <Form onSubmit={createPost}>
            <Form.Group className="mb-3">
              <Form.Label htmlFor="chat-title">Post Title</Form.Label>
              <Form.Control id="chat-title" ref={titleRef}/>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label htmlFor="chat-content">Post Content</Form.Label>
              <Form.Control id="chat-content" ref={contentRef}/>
            </Form.Group>
            <Button type="submit">Create Post</Button>
          </Form>
        : <p>You must be logged in to post!</p>
      }
      <hr/>
      {messages.length > 0
        ? <Row xs={1} sm={2} md={3} lg={4} className="g-3">
            {messages.map(m => (
              <Col key={m.id}>
                <BadgerMessage
                  title={m.title}
                  poster={m.poster}
                  content={m.content}
                  created={m.created}
                  canDelete={m.poster?.toLowerCase() === currentUser.toLowerCase()}
                  onDelete={() => deletePost(m.id)}
                />
              </Col>
            ))}
          </Row>
        : <p>There are no messages on this page yet!</p>
      }
      <Pagination>
        <Pagination.Item active={page === 1} onClick={() => setPage(1)}>1</Pagination.Item>
        <Pagination.Item active={page === 2} onClick={() => setPage(2)}>2</Pagination.Item>
        <Pagination.Item active={page === 3} onClick={() => setPage(3)}>3</Pagination.Item>
        <Pagination.Item active={page === 4} onClick={() => setPage(4)}>4</Pagination.Item>
      </Pagination>
    </>
  )
}
