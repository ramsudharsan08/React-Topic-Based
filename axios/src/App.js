import axios from 'axios';
import ListOfProducts from './components/ListOfProducts';
import AddProducts from './components/AddProducts';

function App() {
  axios.defaults.baseURL = 'https://dummyjson.com'
  axios.defaults.timeout = 5000
  axios.defaults.headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer 2323'
    }

  axios.interceptors.request.use((config)=> {
      console.log("Request sent:", config.url);
      config.headers.Authorization = `Bearer ${localStorage.getItem("token")}`;
      return config
  },
  (err) => {console.log(err)})
  return <>
    <h1>React Axios</h1>
    <ListOfProducts/>
    {/* <AddProducts/> */}
  </>
}

export default App;
