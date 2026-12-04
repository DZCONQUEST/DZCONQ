// ========================================================
// DZ CONQUEST V3.0
// CONTROLES SOURIS ET SELECTION DU TERRAIN
// ========================================================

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

    // ====================================================
    // INITIALISATION
    // ====================================================

    init() {

        if (this.initialized) return;

        if (
            !DZ.world ||
            !DZ.world.renderer ||
            !DZ.world.renderer.domElement
        ) {
            console.error(
                "DZ CONTROLS : moteur 3D non disponible."
            );
            return;
        }

        const el = DZ.world.renderer.domElement;

        // Évite les comportements tactiles du navigateur
        el.style.touchAction = "none";
        el.style.cursor = "crosshair";

        // --------------------------------------------
        // MENU CONTEXTUEL
        // --------------------------------------------

        el.addEventListener("contextmenu", e => {
            e.preventDefault();
        });

        // --------------------------------------------
        // APPUI SOURIS
        // --------------------------------------------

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
                console.warn(
                    "Capture du pointeur indisponible.",
                    error
                );
            }

        });

        // --------------------------------------------
        // DÉPLACEMENT SOURIS
        // --------------------------------------------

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

            // Déplacement de la caméra avec le clic droit
            if (
                this.dragButton === 2 &&
                this.moved
            ) {

                DZ.world.pan(dx, dy);

            }

            this.lastX = e.clientX;
            this.lastY = e.clientY;

        });

        // --------------------------------------------
        // RELÂCHEMENT SOURIS
        // --------------------------------------------

        el.addEventListener("pointerup", e => {

            if (!this.dragging) return;

            const isLeftClick =
                this.dragButton === 0;

            const isClick =
                !this.moved;

            if (isLeftClick && isClick) {

                this.click(e);

            }

            this.dragging = false;
            this.dragButton = -1;

        });

        // --------------------------------------------
        // ANNULATION DU POINTEUR
        // --------------------------------------------

        el.addEventListener("pointercancel", () => {

            this.dragging = false;
            this.moved = false;
            this.dragButton = -1;

        });

        // --------------------------------------------
        // SORTIE DU POINTEUR
        // --------------------------------------------

        el.addEventListener("lostpointercapture", () => {

            this.dragging = false;
            this.moved = false;
            this.dragButton = -1;

        });

        // --------------------------------------------
        // ZOOM
        // --------------------------------------------

        el.addEventListener("wheel", e => {

            e.preventDefault();

            DZ.world.zoom(e.deltaY);

        }, { passive: false });

        this.initialized = true;

        console.log(
            "DZ CONTROLS : contrôles souris opérationnels."
        );

    },

    // ====================================================
    // CLIC GAUCHE
    // ====================================================

    click(e) {

        // Vérification de l'état du moteur
        if (
            !DZ.world ||
            !DZ.world.pick
        ) {

            console.error(
                "DZ CONTROLS : fonction DZ.world.pick() introuvable."
            );

            return;

        }

        // --------------------------------------------
        // RÉCUPÉRATION DU POINT SUR LE TERRAIN
        // --------------------------------------------

        const hit = DZ.world.pick(e);

        if (!hit) {

            if (typeof DZ.toast === "function") {

                DZ.toast(
                    "Veuillez cliquer directement sur le terrain."
                );

            }

            return;

        }

        const x = hit.point.x;
        const z = hit.point.z;

        // --------------------------------------------
        // SÉLECTION DE LA POSITION INITIALE
        // --------------------------------------------

        if (
            DZ.state &&
            !DZ.state.started &&
            DZ.state.selectingStart
        ) {

            console.log(
                "Position initiale sélectionnée :",
                { x, z }
            );

            if (typeof DZ.startAt === "function") {

                DZ.startAt(x, z);

            } else {

                console.error(
                    "DZ.startAt() est introuvable."
                );

            }

            return;

        }

        // --------------------------------------------
        // AUTRE CLIC AVANT LE DÉMARRAGE
        // --------------------------------------------

        if (
            DZ.state &&
            !DZ.state.started
        ) {

            DZ.state.selectedPoint = { x, z };

            console.log(
                "Point sélectionné :",
                { x, z }
            );

            return;

        }

        // --------------------------------------------
        // MODE CONSTRUCTION
        // --------------------------------------------

        if (
            DZ.world.mode === "build" &&
            DZ.world.pendingBuilding
        ) {

            if (typeof DZ.placeBuilding === "function") {

                DZ.placeBuilding(x, z);

            }

            return;

        }

        // --------------------------------------------
        // SÉLECTION SIMPLE DU TERRAIN
        // --------------------------------------------

        if (DZ.state) {

            DZ.state.selectedPoint = { x, z };

        }

        const inspector =
            document.getElementById("inspector");

        if (inspector) {

            inspector.textContent =
                `Position : ${x.toFixed(1)}, ${z.toFixed(1)}`;

        }

    }

};

// ========================================================
// FIN DZ CONTROLS
// ========================================================
