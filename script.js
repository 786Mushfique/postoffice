document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("startBtn");

  
  fetch("https://api.ipify.org/?format=json")
    .then((response) => response.json())
    .then((data) => {
      document.getElementById("ip-address").textContent = data.ip;
    })
    .catch((error) => {
      console.log(error);
      document.getElementById("ip-address").textContent =
        "Unable to fetch IP";
    });

 
  button.addEventListener("click", function () {
    fetch("https://ipapi.co/json/")
      .then((response) => response.json())
      .then((data) => {
        const pincode = data.postal;

        fetch(`https://api.postalpincode.in/pincode/${pincode}`)
          .then((response) => response.json())
          .then((postData) => {
            let postOfficeCards = "";

            if (
              postData[0].Status === "Success" &&
              postData[0].PostOffice
            ) {
              postData[0].PostOffice.forEach((office) => {
                postOfficeCards += `
                  <div class="post-card">
                    <p><strong>Name:</strong> ${office.Name}</p>
                    <p><strong>Branch Type:</strong> ${office.BranchType}</p>
                    <p><strong>Delivery Status:</strong> ${office.DeliveryStatus}</p>
                    <p><strong>District:</strong> ${office.District}</p>
                    <p><strong>Division:</strong> ${office.Division}</p>
                  </div>
                `;
              });
            } else {
              postOfficeCards = `<p>No Post Office Found</p>`;
            }

            document.body.innerHTML = `
              <div class="location-page">

                <div class="top-info">
                  <div class="info-box">
                    <p><strong>IP Address:</strong> ${data.ip}</p>
                    <p><strong>Lat:</strong> ${data.latitude}</p>
                    <p><strong>Long:</strong> ${data.longitude}</p>
                  </div>

                  <div class="info-box">
                    <p><strong>City:</strong> ${data.city}</p>
                    <p><strong>Region:</strong> ${data.region}</p>
                  </div>

                  <div class="info-box">
                    <p><strong>Organisation:</strong> ${data.org || "Not Available"}</p>
                    <p><strong>Hostname:</strong> ${data.hostname || "Not Available"}</p>
                  </div>
                </div>

                <div class="map-section">
                  <h2>Your Current Location</h2>

                  <iframe
                    src="https://www.google.com/maps?q=${data.latitude},${data.longitude}&output=embed"
                    allowfullscreen>
                  </iframe>
                </div>

                <div class="more-info">
                  <h2>More Information About You</h2>

                  <p><strong>Time Zone:</strong> ${data.timezone}</p>
                  <p><strong>Date And Time:</strong> ${new Date().toLocaleString()}</p>
                  <p><strong>Pincode:</strong> ${pincode}</p>
                  <p><strong>Message:</strong> Number of pincode(s) found: ${
                    postData[0].PostOffice
                      ? postData[0].PostOffice.length
                      : 0
                  }</p>
                </div>

                <div class="post-office-section">
                  <h2>Post Offices Near You</h2>

                  <input
                    type="text"
                    id="searchBox"
                    class="search-box"
                    placeholder="Search By Name"
                  >

                  <div class="post-grid" id="postGrid">
                    ${postOfficeCards}
                  </div>
                </div>

              </div>
            `;

          
            const searchBox = document.getElementById("searchBox");
            const postCards = document.querySelectorAll(".post-card");

            searchBox.addEventListener("keyup", function () {
              const searchValue = searchBox.value.toLowerCase().trim();

              postCards.forEach((card) => {
                const cardText = card.textContent.toLowerCase();

                if (cardText.includes(searchValue)) {
                  card.style.display = "block";
                } else {
                  card.style.display = "none";
                }
              });
            });
          });
      })
      .catch((error) => {
        console.log(error);
        alert("Unable to fetch location information");
      });
  });
});