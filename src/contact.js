import contactPic from "./images/contact.jpg";

function renderContactPage() {
  const contentDiv = document.querySelector("#content");
  contentDiv.replaceChildren();
  const homeBtn = document.querySelector("#home-btn");
  homeBtn.classList.remove("active");
  const menuBtn = document.querySelector("#menu-btn");
  menuBtn.classList.remove("active");
  const contBtn = document.querySelector("#contact-btn");
  contBtn.className = "active";

  const titleDiv = document.createElement("div");
  titleDiv.className = "contact-title-section";
  const titleH1 = document.createElement("h1");
  titleH1.textContent = "Hit Us Up";
  const titleP = document.createElement("p");
  titleP.textContent =
    "Got a question? Drop a line before you drop the weights.";
  titleDiv.appendChild(titleH1);
  titleDiv.appendChild(titleP);
  contentDiv.appendChild(titleDiv);

  const contDiv = document.createElement("div");
  contDiv.className = "contact-layout";
  const formDiv = document.createElement("div");
  formDiv.className = "contact-form-container";
  const form = document.createElement("form");
  form.className = "contact-form";

  const inputsAttributes = [
    ["text", "name"],
    ["email", "email"],
  ];

  inputsAttributes.forEach((inputAttribute) => {
    const groupDiv = document.createElement("div");
    groupDiv.className = "form-group";
    const inpLabel = document.createElement("label");
    inpLabel.setAttribute("for", inputAttribute[1]);
    inpLabel.textContent =
      inputAttribute[1].charAt(0).toUpperCase() + inputAttribute[1].slice(1);
    const input = document.createElement("input");
    input.setAttribute("type", inputAttribute[0]);
    input.setAttribute("id", inputAttribute[1]);
    input.setAttribute("name", inputAttribute[1]);
    input.required = true;
    groupDiv.appendChild(inpLabel);
    groupDiv.appendChild(input);
    form.appendChild(groupDiv);
  });

  const groupDiv = document.createElement("div");
  groupDiv.className = "form-group";
  const inpLabel = document.createElement("label");
  inpLabel.setAttribute("for", "message");
  inpLabel.textContent = "Message";
  const textarea = document.createElement("textarea");
  textarea.setAttribute("id", "message");
  textarea.setAttribute("name", "message");
  textarea.setAttribute("rows", "5");
  textarea.required = true;
  const button = document.createElement("button");
  button.className = "submit-btn";
  button.setAttribute("type", "submit");
  button.textContent = "Send Message";
  const imgDiv = document.createElement("div");
  imgDiv.className = "contact-image-container";
  const photoDiv = document.createElement("div");
  photoDiv.className = "contact-photo-placeholder";
  const contactImg = document.createElement("img");
  contactImg.src = contactPic;
  photoDiv.appendChild(contactImg);
  imgDiv.appendChild(photoDiv);
  groupDiv.appendChild(inpLabel);
  groupDiv.appendChild(textarea);
  form.appendChild(groupDiv);
  form.appendChild(button);
  formDiv.appendChild(form);
  contDiv.appendChild(formDiv);
  contDiv.appendChild(imgDiv);
  contentDiv.appendChild(contDiv);
}

export { renderContactPage };
