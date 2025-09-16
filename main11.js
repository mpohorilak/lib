// Flag to track if we're on the landing screen
let isLandingScreen = true;
let fictionMode = true; // Default mode is fiction
let currentView = 'table'; // Track current view

// Enhanced panning variables
let isPanning = false;
let startX = 0;
let startY = 0;
let panOffset = { x: 0, y: 0 };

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
  "R", "R", " ", 17, 1, "bookcovers/R_Shantaram.jpg",
  "S", "S", " ", 18, 1, "bookcovers/S_Snowcrash.jpg",
  "T", "T", " ", 1, 2, "bookcovers/T_WarAndPeace.jpg",
  "U", "U", " ", 2, 2, "bookcovers/U_RabbitRun.jpg",
  "V", "V", " ", 3, 2, "bookcovers/V_PlayerPiano.jpg",
  "W", "W", " ", 4, 2, "bookcovers/W_OLost.jpg",
  "Y", "Y", " ", 5, 2, "bookcovers/Y_RevolutionaryRoad.jpg"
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

let camera, scene, renderer, controls;
let targets = {simple: [], table: [], sphere: [], helix: [], grid: [], back:[]};

init();
animate();

function init() {
  initCamera();
  initScene();
  initRenderer();
  
  if (isLandingScreen) {
    console.log("Creating landing screen");
    createLandingScreen();
  } else {
    initObjects();
    initControls();
    addClickListeners();
    transform(targets.table, 2000);
  }
  
  window.addEventListener('resize', onWindowResize, false);
}

// Create a landing screen with HTML overlay - Nature-Inspired theme
function createLandingScreen() {
  let overlay = document.createElement('div');
  overlay.id = 'landing-overlay';
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = 'rgba(46, 64, 69, 0.97)'; /* Deep forest green */
  overlay.style.display = 'flex';
  overlay.style.justifyContent = 'center';
  overlay.style.alignItems = 'center';
  overlay.style.zIndex = '1000';
  
  let container = document.createElement('div');
  container.style.backgroundColor = 'rgba(82, 112, 94, 0.9)'; /* Medium forest green */
  container.style.padding = '40px';
  container.style.borderRadius = '20px';
  container.style.border = '4px solid rgba(135, 169, 107, 0.7)'; /* Moss green border */
  container.style.textAlign = 'center';
  
  let title = document.createElement('h1');
  title.textContent = 'Book Explorer';
  title.style.color = '#F5F5F5'; /* Off-white */
  title.style.fontSize = '48px';
  title.style.marginBottom = '40px';
  title.style.fontFamily = '"Trebuchet MS", Verdana, sans-serif';
  title.style.textShadow = '0 0 10px rgba(135, 169, 107, 0.5)'; /* Soft moss glow */
  
  let buttonContainer = document.createElement('div');
  buttonContainer.style.display = 'flex';
  buttonContainer.style.justifyContent = 'space-around';
  buttonContainer.style.gap = '20px';
  
  let fictionButton = document.createElement('button');
  fictionButton.textContent = 'Fiction';
  fictionButton.style.padding = '20px 40px';
  fictionButton.style.fontSize = '24px';
  fictionButton.style.backgroundColor = 'rgba(82, 112, 94, 0.9)'; /* Medium forest green */
  fictionButton.style.color = '#F5F5F5'; /* Off-white */
  fictionButton.style.border = '1px solid rgba(135, 169, 107, 0.6)'; /* Moss green border */
  fictionButton.style.borderRadius = '10px';
  fictionButton.style.cursor = 'pointer';
  fictionButton.style.fontFamily = '"Trebuchet MS", Verdana, sans-serif';
  fictionButton.onmouseover = function() {
    this.style.backgroundColor = 'rgba(135, 169, 107, 0.9)'; /* Moss green */
    this.style.boxShadow = '0px 0px 20px rgba(231, 165, 34, 0.5)'; /* Warm leaf glow */
  };
  fictionButton.onmouseout = function() {
    this.style.backgroundColor = 'rgba(82, 112, 94, 0.9)'; /* Medium forest green */
    this.style.boxShadow = 'none';
  };
  fictionButton.onclick = function() {
    console.log("Fiction button clicked");
    isLandingScreen = false;
    fictionMode = true;
    document.body.removeChild(overlay);
    table = fictionTable;
    initObjects();
    initControls();
    addClickListeners();
    transform(targets.table, 2000);
  };
  
  let nonfictionButton = document.createElement('button');
  nonfictionButton.textContent = 'Non-Fiction';
  nonfictionButton.style.padding = '20px 40px';
  nonfictionButton.style.fontSize = '24px';
  nonfictionButton.style.backgroundColor = 'rgba(82, 112, 94, 0.9)'; /* Medium forest green */
  nonfictionButton.style.color = '#F5F5F5'; /* Off-white */
  nonfictionButton.style.border = '1px solid rgba(135, 169, 107, 0.6)'; /* Moss green border */
  nonfictionButton.style.borderRadius = '10px';
  nonfictionButton.style.cursor = 'pointer';
  nonfictionButton.style.fontFamily = '"Trebuchet MS", Verdana, sans-serif';
  nonfictionButton.onmouseover = function() {
    this.style.backgroundColor = 'rgba(135, 169, 107, 0.9)'; /* Moss green */
    this.style.boxShadow = '0px 0px 20px rgba(209, 62, 55, 0.5)'; /* Warm red leaf glow */
  };
  nonfictionButton.onmouseout = function() {
    this.style.backgroundColor = 'rgba(82, 112, 94, 0.9)'; /* Medium forest green */
    this.style.boxShadow = 'none';
  };
  nonfictionButton.onclick = function() {
    console.log("Non-fiction button clicked");
    isLandingScreen = false;
    fictionMode = false;
    document.body.removeChild(overlay);
    table = nonfictionTable;
    initObjects();
    initControls();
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
  camera.position.z = 4000;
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

function initControls() {
  controls = new THREE.TrackballControls(camera, renderer.domElement);
  
  // Enhanced control settings
  controls.rotateSpeed = 0.5;
  controls.zoomSpeed = 1.2;
  controls.panSpeed = 0.8;
  
  controls.noZoom = false;
  controls.noPan = false;
  controls.noRotate = false;
  
  controls.staticMoving = true;
  controls.dynamicDampingFactor = 0.3;
  
  controls.minDistance = 500;
  controls.maxDistance = 6000;
  
  // Initially disable rotation for table view
  if (currentView === 'table' || currentView === 'grid') {
    controls.noRotate = true;
  }
  
  controls.addEventListener('change', render);
  
  // Add custom pan handling for left-click drag
  setupEnhancedPanning();
}

function setupEnhancedPanning() {
  const domElement = renderer.domElement;
  
  // Mouse events
  domElement.addEventListener('mousedown', onMouseDown, false);
  domElement.addEventListener('mousemove', onMouseMove, false);
  domElement.addEventListener('mouseup', onMouseUp, false);
  domElement.addEventListener('mouseleave', onMouseUp, false);
  
  // Touch events for mobile support
  domElement.addEventListener('touchstart', onTouchStart, false);
  domElement.addEventListener('touchmove', onTouchMove, false);
  domElement.addEventListener('touchend', onTouchEnd, false);
}

function onMouseDown(event) {
  if (event.button === 0) { // Left click only
    isPanning = true;
    startX = event.clientX;
    startY = event.clientY;
    
    // Store current pan offset
    panOffset.x = controls.target.x;
    panOffset.y = controls.target.y;
    
    // Prevent default to avoid text selection
    event.preventDefault();
  }
}

function onMouseMove(event) {
  if (!isPanning) return;
  
  const deltaX = event.clientX - startX;
  const deltaY = event.clientY - startY;
  
  // Calculate pan speed based on camera distance
  const distance = camera.position.z;
  const panSpeed = distance * 0.001;
  
  // Update camera and controls target
  const newX = panOffset.x - deltaX * panSpeed;
  const newY = panOffset.y + deltaY * panSpeed;
  
  camera.position.x = newX;
  camera.position.y = newY;
  
  controls.target.x = newX;
  controls.target.y = newY;
  
  controls.update();
}

function onMouseUp(event) {
  isPanning = false;
}

// Touch event handlers for mobile support
function onTouchStart(event) {
  if (event.touches.length === 1) {
    isPanning = true;
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
    panOffset.x = controls.target.x;
    panOffset.y = controls.target.y;
    event.preventDefault();
  }
}

function onTouchMove(event) {
  if (!isPanning || event.touches.length !== 1) return;
  
  const deltaX = event.touches[0].clientX - startX;
  const deltaY = event.touches[0].clientY - startY;
  
  const distance = camera.position.z;
  const panSpeed = distance * 0.001;
  
  const newX = panOffset.x - deltaX * panSpeed;
  const newY = panOffset.y + deltaY * panSpeed;
  
  camera.position.x = newX;
  camera.position.y = newY;
  
  controls.target.x = newX;
  controls.target.y = newY;
  
  controls.update();
}

function onTouchEnd(event) {
  isPanning = false;
}

function addClickListeners() {
  document.getElementById('table').addEventListener('click', function() {
    currentView = 'table';
    transform(targets.table, 2000);
    controls.noRotate = true;
  });
  
  document.getElementById('sphere').addEventListener('click', function() {
    currentView = 'sphere';
    transform(targets.sphere, 2000);
    controls.noRotate = false;
  });
  
  document.getElementById('helix').addEventListener('click', function() {
    currentView = 'helix';
    transform(targets.helix, 2000);
    controls.noRotate = false;
  });
  
  document.getElementById('grid').addEventListener('click', function() {
    currentView = 'grid';
    transform(targets.grid, 2000);
    controls.noRotate = true;
  });
  
  document.getElementById('back').addEventListener('click', function() {
    // Reset view
    currentView = 'table';
    controls.noRotate = true;
  });
  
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
  
  // Nature-Inspired theme colors - earth tones with variation
  const earthTones = [
    'rgba(82, 112, 94, 0.9)',    /* Medium forest green */
    'rgba(101, 67, 33, 0.9)',    /* Rich brown */
    'rgba(135, 169, 107, 0.9)',  /* Moss green */
    'rgba(139, 115, 85, 0.9)',   /* Bark brown */
    'rgba(46, 64, 69, 0.9)'      /* Deep forest green */
  ];
  
  element.style.backgroundColor = earthTones[Math.floor(Math.random() * earthTones.length)];
  element.id = "uniqueID" + i;
  
  // Create book title tooltip
  let tooltip = document.createElement('div');
  tooltip.className = 'tooltip';
  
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
  
  // Add hover effect programmatically with Nature-Inspired theme
  element.addEventListener('mouseover', function() {
    this.style.boxShadow = '0px 0px 20px rgba(231, 165, 34, 0.75)'; // Warm leaf glow
    this.style.border = '1px solid rgba(231, 165, 34, 0.75)'; // Golden leaf border
    this.style.cursor = 'pointer';
    
    const isDetailView = table.length <= 18;
    if (isDetailView) {
      tooltip.style.opacity = '1';
    }
  });
  
  element.addEventListener('mouseout', function() {
    this.style.boxShadow = '0px 0px 12px rgba(135, 169, 107, 0.4)'; // Back to moss glow
    this.style.border = '1px solid rgba(135, 169, 107, 0.25)'; // Back to moss border
    tooltip.style.opacity = '0';
  });

  let image = document.createElement('div');
  image.className = 'gallery';
  image.innerHTML = '<img src=' + table[i + 5] + ' width="110" height="160" >';
  element.appendChild(image);

  let details = document.createElement('div');
  details.className = 'details';
  details.innerHTML = table[i + 1] + '<br>' + table[i + 2];
  element.appendChild(details);

  element.addEventListener("pointerdown", function(event) {
    // Only trigger on direct click, not during panning
    if (!isPanning) {
      console.log("CLICKED.");
      elementClickHandler(i);
    }
  });
  
  return element;
}

function clearScene() {
  for (let i = scene.children.length - 1; i >= 0; i--) {
    scene.remove(scene.children[i]);
  }
  targets = {simple: [], table: [], sphere: [], helix: [], grid: [], back:[]};
}

function updateTable(newTableData) {
  clearScene();
  table = newTableData;
  simpleObjectsLayout();
  generateGeometricLayouts();
  transform(targets.table, 2000);

  let backButton = document.getElementById("back");
  let mainMenuButton = document.getElementById("mainmenu");
  
  if (backButton) {
    backButton.addEventListener("click", function() {
      let tableOriginal = fictionMode ? fictionTable : nonfictionTable;
      updateTable(tableOriginal);
      currentView = 'table';
      controls.noRotate = true;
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
    updateTable(tablea);
  }
  
  else if (table[i] === "B" && table[i + 1] === "Biography") {
    const tableb = [
      "B", "Biography", " ", 1, 1, "bookcovers/nonfiction/B_Biography_Einstein.jpg"
    ];
    updateTable(tableb);
  }
  
  else if (table[i] === "C" && table[i + 1] === "Cooking") {
    const tablec = [
      "C", "Cooking", " ", 1, 1, "bookcovers/nonfiction/C_Cooking_JuliaChild.jpg"
    ];
    updateTable(tablec);
  }
  
  else if (table[i] === "D" && table[i + 1] === "DIY") {
    const tabled = [
      "D", "DIY", " ", 1, 1, "bookcovers/nonfiction/D_DIY_HomeRepair.jpg"
    ];
    updateTable(tabled);
  }
  
  else if (table[i] === "E" && table[i + 1] === "Economics") {
    const tablee = [
      "E", "Economics", " ", 1, 1, "bookcovers/nonfiction/E_Economics_Freakonomics.jpg"
    ];
    updateTable(tablee);
  }
  
  else if (table[i] === "H" && table[i + 1] === "History") {
    const tableh = [
      "H", "History", " ", 1, 1, "bookcovers/nonfiction/H_History_WWII.jpg"
    ];
    updateTable(tableh);
  }
  
  else if (table[i] === "P" && table[i + 1] === "Philosophy") {
    const tablep = [
      "P", "Philosophy", " ", 1, 1, "bookcovers/nonfiction/P_Philosophy_Plato.jpg"
    ];
    updateTable(tablep);
  }
  
  else if (table[i] === "S" && table[i + 1] === "Science") {
    const tables = [
      "S", "Science", " ", 1, 1, "bookcovers/nonfiction/S_Science_Cosmos.jpg"
    ];
    updateTable(tables);
  }
  
  else if (table[i] === "T" && table[i + 1] === "Travel") {
    const tablet = [
      "T", "Travel", " ", 1, 1, "bookcovers/nonfiction/T_Travel_Europe.jpg"
    ];
    updateTable(tablet);
  }
}

function tableLayout(table, index) {
  let object = new THREE.Object3D();
  object.position.x = (table[index + 3] * 200) - 1800;
  object.position.y = -(table[index + 4] * 240) + 1000;
  targets.table.push(object);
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

  object.position.setFromSphericalCoords(1000, phi, theta);

  sphereVector.copy(object.position).multiplyScalar(2);

  object.lookAt(sphereVector);

  targets.sphere.push(object);
}

function addHelixObject(helixVector, index) {
  const theta = index * 0.175 + Math.PI;
  const y = -(index * 12) + 500;
  let object = new THREE.Object3D();

  object.position.setFromCylindricalCoords(900, theta, y);

  helixVector.x = object.position.x * 2;
  helixVector.y = object.position.y;
  helixVector.z = object.position.z * 2;

  object.lookAt(helixVector);

  targets.helix.push(object);
}

function addGridObject(index) {
  let object = new THREE.Object3D();
  object.position.x = ((index % 5) * 400) - 800;
  object.position.y = (-(Math.floor(index / 5) % 5) * 400) + 800;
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
  render();
}