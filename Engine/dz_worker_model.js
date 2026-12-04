/* ============================================================
   DZ CONQUEST V3.1
   KHADAM - UNIVERSAL WORKER MODEL
   GLB / THREE.JS / HUMANOID RIG
   ============================================================ */

import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

import { GLTFLoader } from
"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js";

import { clone } from
"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/utils/SkeletonUtils.js";


window.DZ = window.DZ || {};

DZ.workerModel = {

    loader: new GLTFLoader(),

    template: null,

    animations: [],

    mixers: new Map(),

    workers: new Map(),

    ready: false,

    loading: false,

    modelPath:
        "./assets/characters/worker/khadam.glb",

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

        const id =
            "worker_" + owner + "_" + label;

        if (this.workers.has(id)) {

            const existing = this.workers.get(id);

            existing.group.position.set(
                x,
                0,
                z
            );

            return existing.group;

        }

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

        group.userData.label = label;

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

DZ.world.addUnit = function(
    owner,
    x,
    z,
    label,
    isAI = false
) {

    return DZ.workerModel.create(
        owner,
        x,
        z,
        label
    );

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
