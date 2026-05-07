import { useEffect, useState } from "react";
import Header from "../Header";
import RestCard from "../RestCard";
import Button from "../Button";
import Shimmer from "../Shimmer";

function MainPage() {

  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  useEffect(() => {
    fetch("https://corsproxy.io/?https://namastedev.com/api/v1/listRestaurants")
      .then((res) => res.json())
      .then((data) => {

        const restaurantList =
          data?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;

        setRestaurants(restaurantList || []);
        setFilteredRestaurants(restaurantList || []);
        setLoading(false); // stop loader
      });
  }, []);

  // ⭐ Filter Function
  const handleTopRated = () => {
    const filtered = restaurants.filter(
      (rest) => rest.info.avgRating > 4.5
    );

    setFilteredRestaurants(filtered);
  };
  return (
    <>
      <Header />
      <main>

        <div className="container mx-auto mt-8 flex justify-between px-5">
          <Button onClick={handleTopRated}>
            Top Rated Restaurants
          </Button>
          <div>
            <label htmlFor="restaurant-search" className="sr-only">
              Search Restaurants
            </label>
            <input id="restaurant-search" type="text" placeholder="Search by Restaurants" className="border border-gray-300 rounded px-2 py-2" value={searchQuery} 
            onChange={(e) => {
            const value = e.target.value;
            setSearchQuery(value);

            const filtered = restaurants.filter((rest) =>
              rest.info.name.toLowerCase().includes(value.toLowerCase())
            );

            setFilteredRestaurants(filtered);
          }}/>
            {/* <Button
              onClick={() => {
                const filtered = restaurants.filter((rest) =>
                  rest.info.name.toLowerCase().includes(searchQuery.toLowerCase())
                );
                setFilteredRestaurants(filtered);
              }}
            >
              Go
            </Button> */}
          </div>
        </div>

        <div className="container mx-auto mt-4 px-3">

          {loading ? (
            <div className="flex flex-wrap">
              <Shimmer />
              <Shimmer />
              <Shimmer />
              <Shimmer />
              <Shimmer />
              <Shimmer />
            </div>
          ) : (
            <div className="flex flex-wrap">
              {filteredRestaurants.map((rest) => (
                <RestCard
                  key={rest.info.id}
                  name={rest.info.name}
                  cuisine={rest.info.cuisines.join(", ")}
                  rating={rest.info.avgRating}
                  image={rest.info.cloudinaryImageId}
                  costForTwo={rest.info.costForTwo}
                  locality={rest.info.locality}
                  totalRatings={rest.info.totalRatingsString}
                  type={rest.info.veg ? "Veg" : "Non-Veg"}
                />
              ))}
            </div>
          )}

        </div>

      </main>

    </>
  );
}

export default MainPage;