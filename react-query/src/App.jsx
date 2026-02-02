import { useState } from 'react'
import './App.css'
import styled from 'styled-components'
import { useQuery } from '@tanstack/react-query'

const Container = styled.div`
display: flex;
flex-direction: column;
align-items: center;
margin-top: 50px;
`

const Title = styled.h1`
font-size: 36px;
font-weight: bold;
margin-bottom: 20px;
`

const List = styled.ul`
list-style: none;
padding: 0;
margin: 0;
`

const ListItem = styled.div`
background-color: #f5f5f5;
border-radius: 5px;
padding: 10px;
margin-bottom: 10px;
`

function App() {

  const getPosts = () => {
    return fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json())
  }

  const { data, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  });

  if(isLoading) return <h1>Loading...</h1>

  if (error) {
    return <p>Error fetching data {error.message}</p>
  }
    

  return (
    <Container>
      <Title>List of Posts</Title>
      <List>
        {
          [data].map((item) => (
            <ListItem  key={item.id}>
              <h1>{item.title}</h1>
            </ListItem>
          ))
        }
      </List>
    </Container>
  )
}

export default App
