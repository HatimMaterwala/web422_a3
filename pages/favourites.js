import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useAtom } from 'jotai';
import { favouritesAtom } from '../store';
import PageHeader from "@/components/PageHeader";
import BookCard from "@/components/BookCard";

export default function Favourites() {
  const [favouritesList] = useAtom(favouritesAtom);

  if(!favouritesList) return null;
  
  return (
    <Container>
      {favouritesList.length > 0 ? (
        <>
          <PageHeader 
            text="Favourites" 
            subtext="Your Favourite Books" 
          />
          <br />
          <Row className="gy-4">
            {favouritesList.map((workId) => (
              <Col lg={3} md={6} key={workId}>
                <BookCard workId={workId} />
              </Col>
            ))}
          </Row>
        </>
      ) : (
        <PageHeader 
          text="Nothing Here" 
          subtext="Add a book" 
        />
      )}
    </Container>
  );
}