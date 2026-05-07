import React, {useState, useEffect} from "react";
function SearchDebounce() {
  const cities = ["Pune", "Mumabi", "Delhi", "Banglore", "Chennai", "Patna", "Dehradun"];
  const [userSearch, setUserSearch] = useState("");
  const [debounceSearch, setDebounceSearch] = useState("");
  
  const filterData = cities.filter((item)=> {
    return item.toLowerCase().includes(debounceSearch.toLowerCase())
  })
  useEffect (()=> {
    const timer = setTimeout(()=> {
      setDebounceSearch(userSearch);
    }, 1000)
    return ()=> clearTimeout(timer);
  }, [userSearch])
  return (
    <>
     <input 
        type="text"
        value={userSearch}
         onChange={(e)=> setUserSearch(e.target.value)}
         placeholder="Search city"
       />
      <ul>
        {
          filterData.length> 0 ? (
            filterData.map((item, index)=> {
            return <li key={index}>{item}</li>
          }) 
          ) : ( userSearch && <p>No result found</p>)
          
        }
      </ul>
    </>
  )
}
export default SearchDebounce;