import { useState,useEffect } from 'react'
import axios from 'axios'

function App() {
  const [books,setbooks] = useState([])
  const [book, setbook] = useState({
    "bookid": "",
    "bookname": "",
    "bookprice": ""
  })
  useEffect(() => {  
    getBooks();
  }

    , [])

  const getBooks =async() => {
    let response = await axios.get("http://localhost:8080/get");
    setbooks(response.data);
  }

  const deleteBook = async (id) => {
  try {
    await axios.delete(`http://localhost:8080/delete/${id}`);
    getBooks(); // refresh table
  } catch (error) {
    console.log(error);
  }
};


  return (
    <>

<h1>Books Store</h1>

Add Book
<input type="text" placeholder='Book Id' onChange={(e) => setbook({ ...book, bookid: e.target.value })} />
<input type="text" placeholder='Book Name' onChange={(e) => setbook({ ...book, bookname: e.target.value })} />
<input type="text" placeholder='Book Price' onChange={(e) => setbook({ ...book, bookprice: e.target.value })} />
<button onClick={async () => {
  await axios.post("http://localhost:8080/post", book);
  getBooks();
}}>Add Book</button>

update Book
<input type="text" placeholder='Book Id' onChange={(e) => setbook({ ...book, bookid: e.target.value })} />
<input type="text" placeholder='Book Name' onChange={(e) => setbook({ ...book, bookname: e.target.value })} />
<input type="text" placeholder='Book Price' onChange={(e) => setbook({ ...book, bookprice: e.target.value })} />
<button onClick={async () => {
  await axios.put("http://localhost:8080/put", book);
  getBooks();
}}>Update Book</button> 


    <table border={1}>
      <thead>
        <tr>
          <th>Book Id</th>
          <th>Book Name</th>
          <th>Book Price</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        {
          books.map((book) => {
            return (
              <tr key={book.bookid}>
                <td>{book.bookid}</td>
                <td>{book.bookname}</td>
                <td>{book.bookprice}</td>
               <td>
  <button onClick={() => deleteBook(book.bookid)}>
    Delete
  </button>
</td>
              </tr>
            )
          })

        }
      </tbody>

    </table>

    </>
  )
}

export default App
