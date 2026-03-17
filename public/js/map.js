
fetch(`https://api.opencagedata.com/geocode/v1/json?q=${locationName}&key=${apiKey}`)
.then(res => res.json())
.then(data => {

  let lat = data.results[0].geometry.lat;
  let lng = data.results[0].geometry.lng;

  let map = L.map('map').setView([lat, lng], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  L.marker([lat, lng]).addTo(map)
  .bindPopup(locationName)
  .openPopup();

});