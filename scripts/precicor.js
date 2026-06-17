
const scales = [
  {
    scalesName: "BAR SCALE",
    description: "It is a portable, electronic system designed to measure bulky, heavy, or irregularly shaped objects.",
    imageUrl: "images/scale_barra.webp" 
  },
  {
    scalesName: "VETERINARIANS' BALANCE",
    description: "It is an instrument specifically designed to measure the weight of different types of animals, from small pets to farm livestock.",
    imageUrl: "images/scale_animal.webp" 
  },
  {
    scalesName: "DIGITAL INDICATOR", 
    description: "Electronic component that receives the electrical signal from the weight sensors (load cells) and processes it to display the result on a digital screen.",
    imageUrl: "images/indicador.webp" 
  },
  {
    scalesName: "CALIBRATION WEIGHTS", 
    description: "Objects of exact and known mass that are used as a reference to check, adjust and maintain the accuracy of balances and scales.",
    imageUrl: "images/calibracion.webp" 
  },
  {
    scalesName: "BATHROOM SCALE",
    description: "It is a home-use device specifically designed to measure a person's body weight.",
    imageUrl: "images/baño.webp" 
  },
  {
    scalesName: "HOOK SCALE",
    description: "It is a portable device designed to measure the weight of suspended objects.",
    imageUrl: "images/gancho.webp" 
  }
];
/* Function to Render the Catalog Dynamically */
   
function displayScales(scalesList) {
  const gridContainer = document.querySelector(".res-grid");
  
  if (!gridContainer) return; 
  
  gridContainer.innerHTML = "";

  scalesList.forEach(scale => {
    const card = document.createElement("section");
    card.classList.add("scale-card");

    
    card.innerHTML = `
      <h3>${scale.scalesName}</h3>
      <p><strong>Description:</strong> ${scale.description}</p>
      <img src="${scale.imageUrl}" alt="${scale.scalesName}" loading="lazy" width="400" height="250">
    `;

    gridContainer.appendChild(card);
  });
}

displayScales(scales);


const subjectSelect = document.querySelector("#subject");
const messageTextArea = document.querySelector("#message");

// Control de flujo seguro: Solo actúa si los elementos del formulario existen
if (subjectSelect && messageTextArea) {
  subjectSelect.addEventListener("change", (event) => {
    const selectedValue = event.target.value;

    // Modificación dinámica de atributos según la opción escogida
    if (selectedValue === "quote") {
      messageTextArea.setAttribute("placeholder", "Please specify the scale model and quantity you need quoted...");
      messageTextArea.setAttribute("minlength", "20"); // Requiere más detalle para presupuestos
    } else if (selectedValue === "support") {
      messageTextArea.setAttribute("placeholder", "Describe the technical issue, brand, and model of your weighing equipment...");
      messageTextArea.setAttribute("minlength", "30"); // Exige descripción detallada del problema
    } else if (selectedValue === "calibration") {
      messageTextArea.setAttribute("placeholder", "List the nominal values of the weights or capacities of the scales to calibrate...");
      messageTextArea.setAttribute("minlength", "15");
    } else {
      messageTextArea.setAttribute("placeholder", "Write your general inquiry here...");
      messageTextArea.setAttribute("minlength", "10");
    }
  });
}

/* Common Interface Control (Hamburger Menu and Footer) */
const year = document.querySelector("#year");
const today = new Date();
const hamButton = document.querySelector('#menu');
const navigation = document.querySelector('.navigation');

if (hamButton && navigation) {
  hamButton.addEventListener('click', () => {
    navigation.classList.toggle('open');
    hamButton.classList.toggle('open');
  });
}

if (year) {
  year.innerHTML = `© <span class="highlight">${today.getFullYear()} 😊 Marcelo Correa 😊 Cordoba Argentina </span>`;
}

const lastModifiedString = document.lastModified;
const paragraphElement = document.getElementById("last-modified-date");

if (paragraphElement) {
  paragraphElement.textContent = "Last modified: " + lastModifiedString;
}
