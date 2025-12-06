import React from "react";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import Link from "next/link";
import { readToken, removeToken } from "@/lib/authenticate";
import { useRouter } from "next/router";

const MainNav = () => {
  const router = useRouter();
  let token = readToken();

  function logout() {
    removeToken();
    router.push("/login");
  }

  return (
    <Navbar expand="lg" className="navbar-dark bg-primary">
      <Container>
        <Navbar.Brand as={Link} href="/">
          Hatim Harshadbhai Patel
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} href="/about">
              About
            </Nav.Link>
          </Nav>
          {token ? (
            <Nav className="ms-auto">
              <NavDropdown title={token.userName} id="basic-nav-dropdown">
                <NavDropdown.Item as={Link} href="/favourites">
                  Favourites
                </NavDropdown.Item>
                <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
              </NavDropdown>
            </Nav>
          ) : (
            <Nav className="ms-auto">
              <Nav.Link as={Link} href="/register">
                Register
              </Nav.Link>
            </Nav>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MainNav;
