
// Selecting the song container
const songContainer = document.getElementById("song-container");

// Displaying all songs
for (let i = 0; i < songs.length; i++) {

    // Creating a new song card
    let songCard = document.createElement("div");

    // Adding CSS class
    songCard.classList.add("playlist-card");

    // Adding song information
    songCard.innerHTML = `
      <img src="${songs[i].cover}"
     alt="${songs[i].title}"
     class="album-cover">

        <h3>${songs[i].title}</h3>

        <p>${songs[i].artist}</p>
    `;

    // Adding the card to the webpage
    songContainer.appendChild(songCard);

}
