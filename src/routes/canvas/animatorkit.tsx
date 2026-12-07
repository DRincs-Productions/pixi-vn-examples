import { fromAnimeAnimation } from "@drincs/pixi-vn/animejs";
import { animate, type AnimationParams, type TargetsParam } from "animejs";
import { Assets, canvas, Game, narration, newLabel, showImage } from "@drincs/pixi-vn";
import { createRoute } from "@tanstack/react-router";
import BackButton from "@/components/narration/BackButton";
import ContinueOverlay from "@/components/narration/ContinueOverlay";
import NarrationScreen from "@/components/narration/NarrationScreen";
import TextInputDialog from "@/components/narration/TextInputDialog";
import { rootRoute } from "../__root";

// Keep the options inline so AnimatorKit can save changes back to this call.
function heroLift<T>(target: TargetsParam, animate: (target: TargetsParam, params: AnimationParams) => T) {
    return animate(target, {
        id: "Hero lift",
        y: 180,
        duration: 800,
        ease: "outQuad",
    });
}

const startLabel = newLabel("canvas/animatorkit", [
    async () => {
        const hero = await showImage("hero", "eggHead", { x: 400, y: 300, anchor: 0.5 });
        const preview = heroLift(hero, animate);
        hero.once("destroyed", () => preview.cancel());
        narration.dialogue = { text: "Native Anime.js preview. Continue to run the same animation with canvas.animate." };
    },
    async () => {
        canvas.remove("hero");
        const hero = await showImage("hero", "eggHead", { x: 400, y: 300, anchor: 0.5 });
        const { keyframes, options } = heroLift(hero, (_, parameters) => fromAnimeAnimation(parameters));
        canvas.animate("hero", keyframes, options);
        narration.dialogue = { text: "Pixi’VN converted the saved timing to seconds and tracks this animation in game history." };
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
