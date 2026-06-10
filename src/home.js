function renderHomePage() {
  const contentDiv = document.querySelector("#content");
  contentDiv.replaceChildren();
  const homeBtn = document.querySelector("#home-btn");
  homeBtn.className = "active";
  const menuBtn = document.querySelector("#menu-btn");
  menuBtn.classList.remove("active");
  const contBtn = document.querySelector("#contact-btn");
  contBtn.classList.remove("active");

  const titleDiv = document.createElement("div");
  titleDiv.className = "title-section";
  const titleH1 = document.createElement("h1");
  titleH1.textContent = "The Swole Bowl";
  const titleP = document.createElement("p");
  titleP.textContent = "Check your macros at the door.";
  titleDiv.appendChild(titleH1);
  titleDiv.appendChild(titleP);
  contentDiv.appendChild(titleDiv);

  const infoDiv = document.createElement("div");
  infoDiv.className = "info-section";
  const descCard = document.createElement("div");
  descCard.className = "description-card";
  const descH2 = document.createElement("h2");
  descH2.textContent = "Fuel Your PRs";
  const descP = document.createElement("p");
  descP.textContent =
    "Welcome to The Swole Bowl, the ultimate dining destination for bodybuilders, powerlifters, and gym rats. We serve high-protein, macro-friendly meals designed to help you bulk up, lean out, and crush your next workout. No junk, just pure gains.";
  descCard.appendChild(descH2);
  descCard.appendChild(descP);
  infoDiv.appendChild(descCard);
  const hoursCard = document.createElement("div");
  hoursCard.className = "hours-card";
  const hoursH2 = document.createElement("h2");
  hoursH2.textContent = "Feeding Hours";
  const hoursUl = document.createElement("ul");
  const li1 = document.createElement("li");
  li1.textContent = "Monday - Friday: 6:00 AM - 10:00 PM";
  const li2 = document.createElement("li");
  li2.textContent = "Saturday: 8:00 AM - 9:00 PM";
  const li3 = document.createElement("li");
  li3.textContent = "Sunday: 8:00 AM - 6:00 PM (Active Recovery Day)";
  hoursUl.appendChild(li1);
  hoursUl.appendChild(li2);
  hoursUl.appendChild(li3);
  hoursCard.appendChild(hoursH2);
  hoursCard.appendChild(hoursUl);
  infoDiv.appendChild(hoursCard);
  contentDiv.appendChild(infoDiv);

  const locDiv = document.createElement("div");
  locDiv.className = "location-section";
  const locH2 = document.createElement("h2");
  locH2.textContent = "Location";
  const locP = document.createElement("p");
  locP.textContent = "123 Iron Mecca Blvd, Muscle Beach, CA 90210";
  locDiv.appendChild(locH2);
  locDiv.appendChild(locP);
  contentDiv.appendChild(locDiv);

  const imgDiv = document.createElement("div");
  imgDiv.className = "image-grid-section";
  const imgH2 = document.createElement("h2");
  imgH2.textContent = "The Wall of Gains";
  const gridCont = document.createElement("div");
  gridCont.className = "grid-container";
  const imgPlace1 = document.createElement("div");
  imgPlace1.className = "image-placeholder";
  imgPlace1.textContent = "image 1";
  const imgPlace2 = document.createElement("div");
  imgPlace2.className = "image-placeholder";
  imgPlace2.textContent = "image 2";
  const imgPlace3 = document.createElement("div");
  imgPlace3.className = "image-placeholder";
  imgPlace3.textContent = "image 3";
  const imgPlace4 = document.createElement("div");
  imgPlace4.className = "image-placeholder";
  imgPlace4.textContent = "image 4";
  gridCont.appendChild(imgPlace1);
  gridCont.appendChild(imgPlace2);
  gridCont.appendChild(imgPlace3);
  gridCont.appendChild(imgPlace4);
  imgDiv.appendChild(imgH2);
  imgDiv.appendChild(gridCont);
  contentDiv.appendChild(imgDiv);
}

export { renderHomePage };
