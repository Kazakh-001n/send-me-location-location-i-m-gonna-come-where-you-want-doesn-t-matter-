
const map = L.map('map').setView([51.505, -0.09], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
let marker = L.marker([51.505, -0.09]).addTo(map);


async function getIpData(ip = '') {
   
    const url = `https://geo.ipify.org/api/v2/country,city?apiKey=at_YOUR_API_KEY&ipAddress=${ip}`;
    

    try {
        const response = await fetch(url);
        const data = await response.json(); 

       
        document.getElementById('resIp').innerText = data.ip;
        document.getElementById('resLoc').innerText = `${data.location.city}, ${data.location.region}`;
        document.getElementById('resTime').innerText = `UTC ${data.location.timezone}`;
        document.getElementById('resIsp').innerText = data.isp;

    
        const lat = data.location.lat;
        const lng = data.location.lng;
        map.setView([lat, lng], 13);
        marker.setLatLng([lat, lng]);
        
    } catch (error) {
        console.log("Нужен API ключ!");
    }
}


document.getElementById('searchBtn').addEventListener('click', () => {
    const ip = document.getElementById('ipInput').value;
    getIpData(ip);
});