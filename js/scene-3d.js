/* ==========================================================================
   GANGA SECURITY SERVICES — Real-Time Three.js 3D Spatial Engine
   Modular WebGL scenes for Preloader, Hero Atrium & Interactive Chennai Map
   ========================================================================== */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function canRunWebGL(canvas) {
    if (!canvas || !window.THREE) return false;
    try {
      var gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      return !!gl;
    } catch (e) {
      return false;
    }
  }

  /* ------------------------------------------------------------------------
     Shared Helper: Bevelled 3D Ganga Security Shield Geometry
     ------------------------------------------------------------------------ */
  function createShieldGroup(THREE, scale) {
    var s = scale || 1;
    var group = new THREE.Group();

    var shape = new THREE.Shape();
    shape.moveTo(0, 1.35 * s);
    shape.lineTo(1.02 * s, 0.96 * s);
    shape.quadraticCurveTo(1.06 * s, -0.25 * s, 0, -1.38 * s);
    shape.quadraticCurveTo(-1.06 * s, -0.25 * s, -1.02 * s, 0.96 * s);
    shape.closePath();

    var geoCore = new THREE.ExtrudeGeometry(shape, {
      depth: 0.16 * s,
      bevelEnabled: true,
      bevelThickness: 0.06 * s,
      bevelSize: 0.05 * s,
      bevelSegments: 3
    });
    geoCore.center();

    var matCore = new THREE.MeshPhysicalMaterial({
      color: 0x0095DA,
      emissive: 0x003B73,
      emissiveIntensity: 0.28,
      metalness: 0.15,
      roughness: 0.18,
      transparent: true,
      opacity: 0.86,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12
    });
    var coreMesh = new THREE.Mesh(geoCore, matCore);
    coreMesh.castShadow = true;
    group.add(coreMesh);

    var wireframeEdge = new THREE.EdgesGeometry(geoCore, 28);
    var wireMat = new THREE.LineBasicMaterial({
      color: 0x7DD3FC,
      transparent: true,
      opacity: 0.72
    });
    group.add(new THREE.LineSegments(wireframeEdge, wireMat));

    var ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x0058A3,
      emissive: 0x004488,
      emissiveIntensity: 0.35,
      metalness: 0.75,
      roughness: 0.22
    });
    var ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x0095DA,
      emissive: 0x0077B6,
      emissiveIntensity: 0.4,
      metalness: 0.65,
      roughness: 0.25
    });

    var orbit1 = new THREE.Mesh(new THREE.TorusGeometry(1.75 * s, 0.03 * s, 12, 64), ringMat1);
    orbit1.rotation.x = Math.PI * 0.38;
    orbit1.rotation.y = Math.PI * 0.14;
    group.add(orbit1);

    var orbit2 = new THREE.Mesh(new THREE.TorusGeometry(2.05 * s, 0.022 * s, 12, 64), ringMat2);
    orbit2.rotation.x = -Math.PI * 0.32;
    orbit2.rotation.y = Math.PI * 0.4;
    group.add(orbit2);

    group.userData = { orbit1: orbit1, orbit2: orbit2, core: coreMesh };
    return group;
  }

  /* ------------------------------------------------------------------------
     1. THREE.JS BRANDED PRELOADER SCENE (#preloader-3d-canvas)
     ------------------------------------------------------------------------ */
  function initPreloader3D() {
    var canvas = document.getElementById('preloader-3d-canvas');
    if (!canRunWebGL(canvas) || prefersReduced) return;

    var THREE = window.THREE;
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    camera.position.set(0, 0.2, 6.2);

    var resize = function () {
      var w = canvas.clientWidth || 420;
      var h = canvas.clientHeight || 420;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    scene.add(new THREE.AmbientLight(0xE9F3FC, 1.1));
    var dir = new THREE.DirectionalLight(0xFFFFFF, 1.5);
    dir.position.set(3, 5, 5);
    scene.add(dir);
    var cyanLight = new THREE.PointLight(0x0095DA, 1.8, 15);
    cyanLight.position.set(-3, -1, 4);
    scene.add(cyanLight);

    var shield = createShieldGroup(THREE, 0.92);
    scene.add(shield);

    var pCount = 42;
    var pPositions = new Float32Array(pCount * 3);
    for (var i = 0; i < pCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 6.5;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
    }
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    var particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
      color: 0x0095DA,
      size: 0.075,
      transparent: true,
      opacity: 0.65
    }));
    scene.add(particles);

    var preloaderEl = document.getElementById('site-preloader');
    var raf = null;
    var active = true;

    var render = function () {
      if (!active) return;
      if (preloaderEl && preloaderEl.style.display === 'none') {
        active = false;
        renderer.dispose();
        return;
      }
      shield.rotation.y += 0.022;
      shield.userData.orbit1.rotation.z += 0.03;
      shield.userData.orbit2.rotation.z -= 0.024;
      particles.rotation.y -= 0.004;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(render);
    };
    render();
    window.addEventListener('resize', resize);
    setTimeout(function () {
      active = false;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      renderer.dispose();
    }, 2200);
  }

  /* ------------------------------------------------------------------------
     2. HERO 3D ARCHITECTURAL CORPORATE ATRIUM (#hero-webgl-canvas)
     ------------------------------------------------------------------------ */
  function initHeroWebGL() {
    var canvas = document.getElementById('hero-webgl-canvas');
    if (!canRunWebGL(canvas)) return;

    var THREE = window.THREE;
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 80);
    var baseCam = { x: 0.6, y: 2.35, z: 11.4 };
    camera.position.set(baseCam.x, baseCam.y, baseCam.z);

    var resize = function () {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    // Bright Daylight Architectural Lighting + Royal/Sky Blue Accents
    scene.add(new THREE.AmbientLight(0xF3F8FD, 1.05));
    var sunLight = new THREE.DirectionalLight(0xFFFFFF, 1.35);
    sunLight.position.set(8, 14, 9);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    scene.add(sunLight);

    var blueRim = new THREE.DirectionalLight(0x0095DA, 0.9);
    blueRim.position.set(-8, 6, -4);
    scene.add(blueRim);

    // Reflective White Marble Forecourt + Subtle Grid
    var floorGeo = new THREE.PlaneGeometry(34, 24);
    var floorMat = new THREE.MeshStandardMaterial({
      color: 0xF5FAFF,
      metalness: 0.18,
      roughness: 0.26,
      transparent: true,
      opacity: 0.72
    });
    var floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.75;
    floor.receiveShadow = true;
    scene.add(floor);

    var grid = new THREE.GridHelper(28, 28, 0x0095DA, 0xCBDFF3);
    grid.position.y = -1.73;
    grid.material.opacity = 0.26;
    grid.material.transparent = true;
    scene.add(grid);

    // Architectural Corporate Atrium Towers & LED Strips (Positioned toward right background)
    var buildingGroup = new THREE.Group();
    buildingGroup.position.set(3.4, -1.75, -3.2);
    scene.add(buildingGroup);

    var ledMeshes = [];
    var glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFFFF,
      metalness: 0.08,
      roughness: 0.12,
      transparent: true,
      opacity: 0.68,
      clearcoat: 0.85
    });
    var frameMat = new THREE.MeshStandardMaterial({
      color: 0xDDEBF7,
      metalness: 0.25,
      roughness: 0.4
    });

    function addTower(x, z, w, h, d) {
      var mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), glassMat);
      mesh.position.set(x, h / 2, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      buildingGroup.add(mesh);

      var plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.25, 0.24, d + 0.25), frameMat);
      plinth.position.set(x, 0.12, z);
      buildingGroup.add(plinth);

      // Vertical Electric Blue LED Strip
      var ledMat = new THREE.MeshBasicMaterial({
        color: 0x0095DA,
        transparent: true,
        opacity: 0.75
      });
      var ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.07, h - 0.3, 0.07), ledMat);
      ledStrip.position.set(x - w / 2 + 0.05, h / 2, z + d / 2 + 0.02);
      buildingGroup.add(ledStrip);
      ledMeshes.push(ledMat);
    }

    addTower(-2.4, -1.6, 1.8, 6.2, 1.8);
    addTower(0.5, -2.5, 2.3, 7.8, 2.1);
    addTower(2.9, -1.0, 1.7, 5.2, 1.7);

    // Floating 3D Translucent Security Shield & Orbiting Rings
    var heroShield = createShieldGroup(THREE, 0.78);
    heroShield.position.set(2.2, 1.35, 1.0);
    scene.add(heroShield);

    // Floating Glass Particles
    var pCount = 56;
    var pPos = new Float32Array(pCount * 3);
    for (var i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.35) * 14;
      pPos[i * 3 + 1] = (Math.random() - 0.1) * 7;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    var ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    var pts = new THREE.Points(ptGeo, new THREE.PointsMaterial({
      color: 0x0095DA,
      size: 0.065,
      transparent: true,
      opacity: 0.45
    }));
    scene.add(pts);

    // Optional Rigged GLB Character Loader Hook (walks on marble deck when .glb models supplied)
    var mixers = [];
    window.GangaHero3D = {
      loadRiggedGuards: function (maleGlbUrl, femaleGlbUrl) {
        if (!THREE.GLTFLoader) return;
        var loader = new THREE.GLTFLoader();
        if (maleGlbUrl) {
          loader.load(maleGlbUrl, function (gltf) {
            var model = gltf.scene;
            model.position.set(1.3, -1.75, 2.1);
            model.traverse(function (n) { if (n.isMesh) { n.castShadow = true; } });
            scene.add(model);
            if (gltf.animations && gltf.animations.length) {
              var mixer = new THREE.AnimationMixer(model);
              var walkClip = gltf.animations.find(function (c) { return /walk/i.test(c.name); }) || gltf.animations[0];
              mixer.clipAction(walkClip).play();
              mixers.push(mixer);
            }
          });
        }
        if (femaleGlbUrl) {
          loader.load(femaleGlbUrl, function (gltf) {
            var fModel = gltf.scene;
            fModel.position.set(3.2, -1.75, 1.4);
            fModel.traverse(function (n) { if (n.isMesh) { n.castShadow = true; } });
            scene.add(fModel);
            if (gltf.animations && gltf.animations.length) {
              var fMixer = new THREE.AnimationMixer(fModel);
              var idleClip = gltf.animations.find(function (c) { return /idle/i.test(c.name); }) || gltf.animations[0];
              fMixer.clipAction(idleClip).play();
              mixers.push(fMixer);
            }
          });
        }
      }
    };
    if (window.GANGA_GLB_MODELS && (window.GANGA_GLB_MODELS.male || window.GANGA_GLB_MODELS.female)) {
      window.GangaHero3D.loadRiggedGuards(window.GANGA_GLB_MODELS.male, window.GANGA_GLB_MODELS.female);
    }

    var mouse = { tx: 0, ty: 0, cx: 0, cy: 0 };
    if (!prefersReduced) {
      window.addEventListener('pointermove', function (e) {
        mouse.tx = ((e.clientX / window.innerWidth) * 2 - 1) * 0.55;
        mouse.ty = ((e.clientY / window.innerHeight) * 2 - 1) * 0.35;
      }, { passive: true });
    }

    var isVisible = true;
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        isVisible = entries[0].isIntersecting;
      }, { threshold: 0.02 });
      obs.observe(canvas);
    }

    var clock = new THREE.Clock();
    var animate = function () {
      requestAnimationFrame(animate);
      if (!isVisible) return;

      var dt = Math.min(clock.getDelta(), 0.05);
      var elapsed = clock.elapsedTime;
      mixers.forEach(function (m) { m.update(dt); });

      var scrollProg = typeof window.GANGA_HERO_SCROLL === 'number' ? window.GANGA_HERO_SCROLL : 0;
      mouse.cx += (mouse.tx - mouse.cx) * 0.05;
      mouse.cy += (mouse.ty - mouse.cy) * 0.05;

      // Scroll-Driven Camera Journey + Pointer Parallax
      camera.position.x = baseCam.x - scrollProg * 1.65 + mouse.cx;
      camera.position.y = baseCam.y + scrollProg * 1.15 - mouse.cy;
      camera.position.z = baseCam.z - scrollProg * 2.85;
      camera.lookAt(1.8 - scrollProg * 0.6, 0.35, -0.8);

      // Animate Holographic Shield & Architectural LED Intensity with Scroll
      heroShield.rotation.y += dt * (prefersReduced ? 0.1 : 0.42);
      heroShield.position.y = 1.35 + Math.sin(elapsed * 1.5) * 0.12 - scrollProg * 0.35;
      heroShield.userData.orbit1.rotation.z += dt * 0.55;
      heroShield.userData.orbit2.rotation.z -= dt * 0.45;
      pts.rotation.y += dt * 0.03;

      var ledGlow = 0.55 + Math.sin(elapsed * 2.2) * 0.18 + scrollProg * 0.35;
      ledMeshes.forEach(function (mat, idx) {
        mat.opacity = Math.min(1, ledGlow + idx * 0.06);
      });

      renderer.render(scene, camera);
    };
    animate();
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE 3D CHENNAI COVERAGE MAP (#chennai-3d-map-canvas)
     ------------------------------------------------------------------------ */
  function initChennaiMap3D() {
    var canvas = document.getElementById('chennai-3d-map-canvas');
    if (!canRunWebGL(canvas)) return;

    var THREE = window.THREE;
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.shadowMap.enabled = true;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(40, 16 / 10, 0.1, 60);
    var camTarget = { px: 0.4, py: 5.4, pz: 7.2, lx: 0, ly: 0.2, lz: 0 };
    var camCurr = { px: 0.4, py: 5.4, pz: 7.2, lx: 0, ly: 0.2, lz: 0 };
    camera.position.set(camCurr.px, camCurr.py, camCurr.pz);
    camera.lookAt(camCurr.lx, camCurr.ly, camCurr.lz);

    var resize = function () {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    scene.add(new THREE.AmbientLight(0xF3F8FD, 1.1));
    var light = new THREE.DirectionalLight(0xFFFFFF, 1.3);
    light.position.set(5, 10, 6);
    light.castShadow = true;
    scene.add(light);

    // Base Architectural Map Slab (South/Central Chennai + Bay of Bengal Coast)
    var slab = new THREE.Mesh(
      new THREE.BoxGeometry(8.8, 0.3, 7.6),
      new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.45, metalness: 0.08 })
    );
    slab.position.y = -0.16;
    slab.receiveShadow = true;
    scene.add(slab);

    // Bay of Bengal Eastern Water Strip
    var seaMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.32, 7.6),
      new THREE.MeshPhysicalMaterial({
        color: 0x0095DA,
        transparent: true,
        opacity: 0.28,
        roughness: 0.15,
        metalness: 0.1
      })
    );
    seaMesh.position.set(3.52, -0.15, 0);
    scene.add(seaMesh);

    var mapGrid = new THREE.GridHelper(8.6, 18, 0x0095DA, 0xD8E7F5);
    mapGrid.position.y = 0.005;
    mapGrid.material.opacity = 0.5;
    mapGrid.material.transparent = true;
    scene.add(mapGrid);

    // Zone Coordinates Mapped Cleanly to Chennai Geography (Adyar center-east, Mylapore/T.Nagar north-west, OMR/ECR south)
    var zones = {
      adyar:        { x: 1.5, z: -0.2 },
      thiruvanmiyur:{ x: 1.9, z: 1.3 },
      ecr:          { x: 2.3, z: 2.6 },
      omr:          { x: 0.7, z: 2.4 },
      velachery:    { x: -0.7, z: 1.5 },
      guindy:       { x: -1.8, z: 0.1 },
      tnagar:       { x: -1.2, z: -1.6 },
      mylapore:     { x: 1.4, z: -1.8 }
    };

    var markers = {};
    var hqPos = new THREE.Vector3(zones.adyar.x, 0.2, zones.adyar.z);
    var activeZoneKey = 'adyar';

    Object.keys(zones).forEach(function (key) {
      var pos = zones[key];
      var isHQ = key === 'adyar';
      var holder = new THREE.Group();
      holder.position.set(pos.x, 0, pos.z);

      var pillarH = isHQ ? 0.95 : 0.55;
      var pillarMat = new THREE.MeshStandardMaterial({
        color: isHQ ? 0x0058A3 : 0x0095DA,
        emissive: isHQ ? 0x0058A3 : 0x0077B6,
        emissiveIntensity: isHQ ? 0.5 : 0.3,
        metalness: 0.4,
        roughness: 0.25
      });
      var pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.13, pillarH, 16),
        pillarMat
      );
      pillar.position.y = pillarH / 2;
      pillar.castShadow = true;
      holder.add(pillar);

      var halo = new THREE.Mesh(
        new THREE.RingGeometry(0.22, 0.33, 32),
        new THREE.MeshBasicMaterial({
          color: 0x0095DA,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: isHQ ? 0.9 : 0.45
        })
      );
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = 0.02;
      holder.add(halo);

      // Subtle architectural block nearby representing covered landmarks
      var block = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, isHQ ? 0.5 : 0.35, 0.45),
        new THREE.MeshStandardMaterial({ color: 0xE2EEF9, roughness: 0.4 })
      );
      block.position.set(0.35, (isHQ ? 0.5 : 0.35) / 2, 0.25);
      block.castShadow = true;
      holder.add(block);

      scene.add(holder);
      markers[key] = { holder: holder, halo: halo, pillar: pillar, baseMat: pillarMat };

      // Curved luminous dispatch arc from Adyar HQ to zone
      if (!isHQ) {
        var endPos = new THREE.Vector3(pos.x, 0.2, pos.z);
        var midPos = new THREE.Vector3(
          (hqPos.x + endPos.x) / 2,
          1.25 + hqPos.distanceTo(endPos) * 0.25,
          (hqPos.z + endPos.z) / 2
        );
        var curve = new THREE.QuadraticBezierCurve3(hqPos, midPos, endPos);
        var arcGeo = new THREE.TubeGeometry(curve, 24, 0.022, 6, false);
        var arcMesh = new THREE.Mesh(arcGeo, new THREE.MeshBasicMaterial({
          color: 0x0095DA,
          transparent: true,
          opacity: 0.45
        }));
        scene.add(arcMesh);
      }
    });

    window.focusChennaiZone = function (key) {
      if (!zones[key]) return;
      activeZoneKey = key;
      var z = zones[key];
      camTarget.lx = z.x * 0.55;
      camTarget.lz = z.z * 0.55;
      camTarget.px = z.x * 0.55 + 0.5;
      camTarget.py = 4.65;
      camTarget.pz = z.z * 0.55 + 5.8;

      Object.keys(markers).forEach(function (k) {
        var isSel = k === key;
        markers[k].halo.material.opacity = isSel ? 0.95 : 0.35;
        markers[k].baseMat.emissiveIntensity = isSel ? 0.85 : 0.25;
      });
    };

    var isVisible = true;
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        isVisible = entries[0].isIntersecting;
      }, { threshold: 0.02 });
      obs.observe(canvas);
    }

    var clock = new THREE.Clock();
    var animate = function () {
      requestAnimationFrame(animate);
      if (!isVisible) return;

      var t = clock.elapsedTime;
      camCurr.px += (camTarget.px - camCurr.px) * 0.06;
      camCurr.py += (camTarget.py - camCurr.py) * 0.06;
      camCurr.pz += (camTarget.pz - camCurr.pz) * 0.06;
      camCurr.lx += (camTarget.lx - camCurr.lx) * 0.06;
      camCurr.lz += (camTarget.lz - camCurr.lz) * 0.06;

      camera.position.set(
        camCurr.px + Math.sin(t * 0.35) * 0.22,
        camCurr.py,
        camCurr.pz + Math.cos(t * 0.35) * 0.14
      );
      camera.lookAt(camCurr.lx, camCurr.ly, camCurr.lz);

      var activeMarker = markers[activeZoneKey];
      if (activeMarker) {
        var pulse = 1 + Math.sin(t * 4) * 0.18;
        activeMarker.halo.scale.set(pulse, pulse, 1);
      }

      renderer.render(scene, camera);
    };
    animate();
  }

  /* ------------------------------------------------------------------------
     4. INIT ON DOM CONTENT LOADED
     ------------------------------------------------------------------------ */
  function bootScenes() {
    initPreloader3D();
    initHeroWebGL();
    initChennaiMap3D();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootScenes);
  } else {
    bootScenes();
  }
})();
