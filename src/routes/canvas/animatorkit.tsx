import { Assets, canvas, Game, narration, newLabel, showImage } from "@drincs/pixi-vn";
import { createRoute } from "@tanstack/react-router";
import BackButton from "@/components/narration/BackButton";
import ContinueOverlay from "@/components/narration/ContinueOverlay";
import NarrationScreen from "@/components/narration/NarrationScreen";
import TextInputDialog from "@/components/narration/TextInputDialog";
import { rootRoute } from "../__root";

// A literal `id` in the object of the call lets the AnimatorKit editor list the animation and save changes back here.
const startLabel = newLabel("canvas/animatorkit", [
    async () => {
        await showImage("hero", "eggHead", { x: 400, y: 300, anchor: 0.5 });
        canvas.animate("hero", {
            id: "canvas/animatorkit - hero lift",
            y: 180,
            duration: 0.8,
            ease: "outQuad",
        });
        narration.dialogue = {
            text: 'Open the AnimatorKit editor: "canvas/animatorkit - hero lift" can be edited and saved.',
        };
    },
    async () => {
        canvas
            .timeline({ id: "canvas/animatorkit - hero dance", loop: true, alternate: true })
            .add("hero", { id: "canvas/animatorkit - hero slides", x: 600, duration: 0.8 })
            .add("hero", { id: "canvas/animatorkit - hero spins", angle: 45, duration: 0.8 }, "<<")
            .play();
        narration.dialogue = {
            text: "A timeline: the editor saves its settings and each step, including its position.",
        };
    },
]);

export const animatorKitRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/canvas/animatorkit",
    loader: async ({ context }) => {
        await Assets.loadBundle("images");
        Game.onEnd(async () => {
            await Game.start(startLabel, {});
            await context.queryClient.invalidateQueries();
        });
        await Game.start(startLabel, {});
        await context.queryClient.invalidateQueries();
    },
    component: () => (
        <ContinueOverlay>
            <NarrationScreen />
            <TextInputDialog />
            <div className="absolute top-3 left-3 z-10">
                <BackButton />
            </div>
        </ContinueOverlay>
    ),
});
