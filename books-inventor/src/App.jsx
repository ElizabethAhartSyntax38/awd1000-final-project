import { useState } from 'react'
import {nanoid} from 'nanoid';

import BOOKs from './components/books';
import './App.css'
import {FontAwesomeIcon} from '@fortawesome/react/font-awesome';
import{faSearch} from  '@fortawesome/free-solid-svg-icons';

const books =[{

  id: nanoid(),
  firstName: "BabySitters",
  lastName: "CLUB",
  email: "BabySitters@BabySittersClub.com",
  image: "books-inventor/src/components/images/baby1.jpg",
  year: 1996
},
{
  id: nanoid(),
  firstName: "Percy",
  lastName: "JackSon",
  email: "PercyJackson@Club.com",
  image: "books-inventor/src/components/images/book3.webp",
  year: 2011
},
{
  id: nanoid(),
  firstName: "Best Of Book clubs",
  lastName: "CLUB",
  email: "BabySitters@BabySittersClub.com",
  image: "books-inventor/src/components/images/book2.webp",
  year: 2021
},
{
  id: nanoid(),
  firstName: "BabySitters",
  lastName: "CLUB",
  email: "BabySitters@BabySittersClub.com",
  image: "books-inventor/src/components/images/book5.webp",
  year: 1995
},
{
  id: nanoid(),
  firstName: "DanBrown",
  lastName: "The Davinci Code",
  email: "TheKiteRunners@Club.com",
  image: "books-inventor/src/components/images/book4.webp",
  year: 2001
},
{
  id: nanoid(),
  firstName: "Sunset",
  lastName: "Sunset",
  email: "sunSet@Club.com",
  image: "books-inventor/src/components/images/sunset.jpg",
  year: 1999
}];



function App() {
  const [allBooks, setAllBooks]= useState(books);
  const [searchResults, setSearchResults]= useState(books);
  const [keywords, setKeyWords]= useState('');
  const [year, setYear]= useState('');

  const searchBooks = ()=>{
    let results=allBooks;
    if(keywords) {
      const keywordsArray = keywords.toLocaleLowerCase().split('').filter(Boolean);
      results= results.filter((books)=>{
        return keywordsArray.some((word)=>books.firstName.toLocaleLowerCase().includes(word)|| books.lastName.toLowerCase().includes(word));

      });
    }
    if(year){
      const yearAsNumber = parseInt(year,10);
      results= results.filter((books)=> {
        return books.year===yearAsNumber;

      })
    }
    setSearchResults(results);
  };
  const clearSearch= ()=> {
    setKeyWords('')
    setYear('')
    setSearchResults(allBooks);
  };
 
  return (
    <>
     
     <div className='container'>
      <div className='row' id='setAllBooks'>
        <h1>BOOKs_INVENTORY</h1>
        {searchResults && searchResults.map((books)=>(
          <div className='col-md-2' key={books.id}>
            {/**/}
            <book
            books={books}
           /*removeBooks={removeBooks}
            updateBooks={updateBooks}*/
            />
      </div>
       ))}
     </div>
     {/*Remove add student and search results*/}
     <div className='row mt-4' id='searchBooks'>
      <h3>Search books</h3>
      <div className='col-md-4'>
        <input 
        type='text'
        className='form-control'
        placeholder='Search first or last Name'
        onChange={(e)=>setKeyWords(e.currentTarget.value)}
        value={keywords}/>
        
      </div>
      <div className='col-md-4'>
        <select value={year} onChange={(evt)=>setYear(evt.currentTarget.value)} className='form-select'>
          <option value=''>SelectYear</option>
          {[... new Set(allBooks.map((books)=> books.year))]
          .sort((a,b)=>a-b)
          .map((year)=>(
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
     <div className='col-md-2'>
        <button type='button' className='btn btn-primary' onClick={searchBooks}>Search Books<FontAwesomeIcon icon={faSearch}></FontAwesomeIcon>
        </button>
      </div>
      <div className='col-md-2'>
        <button type='button' className='btn btn-secondary' onClick={clearSearch}>Clear search
        </button>
      </div>
     </div>
     </div>
    </>
  )
}

export default App
