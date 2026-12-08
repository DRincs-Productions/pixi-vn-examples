import BackButton from "@/components/narration/BackButton";
import ContinueOverlay from "@/components/narration/ContinueOverlay";
import NarrationScreen from "@/components/narration/NarrationScreen";
import TextInputDialog from "@/components/narration/TextInputDialog";
import { canvas, Game, newLabel } from "@drincs/pixi-vn";
import { Rigby } from "@drincs/pixi-vn-rigby2d";
import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "../__root";

const NILA_SKELETON =
    "https://raw.githubusercontent.com/DRincs-Productions/pixi-vn-rigby2d/v0.2.0/playground/public/nila/nila.skel";
const NILA_ATLAS =
    "https://raw.githubusercontent.com/DRincs-Productions/pixi-vn-rigby2d/v0.2.0/playground/public/nila/nila.atlas";

export const startLabel = newLabel("rigby2d/tracks", [
    async () => {
        await Rigby.load(NILA_SKELETON, NILA_ATLAS);
        const nila = new Rigby({
            skeleton: NILA_SKELETON,
            atlas: NILA_ATLAS,
            xAlign: 0.5,
            yAlign: 1,
            scale: 0.3,
            animation: "idle",
            loop: true,
        });
        canvas.add("nila", nila);
    },
    () => {
        // Track 1 plays on top of the idle animation on track 0.
        canvas.find<Rigby>("nila")?.setAnimation("wink", { trackIndex: 1, loop: true });
    },
    () => {
        canvas.find<Rigby>("nila")?.setAnimation("happy", { trackIndex: 1, loop: true, mix: 0.3 });
    },
    () => {
        canvas.find<Rigby>("nila")?.clearTrack(1);
    },
]);

export const rigby2dTracksRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/rigby2d/tracks",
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
