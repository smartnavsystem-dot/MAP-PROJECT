 const buildings = [
    { name: "Reactor Building", coords: [5.434838, 7.035035], image: "/assets/images/Rector's Building 2.jpg", description: "This is reactor building"},
    { name: "Exam and Record", coords: [5.435773, 7.034857], image: "/assets/images/Exams and Record.jpg", description: "This is reactor building"},
    { name: "Bursary", coords: [5.434046, 7.034945], image: "/assets/images/Bursary Building.jpg", description: "This is reactor building" },
    { name: "CBT/ICT Block", coords: [5.4317596, 7.0383042], image: "/assets/images/CBT Center 2.jpg", description: "This is reactor building" },
    { name: "Evening Block A", coords: [5.4296879, 7.0364619], image: "/assets/images/Bursary Building.jpg", description: "This is reactor building" },
    { name: "Medical", coords: [5.4293688, 7.0332271], image: "/assets/images/Medical Center 4.jpg", description: "This is reactor building" },
    { name: "Asup Hall", coords: [5.4301374, 7.03235], image: "/assets/images/ASUP Hall.jpg", description: "This is reactor building" },
    { name: "Evening Block B", coords: [5.4297907, 7.0366852], image: "/assets/images/Bursary Building.jpg", description: "This is reactor building" },
    { name: "Admin Block for School of Engineering ", coords: [5.4319522, 7.0308390], image: "/assets/images/Admin Block for School of Engineering 2.jpg", description: "This is reactor building" },
    { name: "Library", coords: [5.4318036, 7.0285805], image: "/assets/images/Library 2.jpg", description: "This is reactor building" }
  ];


  function searchBuilding() {
  const query = document.getElementById('searchBox').value.toLowerCase();
  const match = buildings.find(b => b.name.toLowerCase().includes(query));

  if (match) {
    map.setView(match.coords, 18);

    // Show overlay with image and description
    document.getElementById('overlay-title').textContent = match.name;
    document.getElementById('overlay-image').src = match.image;
    document.getElementById('overlay-description').textContent = match.description;

    // Add directions link
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${match.coords[0]},${match.coords[1]}`;
    document.getElementById('overlay-description').innerHTML += `<br><a href="${directionsUrl}" target="_blank"><button>Get Directions</button></a>`;

    document.getElementById('overlay').style.display = 'flex';
  } else {
    alert("Building not found.");
  }
}

