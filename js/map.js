 const nekedeCoords = [5.432568,7.0322278];

  const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles © Esri'
  });

  const labels = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  });

  const map = L.map('map', {
    center: nekedeCoords,
    zoom: 16,
    layers: [satellite, labels],
    zoomControl: false
  });

  L.control.layers({
    'Satellite': satellite,
    'Labels': labels
  }, null, {
    position: 'bottomright'
  }).addTo(map);

  L.control.zoom({
    position: 'bottomright'
  }).addTo(map);

  L.marker(nekedeCoords)
    .addTo(map)
    .bindPopup('Federal Polytechnic, Nekede')
    .openPopup();

  const recenterButton = L.control({position: 'bottomleft'});
  recenterButton.onAdd = function () {
    const div = L.DomUtil.create('div', 'recenter-button');
    div.innerHTML = '<button>Recenter</button>';
    div.onclick = function () {
      map.setView(nekedeCoords, 16);
    };
    return div;
  };
  recenterButton.addTo(map);

  const locateButton = L.control({position: 'bottomleft'});
  locateButton.onAdd = function () {
    const div = L.DomUtil.create('div', 'locate-button');
    div.innerHTML = '<button>Locate Me</button>';
    div.onclick = function () {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (position) {
          const userCoords = [position.coords.latitude, position.coords.longitude];
          L.marker(userCoords)
            .addTo(map)
            .bindPopup('You are here!')
            .openPopup();

          const radius = Math.min(position.coords.accuracy, 30);
          L.circle(userCoords, {
            radius: radius,
            color: 'blue',
            fillOpacity: 0.2
          }).addTo(map);

          map.setView(userCoords, 16);
        }, function () {
          alert('Unable to retrieve your location.');
        });
      } else {
        alert('Geolocation is not supported by your browser.');
      }
    };
    return div;
  };
  locateButton.addTo(map);

  const buildings = [
    { name: "Reactor Building", coords: [5.434838, 7.035035], image: "/assets/images/Rector's Building 2.jpg", description: "This is Reactor building"},
    { name: "Exam and Record", coords: [5.435773, 7.034857], image: "/assets/images/Exams and Record.jpg", description: "This is Exams and Record building"},
    { name: "Bursary", coords: [5.434046, 7.034945], image: "/assets/images/Bursary Building.jpg", description: "This is Bursary building" },
    { name: "CBT/ICT Block", coords: [5.4317596, 7.0383042], image: "/assets/images/CBT Center 2.jpg", description: "This is CBT CENTER building for all computer based test" },
    { name: "Evening Block A", coords: [5.4296879, 7.0364619], image: "/assets/images/Bursary Building.jpg", description: "This is Evening building" },
    { name: "Medical", coords: [5.4293688, 7.0332271], image: "/assets/images/Medical Center 4.jpg", description: "This is Medical Center for any health issues please visit here" },
    { name: "Asup Hall", coords: [5.4301374, 7.03235], image: "/assets/images/ASUP Hall.jpg", description: "This is ASUP building" },
    { name: "Evening Block B", coords: [5.4297907, 7.0366852], image: "/assets/images/Bursary Building.jpg", description: "This is Evening block" },
    { name: "Admin Block for School of Engineering ", coords: [5.4319522, 7.0308390], image: "/assets/images/Admin Block for School of Engineering 2.jpg", description: "This is Admin block for school of Enginerring" },
    { name: "Library", coords: [5.4318036, 7.0285805], image: "/assets/images/Library 2.jpg", description: "This is Library, visit for more knownlegde " }
  ];

  const buildingIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
    iconSize: [20, 20],
    iconAnchor: [5, 10],
    popupAnchor: [0, -30]
  });

  buildings.forEach(building => {
    const marker = L.marker(building.coords, { icon: buildingIcon })
      .addTo(map)
      .bindPopup(`<strong>${building.name}</strong>`)
      .bindTooltip(building.name, {
        permanent: true,
        direction: 'top',
        className: 'building-label hidden-label'
      });
  });

  map.on('zoomend', function () {
    const currentZoom = map.getZoom();
    const showLabels = currentZoom >= 17;
    document.querySelectorAll('.leaflet-tooltip.building-label').forEach(el => {
      el.style.display = showLabels ? 'block' : 'none';
    });
  });





  function showOverlay(building) {
  document.getElementById('overlay-title').textContent = building.name;
  document.getElementById('overlay-image').src = building.image;
  document.getElementById('overlay-description').textContent = building.description;
  document.getElementById('overlay').style.display = 'flex';
}

function closeOverlay() {
  document.getElementById('overlay').style.display = 'none';
}

buildings.forEach(building => {
  L.marker(building.coords, { icon: buildingIcon })
    .addTo(map)
    .on('click', () => showOverlay(building));
});
