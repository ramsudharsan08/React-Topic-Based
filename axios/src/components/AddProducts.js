import axios from 'axios';
import React, { useState } from 'react'

export default function AddProducts() {
    const [state, setState] = useState([]);
    const AddProducts = () => {
        axios
        .post('https://dummyjson.com/products/add', { title: state })
        .then((res) => console.log(res))
        .catch(err => console.log(err))
        setState('')
    }
  return <>
    <h1>AddProducts</h1>
    <input type='text' value={state} onChange={(e) => setState(e.target.value)} placeholder='Enter Text'/>
    <button onClick={AddProducts}>Sumbit</button>
  </>
}
