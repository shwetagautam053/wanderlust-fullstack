// mapboxgl.accessToken = mapToken;

// const map = new mapboxgl.Map({
//   container: "map",
//   style: "mapbox://styles/mapbox/streets-v12",
//   center: listing.geometry.coordinates, // [longitude, latitude]
//   zoom: 7,
// });

// console.log(coordinates);
// const marker = new mapboxgl.Marker({ color: "red" })
//   .setLngLat(listing.geometry.coordinates)
//   .setPopup(
//     new mapboxgl.Popup({ offset: 25 }).setHTML(
//       `<h5>${location}</h5><p>Exact Location provided after booking </p>`,
//     ),
//   )
//   .addTo(map);

mapboxgl.accessToken = mapToken;

if (coordinates.length === 2) {
  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: coordinates, // [longitude, latitude]
    zoom: 9,
  });

  const popupContent = document.createElement("div");
  const heading = document.createElement("h5");
  heading.textContent = listingLocation;
  const text = document.createElement("p");
  text.textContent = "Exact Location provided after booking";
  popupContent.append(heading, text);

  new mapboxgl.Marker({ color: "red" })
    .setLngLat(coordinates)
    .setPopup(new mapboxgl.Popup({ offset: 25 }).setDOMContent(popupContent))
    .addTo(map);
} else {
  document.getElementById("map").textContent =
    "Map not available for this listing";
}
