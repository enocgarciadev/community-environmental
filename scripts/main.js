function showMessage(text) {
    const messageBox = document.getElementById('message-box');
    messageBox.textContent = text;
    messageBox.style.display = 'block';
    setTimeout(() => {
        messageBox.style.opacity = '1';
    }, 10);
    setTimeout(() => {
        messageBox.style.opacity = '0';
        setTimeout(() => {
            messageBox.style.display = 'none';
        }, 300);
    }, 3000);
}

document.querySelectorAll('.vote-button').forEach(button => {
    button.addEventListener('click', (event) => {
        event.preventDefault();

        if (button.disabled) {
            return;
        }

        const voteCountElement = button.closest('.flex').querySelector('.vote-count');
        let currentVotes = parseInt(voteCountElement.textContent, 10);
        voteCountElement.textContent = currentVotes + 1;

        button.disabled = true;
        button.textContent = 'Votado!';
        button.classList.remove('bg-green-500', 'hover:bg-green-600');
        button.classList.add('bg-gray-400', 'cursor-not-allowed');

        showMessage('¡Gracias por tu voto!');
    });
});

window.onload = function () {
    const sanJoseCoordinates = [12.59, -85.74];
    const map = L.map('mapid').setView(sanJoseCoordinates, 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    const problemPins = [
        {
            lat: 12.585,
            lon: -85.75,
            problem: "Contaminación del río Malacatoya",
            details: "Se han reportado vertidos de aguas residuales que afectan la fauna y flora local. Es necesario un plan de limpieza y educación."
        },
        {
            lat: 12.595,
            lon: -85.73,
            problem: "Deforestación en la zona norte",
            details: "La tala ilegal ha provocado erosión del suelo y pérdida de hábitat natural. Urge una campaña de reforestación masiva."
        },
        {
            lat: 12.57,
            lon: -85.74,
            problem: "Acumulación de basura en zonas urbanas",
            details: "La falta de cultura de reciclaje ha llevado a la acumulación de desechos, generando focos de contaminación y enfermedades."
        }
    ];

    problemPins.forEach(pin => {
        L.marker([pin.lat, pin.lon])
            .addTo(map)
            .bindPopup(`<b>${pin.problem}</b><br>${pin.details}`);
    });
};