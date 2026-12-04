/* ============================================================
DZ CONQUEST V3.1
   KHADAM - PERSONNAGE UNIVERSEL
   Chargement GLB, animations et déplacement progressif
   ============================================================ */

import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";

window.DZ = window.DZ || {};
const DZ = window.DZ;

let workerSequence = 0;

DZ.workerModel = {

    loader: new GLTFLoader(),
    template: null,
    animations: [],
    mixers: new Map(),
    workers: new Map(),

    ready: false,
    loading: false,

    modelPath: "./assets/Characters/worker/khadam.glb",

    scale: 8,
    moveSpeed: 5,

    /* ========================================================
       CHARGEMENT
       ======================================================== */

    async init() {

        if (this.ready) return true;

        if (this.loading) {
            throw new Error("Chargement de Khadam déjà en cours.");
        }

        this.loading = true;

        try {

            console.log("Chargement du modèle Khadam...");

            const gltf = await new Promise((resolve, reject) => {

                this.loader.load(
                    this.modelPath,
                    resolve,
                    progress => {
                        if (progress.total) {
                            console.log(
                                "Khadam :",
                                Math.round(progress.loaded / progress.total * 100),
                                "%"
                            );
                        }
                    },
                    reject
                );

            });

            this.template = gltf.scene;
            this.animations = gltf.animations || [];

            this.ready = true;

            console.log(
                "Khadam chargé.",
                this.animations.map(a => a.name)
            );

            return true;

        } catch (error) {

            console.error("Erreur chargement Khadam :", error);
            throw error;

        } finally {

            this.loading = false;

        }
    },

    /* ========================================================
       IDENTIFICATION DES ANIMATIONS
       ======================================================== */

    findAnimation(worker, keywords) {

        const names = Object.keys(worker.actions);

        for (const keyword of keywords) {

            const found = names.find(name =>
                name.includes(keyword)
            );

            if (found) return worker.actions[found];
        }

        return null;
    },

    play(id, animationName) {

        const worker = this.workers.get(id);
        if (!worker) return false;

        const name = animationName.toLowerCase();

        const next = worker.actions[name];

        if (!next) return false;

        if (worker.currentAction === next) return true;

        if (worker.currentAction) {
            worker.currentAction.fadeOut(0.2);
        }

        next.reset();
        next.fadeIn(0.2);
        next.play();

        worker.currentAction = next;

        return true;
    },

    playIdle(worker) {

        const action = this.findAnimation(worker, [
            "idle",
            "stand",
            "wait",
            "breath"
        ]);

        if (action) {

            if (worker.currentAction !== action) {

                if (worker.currentAction) {
                    worker.currentAction.fadeOut(0.2);
                }

                action.reset();
                action.fadeIn(0.2);
                action.play();

                worker.currentAction = action;
            }

            return true;
        }

        return false;
    },

    playWalk(worker) {

        const action = this.findAnimation(worker, [
            "walk",
            "walking",
            "run",
            "running"
        ]);

        if (!action) return false;

        if (worker.currentAction !== action) {

            if (worker.currentAction) {
                worker.currentAction.fadeOut(0.2);
            }

            action.reset();
            action.fadeIn(0.2);
            action.play();

            worker.currentAction = action;
        }

        return true;
    },

    /* ========================================================
       CRÉATION DU PERSONNAGE
       ======================================================== */

    create(owner, x, z, label) {

        if (!this.ready || !this.template) {
            console.error("Khadam n'est pas chargé.");
            return null;
        }

        if (!DZ.world || !DZ.world.scene) {
            console.error("Scène 3D indisponible.");
            return null;
        }

        const id = "worker_" + owner + "_" + (++workerSequence);

        const group = new THREE.Group();

        group.name = id;
        group.position.set(x, 0, z);

        group.userData.kind = "worker";
        group.userData.workerId = id;
        group.userData.owner = owner;
        group.userData.label = label || "khadam";
        group.userData.displayName = "Khadam";

        const character = clone(this.template);

        character.scale.setScalar(this.scale);

        character.traverse(object => {

            if (object.isMesh) {
                object.castShadow = true;
                object.receiveShadow = true;
            }

        });

        const bounds = new THREE.Box3().setFromObject(character);

        character.position.y -= bounds.min.y;

        group.add(character);

        // Cercle discret de sélection
        const selectionGeometry = new THREE.RingGeometry(1.1, 1.3, 40);

        const selectionMaterial = new THREE.MeshBasicMaterial({
            color: 0xffd45c,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.9,
            depthWrite: false
        });

        const selectionRing = new THREE.Mesh(
            selectionGeometry,
            selectionMaterial
        );

        selectionRing.rotation.x = -Math.PI / 2;
        selectionRing.position.y = 0.04;
        selectionRing.visible = false;
        selectionRing.userData.isSelectionRing = true;

        group.add(selectionRing);

        DZ.world.scene.add(group);

        const mixer = new THREE.AnimationMixer(character);
        const actions = {};

        this.animations.forEach(animation => {

            actions[animation.name.toLowerCase()] =
                mixer.clipAction(animation);

        });

        const worker = {

            id,
            owner,
            group,
            character,
            mixer,
            actions,

            currentAction: null,

            destination: null,
            moving: false,

            selectionRing

        };

        this.workers.set(id, worker);
        this.mixers.set(id, mixer);

        DZ.world.objects.set(id, group);

        // Animation d'attente dès la création
        this.playIdle(worker);

        console.log("Khadam créé :", id);

        return group;
    },

    /* ========================================================
       SÉLECTION
       ======================================================== */

    select(id) {

        this.workers.forEach(worker => {
            worker.selectionRing.visible = false;
        });

        const worker = this.workers.get(id);

        if (!worker) {
            DZ.state.selectedWorkerId = null;
            return false;
        }

        worker.selectionRing.visible = true;

        DZ.state.selectedWorkerId = id;

        console.log("Khadam sélectionné :", id);

        return true;
    },

    deselect() {

        this.workers.forEach(worker => {
            worker.selectionRing.visible = false;
        });

        DZ.state.selectedWorkerId = null;
    },

    /* ========================================================
       DONNER UNE DESTINATION
       ======================================================== */

    move(id, x, z) {

        const worker = this.workers.get(id);

        if (!worker) return false;

        x = Number(x);
        z = Number(z);

        if (!Number.isFinite(x) || !Number.isFinite(z)) {
            return false;
        }

        const dx = x - worker.group.position.x;
        const dz = z - worker.group.position.z;

        const distance = Math.hypot(dx, dz);

        if (distance < 0.1) return false;

        worker.destination = new THREE.Vector3(x, 0, z);
        worker.moving = true;

        // Orientation vers la destination
        worker.group.rotation.y = Math.atan2(dx, dz);

        this.playWalk(worker);

        return true;
    },

    /* ========================================================
       DÉPLACEMENT PROGRESSIF
       ======================================================== */

    update(delta) {

        this.workers.forEach(worker => {

            worker.mixer.update(delta);

            if (!worker.moving || !worker.destination) {
                return;
            }

            const current = worker.group.position;
            const target = worker.destination;

            const dx = target.x - current.x;
            const dz = target.z - current.z;

            const distance = Math.hypot(dx, dz);

            const step = this.moveSpeed * delta;

            if (distance <= step || distance < 0.08) {

                current.x = target.x;
                current.z = target.z;

                worker.destination = null;
                worker.moving = false;

                this.playIdle(worker);

                return;
            }

            current.x += (dx / distance) * step;
            current.z += (dz / distance) * step;

            worker.group.rotation.y = Math.atan2(dx, dz);

        });
    },

    /* ========================================================
       SUPPRESSION
       ======================================================== */

    remove(id) {

        const worker = this.workers.get(id);

        if (!worker) return;

        DZ.world.scene.remove(worker.group);

        worker.mixer.stopAllAction();

        this.mixers.delete(id);
        this.workers.delete(id);

        DZ.world.objects.delete(id);

        if (DZ.state.selectedWorkerId === id) {
            this.deselect();
        }
    }
};


/* ============================================================
   REMPLACEMENT DE LA CRÉATION PROCÉDURALE
   ============================================================ */

const originalAddUnit =
    typeof DZ.world.addUnit === "function"
        ? DZ.world.addUnit.bind(DZ.world)
        : null;

DZ.world.addUnit = function(owner, x, z, label, isAI = false) {

    if (DZ.workerModel && DZ.workerModel.ready) {
        return DZ.workerModel.create(owner, x, z, label);
    }

    if (originalAddUnit) {
        return originalAddUnit(owner, x, z, label, isAI);
    }

    console.error("Aucun système de création de personnage disponible.");

    return null;
};


/* ============================================================
   BOUCLE DES ANIMATIONS ET DU DÉPLACEMENT
   ============================================================ */

let previousTime = 0;

function updateKhadam(time) {

    const delta = previousTime
        ? Math.min((time - previousTime) / 1000, 0.05)
        : 0;

    previousTime = time;

    if (DZ.workerModel && DZ.workerModel.ready) {
        DZ.workerModel.update(delta);
    }

    requestAnimationFrame(updateKhadam);
}

requestAnimationFrame(updateKhadam);

console.log("Module Khadam opérationnel.");
