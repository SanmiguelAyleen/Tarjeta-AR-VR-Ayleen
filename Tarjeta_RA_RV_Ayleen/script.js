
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

// REALIDAD AUMENTADA

async function mostrarAR() {
    mostrarSeccion(
        "Realidad Aumentada",
        "Enfoca la cámara hacia tu tarjeta de presentación."
    );

    const contenedor = document.getElementById("scene-container");
    limpiarEscena();

    contenedor.innerHTML = `
        <a-scene
            id="escena-ar"
            mindar-image="imageTargetSrc: ./targets/tarjeta.mind; autoStart: false;"
            color-space="sRGB"
            renderer="colorManagement: true"
            vr-mode-ui="enabled: false">

            <a-camera position="0 0 0"
                look-controls="enabled: false">
            </a-camera>

            <a-entity mindar-image-target="targetIndex: 0">

                <a-plane
                    position="0 0 0"
                    width="1.1"
                    height="0.65"
                    color="#102e55">
                </a-plane>

                <a-text
                    value="AYLEEN SANMIGUEL"
                    position="0 0.12 0.03"
                    align="center"
                    color="#ffffff"
                    width="1.8">
                </a-text>

                <a-text
                    value="MI TARJETA DIGITAL"
                    position="0 -0.02 0.03"
                    align="center"
                    color="#e6c77b"
                    width="1.5">
                </a-text>

                <a-text
                    value="Bienvenido a mi presentacion"
                    position="0 -0.14 0.03"
                    align="center"
                    color="#ffffff"
                    width="1.5">
                </a-text>

            </a-entity>
        </a-scene>
    `;

    const escena = document.getElementById("escena-ar");

    escena.addEventListener("loaded", async () => {
        try {
            sistemaAR = escena.systems["mindar-image-system"];
            await sistemaAR.start();
            actualizarEstado("Cámara activa. Enfoca tu tarjeta.");
        } catch (error) {
            console.error(error);
            actualizarEstado("No se pudo iniciar la cámara.");
        }
    });

    escena.addEventListener("targetFound", () => {
        actualizarEstado("¡Tarjeta reconocida!");
    });
}

// REALIDAD VIRTUAL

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

            <!-- ILUMINACION -->
            <a-entity light="type: ambient; intensity: 1.2"></a-entity>

            <a-entity
                light="type: directional; intensity: 1.5"
                position="-2 4 3">
            </a-entity>

            <a-entity
                light="type: point; intensity: 2; color: #167bff"
                position="0 3 -3">
            </a-entity>

            <!-- AMBIENTE -->
            <a-sky color="#07152b"></a-sky>

            <a-plane
                position="0 0 -3"
                rotation="-90 0 0"
                width="12"
                height="12"
                color="#10213c">
            </a-plane>

            <!-- TITULO -->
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

            <!-- TARJETA PRINCIPAL -->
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

            <!-- PANEL IZQUIERDO -->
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

            <!-- PANEL DERECHO -->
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

            <!-- DECORACION -->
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

            <!-- CAMARA -->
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
