import { useRef, useEffect, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { LoopOnce, LoopRepeat } from "three";
import type { Group, AnimationAction, AnimationMixer } from "three";

type AnimationPhase = "walking" | "turning" | "idle" | "waving" | "idle1";

const START_X = 6;
const END_X = 0;
const IDLE_DURATION = 3.0;
const WAVING_DURATION = 2.0;
const CROSSFADE_DURATION = 0.5;
const TURN_DURATION = 0.6;
const WALK_ROTATION_Y = -Math.PI / 2;
const FACE_ROTATION_Y = 0;

export function useCharacterAnimation(
  actions: Record<string, AnimationAction | null>,
  mixer: AnimationMixer,
  groupRef: React.RefObject<Group | null>,
) {
  const phaseRef = useRef<AnimationPhase>("walking");
  const idleTimerRef = useRef(0);
  const elapsedRef = useRef(0);
  const walkTimeRef = useRef(3);
  const turnTimerRef = useRef(0);
  const wavingTimerRef = useRef(0);

  const transitionToTurning = useCallback(() => {
    const walkAction = actions["walking"];
    if (walkAction) {
      walkAction.fadeOut(CROSSFADE_DURATION);
    }

    const idleAction = actions["idle"];
    if (idleAction) {
      idleAction.reset().fadeIn(CROSSFADE_DURATION).play();
      idleAction.setLoop(LoopRepeat, Infinity);
    }

    const group = groupRef.current;
    if (group) {
      group.position.x = END_X;
    }

    phaseRef.current = "turning";
    turnTimerRef.current = 0;
  }, [actions, groupRef]);

  const transitionToWaving = useCallback(() => {
    const idleAction = actions["idle"];
    if (idleAction) {
      idleAction.fadeOut(CROSSFADE_DURATION);
    }

    const wavingAction = actions["wawing"];
    if (wavingAction) {
      wavingAction.reset().fadeIn(CROSSFADE_DURATION).play();
      wavingAction.setLoop(LoopRepeat, Infinity);
    }

    phaseRef.current = "waving";
    wavingTimerRef.current = 0;
  }, [actions]);

  const transitionToIdle1 = useCallback(() => {
    const wavingAction = actions["wawing"];
    if (wavingAction) {
      wavingAction.fadeOut(CROSSFADE_DURATION);
    }

    const idle1Action = actions["idle1"];
    if (idle1Action) {
      idle1Action.reset().fadeIn(CROSSFADE_DURATION).play();
      idle1Action.setLoop(LoopRepeat, Infinity);
      idle1Action.timeScale = 0.5;
    }

    phaseRef.current = "idle1";
  }, [actions]);

  // Walking animatsiyasini 1 marta o'ynatish
  useEffect(() => {
    const walkAction = actions["walking"];
    if (walkAction) {
      const clipDuration = walkAction.getClip().duration;
      walkTimeRef.current = clipDuration;

      walkAction.reset();
      walkAction.setLoop(LoopOnce, 1);
      walkAction.clampWhenFinished = true;
      walkAction.play();
    }

    return () => {
      mixer.stopAllAction();
    };
  }, [actions, mixer]);

  // Walking tugaganda turning ga o'tish
  useEffect(() => {
    const onFinished = (e: { action: AnimationAction }) => {
      if (e.action === actions["walking"]) {
        transitionToTurning();
      }
    };
    mixer.addEventListener("finished", onFinished);
    return () => {
      mixer.removeEventListener("finished", onFinished);
    };
  }, [mixer, actions, transitionToTurning]);

  useFrame((_state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    switch (phaseRef.current) {
      case "walking": {
        elapsedRef.current += delta;
        const t = Math.min(elapsedRef.current / walkTimeRef.current, 1);
        const eased = 1 - Math.pow(1 - t, 3);

        group.position.x = START_X + (END_X - START_X) * eased;
        break;
      }

      case "turning": {
        turnTimerRef.current += delta;
        const turnT = Math.min(turnTimerRef.current / TURN_DURATION, 1);
        const turnEased = turnT * turnT * (3 - 2 * turnT);

        group.rotation.y =
          WALK_ROTATION_Y + (FACE_ROTATION_Y - WALK_ROTATION_Y) * turnEased;

        if (turnT >= 1) {
          group.rotation.y = FACE_ROTATION_Y;
          phaseRef.current = "idle";
          idleTimerRef.current = 0;
        }
        break;
      }

      case "idle": {
        idleTimerRef.current += delta;
        if (idleTimerRef.current >= IDLE_DURATION) {
          transitionToWaving();
        }
        break;
      }

      case "waving": {
        wavingTimerRef.current += delta;
        if (wavingTimerRef.current >= WAVING_DURATION) {
          transitionToIdle1();
        }
        break;
      }

      case "idle1":
        break;
    }
  });
}
