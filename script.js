
let sistemaAR = null;

function mostrarSeccion(titulo, descripcion) {
    document.getElementById("presentation-section").classList.add("hidden");
    document.getElementById("experience-section").classList.remove("hidden");

    document.getElementById("experience-title").textContent = titulo;
    document.getElementById("experience-description").textContent = descripcion;
}

function actualizarEstado(mensaje) {
    document.getElementById("experience-status").textContent = mensaje;
}

function limpiarEscena() {
    if (sistemaAR) {
        try {
            sistemaAR.stop();
        } catch (error) {
            console.log(error);
        }
        sistemaAR = null;
    }

    document.getElementById("scene-container").innerHTML = "";
}

// REALIDAD AUMENTADA MEJORADA


async function mostrarAR() {
    mostrarSeccion(
        "Mi presentación en realidad aumentada",
        "Descubre mi perfil tecnológico en una experiencia interactiva."
    );

    const contenedor = document.getElementById("scene-container");
    limpiarEscena();

    actualizarEstado("Iniciando cámara...");

    contenedor.innerHTML = `
        <a-scene
            id="escena-ar"
            embedded
            mindar-image="imageTargetSrc: ./targets/tarjeta.mind; autoStart: false;"
            color-space="sRGB"
            renderer="colorManagement: true; physicallyCorrectLights: true"
            vr-mode-ui="enabled: false">

            <a-camera position="0 0 0"
                look-controls="enabled: false">
            </a-camera>

            <a-entity mindar-image-target="targetIndex: 0">

                <!-- PANEL CENTRAL -->
                <a-plane
                    position="0 0 0.02"
                    width="1.35"
                    height="0.85"
                    material="shader: flat; color: #071a35; opacity: 0.97">
                </a-plane>

                <!-- MARCO -->
                <a-box position="0 0.43 0.05"
                    width="1.35" height="0.018" depth="0.015"
                    color="#e6c77b"></a-box>

                <a-box position="0 -0.43 0.05"
                    width="1.35" height="0.018" depth="0.015"
                    color="#e6c77b"></a-box>

                <a-box position="-0.67 0 0.05"
                    width="0.018" height="0.85" depth="0.015"
                    color="#e6c77b"></a-box>

                <a-box position="0.67 0 0.05"
                    width="0.018" height="0.85" depth="0.015"
                    color="#e6c77b"></a-box>

                <!-- ENCABEZADO -->
                <a-text
                    value="AYLEEN SANMIGUEL"
                    position="0 0.29 0.08"
                    align="center"
                    color="#ffffff"
                    width="2.1">
                </a-text>

                <a-text
                    value="ESTUDIANTE DE"
                    position="0 0.15 0.08"
                    align="center"
                    color="#e6c77b"
                    width="1.5">
                </a-text>

                <a-text
                    value="TECNOLOGIA DE LA INFORMACION"
                    position="0 0.04 0.08"
                    align="center"
                    color="#ffffff"
                    width="1.65">
                </a-text>

                <!-- SEPARADOR -->
                <a-box position="0 -0.06 0.08"
                    width="0.65" height="0.008" depth="0.008"
                    color="#e6c77b"></a-box>

                <!-- PRESENTACION -->
                <a-text
                    value="MI PERFIL"
                    position="0 -0.17 0.08"
                    align="center"
                    color="#e6c77b"
                    width="1.4">
                </a-text>

                <a-text
                    value="Innovacion | Creatividad | Tecnologia"
                    position="0 -0.28 0.08"
                    align="center"
                    color="#ffffff"
                    width="1.55">
                </a-text>

                <!-- FIGURAS 3D -->
                <a-torus
                    position="-0.78 0.24 0.12"
                    radius="0.09"
                    radius-tubular="0.012"
                    color="#168cff"
                    animation="property: rotation; to: 360 360 0; loop: true; dur: 5000">
                </a-torus>

                <a-torus
                    position="0.78 0.24 0.12"
                    radius="0.09"
                    radius-tubular="0.012"
                    color="#e6c77b"
                    animation="property: rotation; to: 0 360 360; loop: true; dur: 6000">
                </a-torus>

                <a-octahedron
                    position="-0.78 -0.22 0.13"
                    radius="0.075"
                    color="#e6c77b"
                    animation="property: rotation; to: 360 360 360; loop: true; dur: 4500">
                </a-octahedron>

                <a-octahedron
                    position="0.78 -0.22 0.13"
                    radius="0.075"
                    color="#168cff"
                    animation="property: rotation; to: 360 0 360; loop: true; dur: 4500">
                </a-octahedron>

                <!-- PARTICULAS -->
                <a-sphere position="-0.48 0.53 0.12"
                    radius="0.018" color="#ffffff"></a-sphere>

                <a-sphere position="0.48 0.53 0.12"
                    radius="0.018" color="#168cff"></a-sphere>

                <a-sphere position="-0.48 -0.53 0.12"
                    radius="0.018" color="#e6c77b"></a-sphere>

                <a-sphere position="0.48 -0.53 0.12"
                    radius="0.018" color="#ffffff"></a-sphere>

                <!-- MOVIMIENTO DEL PANEL -->
                <a-entity
                    animation="property: position; from: 0 0 0; to: 0 0.025 0; dir: alternate; loop: true; dur: 2200">
                </a-entity>

            </a-entity>
        </a-scene>
    `;

    const escena = document.getElementById("escena-ar");

    escena.addEventListener("loaded", async () => {
        try {
            sistemaAR = escena.systems["mindar-image-system"];
            await sistemaAR.start();
            actualizarEstado("Camara activa. Enfoca tu tarjeta.");
        } catch (error) {
            console.error(error);
            actualizarEstado("No se pudo iniciar la camara.");
        }
    });

    escena.addEventListener("targetFound", () => {
        actualizarEstado("¡Tarjeta reconocida! Bienvenido.");
    });

    escena.addEventListener("targetLost", () => {
        actualizarEstado("Vuelve a enfocar tu tarjeta.");
    });
}

// REALIDAD VIRTUAL
// Se conserva la experiencia VR anterior.

function mostrarVR() {
    mostrarSeccion(
        "Mi espacio virtual",
        "Explora mi tarjeta de presentación en un entorno tridimensional."
    );

    limpiarEscena();

    const contenedor = document.getElementById("scene-container");

    contenedor.innerHTML = `
        <a-scene
            id="escena-vr"
            embedded
            background="color: #07152b"
            renderer="antialias: true; colorManagement: true"
            vr-mode-ui="enabled: true">

            <a-assets>
                <img id="mi-tarjeta"
                     src="./imagenes/tarjeta-ayleen.png">
            </a-assets>

            <a-entity light="type: ambient; intensity: 1.2"></a-entity>

            <a-entity
                light="type: directional; intensity: 1.5"
                position="-2 4 3">
            </a-entity>

            <a-entity
                light="type: point; intensity: 2; color: #167bff"
                position="0 3 -3">
            </a-entity>

            <a-sky color="#07152b"></a-sky>

            <a-plane
                position="0 0 -3"
                rotation="-90 0 0"
                width="12"
                height="12"
                color="#10213c">
            </a-plane>

            <a-text
                value="BIENVENIDO A MI ESPACIO VIRTUAL"
                position="0 3.2 -4"
                align="center"
                color="#e6c77b"
                width="7">
            </a-text>

            <a-text
                value="TARJETA DE PRESENTACION DIGITAL"
                position="0 2.85 -4"
                align="center"
                color="#ffffff"
                width="5">
            </a-text>

            <a-box
                position="0 1.7 -3.5"
                width="3.7"
                height="2.3"
                depth="0.12"
                color="#d8b66a">
            </a-box>

            <a-plane
                position="0 1.7 -3.42"
                width="3.55"
                height="2.15"
                material="shader: flat; src: #mi-tarjeta; side: double">
            </a-plane>

            <a-box
                position="-2.7 1.6 -3.5"
                width="1.8"
                height="1.9"
                depth="0.12"
                color="#12365c">
            </a-box>

            <a-text
                value="SOBRE MI"
                position="-2.7 2.1 -3.42"
                align="center"
                color="#e6c77b"
                width="2">
            </a-text>

            <a-text
                value="Hola, soy Ayleen.\\n\\nEste es mi espacio\\nde presentacion digital."
                position="-2.7 1.65 -3.42"
                align="center"
                color="#ffffff"
                width="1.6">
            </a-text>

            <a-box
                position="2.7 1.6 -3.5"
                width="1.8"
                height="1.9"
                depth="0.12"
                color="#12365c">
            </a-box>

            <a-text
                value="MI AREA"
                position="2.7 2.1 -3.42"
                align="center"
                color="#e6c77b"
                width="2">
            </a-text>

            <a-text
                value="TECNOLOGIA DE\\nLA INFORMACION\\n\\nInnovacion\\nTecnologia\\nCreatividad"
                position="2.7 1.65 -3.42"
                align="center"
                color="#ffffff"
                width="1.6">
            </a-text>

            <a-torus
                position="0 0.1 -3"
                rotation="90 0 0"
                radius="3"
                radius-tubular="0.025"
                color="#168cff">
            </a-torus>

            <a-sphere
                position="-3.8 2.7 -4"
                radius="0.15"
                color="#168cff"
                animation="property: position; to: -3.8 3 -4; dir: alternate; loop: true; dur: 2500">
            </a-sphere>

            <a-sphere
                position="3.8 2.7 -4"
                radius="0.15"
                color="#e6c77b"
                animation="property: position; to: 3.8 3 -4; dir: alternate; loop: true; dur: 3000">
            </a-sphere>

            <a-entity position="0 1.6 0">
                <a-camera look-controls wasd-controls></a-camera>
            </a-entity>

        </a-scene>
    `;

    const escena = document.getElementById("escena-vr");

    escena.addEventListener("loaded", () => {
        actualizarEstado(
            "Sala virtual cargada. Explora con el mouse o entra en modo VR."
        );
    });

    setTimeout(() => {
        if (escena && escena.hasLoaded) {
            actualizarEstado("Experiencia virtual lista.");
        }
    }, 3000);
}

// VOLVER AL INICIO

function cerrarExperiencias() {
    limpiarEscena();

    document.getElementById("experience-section").classList.add("hidden");
    document.getElementById("presentation-section").classList.remove("hidden");
}

window.mostrarAR = mostrarAR;
window.mostrarVR = mostrarVR;
window.cerrarExperiencias = cerrarExperiencias;
