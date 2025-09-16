//import * as THREE from 'three';
//import * as TWEEN from '@tweenjs/tween.js';
//import { CSS3DRenderer } from 'three/examples/jsm/renderers/CSS3DRenderer.js';
//import { TrackballControls } from './controls/TrackballControls.js';

// Flag to track if we're on the landing screen
let isLandingScreen = true;
let fictionMode = true; // Default mode is fiction

// Original fiction table
let fictionTable = [
  "A", "A", " ", 1, 1, "bookcovers/A_TheDivineComedy.jpg",
  "B", "B", " ", 2, 1, "bookcovers/B_2666.jpg",
  "C", "C", " ", 3, 1, "bookcovers/C_DonQuixote.jpg",
  "D", "D", " ", 4, 1, "bookcovers/D_CrimeAndPunishment.jpg",
  "E", "E", " ", 5, 1, "bookcovers/E_AmericanPsycho.jpg",
  "F", "F", " ", 6, 1, "bookcovers/F_TheCorrections.jpg",
  "G", "G", " ", 7, 1, "bookcovers/G_LifeAndFate.jpg",
  "H", "H", " ", 8, 1, "bookcovers/H_ElementaryParticles.jpg",
  "I", "I", " ", 9, 1, "bookcovers/I_NeverLetMeGo.jpg",
  "J", "J", " ", 10, 1, "bookcovers/J_Ulysses.jpg",
  "K", "K", " ", 11, 1, "bookcovers/K_SometimesAGreatNotion.jpg",		
  "L", "L", " ", 12, 1, "bookcovers/L_ThreeBodyProblem.jpg",
  "M", "M", " ", 13, 1, "bookcovers/M_BloodMeridian.jpg",
  "N", "N", " ", 14, 1, "bookcovers/N_Lolita.jpg",
  "O", "O", " ", 15, 1, "bookcovers/O_Hamnet.jpg",
  "P", "P", " ", 16, 1, "bookcovers/P_GravitysRainbow.jpg",
  //"Q", "Q", " ", 5, 1, "Q_.jpg"
  "R", "R", " ", 17, 1, "bookcovers/R_Shantaram.jpg",
  "S", "S", " ", 18, 1, "bookcovers/S_Snowcrash.jpg",
  "T", "T", " ", 1, 2, "bookcovers/T_WarAndPeace.jpg",
  "U", "U", " ", 2, 2, "bookcovers/U_RabbitRun.jpg",
  "V", "V", " ", 3, 2, "bookcovers/V_PlayerPiano.jpg",
  "W", "W", " ", 4, 2, "bookcovers/W_OLost.jpg",
  //"X", "X", " ", 5, 1, "X_.jpg"
  "Y", "Y", " ", 5, 2, "bookcovers/Y_RevolutionaryRoad.jpg"
  //"Z", "Z", " ", 5, 1, "Z_.jpg"
];

// Define non-fiction table
let nonfictionTable = [
  "A", "Art", " ", 1, 1, "bookcovers/nonfiction/A_Art_History.jpg",
  "B", "Biography", " ", 2, 1, "bookcovers/nonfiction/B_Biography_Einstein.jpg",
  "C", "Cooking", " ", 3, 1, "bookcovers/nonfiction/C_Cooking_JuliaChild.jpg",
  "D", "DIY", " ", 4, 1, "bookcovers/nonfiction/D_DIY_HomeRepair.jpg",
  "E", "Economics", " ", 5, 1, "bookcovers/nonfiction/E_Economics_Freakonomics.jpg",
  "H", "History", " ", 6, 1, "bookcovers/nonfiction/H_History_WWII.jpg",
  "P", "Philosophy", " ", 7, 1, "bookcovers/nonfiction/P_Philosophy_Plato.jpg",
  "S", "Science", " ", 8, 1, "bookcovers/nonfiction/S_Science_Cosmos.jpg",
  "T", "Travel", " ", 9, 1, "bookcovers/nonfiction/T_Travel_Europe.jpg"
];

// Initially set to fiction table
let table = fictionTable;

console.log(table);

let camera, scene, renderer, controls, composer;
var hblur, vblur;
let targets = {simple: [], table: [], sphere: [], helix: [], grid: [], back:[]};
// Global variables to store event listeners
let mousedownListener, mousemoveListener, mouseupListener, mouseleaveListener;
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };

init();
animate();

function init() {
  initCamera();
  initScene();
  initRenderer();
  
  // Check if we should show landing screen
  if (isLandingScreen) {
    console.log("Creating landing screen");
    createLandingScreen();
  } else {
    initObjects();
    initTrackbarControls();
    addClickListeners();
    transform(targets.table, 2000);
  }
  
  window.addEventListener('resize', onWindowResize, false);
}

// Create a landing screen with HTML overlay - Vintage Library theme
function createLandingScreen() {
  // Create a div that covers the whole screen
  let overlay = document.createElement('div');
  overlay.id = 'landing-overlay';
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = 'rgba(63, 41, 43, 0.97)'; /* Dark mahogany */
  overlay.style.display = 'flex';
  overlay.style.justifyContent = 'center';
  overlay.style.alignItems = 'center';
  overlay.style.zIndex = '1000'; // Make sure it's on top
  
  let container = document.createElement('div');
  container.style.backgroundColor = 'rgba(92, 64, 51, 0.9)'; /* Vintage brown */
  container.style.padding = '40px';
  container.style.borderRadius = '20px';
  container.style.border = '4px solid rgba(212, 175, 55, 0.7)'; /* Gold border */
  container.style.textAlign = 'center';
  
  let title = document.createElement('h1');
  title.textContent = 'Book Explorer';
  title.style.color = '#E8DCD0'; /* Antique paper */
  title.style.fontSize = '48px';
  title.style.marginBottom = '40px';
  title.style.fontFamily = '"Libre Baskerville", Georgia, serif';
  
  let buttonContainer = document.createElement('div');
  buttonContainer.style.display = 'flex';
  buttonContainer.style.justifyContent = 'space-around';
  buttonContainer.style.gap = '20px';
  
  let fictionButton = document.createElement('button');
  fictionButton.textContent = 'Fiction';
  fictionButton.style.padding = '20px 40px';
  fictionButton.style.fontSize = '24px';
  fictionButton.style.backgroundColor = 'rgba(92, 64, 51, 0.9)'; /* Vintage brown */
  fictionButton.style.color = '#E8DCD0'; /* Antique paper */
  fictionButton.style.border = '1px solid rgba(212, 175, 55, 0.6)'; /* Gold border */
  fictionButton.style.borderRadius = '10px';
  fictionButton.style.cursor = 'pointer';
  fictionButton.style.fontFamily = '"Libre Baskerville", Georgia, serif';
  fictionButton.onmouseover = function() {
    this.style.backgroundColor = 'rgba(63, 41, 43, 0.9)'; /* Dark mahogany */
    this.style.boxShadow = '0px 0px 20px rgba(212, 175, 55, 0.5)'; /* Gold glow */
  };
  fictionButton.onmouseout = function() {
    this.style.backgroundColor = 'rgba(92, 64, 51, 0.9)'; /* Vintage brown */
    this.style.boxShadow = 'none';
  };
  fictionButton.onclick = function() {
    console.log("Fiction button clicked");
    isLandingScreen = false;
    fictionMode = true;
    document.body.removeChild(overlay);
    table = fictionTable;
    initObjects();
    initTrackbarControls();
    addClickListeners();
    transform(targets.table, 2000);
  };
  
  let nonfictionButton = document.createElement('button');
  nonfictionButton.textContent = 'Non-Fiction';
  nonfictionButton.style.padding = '20px 40px';
  nonfictionButton.style.fontSize = '24px';
  nonfictionButton.style.backgroundColor = 'rgba(92, 64, 51, 0.9)'; /* Vintage brown */
  nonfictionButton.style.color = '#E8DCD0'; /* Antique paper */
  nonfictionButton.style.border = '1px solid rgba(212, 175, 55, 0.6)'; /* Gold border */
  nonfictionButton.style.borderRadius = '10px';
  nonfictionButton.style.cursor = 'pointer';
  nonfictionButton.style.fontFamily = '"Libre Baskerville", Georgia, serif';
  nonfictionButton.onmouseover = function() {
    this.style.backgroundColor = 'rgba(63, 41, 43, 0.9)'; /* Dark mahogany */
    this.style.boxShadow = '0px 0px 20px rgba(212, 175, 55, 0.5)'; /* Gold glow */
  };
  nonfictionButton.onmouseout = function() {
    this.style.backgroundColor = 'rgba(92, 64, 51, 0.9)'; /* Vintage brown */
    this.style.boxShadow = 'none';
  };
  nonfictionButton.onclick = function() {
    console.log("Non-fiction button clicked");
    isLandingScreen = false;
    fictionMode = false;
    document.body.removeChild(overlay);
    table = nonfictionTable;
    initObjects();
    initTrackbarControls();
    addClickListeners();
    transform(targets.table, 2000);
  };
  
  buttonContainer.appendChild(fictionButton);
  buttonContainer.appendChild(nonfictionButton);
  
  container.appendChild(title);
  container.appendChild(buttonContainer);
  overlay.appendChild(container);
  document.body.appendChild(overlay);
}

function initCamera() {
  camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 1, 10000);
  camera.position.z = 4000; // Increased from 3000 to 4000 to see more tiles
}

function initScene() {
  scene = new THREE.Scene();
}

function initRenderer() {
  renderer = new THREE.CSS3DRenderer();
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.getElementById('container').appendChild(renderer.domElement);
}

function initObjects() {
  simpleObjectsLayout();
  generateGeometricLayouts();
}

function addClickListeners() {
  // Table view - 2D only
  document.getElementById('table').addEventListener('click', function() {
    transform(targets.table, 2000);
    // Disable rotation for table view
    enableRotation(false);
  });
  
  // Sphere view - 3D with rotation
  document.getElementById('sphere').addEventListener('click', function() {
    transform(targets.sphere, 2000);
    // Enable rotation for sphere view
    enableRotation(true);
  });
  
  // Helix view - 3D with rotation
  document.getElementById('helix').addEventListener('click', function() {
    transform(targets.helix, 2000);
    // Enable rotation for helix view
    enableRotation(true);
  });
  
  // Grid view - 2D only
  document.getElementById('grid').addEventListener('click', function() {
    transform(targets.grid, 2000);
    // Disable rotation for grid view
    enableRotation(false);
  });
  
  // Back button - 2D only
  document.getElementById('back').addEventListener('click', function() {
    // Back functionality is handled in the back button's existing code
    enableRotation(false);
  });
  
  // Main Menu button - Return to landing screen
  let mainMenuButton = document.getElementById('mainmenu');
  if (mainMenuButton) {
    mainMenuButton.addEventListener('click', function() {
      isLandingScreen = true;
      clearScene();
      createLandingScreen();
    });
  }
}

function simpleObjectsLayout() {
  for (let i = 0; i < table.length; i += 6) {
    let object = new THREE.CSS3DObject(htmlElement(table, i));
    object.position.x = Math.random() * 4000 - 2000;
    object.position.y = Math.random() * 4000 - 2000;
    object.position.z = Math.random() * 4000 - 2000;

    scene.add(object);
    targets.simple.push(object);
    tableLayout(table, i);
  }
}

function htmlElement(table, i) {
  let element = document.createElement('div');
  element.className = 'element';
  // Vintage Library theme colors - slight variation for visual interest
  element.style.backgroundColor = 'rgba(' + (92 + Math.random() * 10) + ',' + (64 + Math.random() * 10) + ',' + (51 + Math.random() * 10) + ',' + (Math.random() * 0.2 + 0.8) + ')';
  element.id = "uniqueID" + i; // Give the element a unique ID
  
  // Add Vintage Library theme styling
  element.style.boxShadow = '0px 0px 12px rgba(212, 175, 55, 0.4)'; // Brass glow
  element.style.border = '1px solid rgba(232, 220, 208, 0.25)'; // Antique paper border
  
  // Create book title tooltip
  let tooltip = document.createElement('div');
  tooltip.className = 'tooltip';
  
  // Vintage Library theme styling for tooltip
  tooltip.style.backgroundColor = 'rgba(63, 41, 43, 0.9)'; // Dark mahogany
  tooltip.style.color = '#E8DCD0'; // Antique paper
  tooltip.style.boxShadow = '0px 0px 10px rgba(212, 175, 55, 0.4)'; // Brass glow
  tooltip.style.border = '1px solid rgba(212, 175, 55, 0.4)'; // Gold border
  
  // Define book titles based on the filename
  const bookTitles = {
    'A_TheDivineComedy': 'The Divine Comedy by Dante Alighieri',
    'A_Emma_Austen': 'Emma by Jane Austen',
    'A_Persuasion_Austen': 'Persuasion by Jane Austen',
    'B_2666': '2666 by Roberto Bolaño',
    'B_CloudSplitter_Banks' : 'Cloudsplitter by Russell Banks',
    'C_DonQuixote': 'Don Quixote by Miguel de Cervantes',
    'D_CrimeAndPunishment': 'Crime and Punishment by Fyodor Dostoevsky',
    'E_AmericanPsycho': 'American Psycho by Bret Easton Ellis',
    'F_TheCorrections': 'The Corrections by Jonathan Franzen',
    'G_LifeAndFate': 'Life and Fate by Vasily Grossman',
    'H_ElementaryParticles': 'The Elementary Particles by Michel Houellebecq',
    'I_NeverLetMeGo': 'Never Let Me Go by Kazuo Ishiguro',
    'J_Ulysses': 'Ulysses by James Joyce',
    'K_SometimesAGreatNotion': 'Sometimes a Great Notion by Ken Kesey',
    'L_ThreeBodyProblem': 'The Three-Body Problem by Liu Cixin',
    'M_BloodMeridian': 'Blood Meridian by Cormac McCarthy',
    'N_Lolita': 'Lolita by Vladimir Nabokov',
    'O_Hamnet': 'Hamnet by Maggie O\'Farrell',
    'P_GravitysRainbow': 'Gravity\'s Rainbow by Thomas Pynchon',
    'R_Shantaram': 'Shantaram by Gregory David Roberts',
    'S_Snowcrash': 'Snow Crash by Neal Stephenson',
    'T_WarAndPeace': 'War and Peace by Leo Tolstoy',
    'U_RabbitRun': 'Rabbit, Run by John Updike',
    'V_PlayerPiano': 'Player Piano by Kurt Vonnegut',
    'W_OLost': 'O Lost (Look Homeward, Angel) by Thomas Wolfe',
    'Y_RevolutionaryRoad': 'Revolutionary Road by Richard Yates',
    // Non-fiction books
    'A_Art_History': 'Art History: A Survey of Western Art',
    'B_Biography_Einstein': 'Einstein: His Life and Universe',
    'C_Cooking_JuliaChild': 'Mastering the Art of French Cooking',
    'D_DIY_HomeRepair': 'The Complete Guide to Home Repair',
    'E_Economics_Freakonomics': 'Freakonomics: A Rogue Economist Explores the Hidden Side of Everything',
    'H_History_WWII': 'The Second World War by Winston Churchill',
    'P_Philosophy_Plato': 'The Republic by Plato',
    'S_Science_Cosmos': 'Cosmos by Carl Sagan',
    'T_Travel_Europe': 'Rick Steves\' Europe Through the Back Door'
  };
  
  // Extract the filename without path and extension
  const filepath = table[i + 5];
  const filename = filepath.split('/').pop().replace('.jpg', '');
  
  // Set tooltip text based on the filename
  tooltip.textContent = bookTitles[filename] || filename;
  
  element.appendChild(tooltip);
  
  // Add hover effect programmatically with Vintage Library theme
  element.addEventListener('mouseover', function() {
    this.style.boxShadow = '0px 0px 15px rgba(212, 175, 55, 0.75)'; // Brighter brass glow
    this.style.border = '1px solid rgba(212, 175, 55, 0.75)'; // Gold border
    this.style.cursor = 'pointer';
    
    // Check if we're in a detailed view (single card view)
    // Only show tooltips in detail view (when table length is small)
    const isDetailView = table.length <= 18; // Increased to handle multiple books for one letter
    if (isDetailView) {
      tooltip.style.opacity = '1';
    }
  });
  
  element.addEventListener('mouseout', function() {
    this.style.boxShadow = '0px 0px 12px rgba(212, 175, 55, 0.4)'; // Back to normal brass glow
    this.style.border = '1px solid rgba(232, 220, 208, 0.25)'; // Back to normal antique paper border
    tooltip.style.opacity = '0';
  });

  let image = document.createElement('div');
  image.className = 'gallery';
  image.innerHTML = '<img src=' + table[i + 5] + ' width="110" height="160" >'; // Increased image dimensions
  element.appendChild(image);

  let details = document.createElement('div');
  details.className = 'details';
  details.innerHTML = table[i + 1] + '<br>' + table[i + 2];
  details.style.color = 'rgba(232, 220, 208, 0.8)'; // Antique paper color for text
  element.appendChild(details);

  element.addEventListener("pointerdown", function() {
    console.log("CLICKED.");
    elementClickHandler(i);
  });
  
  return element;
}

// Function to clear the scene
function clearScene() {
  for (let i = scene.children.length - 1; i >= 0; i--) {
    scene.remove(scene.children[i]);
  }
  targets = {simple: [], table: [], sphere: [], helix: [], grid: [], back:[]};
}

function updateTable(newTableData) {
  // clear scene
  clearScene();

  // reinitialize table
  table = newTableData;

  // reinitialize objects
  simpleObjectsLayout();
  generateGeometricLayouts();

  // draw new table
  transform(targets.table, 2000);

  // Add back button functionality
  let backButton = document.getElementById("back");
  let mainMenuButton = document.getElementById("mainmenu");
  
  if (backButton) {
    backButton.addEventListener("click", function() {
      // Define the original table data based on current mode
      let tableOriginal = fictionMode ? fictionTable : nonfictionTable;
      updateTable(tableOriginal);
      enableRotation(false);
    });
  }
  
  if (mainMenuButton) {
    mainMenuButton.addEventListener("click", function() {
      isLandingScreen = true;
      clearScene();
      createLandingScreen();
    });
  }
}

function elementClickHandler(i) {
  console.log("made it here");

  if (table[i] === "A" && table[i + 1] === "A") {
    const tablea = [
      "A", "A", " ", 1, 1, "bookcovers/A_TheDivineComedy.jpg",
      "A", "A", " ", 2, 1, "bookcovers/A_Emma_Austen.jpg",
      "A", "A", " ", 3, 1, "bookcovers/A_Persuasion_Austen.jpg"
    ];
    console.log(tablea);
    updateTable(tablea);
  }

  else if (table[i] === "B" && table[i + 1] === "B") {
    const tableb = [
      "B", "B", " ", 1, 1, "bookcovers/B_2666.jpg",
      "B", "B", " ", 2, 1, "bookcovers/B_CloudSplitter_Banks.jpg"    
    ];
    console.log(tableb);
    updateTable(tableb);
  }

  // All the other conditions follow the same pattern
  else if (table[i] === "C" && table[i + 1] === "C") {
    const tablec = [
      "C", "C", " ", 1, 1, "bookcovers/C_DonQuixote.jpg"
    ];
    console.log(tablec);
    updateTable(tablec);  
  }

  else if (table[i] === "D" && table[i + 1] === "D") {
    const tabled = [
      "D", "D", " ", 1, 1, "bookcovers/D_CrimeAndPunishment.jpg"
    ];
    console.log(tabled);
    updateTable(tabled);
  }
      
  else if (table[i] === "E" && table[i + 1] === "E") {
    const tablee = [
      "E", "E", " ", 1, 1, "bookcovers/E_AmericanPsycho.jpg"
    ];
    console.log(tablee);
    updateTable(tablee);
  }

  else if (table[i] === "F" && table[i + 1] === "F") {
    const tablef = [
      "F", "F", " ", 1, 1, "bookcovers/F_TheCorrections.jpg"
    ];
    console.log(tablef);
    updateTable(tablef);
  }

  else if (table[i] === "G" && table[i + 1] === "G") {
    const tableg = [
      "G", "G", " ", 1, 1, "bookcovers/G_LifeAndFate.jpg"
    ];
    console.log(tableg);
    updateTable(tableg);
  }  
        
  else if (table[i] === "H" && table[i + 1] === "H") {
    const tableh = [
      "H", "H", " ", 1, 1, "bookcovers/H_ElementaryParticles.jpg"
    ];
    console.log(tableh);
    updateTable(tableh);
  }

  else if (table[i] === "I" && table[i + 1] === "I") {
    const tablei = [
      "I", "I", " ", 1, 1, "bookcovers/I_NeverLetMeGo.jpg"
    ];
    console.log(tablei);
    updateTable(tablei);
  }
  
  else if (table[i] === "J" && table[i + 1] === "J") {
    const tablej = [
      "J", "J", " ", 1, 1, "bookcovers/J_Ulysses.jpg"
    ];
    console.log(tablej);
    updateTable(tablej);
  }

  else if (table[i] === "K" && table[i + 1] === "K") {
    const tablek = [
      "K", "K", " ", 1, 1, "bookcovers/K_SometimesAGreatNotion.jpg"	
    ];
    console.log(tablek);
    updateTable(tablek);
  }

  else if (table[i] === "L" && table[i + 1] === "L") {
    const tablel = [
      "L", "L", " ", 1, 1, "bookcovers/L_ThreeBodyProblem.jpg"
    ];
    console.log(tablel);
    updateTable(tablel);
  }

  else if (table[i] === "M" && table[i + 1] === "M") {
    const tablem = [
      "M", "M", " ", 1, 1, "bookcovers/M_BloodMeridian.jpg"
    ];
    console.log(tablem);
    updateTable(tablem);
  }

  else if (table[i] === "N" && table[i + 1] === "N") {
    const tablen = [
      "N", "N", " ", 1, 1, "bookcovers/N_Lolita.jpg"
    ];
    console.log(tablen);
    updateTable(tablen);
  }
  
  else if (table[i] === "O" && table[i + 1] === "O") {
    const tableo = [
      "O", "O", " ", 1, 1, "bookcovers/O_Hamnet.jpg"
    ];
    console.log(tableo);
    updateTable(tableo);
  }

  else if (table[i] === "P" && table[i + 1] === "P") {
    const tablep = [
      "P", "P", " ", 1, 1, "bookcovers/P_GravitysRainbow.jpg"
    ];
    console.log(tablep);
    updateTable(tablep);
  }

  else if (table[i] === "R" && table[i + 1] === "R") {
    const tabler = [
      "R", "R", " ", 1, 1, "bookcovers/R_Shantaram.jpg"
    ];
    console.log(tabler);
    updateTable(tabler);
  }	
      
  else if (table[i] === "S" && table[i + 1] === "S") {
    const tables = [
      "S", "S", " ", 1, 1, "bookcovers/S_Snowcrash.jpg"
    ];
    console.log(tables);
    updateTable(tables);
  }

  else if (table[i] === "T" && table[i + 1] === "T") {
    const tablet = [
      "T", "T", " ", 1, 1, "bookcovers/T_WarAndPeace.jpg"
    ];
    console.log(tablet);
    updateTable(tablet);
  }

  else if (table[i] === "U" && table[i + 1] === "U") {
    const tableu = [
      "U", "U", " ", 1, 1, "bookcovers/U_RabbitRun.jpg"
    ];
    console.log(tableu);
    updateTable(tableu);
  }
  
  else if (table[i] === "V" && table[i + 1] === "V") {
    const tablev = [
      "V", "V", " ", 1, 1, "bookcovers/V_PlayerPiano.jpg"
    ];
    console.log(tablev);
    updateTable(tablev);
  }

  else if (table[i] === "W" && table[i + 1] === "W") {
    const tablew = [
      "W", "W", " ", 1, 1, "bookcovers/W_OLost.jpg"
    ];
    console.log(tablew);
    updateTable(tablew);
  }	
      
  else if (table[i] === "Y" && table[i + 1] === "Y") {
    const tabley = [
      "Y", "Y", " ", 1, 1, "bookcovers/Y_RevolutionaryRoad.jpg"
    ];
    console.log(tabley);
    updateTable(tabley);
  }
  
  // Handle non-fiction entries
  else if (table[i] === "A" && table[i + 1] === "Art") {
    const tablea = [
      "A", "Art", " ", 1, 1, "bookcovers/nonfiction/A_Art_History.jpg"
    ];
    console.log(tablea);
    updateTable(tablea);
  }
  
  else if (table[i] === "B" && table[i + 1] === "Biography") {
    const tableb = [
      "B", "Biography", " ", 1, 1, "bookcovers/nonfiction/B_Biography_Einstein.jpg"
    ];
    console.log(tableb);
    updateTable(tableb);
  }
  
  else if (table[i] === "C" && table[i + 1] === "Cooking") {
    const tablec = [
      "C", "Cooking", " ", 1, 1, "bookcovers/nonfiction/C_Cooking_JuliaChild.jpg"
    ];
    console.log(tablec);
    updateTable(tablec);
  }
  
  else if (table[i] === "D" && table[i + 1] === "DIY") {
    const tabled = [
      "D", "DIY", " ", 1, 1, "bookcovers/nonfiction/D_DIY_HomeRepair.jpg"
    ];
    console.log(tabled);
    updateTable(tabled);
  }
  
  else if (table[i] === "E" && table[i + 1] === "Economics") {
    const tablee = [
      "E", "Economics", " ", 1, 1, "bookcovers/nonfiction/E_Economics_Freakonomics.jpg"
    ];
    console.log(tablee);
    updateTable(tablee);
  }
  
  else if (table[i] === "H" && table[i + 1] === "History") {
    const tableh = [
      "H", "History", " ", 1, 1, "bookcovers/nonfiction/H_History_WWII.jpg"
    ];
    console.log(tableh);
    updateTable(tableh);
  }
  
  else if (table[i] === "P" && table[i + 1] === "Philosophy") {
    const tablep = [
      "P", "Philosophy", " ", 1, 1, "bookcovers/nonfiction/P_Philosophy_Plato.jpg"
    ];
    console.log(tablep);
    updateTable(tablep);
  }
  
  else if (table[i] === "S" && table[i + 1] === "Science") {
    const tables = [
      "S", "Science", " ", 1, 1, "bookcovers/nonfiction/S_Science_Cosmos.jpg"
    ];
    console.log(tables);
    updateTable(tables);
  }
  
  else if (table[i] === "T" && table[i + 1] === "Travel") {
    const tablet = [
      "T", "Travel", " ", 1, 1, "bookcovers/nonfiction/T_Travel_Europe.jpg"
    ];
    console.log(tablet);
    updateTable(tablet);
  }
}

function tableLayout(table, index) {
  let object = new THREE.Object3D();

  // Adjust position values to ensure tiles are visible
  object.position.x = (table[index + 3] * 200) - 1800; // Adjusted spacing and offset
  object.position.y = -(table[index + 4] * 240) + 1000; // Adjusted spacing and offset

  targets.table.push(object);
}

// Function to enable or disable 3D rotation
function enableRotation(enable) {
  if (enable) {
    // Enable 3D rotation
    controls.noRotate = false;
    controls.rotateSpeed = 1.0;
    
    // Remove custom 2D pan listeners
    removeCustomPanListeners();
    
    // Enable built-in panning
    controls.noPan = false;
    controls.panSpeed = 0.8;
    
  } else {
    // Disable rotation
    controls.noRotate = true;
    controls.rotateSpeed = 0;
    
    // Disable built-in panning
    controls.noPan = true;
    
    // Setup custom 2D-only pan
    setupCustomPanListeners();
  }
}

// Function to set up custom 2D pan
function setupCustomPanListeners() {
  // First remove any existing listeners
  removeCustomPanListeners();
  
  // Add new listeners
  mousedownListener = function(event) {
    isDragging = true;
    previousMousePosition = {
      x: event.clientX,
      y: event.clientY
    };
  };
  
  mousemoveListener = function(event) {
    if (!isDragging) return;
    
    const deltaMove = {
      x: event.clientX - previousMousePosition.x,
      y: event.clientY - previousMousePosition.y
    };
    
    // Pan speed factor
    const panSpeed = 2.0;
    
    // Apply pan movement ONLY to x and y coordinates - pure 2D panning
    camera.position.x -= deltaMove.x * panSpeed;
    camera.position.y += deltaMove.y * panSpeed;
    
    // Update camera target position to maintain the same viewing direction
    controls.target.x -= deltaMove.x * panSpeed;
    controls.target.y += deltaMove.y * panSpeed;
    
    // Force the update of controls
    controls.update();
    
    // Update the previous position
    previousMousePosition = {
      x: event.clientX,
      y: event.clientY
    };
  };
  
  mouseupListener = function() {
    isDragging = false;
  };
  
  mouseleaveListener = function() {
    isDragging = false;
  };
  
  // Add the listeners
  renderer.domElement.addEventListener('mousedown', mousedownListener);
  renderer.domElement.addEventListener('mousemove', mousemoveListener);
  renderer.domElement.addEventListener('mouseup', mouseupListener);
  renderer.domElement.addEventListener('mouseleave', mouseleaveListener);
}

// Function to remove custom pan listeners
function removeCustomPanListeners() {
  if (mousedownListener) {
    renderer.domElement.removeEventListener('mousedown', mousedownListener);
    renderer.domElement.removeEventListener('mousemove', mousemoveListener);
    renderer.domElement.removeEventListener('mouseup', mouseupListener);
    renderer.domElement.removeEventListener('mouseleave', mouseleaveListener);
  }
}

function initTrackbarControls() {
  controls = new THREE.TrackballControls(camera, renderer.domElement);
  
  // Set initial state - start with 2D navigation (no rotation)
  controls.noRotate = true;
  controls.rotateSpeed = 0;
  controls.noPan = true; // Disable built-in panning initially
  
  // Keep zoom enabled
  controls.noZoom = false;
  controls.zoomSpeed = 1.2;
  controls.minDistance = 500;
  controls.maxDistance = 6000;
  
  // Set standard controls parameters
  controls.staticMoving = true;
  controls.dynamicDampingFactor = 0.3;
  
  controls.addEventListener('change', render);
  
  // Setup custom 2D panning initially
  setupCustomPanListeners();
}

function generateGeometricLayouts() {
  let sphereVector = new THREE.Vector3();
  let helixVector = new THREE.Vector3();

  for (let i = 0, l = targets.simple.length; i < l; i++) {
    addSphereObject(sphereVector, i, l);
    addHelixObject(helixVector, i);
    addGridObject(i);
  }
}

function addSphereObject(sphereVector, index, length) {
  const phi = Math.acos(-1 + (2 * index) / length);
  const theta = Math.sqrt(length * Math.PI) * phi;
  let object = new THREE.Object3D();

  object.position.setFromSphericalCoords(1000, phi, theta); // Adjusted radius

  sphereVector.copy(object.position).multiplyScalar(2);

  object.lookAt(sphereVector);

  targets.sphere.push(object);
}

function addHelixObject(helixVector, index) {
  const theta = index * 0.175 + Math.PI; // Restored to original value
  const y = -(index * 12) + 500; // Adjusted vertical spacing
  let object = new THREE.Object3D();

  object.position.setFromCylindricalCoords(900, theta, y); // Adjusted radius

  helixVector.x = object.position.x * 2;
  helixVector.y = object.position.y;
  helixVector.z = object.position.z * 2;

  object.lookAt(helixVector);

  targets.helix.push(object);
}

function addGridObject(index) {
  let object = new THREE.Object3D();
  object.position.x = ((index % 5) * 400) - 800; // Adjusted spacing
  object.position.y = (-(Math.floor(index / 5) % 5) * 400) + 800; // Adjusted spacing
  object.position.z = (Math.floor(index / 25)) * 1000 - 2000;
  targets.grid.push(object);
}

function transform(target, duration) {
  TWEEN.removeAll();

  for (let i = 0; i < targets.simple.length; i++) {
    let object = targets.simple[i];
    let targetObject = target[i];
    transformObjectPosition(object, targetObject, duration);
    transformObjectRotation(object, targetObject, duration);
  }

  new TWEEN.Tween(this)
    .to({}, duration * 2)
    .onUpdate(render)
    .start();
}

function transformObjectPosition(object, targetObject, duration) {
  new TWEEN.Tween(object.position)
    .to({
      x: targetObject.position.x,
      y: targetObject.position.y,
      z: targetObject.position.z
    }, Math.random() * duration + duration)
    .easing(TWEEN.Easing.Exponential.InOut)
    .start();
}

function transformObjectRotation(object, targetObject, duration) {
  new TWEEN.Tween(object.rotation)
    .to({
      x: targetObject.rotation.x,
      y: targetObject.rotation.y,
      z: targetObject.rotation.z
    }, Math.random() * duration + duration)
    .easing(TWEEN.Easing.Exponential.InOut)
    .start();
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  render();
}

function render() {
  renderer.render(scene, camera);
}

function animate() {
  requestAnimationFrame(animate);
  TWEEN.update();
  controls.update();
  render(); // Call the render function directly instead of composer.render()
}