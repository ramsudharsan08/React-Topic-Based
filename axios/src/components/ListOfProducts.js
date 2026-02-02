import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function ListOfProducts() {
    const [state, setState] = useState([]);
    const token = 'auth_token'
    useEffect(() => {
        axios
        .get('/products', {headers : {
          'Authorization': `Bearer ${token}`
        }})
        .then((res) => setState(res.data.products))
        .catch(err => console.log(err))
    }, [])

  return <>
    <div>ListOfProducts</div>
      <ul>
        {state.map((product) => (
          <li key={product.id}>
            <strong>{product.title}</strong> — ${product.price}
          </li>
        ))}
      </ul>
    </>
}
