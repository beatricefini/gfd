(function(){
  const piecesContainer = document.getElementById('pieces');

  // Genera 6 cubi fluttuanti
  for (let i = 0; i < 6; i++) {
    const box = document.createElement('a-box');
    box.setAttribute('depth', '0.2');
    box.setAttribute('height', '0.2');
    box.setAttribute('width', '0.2');
    box.setAttribute('color', '#' + Math.floor(Math.random()*16777215).toString(16));
    
    // Posizione iniziale casuale davanti alla camera
    const x = (Math.random() - 0.5).toFixed(2);
    const y = (Math.random() * 0.5 + 0.3).toFixed(2);
    const z = (-1 - Math.random() * 0.5).toFixed(2);
    box.setAttribute('position', `${x} ${y} ${z}`);
    
    // Aggiunge drag
    box.setAttribute('draggable', 'planeY:0.1');
    piecesContainer.appendChild(box);
  }

  // Componente drag semplice
  AFRAME.registerComponent('draggable', {
    schema: { planeY: { type: 'number', default: 0 } },
    init: function() {
      const el = this.el;
      const camera = this.el.sceneEl.camera;
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -this.data.planeY);
      const raycaster = new THREE.Raycaster();
      let offset = new THREE.Vector3();
      let dragging = false;

      function onDown(evt) {
        dragging = true;
        const touch = evt.touches ? evt.touches[0] : evt;
        const ndc = new THREE.Vector2((touch.clientX / window.innerWidth) * 2 - 1,
                                      -(touch.clientY / window.innerHeight) * 2 + 1);
        raycaster.setFromCamera(ndc, camera);
        const intersect = new THREE.Vector3();
        raycaster.ray.intersectPlane(plane, intersect);
        offset.copy(el.object3D.position).sub(intersect);
      }

      function onMove(evt) {
        if (!dragging) return;
        const touch = evt.touches ? evt.touches[0] : evt;
        const ndc = new THREE.Vector2((touch.clientX / window.innerWidth) * 2 - 1,
                                      -(touch.clientY / window.innerHeight) * 2 + 1);
        raycaster.setFromCamera(ndc, camera);
        const intersect = new THREE.Vector3();
        raycaster.ray.intersectPlane(plane, intersect);
        el.object3D.position.copy(intersect.add(offset));
      }

      function onUp() { dragging = false; }

      el.addEventListener('mousedown', onDown);
      el.addEventListener('touchstart', onDown, {passive:false});
      window.addEventListener('mousemove', onMove, {passive:false});
      window.addEventListener('touchmove', onMove, {passive:false});
      window.addEventListener('mouseup', onUp);
      window.addEventListener('touchend', onUp);
    }
  });
})();
