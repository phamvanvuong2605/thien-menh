import {Engine} from '@babylonjs/core/Engines/engine.js';
import {Scene} from '@babylonjs/core/scene.js';
import {FreeCamera} from '@babylonjs/core/Cameras/freeCamera.js';
import {Camera} from '@babylonjs/core/Cameras/camera.js';
import {Quaternion, Vector3} from '@babylonjs/core/Maths/math.vector.js';
import {Color3, Color4} from '@babylonjs/core/Maths/math.color.js';
import {HemisphericLight} from '@babylonjs/core/Lights/hemisphericLight.js';
import {DirectionalLight} from '@babylonjs/core/Lights/directionalLight.js';
import {ImportMeshAsync} from '@babylonjs/core/Loading/sceneLoader.js';
import '@babylonjs/loaders/glTF/index.js';

export function createWorkbenchScene(canvas, cameraSettings, engineOptions = {}) {
  const engine = new Engine(canvas, true, {alpha: true, premultipliedAlpha: false, ...engineOptions});
  const scene = new Scene(engine);
  scene.useRightHandedSystem = true;
  scene.clearColor = new Color4(0, 0, 0, 0);
  const {position, target, scale, lightLevels = [1.34, 2.65, 1.65]} = cameraSettings;
  const camera = new FreeCamera('Cùng góc với Blender', Vector3.FromArray(position), scene);
  camera.setTarget(Vector3.FromArray(target));
  camera.mode = Camera.ORTHOGRAPHIC_CAMERA;
  camera.orthoLeft = camera.orthoBottom = -scale / 2;
  camera.orthoRight = camera.orthoTop = scale / 2;
  camera.minZ = .1;
  const ambient = new HemisphericLight('Terrace fill', new Vector3(0, 1, .4), scene);
  ambient.intensity = lightLevels[0];
  ambient.groundColor = new Color3(.30, .35, .30);
  const key = new DirectionalLight('Ivory key', new Vector3(.55, -.85, -.71), scene);
  key.diffuse = new Color3(1, .91, .75);
  key.intensity = lightLevels[1];
  const rim = new DirectionalLight('Jade rim', new Vector3(-.43, -.38, .85), scene);
  rim.diffuse = new Color3(.55, 1, .85);
  rim.intensity = lightLevels[2];
  return {engine,scene,camera};
}

export async function createModel(canvas, metadata, {source = './assets/swordsman.glb', observe = true} = {}) {
  const size = [canvas.width, canvas.height];
  const {engine,scene} = createWorkbenchScene(canvas,metadata.camera, {preserveDrawingBuffer: !observe});
  if (!observe) engine.setSize(...size);
  try {
    const loaded = await ImportMeshAsync(source, scene);
    const groups = new Map(loaded.animationGroups.map(group => [group.name, group]));
    for (const name of Object.keys(metadata.clips)) {
      if (!groups.has(name)) throw Error('GLB thiếu động tác ' + name);
    }
    const sword = scene.getNodeByName('Sword');
    const hand = scene.getNodeByName(metadata.hand);
    if (!sword || sword.parent !== hand) throw Error('Kiếm chưa được gắn đúng khớp tay.');
    const resize = observe ? new ResizeObserver(() => engine.resize()) : null;
    resize?.observe(canvas);
    if (!observe) await scene.whenReadyAsync();
    const weights = new Map();
    function draw(tracks) {
      for (const [name, state] of weights) {
        if (!tracks.some(track => track.name === name)) {
          state.stop();
          weights.delete(name);
        }
      }
      for (const track of tracks) {
        const state = groups.get(track.name);
        if (!weights.has(track.name)) {
          state.start(true, 0);
          state.pause();
          weights.set(track.name, state);
        }
        state.setWeightForAllAnimatables(track.weight);
        state.goToFrame(state.from + track.progress * (state.to - state.from), true);
      }
      scene.render();
    }
    return {
      draw,
      face(yaw) {
        const root = loaded.meshes[0];
        root.rotationQuaternion ??= Quaternion.Identity();
        root.rotationQuaternion.set(0, Math.sin(yaw / 2), 0, Math.cos(yaw / 2));
      },
      inspect() {
        const handMatrix = hand.computeWorldMatrix(true);
        const absolute = sword.computeWorldMatrix(true).getTranslation();
        const local = Vector3.TransformCoordinates(absolute, handMatrix.clone().invert());
        return {parent: sword.parent.name, activeMeshes: scene.getActiveMeshes().length, handLocal: local.asArray(),
          swordWorld: absolute.asArray(), webgl: engine.webGLVersion,
          renderer: engine.getGlInfo().renderer, animations: [...groups.keys()]};
      }
    };
  } catch (error) {
    engine.dispose();
    throw error;
  }
}
