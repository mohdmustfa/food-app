import React, { useState, useEffect } from "react";
 function FetchApi() {
  const [userData, setUserData] = useState([]);
  useEffect(() => {
    getUserData();
  }, []);
  async function getUserData() {
    const url = "https://jsonplaceholder.typicode.com/posts";
    let response = await fetch(url);
    response = await response.json();
    // console.log(response);
    setUserData(response);
  }
  return (
    <div>
      <div>
      {userData.map((item, index) => (
         <div key={index}>
          <div>{item.id}</div>
           <div>{item.title}</div>
           <div>{item.body}</div>
         </div>
      ))}
    </div>
    </div>
  );
}
export default FetchApi;
