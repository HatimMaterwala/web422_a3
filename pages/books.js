import PageHeader from "@/components/PageHeader";
import useSWR from "swr";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { Pagination, Table } from "react-bootstrap";

export default function Books() {
  const [page, setPage] = useState(1);
  const [pageData, setPageData] = useState([]); 
  const router = useRouter();
  
  const queryString = new URLSearchParams(router.query).toString();

  const { data, error } = useSWR(
    queryString ? `https://openlibrary.org/search.json?${queryString}&page=${page}&limit=10` : null
  );

  useEffect(() => {
    if (data) {
      setPageData(data);
    }
  }, [data]);

  const previous = () => {
    if (page > 1) setPage((previous) => previous - 1);
  };

  const next = () => {
    setPage((previous) => previous + 1);
  };

  const searchDescription = Object.keys(router.query).map(key => {
    return `${key}: ${router.query[key]}`;
  }).join(', ');

  return (
    <>
      <PageHeader 
        text="Search Results" 
        subtext={searchDescription || "No search criteria specified"} 
      />
      <br />
      <Table striped hover>
        <thead>
          <tr>
            <th>Title</th>
            <th>Published</th>
          </tr>
        </thead>
        <tbody>
          {pageData.docs && pageData.docs.map((book) => (
            <tr key={book.key} onClick={()=> router.push(`${book.key}`)}>
              <td>{book.title}</td>
              <td>{book.first_publish_year}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Pagination>
        <Pagination.Prev onClick={previous} disabled={page === 1} />
        <Pagination.Item>{page}</Pagination.Item>
        <Pagination.Next onClick={next} />
      </Pagination>
    </>
  );
}