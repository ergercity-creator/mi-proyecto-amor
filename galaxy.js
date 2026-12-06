document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('canvas-container');
    const musica = document.getElementById('musicaFondo');

    // Intentar reproducir la música (el navegador puede requerir un clic previo, 
    // como el que hiciste en "INGRESAR" para que esto funcione)
    musica.volume = 0.5;
    musica.play().catch(e => console.log("El navegador bloqueó el autoplay. Haz clic en la pantalla."));

    // Hacer que la música suene si el usuario toca la pantalla
    document.body.addEventListener('click', () => {
        if (musica.paused) musica.play();
    }, { once: true });

    // 1. Configuración básica de Three.js
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // 2. Crear el Corazón de Partículas (Ecuación del corazón)
    const heartGeometry = new THREE.BufferGeometry();
    const heartCount = 3000;
    const heartPositions = new Float32Array(heartCount * 3);

    for (let i = 0; i < heartCount; i++) {
        let t = Math.random() * Math.PI * 2;
        // Ecuación paramétrica del corazón
        let x = 16 * Math.pow(Math.sin(t), 3);
        let y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        
        // Escalar y añadir un poco de ruido para que se vea como partículas
        let scale = 0.4;
        let randomSpread = (Math.random() - 0.5) * 0.5;

        heartPositions[i * 3] = x * scale + randomSpread;
        heartPositions[i * 3 + 1] = y * scale + randomSpread;
        heartPositions[i * 3 + 2] = (Math.random() - 0.5) * 2; // Profundidad
    }

    heartGeometry.setAttribute('position', new THREE.BufferAttribute(heartPositions, 3));
    
    const heartMaterial = new THREE.PointsMaterial({
        color: 0xff0055, // Rojo intenso
        size: 0.15,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending
    });

    const heart = new THREE.Points(heartGeometry, heartMaterial);
    heart.position.y = 2; // Subir un poco el corazón
    scene.add(heart);

    // 3. Crear la Galaxia Espiral (Estrellas de fondo)
    const galaxyGeometry = new THREE.BufferGeometry();
    const galaxyCount = 5000;
    const galaxyPositions = new Float32Array(galaxyCount * 3);

    for (let i = 0; i < galaxyCount; i++) {
        const radius = Math.random() * 20;
        const spinAngle = radius * 2; // Ángulo de la espiral
        const branchAngle = (i % 3) * ((Math.PI * 2) / 3); // 3 brazos de espiral

        const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 2;
        const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 2;
        const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 2;

        galaxyPositions[i * 3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
        galaxyPositions[i * 3 + 1] = randomY * 0.5; // Galaxia plana
        galaxyPositions[i * 3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;
    }

    galaxyGeometry.setAttribute('position', new THREE.BufferAttribute(galaxyPositions, 3));
    
    const galaxyMaterial = new THREE.PointsMaterial({
        color: 0x8a2be2, // Morado
        size: 0.05,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    const galaxy = new THREE.Points(galaxyGeometry, galaxyMaterial);
    galaxy.rotation.x = Math.PI / 4; // Inclinar la galaxia
    galaxy.position.y = -5;
    scene.add(galaxy);

    // 4. Agujero Negro Central (Esfera oscura)
    const blackHoleGeometry = new THREE.SphereGeometry(1.5, 32, 32);
    const blackHoleMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const blackHole = new THREE.Mesh(blackHoleGeometry, blackHoleMaterial);
    blackHole.position.y = -5;
    blackHole.position.x = 0;
    // Nota: La posición del agujero negro debe coincidir con el centro de la galaxia en este caso
    scene.add(blackHole);

    // 5. Animación
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        // Rotar el corazón suavemente
        heart.rotation.y = Math.sin(elapsedTime * 0.5) * 0.3;
        heart.rotation.z = Math.sin(elapsedTime * 0.2) * 0.1;

        // Rotar la galaxia
        galaxy.rotation.y = elapsedTime * 0.1;

        // Efecto de "latido" en el corazón
        const heartScale = 1 + Math.sin(elapsedTime * 2) * 0.05;
        heart.scale.set(heartScale, heartScale, heartScale);

        renderer.render(scene, camera);
    }

    animate();

    // Redimensionar ventana
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
});