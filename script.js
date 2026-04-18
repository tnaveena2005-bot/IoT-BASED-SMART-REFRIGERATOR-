async function getData() {
    const res = await fetch('/data');
    const data = await res.json();

    document.getElementById("intruder").innerText = data.intruder;
    document.getElementById("temp").innerText = data.temp + " °C";
    document.getElementById("hum").innerText = data.hum + " %";
    document.getElementById("gas").innerText = data.gas;
    document.getElementById("weight").innerText = data.weight + " g";
    document.getElementById("loc").innerText = data.lat + ", " + data.lon;

    // Map update
    document.getElementById("map").src =
        `https://maps.google.com/maps?q=${data.lat},${data.lon}&z=15&output=embed`;

    // Intruder alert
    const card = document.getElementById("intruderCard");
    if (data.intruder == 1) {
        card.style.border = "2px solid red";
        card.style.boxShadow = "0 0 20px red";
    } else {
        card.style.border = "none";
        card.style.boxShadow = "none";
    }
}

// Refresh every 2 sec
setInterval(getData, 2000);