import BackButton from "@/components/narration/BackButton";
import ContinueOverlay from "@/components/narration/ContinueOverlay";
import NarrationScreen from "@/components/narration/NarrationScreen";
import TextInputDialog from "@/components/narration/TextInputDialog";
import { canvas, Game, newLabel } from "@drincs/pixi-vn";
import { Rigby } from "@drincs/pixi-vn-rigby2d";
import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "../__root";

const MECHA_SKELETON =
    "https://raw.githubusercontent.com/DRincs-Productions/pixi-vn-rigby2d/v0.2.0/playground/public/mecha/mecha.json";
const MECHA_ATLAS =
    "https://raw.githubusercontent.com/DRincs-Productions/pixi-vn-rigby2d/v0.2.0/playground/public/mecha/mecha.atlas";

export const startLabel = newLabel("rigby2d/animation-sequence", [
    async () => {
        await Rigby.load(MECHA_SKELETON, MECHA_ATLAS);
        const mecha = new Rigby({
            skeleton: MECHA_SKELETON,
            atlas: MECHA_ATLAS,
            xAlign: 0.5,
            yAlign: 1,
            scale: 2,
        });
        canvas.add("mecha", mecha);
        mecha.playSequence(
            [
                ["walk", { loop: true, duration: 2 }],
                "attack_01",
                ["idle", { loop: true, duration: 1 }],
            ],
            {
                loop: true,
            },
        );
    },
]);

export const rigby2dAnimationSequenceRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/rigby2d/animation-sequence",
    loader: async ({ context }) => {
        canvas.app.renderer.resize(1440, 960);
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
