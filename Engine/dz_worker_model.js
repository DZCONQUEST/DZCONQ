/* ============================================================
   DZ CONQUEST V3.1
   KHADAM - UNIVERSAL WORKER MODEL
   GLB / THREE.JS / HUMANOID RIG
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

    // GitHub Pages est sensible à la casse des chemins.
    modelPath:
        "./assets/Characters/worker/khadam.glb",

    scale: 8,

    /* ========================================================
       CHARGEMENT DU MODÈLE
       ======================================================== */

    async init() {

        if (this.ready) return true;

        if (this.loading) {
            throw new Error(
                "Chargement de Khadam déjà en cours."
            );
        }

        this.loading = true;

        try {

            console.log(
                "DZ CONQUEST : chargement de Khadam..."
            );

            const gltf = await new Promise(
                (resolve, reject) => {

                    this.loader.load(
                        this.modelPath,
                        resolve,
                        undefined,
                        reject
                    );

                }
            );

            this.template = gltf.scene;

            this.animations = gltf.animations;

            this.ready = true;

            console.log(
                "KHADAM chargé :",
                {
                    animations: this.animations.map(
                        animation => animation.name
                    )
                }
            );

            return true;

        } catch (error) {

            console.error(
                "ERREUR CHARGEMENT KHADAM :",
                error
            );

            throw error;

        } finally {

            this.loading = false;

        }

    },


    /* ========================================================
       CRÉER UNE INSTANCE DU TRAVAILLEUR
       ======================================================== */

    create(owner, x, z, label) {

        if (!this.ready) {

            console.error(
                "Khadam n'est pas encore chargé."
            );

            return null;

        }

        // Chaque unité possède un identifiant interne distinct,
        // même si plusieurs unités partagent le même nom de modèle.
        const id =
            "worker_" + owner + "_" + (++workerSequence);

        /* Groupe principal */

        const group = new THREE.Group();

        group.name = id;

        group.position.set(
            x,
            0,
            z
        );

        group.userData.kind = "worker";

        group.userData.owner = owner;

        group.userData.label = label || "khadam";
        group.userData.displayName = "Khadam";

        /* Clone du personnage riggé */

        const character = clone(
            this.template
        );

        character.scale.setScalar(
            this.scale
        );

        character.traverse(object => {

            if (object.isMesh) {

                object.castShadow = true;

                object.receiveShadow = true;

            }

        });

        /* Ajustement au sol */

        const bounds = new THREE.Box3()
            .setFromObject(character);

        character.position.y -= bounds.min.y;

        group.add(character);

        if (!DZ.world || !DZ.world.scene) {
            console.error("La scène 3D n'est pas initialisée.");
            return null;
        }

        DZ.world.scene.add(group);

        /* Animation */

        const mixer = new THREE.AnimationMixer(
            character
        );

        const actions = {};

        this.animations.forEach(animation => {

            actions[animation.name.toLowerCase()] =
                mixer.clipAction(animation);

        });

        const worker = {

            id,

            group,

            character,

            mixer,

            actions,

            currentAction: null

        };

        this.workers.set(id, worker);

        this.mixers.set(id, mixer);

        DZ.world.objects.set(
            id,
            group
        );

        return group;

    },


    /* ========================================================
       ANIMATIONS
       ======================================================== */

    play(id, animationName) {

        const worker = this.workers.get(id);

        if (!worker) return false;

        const name =
            animationName.toLowerCase();

        const next = worker.actions[name];

        if (!next) {

            console.warn(
                "Animation indisponible :",
                name
            );

            return false;

        }

        if (worker.currentAction === next) {

            return true;

        }

        if (worker.currentAction) {

            worker.currentAction.fadeOut(0.2);

        }

        next.reset();

        next.fadeIn(0.2);

        next.play();

        worker.currentAction = next;

        return true;

    },


    /* ========================================================
       DÉPLACEMENT
       ======================================================== */

    move(id, x, z) {

        const worker = this.workers.get(id);

        if (!worker) return false;

        worker.group.position.set(
            x,
            0,
            z
        );

        this.play(id, "walk");

        return true;

    },


    /* ========================================================
       ORIENTATION
       ======================================================== */

    rotate(id, angle) {

        const worker = this.workers.get(id);

        if (!worker) return false;

        worker.group.rotation.y = angle;

        return true;

    },


    /* ========================================================
       MISE À JOUR DES ANIMATIONS
       ======================================================== */

    update(delta) {

        this.mixers.forEach(mixer => {

            mixer.update(delta);

        });

    },


    /* ========================================================
       SUPPRIMER UN TRAVAILLEUR
       ======================================================== */

    remove(id) {

        const worker = this.workers.get(id);

        if (!worker) return;

        DZ.world.scene.remove(
            worker.group
        );

        worker.mixer.stopAllAction();

        this.mixers.delete(id);

        this.workers.delete(id);

        DZ.world.objects.delete(id);

    }

};


/* ============================================================
   REMPLACEMENT DU PERSONNAGE PROCÉDURAL
   ============================================================ */

const proceduralAddUnit =
    typeof DZ.world.addUnit === "function"
        ? DZ.world.addUnit.bind(DZ.world)
        : null;

DZ.world.addUnit = function(
    owner,
    x,
    z,
    label,
    isAI = false
) {
    if (DZ.workerModel && DZ.workerModel.ready) {
        return DZ.workerModel.create(owner, x, z, label);
    }

    // Secours : le jeu reste jouable si le CDN ou le GLB est indisponible.
    if (proceduralAddUnit) {
        return proceduralAddUnit(owner, x, z, label, isAI);
    }

    console.error("Aucun système de création de personnage disponible.");
    return null;
};


/* ============================================================
   BOUCLE DES ANIMATIONS
   ============================================================ */

let previousTime = 0;

function updateKhadam(time) {

    const delta = previousTime
        ? Math.min((time - previousTime) / 1000, 0.05)
        : 0;

    previousTime = time;

    if (
        DZ.workerModel &&
        DZ.workerModel.ready
    ) {

        DZ.workerModel.update(delta);

    }

    requestAnimationFrame(updateKhadam);

}

requestAnimationFrame(updateKhadam);
