/* ============================================================
DZ CONQUEST V3.1
   CONTROLES SOURIS
   Sélection Khadam + déplacement
   ============================================================ */

window.DZ = window.DZ || {};

DZ.controls = {

    dragging: false,
    moved: false,
    dragButton: -1,

    startX: 0,
    startY: 0,

    lastX: 0,
    lastY: 0,

    threshold: 5,
    initialized: false,

    /* ========================================================
       INITIALISATION
       ======================================================== */

    init() {

        if (this.initialized) return;

        if (
            !DZ.world ||
            !DZ.world.renderer ||
            !DZ.world.renderer.domElement
        ) {
            console.error("Moteur 3D indisponible.");
            return;
        }

        const el = DZ.world.renderer.domElement;

        el.style.touchAction = "none";
        el.style.cursor = "crosshair";

        el.addEventListener("contextmenu", e => {
            e.preventDefault();
        });

        el.addEventListener("pointerdown", e => {

            if (e.button !== 0 && e.button !== 2) return;

            this.dragging = true;
            this.moved = false;
            this.dragButton = e.button;

            this.startX = e.clientX;
            this.startY = e.clientY;

            this.lastX = e.clientX;
            this.lastY = e.clientY;

            try {
                el.setPointerCapture(e.pointerId);
            } catch (error) {
                console.warn("Capture pointeur indisponible.");
            }
        });

        el.addEventListener("pointermove", e => {

            if (!this.dragging) return;

            const dx = e.clientX - this.lastX;
            const dy = e.clientY - this.lastY;

            const totalX = e.clientX - this.startX;
            const totalY = e.clientY - this.startY;

            if (
                Math.abs(totalX) > this.threshold ||
                Math.abs(totalY) > this.threshold
            ) {
                this.moved = true;
            }

            // Clic droit maintenu : déplacer la caméra
            if (this.dragButton === 2 && this.moved) {
                DZ.world.pan(dx, dy);
            }

            this.lastX = e.clientX;
            this.lastY = e.clientY;
        });

        el.addEventListener("pointerup", e => {

            if (!this.dragging) return;

            const button = this.dragButton;
            const wasClick = !this.moved;

            if (wasClick && button === 0) {
                this.leftClick(e);
            }

            if (wasClick && button === 2) {
                this.rightClick(e);
            }

            this.dragging = false;
            this.dragButton = -1;
        });

        el.addEventListener("pointercancel", () => {
            this.dragging = false;
            this.moved = false;
            this.dragButton = -1;
        });

        el.addEventListener("lostpointercapture", () => {
            this.dragging = false;
            this.moved = false;
            this.dragButton = -1;
        });

        el.addEventListener("wheel", e => {
            e.preventDefault();
            DZ.world.zoom(e.deltaY);
        }, { passive: false });

        this.initialized = true;

        console.log("Contrôles souris opérationnels.");
    },

    /* ========================================================
       TROUVER UN KHADAM SOUS LE CURSEUR
       ======================================================== */

    pickWorker(event) {

        if (!DZ.workerModel || !DZ.workerModel.ready) {
            return null;
        }

        const renderer = DZ.world.renderer;
        const camera = DZ.world.camera;

        const rect = renderer.domElement.getBoundingClientRect();

        const pointer = new THREE.Vector2(
            ((event.clientX - rect.left) / rect.width) * 2 - 1,
            -((event.clientY - rect.top) / rect.height) * 2 + 1
        );

        const raycaster = new THREE.Raycaster();

        raycaster.setFromCamera(pointer, camera);

        const groups = [];

        DZ.workerModel.workers.forEach(worker => {
            groups.push(worker.group);
        });

        if (!groups.length) return null;

        const hits = raycaster.intersectObjects(groups, true);

        if (!hits.length) return null;

        let object = hits[0].object;

        while (object) {

            if (object.userData && object.userData.workerId) {
                return object.userData.workerId;
            }

            object = object.parent;
        }

        return null;
    },

    /* ========================================================
       CLIC GAUCHE : SÉLECTION
       ======================================================== */

    leftClick(event) {

        if (!DZ.world || !DZ.world.pick) return;

        const hit = DZ.world.pick(event);

        if (!hit) return;

        const x = hit.point.x;
        const z = hit.point.z;

        // Choix du point de départ
        if (
            DZ.state &&
            !DZ.state.started &&
            DZ.state.selectingStart
        ) {

            if (typeof DZ.startAt === "function") {
                DZ.startAt(x, z);
            }

            return;
        }

        if (!DZ.state || !DZ.state.started) {
            return;
        }

        // Chercher un personnage sous le curseur
        const workerId = this.pickWorker(event);

        if (workerId) {

            DZ.workerModel.select(workerId);

            if (typeof DZ.toast === "function") {
                DZ.toast("Khadam sélectionné. Clic droit pour le déplacer.");
            }

            return;
        }

        // Si aucun personnage n'est touché
        DZ.workerModel.deselect();

        // Mode construction
        if (
            DZ.world.mode === "build" &&
            DZ.world.pendingBuilding
        ) {

            if (typeof DZ.placeBuilding === "function") {
                DZ.placeBuilding(x, z);
            }

            return;
        }

        DZ.state.selectedPoint = { x, z };

        const inspector = document.getElementById("inspector");

        if (inspector) {
            inspector.textContent =
                `Position : ${x.toFixed(1)}, ${z.toFixed(1)}`;
        }
    },

    /* ========================================================
       CLIC DROIT : ORDRE DE DÉPLACEMENT
       ======================================================== */

    rightClick(event) {

        if (
            !DZ.state ||
            !DZ.state.started ||
            !DZ.workerModel ||
            !DZ.state.selectedWorkerId
        ) {
            return;
        }

        const hit = DZ.world.pick(event);

        if (!hit) return;

        const x = hit.point.x;
        const z = hit.point.z;

        const moved = DZ.workerModel.move(
            DZ.state.selectedWorkerId,
            x,
            z
        );

        if (moved) {

            DZ.state.selectedPoint = { x, z };

            console.log(
                "Ordre de déplacement Khadam :",
                { x, z }
            );
        }
    }
};

console.log("DZ CONTROLS V3.1 chargé.");
