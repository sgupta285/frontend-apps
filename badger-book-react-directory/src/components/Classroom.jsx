import React, { useState, useEffect } from "react";
import { Container, Form, Row, Col, Button } from "react-bootstrap";
import Pagination from "react-bootstrap/Pagination";
import Student from "./Student";

const Classroom = () => {
  // States below
  const [students, setStudents] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [searchMajor, setSearchMajor] = useState("");
  const [searchInterest, setSearchInterest] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Show 24 results
  const pageSize = 24;

  // Fetch data once
  useEffect(() => {
    fetch("https://cs571api.cs.wisc.edu/rest/s25/hw4/students", {
      headers: {
        "X-CS571-ID":
          "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
      });
  }, []);

  // Filter students
  const filtered = students.filter((s) => {
    const fullName = (s.name.first + " " + s.name.last).toLowerCase();
    const majorLower = s.major.toLowerCase();
    const interestsLower = s.interests.map((i) => i.toLowerCase());
    const nameMatch = fullName.includes(searchName.toLowerCase().trim());
    const majorMatch =
      !searchMajor.trim() || majorLower.includes(searchMajor.toLowerCase().trim());
    const interestMatch =
      !searchInterest.trim() ||
      interestsLower.some((i) =>
        i.includes(searchInterest.toLowerCase().trim())
      );
    return nameMatch && majorMatch && interestMatch;
  });

  // Pagination logic
  const totalPages = Math.ceil(filtered.length / pageSize);
  const lastIndex = currentPage * pageSize;
  const firstIndex = lastIndex - pageSize;
  const currentSlice = filtered.slice(firstIndex, lastIndex);

  // Reset page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchName, searchMajor, searchInterest]);

  // Page change
  const handlePageChange = (pageNum) => {
    setCurrentPage(pageNum);
  };

  return (
    <div>
      <h1>Badger Book</h1>
      <p>Search for students below!</p>
      <hr />
      <Form>
        <Form.Label htmlFor="searchName">Name</Form.Label>
        <Form.Control
          id="searchName"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />
        <Form.Label htmlFor="searchMajor">Major</Form.Label>
        <Form.Control
          id="searchMajor"
          value={searchMajor}
          onChange={(e) => setSearchMajor(e.target.value)}
        />
        <Form.Label htmlFor="searchInterest">Interest</Form.Label>
        <Form.Control
          id="searchInterest"
          value={searchInterest}
          onChange={(e) => setSearchInterest(e.target.value)}
        />
        <br />
        <Button
          variant="neutral"
          onClick={() => {
            setSearchName("");
            setSearchMajor("");
            setSearchInterest("");
          }}
        >
          Reset Search
        </Button>
      </Form>

      {filtered.length > 0 ? (
        <p>There are {filtered.length} student(s) matching your search.</p>
      ) : (
        <p>There is no student matching your search.</p>
      )}

      <Container fluid>
        <Row>
          {currentSlice.map((student) => (
            <Col key={student.id} xs={12} sm={12} md={4} lg={4} xl={3}>
              <Student
                name={student.name}
                major={student.major}
                credits={student.credits}
                fromWisconsin={student.fromWisconsin}
                interests={student.interests}
              />
            </Col>
          ))}
        </Row>
      </Container>

      <Pagination style={{ marginTop: "1rem" }}>
        <Pagination.Prev
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1 || totalPages === 0}
        >
          Previous
        </Pagination.Prev>
        {Array.from({ length: totalPages }, (_, i) => (
          <Pagination.Item
            key={i + 1}
            active={i + 1 === currentPage}
            onClick={() => handlePageChange(i + 1)}
          >
            {i + 1}
          </Pagination.Item>
        ))}
        <Pagination.Next
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
        >
          Next
        </Pagination.Next>
      </Pagination>
    </div>
  );
};

export default Classroom;
