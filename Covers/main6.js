const table = [
  {
    element: "A",
    name: "The Divine Comedy",
    author: "- Dante Alighieri",
    group: 1,
    period: 1,
    image: "A_TheDivineComedy.jpg",
    subTiles: [
     {
			  name: "Brass",
			  image: "A_Brass.jpg"
			},
			{
			  name: "Fahrenheit 451",
			  image: "B_Fahrenheit451.jpg"
			}

      // Add more sub-tiles as needed
    ]
  },
  {
    element: "B",
    name: "2666",
    author: "- Roberto Bolano",
    group: 1,
    period: 1,
    image: "B_2666.jpg",
    subTiles: [
      {
        name: "Cloudsplitter",
        image: "B_CloudSplitter.jpg"
      },
      {
        name: "Fahrenheit 451",
        image: "B_Fahrenheit451"
      }
      // Add more sub-tiles as needed
    ]
  }
  // Add more elements with their respective sub-tiles
];

let camera, scene, renderer, controls, composer;
//var hblur, vblur;
let targets = {simple: [], table: [], sphere: [], helix: [], grid: []};

init();
animate();

function init() {

    initCamera();

    initScene();

    initObjects();

    addClickListeners();

    initRenderer();

    initTrackbarControls();

    transform(targets.table, 2000);

    window.addEventListener('resize', onWindowResize, false);

}

function initCamera() {

    camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 1, 10000);
    camera.position.z = 3000;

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
   // generateGeometricLayouts();

}

function addClickListeners() {

    addClickListener(targets.table, 'table');	
	//addClickListener(targets.simple, 'simple');
	addClickListener(targets.sphere, 'sphere');
	addClickListener(targets.helix, 'helix');
	addClickListener(targets.grid, 'grid');



}

function simpleObjectsLayout() {
  for (let i = 0; i < table.length; i++) {
    const element = table[i];
    const object = new THREE.CSS3DObject(htmlElement(element, i));
    
    if (element.subTiles) {
      // Calculate the position of sub-tiles
      const subTileCount = element.subTiles.length;
      const radius = 500;
      const angle = (Math.PI * 2) / subTileCount;
      
      for (let j = 0; j < subTileCount; j++) {
        const subObject = new THREE.CSS3DObject(htmlElement(element.subTiles[j], i, j));
        const theta = angle * j;
        const x = Math.cos(theta) * radius;
        const z = Math.sin(theta) * radius;
        
        subObject.position.set(x, 0, z);
        object.add(subObject);
      }
    }
    
    // Set position for the main tile
    object.position.x = Math.random() * 4000 - 2000;
    object.position.y = Math.random() * 4000 - 2000;
    object.position.z = Math.random() * 4000 - 2000;

    scene.add(object);
    targets.simple.push(object);
    tableLayout(table, i);
  }
}

function htmlElement(table, i, j) {
  let element = document.createElement('div');
  element.className = 'element';
  element.style.backgroundColor = 'rgba(0,127,127,' + (Math.random() * 0.5 + 0.25) + ')';
  
  let image = document.createElement('div');
  image.className = 'gallery';
  
  if (j !== undefined) {
    image.innerHTML = '<img src="' + table.image + '" width="80" height="130" >';
  } else {
    image.innerHTML = '<img src="' + table[i].image + '" width="80" height="130" >';
  }
  
  element.appendChild(image);
  
  let details = document.createElement('div');
  details.className = 'details';
  
  if (j !== undefined) {
    details.innerHTML = table.name + '<br>' + table.author;
  } else {
    details.innerHTML = table[i].name + '<br>' + table[i].author;
  }
  
  element.appendChild(details);
  
  element.addEventListener('click', () => elementClickHandler(i), false);
  
  return element;
}





function elementClickHandler(i) {
  const clickedElement = table[i];
  
  if (clickedElement.subTiles) {
    // Clear the scene from previous sub-tiles
    clearSubTiles();
    
    // Generate sub-tiles dynamically
    const subTiles = clickedElement.subTiles;
    
    for (let j = 0; j < subTiles.length; j++) {
      const subElement = subTiles[j];
      const subObject = new THREE.CSS3DObject(htmlElement(subElement, i, j));
      
      // Set position for the sub-tile
      const theta = (Math.PI * 2 * j) / subTiles.length;
      const radius = 600;
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;
      subObject.position.set(x, 0, z);
      
      scene.add(subObject);
      targets.simple.push(subObject);
    }
    
    // Update the layout of sub-tiles
    transform(targets.simple, 2000);
  }
}

function clearSubTiles() {
  const subTiles = targets.simple.slice(table.length);
  
  for (let i = 0; i < subTiles.length; i++) {
    const subTile = subTiles[i];
    scene.remove(subTile);
    targets.simple.splice(targets.simple.indexOf(subTile), 1);
  }
}


function tableLayout(table, index) {

    let object = new THREE.Object3D();

    object.position.x = (table[index + 3] * 140) - 1330;
    object.position.y = -(table[index + 4] * 180) + 990;
    targets.table.push(object);

}

function addClickListener(target, elementId) {

    const button = document.getElementById(elementId);

    button.addEventListener('click', function () {
        transform(target, 2000);
    }, false);

}

function initTrackbarControls() {
    controls = new THREE.TrackballControls(camera, renderer.domElement);
    controls.rotateSpeed = 0.5;
    controls.minDistance = 500;
    controls.maxDistance = 6000;
    controls.addEventListener('change', render);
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

    object.position.setFromSphericalCoords(800, phi, theta);

    sphereVector.copy(object.position).multiplyScalar(2);

    object.lookAt(sphereVector);

    targets.sphere.push(object);
}

function addHelixObject(helixVector, index) {

    const theta = index * 0.175 + Math.PI;
    const y = -(index * 8) + 450;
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
    object.position.x = ((index % 6) * 400) - 800;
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
   // composer.render();
}