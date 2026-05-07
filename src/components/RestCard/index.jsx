import { IMG_URL } from "../../utils/constant";

function RestCard({ name, cuisine, rating, image, costForTwo, locality, totalRatings, type }) {
  return (
    <div className="basis-1/2 md:basis-1/3 lg:basis-1/3 xl:basis-1/4 px-2 mb-4">

      <div className="rounded-lg overflow-hidden border border-gray-200 p-4 hover:shadow-lg transition-shadow">

        <img
          src={IMG_URL + image}
          alt={name}
          className="w-full h-40 lg:h-56 object-cover"
        />

        <h3 className="mt-2 font-semibold text-lg">
          {name},  <span>{locality} </span>
        </h3>

        <h4 className="text-gray-600 text-sm">
          {cuisine}
        </h4>

        <h5 className="text-green-600">
        ⭐ {rating} | {totalRatings}
        </h5>

        <h6 className="text-gray-600 text-sm">
          {costForTwo} - {type}
        </h6>

      </div>

    </div>
  );
}

export default RestCard;