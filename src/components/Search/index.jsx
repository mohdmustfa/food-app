import React, {useState} from "react";
function Search() {
  const cities = ["Pune", "Mumabi", "Delhi", "Banglore", "Chennai", "Patna", "Dehradun"];
  const [userSearch, setUserSearch] = useState("");
  const filterData = cities.filter((item)=> {
    return item.toLowerCase().includes(userSearch.toLowerCase())
  })
  return (
    <>
    <label htmlFor="search"></label>
     <input 
        type="text"
        className="border p-2"
        id="search"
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
          ) : ("NO result found")
          
        }
      </ul>
    </>
  )
}
export default Search;