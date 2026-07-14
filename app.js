const map = L.map('map').setView([0,0], 12);
const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const tiles = L.tileLayer(tileUrl, { attribution });
tiles.addTo(map);


// const geojson = 
// {
//   "type": "FeatureCollection",
//   "features": [
//     {
//       "type": "Feature",
//       "properties": {},
//       "geometry": {
//         "type": "Polygon",
//         "coordinates": [
//           [
//             [
//               77.8710891,
//               22.389662
//             ],
//             [
//               77.8710891,
//               22.389662
//             ],
//             [
//               77.8710891,
//               22.389662
//             ],
//             [
//               77.8710891,
//               22.389662
//             ]
//           ]
//         ]
//       }
//     },
//     {
//       "type": "Feature",
//       "properties": {
//         "residential": 1,
//         "fill-opacity": 0.3,
//         "fill": "#312E81",
//         "stroke-width": 1,
//         "stroke": "#312E81",
//         "stroke-opacity": 1
//       },
//       "geometry": {
//         "type": "Polygon",
//         "coordinates": [
//           [
//             [
//               77.87108907938398,
//               22.389662009138107
//             ],
//             [
//               77.8742223989957,
//               22.389662009138107
//             ],
//             [
//               77.8742223989957,
//               22.3918268096551
//             ],
//             [
//               77.87108907938398,
//               22.3918268096551
//             ],
//             [
//               77.87108907938398,
//               22.389662009138107
//             ]
//           ]
//         ]
//       }
//     },
//     {
//       "type": "Feature",
//       "properties": {
//         "marker-size": "small",
//         "marker-color": "rgba(47, 130, 52, 0.98)"
//       },
//       "geometry": {
//         "type": "Point",
//         "coordinates": [
//           77.8723898,
//           22.3912549
//         ]
//       }
//     }
//   ]
// }
// L.geoJSON(geojson).bindPopup('land area!').addTo(map);

L.simpleMapScreenshoter().addTo(map);

//L.control.locate({url:'Aero-removebg-preview.png'}).addTo(map);

// Leaflet search 


//Add scale on map
L.control.scale({position:'bottomright'}).addTo(map);
//L.tileLayer.provider('Stadia.StamenWatercolor').addTo(map);
//L.tileLayer.provider('OpenTopoMap').addTo(map);
//L.tileLayer.provider('Thunderforest_MobileAtlas').addto(map);

new L.Control.Geocoder().addTo(map);
