const table = [
        "A", "The Divine Comedy", "- Dante Alighieri", "A_TheDivineComedy.jpg",
        "A", "A Handmaid's Tale", "- Margaret Atwood", "A_AHandmaidsTale.jpg",
        "A", "The White Tiger", "- Aravind Adiga", "A_TheWhiteTiger.jpg",
        "A", "Brass", "- Xhenet Aliu", "A_Brass.jpg",         
      
        "B", "2666", "- Roberto Bolano", "B_2666.jpg",
        "B", "The Savage Dedectives", "- Roberto Bolano", "B_TheSavageDedectives.jpg",
        "B", "The Darling", "- Russell Banks", "B_TheDarling.jpg",
        "B", "Rule of the Bone", "- Russell Banks", "B_RuleoftheBone.jpg",
        "B", "Cloudsplitter", "- Russell Banks", "B_Cloudsplitter.jpg", 
        "B", "Factotum", "- Charles Bukowski", "B_Factotum.jpg",
        "B", "Ham on Rye", "- Charles Bukowski", "B_HamOnRye.jpg",
        "B", "Hollywood", "- Charles Bukowski", "B_Hollywood.jpg",
        "B", "Post Office", "- Charles Bukowski", "B_PostOffice.jpg",
        "B", "Notes of a Dirty Old Man", "- Charles Bukowski", "B_NotesOfADirtyOldMan.jpg",
        "B", "Tales of Ordinary Madness", "- Charles Bukowski", "B_TalesOfOrdinaryMadness.jpg",
        "B", "Women", "- Charles Bukowski", "B_Women.jpg",
        "B", "Junky", "- Charles Bukowski", "B_Junky.jpg",
        "B", "Naked Lunch", "- Charles Bukowski", "B_NakedLunch.jpg",
        "B", "Illusions", "- Charles Bukowski", "B_Illusions.jpg",       
        "B", "Fahrenheit 451", "- Ray Bradbury", "B_Fahrenheit451.jpg",
        "B", "The Master and Margarita", "- Mikhail Bulgakov", "B_TheMasterandtheMargarita.jpg",
        
       
        "C", "Journey to the End of the Night", "- Louis-Ferdinand Céline", "C_Death.jpg",
        "C", "Death on the Installment Plan", "- Louis-Ferdinand Céline", "C_Journey.jpg",       
        "C", "Exhalation", "- Ted Chiang", "C_Exhalation.jpg",
        "C", "Ready Player One", "- Ernest Cline", "C_ReadyPlayerOne.jpg",       
        "C", "Jonathan Strange and Mr. Norrell", "- Susanna Clarke", "C_JonathanStrange.jpg",
        "C", "Piranesi", "- Susanna Clarke", "C_Piranesi.jpg",       
        "C", "Alice in Wonderland", "- Lewis Carroll", "C_Alice.jpg",
        "C", "The Amazing Adventures of Kavalier & Clay", "- Michael Chabon", "C_AmazingAdventures.jpg"
   

 


 
        
    ];
   

    


   
let camera, scene, renderer, controls, composer;
var hblur, vblur;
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

    addClickListener(targets.table, 'table');
    addClickListener(targets.sphere, 'sphere');
    addClickListener(targets.helix, 'helix');
    addClickListener(targets.grid, 'grid');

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
    element.style.backgroundColor = 'rgba(0,127,127,' + (Math.random() * 0.5 + 0.25) + ')';

    let image = document.createElement('div');
    image.className = 'gallery';
    let img = document.createElement('img');
    img.src = table[i + 3];
    img.width = 80;
    img.height = 130;
    image.appendChild(img);
    element.appendChild(image);

    let details = document.createElement('div');
    details.className = 'details';
    let title = document.createElement('span');
    title.className = 'title';
    title.textContent = table[i + 1];
    details.appendChild(title);
    details.innerHTML += '<br>';
    let author = document.createElement('span');
    author.className = 'author';
    author.textContent = table[i + 2];
    details.appendChild(author);
    element.appendChild(details);

    element.addEventListener('click', () => elementClickHandler(table[i]), false);

    return element;
}






function elementClickHandler(letter) {
    const filteredBooks = table.filter((_, index) => table[index] === letter);
    // Use the filteredBooks array to update the page or navigate to a new page
    console.log(filteredBooks); // Example: Log the filtered books to the console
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
    composer.render();
}