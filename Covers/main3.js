
const table = [


    "A", "The Divine Comedy", "- Dante Alighieri", 1, 1, "A_TheDivineComedy.jpg",
    "A", "A Handmaid's Tale", "- Margaret Atwood", 2, 1, "A_AHandmaidsTale.jpg",
    "A", "The White Tiger", "- Aravind Adiga", 3, 1, "A_TheWhiteTiger.jpg",
    "A", "Brass", "- Xhenet Aliu", 4, 1, "A_Brass.jpg",  
    "B", "2666", "- Roberto Bolano", 5, 1, "B_2666.jpg",
    "B", "The Savage Dedectives", "- Roberto Bolano", 6, 1, "B_TheSavageDedectives.jpg",
    "B", "The Darling", "- Russell Banks", 7, 1, "B_TheDarling.jpg",
    "B", "Rule of the Bone", "- Russell Banks", 8, 1, "B_RuleoftheBone.jpg",
    "B", "Cloudsplitter", "- Russell Banks", 9, 1, "B_Cloudsplitter.jpg", 
    "B", "Boron", "10.811", 13, 2, "Buddenbrooks_1.jpg",
    "C", "Carbon", "12.0107", 14, 2, "Buddenbrooks_1.jpg",
    "N", "Nitrogen", "14.0067", 15, 2, "Buddenbrooks_1.jpg",
    "O", "Oxygen", "15.9994", 16, 2, "Buddenbrooks_1.jpg",
    "F", "Fluorine", "18.9984032", 17, 2, "Buddenbrooks_1.jpg",
    
    "Ne", "Neon", "20.1797", 18, 2, "Buddenbrooks_1.jpg",
    "Na", "Sodium", "22.98976...", 1, 3, "Buddenbrooks_1.jpg",
    "Mg", "Magnesium", "24.305", 2, 3, "Buddenbrooks_1.jpg",
    "Al", "Aluminium", "26.9815386", 13, 3, "Buddenbrooks_1.jpg",
    "Si", "Silicon", "28.0855", 14, 3, "Buddenbrooks_1.jpg",
    "P", "Phosphorus", "30.973762", 15, 3, "Buddenbrooks_1.jpg",
    "S", "Sulfur", "32.065", 16, 3, "Buddenbrooks_1.jpg",
    "Cl", "Chlorine", "35.453", 17, 3, "Buddenbrooks_1.jpg",
    "Ar", "Argon", "39.948", 18, 3, "Buddenbrooks_1.jpg",
    "K", "Potassium", "39.948", 1, 4, "Buddenbrooks_1.jpg",
    "Ca", "Calcium", "40.078", 2, 4, "Buddenbrooks_1.jpg",
    "Sc", "Scandium", "44.955912", 3, 4, "Buddenbrooks_1.jpg",
    "Ti", "Titanium", "47.867", 4, 4, "Buddenbrooks_1.jpg",
    "V", "Vanadium", "50.9415", 5, 4, "Buddenbrooks_1.jpg",
    "Cr", "Chromium", "51.9961", 6, 4,"Buddenbrooks_1.jpg", 
    "Mn", "Manganese", "54.938045", 7, 4, "Buddenbrooks_1.jpg",
    "Fe", "Iron", "55.845", 8, 4, "Buddenbrooks_1.jpg",
    "Co", "Cobalt", "58.933195", 9, 4, "Buddenbrooks_1.jpg",
    "Ni", "Nickel", "58.6934", 10, 4, "Buddenbrooks_1.jpg",
    "Cu", "Copper", "63.546", 11, 4, "Buddenbrooks_1.jpg",
    "Zn", "Zinc", "65.38", 12, 4, "Buddenbrooks_1.jpg",
    "Ga", "Gallium", "69.723", 13, 4, "Buddenbrooks_1.jpg",
    "Ge", "Germanium", "72.63", 14, 4, "Buddenbrooks_1.jpg",
    "As", "Arsenic", "74.9216", 15, 4, "Buddenbrooks_1.jpg",
    "Se", "Selenium", "78.96", 16, 4, "Buddenbrooks_1.jpg",
    "Br", "Bromine", "79.904", 17, 4, "Buddenbrooks_1.jpg",
    "Kr", "Krypton", "83.798", 18, 4, "Buddenbrooks_1.jpg",
    "Rb", "Rubidium", "85.4678", 1, 5, "Buddenbrooks_1.jpg",
    "Sr", "Strontium", "87.62", 2, 5, "Buddenbrooks_1.jpg",
    "Y", "Yttrium", "88.90585", 3, 5, "Buddenbrooks_1.jpg",
    "Zr", "Zirconium", "91.224", 4, 5, "Buddenbrooks_1.jpg",
    "Nb", "Niobium", "92.90628", 5, 5, "Buddenbrooks_1.jpg",
    "Mo", "Molybdenum", "95.96", 6, 5, "Buddenbrooks_1.jpg",
    "Tc", "Technetium", "(98)", 7, 5, "Buddenbrooks_1.jpg",
    "Ru", "Ruthenium", "101.07", 8, 5, "Buddenbrooks_1.jpg",
    "Rh", "Rhodium", "102.9055", 9, 5, "Buddenbrooks_1.jpg",
    "Pd", "Palladium", "106.42", 10, 5, "Buddenbrooks_1.jpg",
    "Ag", "Silver", "107.8682", 11, 5, "Buddenbrooks_1.jpg",
    "Cd", "Cadmium", "112.411", 12, 5, "Buddenbrooks_1.jpg",
    "In", "Indium", "114.818", 13, 5, "Buddenbrooks_1.jpg",
    "Sn", "Tin", "118.71", 14, 5, "Buddenbrooks_1.jpg",
    "Sb", "Antimony", "121.76", 15, 5, "Buddenbrooks_1.jpg",
    "Te", "Tellurium", "127.6", 16, 5, "Buddenbrooks_1.jpg",
    "I", "Iodine", "126.90447", 17, 5, "Buddenbrooks_1.jpg",
    "Xe", "Xenon", "131.293", 18, 5, "Buddenbrooks_1.jpg",
    "Cs", "Caesium", "132.9054", 1, 6, "Buddenbrooks_1.jpg",
    "Ba", "Barium", "132.9054", 2, 6, "Buddenbrooks_1.jpg",
    "La", "Lanthanum", "138.90547", 4, 9, "Buddenbrooks_1.jpg",
    "Ce", "Cerium", "140.116", 5, 9, "Buddenbrooks_1.jpg",
    "Pr", "Praseodymium", "140.90765", 6, 9, "Buddenbrooks_1.jpg",
    "Nd", "Neodymium", "144.242", 7, 9, "Buddenbrooks_1.jpg",
    "Pm", "Promethium", "(145)", 8, 9, "Buddenbrooks_1.jpg",
    "Sm", "Samarium", "150.36", 9, 9, "Buddenbrooks_1.jpg",
    "Eu", "Europium", "151.964", 10, 9, "Buddenbrooks_1.jpg",
    "Gd", "Gadolinium", "157.25", 11, 9, "Buddenbrooks_1.jpg",
    "Tb", "Terbium", "158.92535", 12, 9, "Buddenbrooks_1.jpg",
    "Dy", "Dysprosium", "162.5", 13, 9, "Buddenbrooks_1.jpg",
    "Ho", "Holmium", "164.93032", 14, 9, "Buddenbrooks_1.jpg",
    "Er", "Erbium", "167.259", 15, 9, "Buddenbrooks_1.jpg",
    "Tm", "Thulium", "168.93421", 16, 9, "Buddenbrooks_1.jpg",
    "Yb", "Ytterbium", "173.054", 17, 9, "Buddenbrooks_1.jpg",
    "Lu", "Lutetium", "174.9668", 18, 9, "Buddenbrooks_1.jpg",
    "Hf", "Hafnium", "178.49", 4, 6, "Buddenbrooks_1.jpg",
    "Ta", "Tantalum", "180.94788", 5, 6, "Buddenbrooks_1.jpg",
    "W", "Tungsten", "183.84", 6, 6, "Buddenbrooks_1.jpg",
    "Re", "Rhenium", "186.207", 7, 6, "Buddenbrooks_1.jpg",
    "Os", "Osmium", "190.23", 8, 6, "Buddenbrooks_1.jpg",
    "Ir", "Iridium", "192.217", 9, 6, "Buddenbrooks_1.jpg",
    "Pt", "Platinum", "195.084", 10, 6, "Buddenbrooks_1.jpg",
    "Au", "Gold", "196.966569", 11, 6, "Buddenbrooks_1.jpg",
    "Hg", "Mercury", "200.59", 12, 6, "Buddenbrooks_1.jpg",
    "Tl", "Thallium", "204.3833", 13, 6, "Buddenbrooks_1.jpg",
    "Pb", "Lead", "207.2", 14, 6, "Buddenbrooks_1.jpg",
    "Bi", "Bismuth", "208.9804", 15, 6, "Buddenbrooks_1.jpg",
    "Po", "Polonium", "(209)", 16, 6, "Buddenbrooks_1.jpg",
    "At", "Astatine", "(210)", 17, 6, "Buddenbrooks_1.jpg",
    "Rn", "Radon", "(222)", 18, 6, "Buddenbrooks_1.jpg",
    "Fr", "Francium", "(223)", 1, 7, "Buddenbrooks_1.jpg",
    "Ra", "Radium", "(226)", 2, 7, "Buddenbrooks_1.jpg",
    "Ac", "Actinium", "(227)", 4, 10, "Buddenbrooks_1.jpg",
    "Th", "Thorium", "232.03806", 5, 10, "Buddenbrooks_1.jpg",
    "Pa", "Protactinium", "231.0588", 6, 10, "Buddenbrooks_1.jpg",
    "U", "Uranium", "238.02891", 7, 10, "Buddenbrooks_1.jpg",
    "Np", "Neptunium", "(237)", 8, 10, "Buddenbrooks_1.jpg",
    "Pu", "Plutonium", "(244)", 9, 10, "Buddenbrooks_1.jpg",
    "Am", "Americium", "(243)", 10, 10, "Buddenbrooks_1.jpg",
    "Cm", "Curium", "(247)", 11, 10, "Buddenbrooks_1.jpg",
    "Bk", "Berkelium", "(247)", 12, 10, "Buddenbrooks_1.jpg",
    "Cf", "Californium", "(251)", 13, 10, "Buddenbrooks_1.jpg",
    "Es", "Einstenium", "(252)", 14, 10, "Buddenbrooks_1.jpg",
    "Fm", "Fermium", "(257)", 15, 10, "Buddenbrooks_1.jpg",
    "Md", "Mendelevium", "(258)", 16, 10, "Buddenbrooks_1.jpg",
    "No", "Nobelium", "(259)", 17, 10, "Buddenbrooks_1.jpg",
    "Lr", "Lawrencium", "(262)", 18, 10, "Buddenbrooks_1.jpg",
    "Rf", "Rutherfordium", "(267)", 4, 7, "Buddenbrooks_1.jpg",
    "Db", "Dubnium", "(268)", 5, 7, "Buddenbrooks_1.jpg",
    "Sg", "Seaborgium", "(271)", 6, 7, "Buddenbrooks_1.jpg",
    "Bh", "Bohrium", "(272)", 7, 7, "Buddenbrooks_1.jpg",
    "Hs", "Hassium", "(270)", 8, 7, "Buddenbrooks_1.jpg",
    "Mt", "Meitnerium", "(276)", 9, 7, "Buddenbrooks_1.jpg",
    "Ds", "Darmstadium", "(281)", 10, 7, "Buddenbrooks_1.jpg",
    "Rg", "Roentgenium", "(280)", 11, 7, "Buddenbrooks_1.jpg",
    "Cn", "Copernicium", "(285)", 12, 7, "Buddenbrooks_1.jpg",
    "Nh", "Nihonium", "(286)", 13, 7, "Buddenbrooks_1.jpg",
    "Fl", "Flerovium", "(289)", 14, 7, "Buddenbrooks_1.jpg",
    "Mc", "Moscovium", "(290)", 15, 7, "Buddenbrooks_1.jpg",
    "Lv", "Livermorium", "(293)", 16, 7, "Buddenbrooks_1.jpg",
    "Ts", "Tennessine", "(294)", 17, 7, "Buddenbrooks_1.jpg",
    "Og", "Oganesson", "(294)", 18, 7, "Buddenbrooks_1.jpg"
];


const subtable = [
    "A", "The Divine Comedy", "- Dante Alighieri", 1, 1, "A_TheDivineComedy.jpg",
    "A", "A Handmaid's Tale", "- Margaret Atwood", 2, 1, "A_AHandmaidsTale.jpg",
    "A", "The White Tiger", "- Aravind Adiga", 3, 1, "A_TheWhiteTiger.jpg",
    "A", "Brass", "- Xhenet Aliu", 4, 1, "A_Brass.jpg",  
    "B", "2666", "- Roberto Bolano", 5, 1, "B_2666.jpg",
    "B", "The Savage Dedectives", "- Roberto Bolano", 6, 1, "B_TheSavageDedectives.jpg",
    "B", "The Darling", "- Russell Banks", 7, 1, "B_TheDarling.jpg",
    "B", "Rule of the Bone", "- Russell Banks", 8, 1, "B_RuleoftheBone.jpg",
    "B", "Cloudsplitter", "- Russell Banks", 9, 1, "B_Cloudsplitter.jpg"
];


let camera, scene, renderer, controls, composer;

var hblur, vblur;
//let subtargets = {simple: [], subtable: [], sphere: [], helix: [], grid: []};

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
generateGeometricLayouts();

}

function addClickListeners() {

 console.log("im here:");
 console.log(targets.table);
 console.log("subtable:");
 console.log(subtargets.subtable);

addClickListener(targets.table, 'table');
addClickListener(targets.sphere, 'sphere');
addClickListener(targets.helix, 'helix');
addClickListener(targets.grid, 'grid');

}

function simpleObjectsLayout() {

    console.log("targets:");
    console.log(targets);

    console.log("subtargets:");
    console.log(subtargets);


for (let i = 0; i < table.length; i += 6) {
    console.log(i);

    let object = new THREE.CSS3DObject(htmlElement(table, i));
    object.position.x = Math.random() * 4000 - 2000;
    object.position.y = Math.random() * 4000 - 2000;
    object.position.z = Math.random() * 4000 - 2000;

   // console.log(object);
    scene.add(object);
    targets.simple.push(object);  // i think fine initiating objects 
    tableLayout(table, i);

}



}


//function simpleObjectsLayout2() {
//    for (let i = 0; i < subtable.length; i += 6) {
//   
//       let subobject = new THREE.CSS3DObject(htmlElement(subtable, i));
//        subobject.position.x = Math.random() * 4000 - 2000;
//        subobject.position.y = Math.random() * 4000 - 2000;
//        subobject.position.z = Math.random() * 4000 - 2000;
       
       // scene.add(subobject);
 //       subtargets.simple.push(subobject);  // i think fine initiating objects 
 //       tableLayout(subtable, i);
    
 //   } 
 //   }





function htmlElement(table, i) {
let element = document.createElement('div');
element.className = 'element';
element.style.backgroundColor = 'rgba(0,127,127,' + (Math.random() * 0.5 + 0.25) + ')';

//let number = document.createElement('div');
//number.className = 'number';
//number.textContent = (i / 6) + 1;
//element.appendChild(number);

let image = document.createElement( 'div' );
      image.className = 'gallery';
      image.innerHTML = '<img src=' + table[ i + 5 ] + ' width="80" height="130" >';
      element.appendChild( image );

//let symbol = document.createElement('div');
//symbol.className = 'symbol';
//symbol.textContent = table[i];
//element.appendChild(symbol);

let details = document.createElement('div');
details.className = 'details';
details.innerHTML = table[i + 1] + '<br>' + table[i + 2];
element.appendChild(details);

element.addEventListener('click', ()=>elementClickHandler(i), false);

return element;
}




function elementClickHandler(i){
    
  //  console.log("here:");
   // console.log(targets.table);


transform(targets.table,1000);

new TWEEN.Tween(targets.simple[i / 6].position)
    .to({
        x: 0,
        y: 0,
        z: 2500
    }, Math.random() * 2000 + 2000)
    .easing(TWEEN.Easing.Exponential.InOut)
    .start();

new TWEEN.Tween(this)
    .to({}, 2000 * 2)
    .onUpdate(render)
    .start();
}

function tableLayout(table, index) {

let object = new THREE.Object3D();

object.position.x = (table[index + 3] * 140) - 1330;
object.position.y = -(table[index + 4] * 180) + 990;
targets.table.push(object);


}

function addClickListener(target, elementId) {

    console.log("now i am here:");
    console.log(target);

const button = document.getElementById(elementId);

button.addEventListener('click', function () {
   
    console.log("dipset:");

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

console.log("dip dip:");
console.log(target);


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
composer.render();
}