import BackButton from "@/components/narration/BackButton";
import ContinueOverlay from "@/components/narration/ContinueOverlay";
import NarrationScreen from "@/components/narration/NarrationScreen";
import TextInputDialog from "@/components/narration/TextInputDialog";
import { Assets, canvas, Game, newLabel, showImage, transitions } from "@drincs/pixi-vn";
import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "../__root";

export const startLabel = newLabel("canvas/heredity-factor", [
    async () => {
        const alien = await showImage("alien", "eggHead", { anchor: 0.5, align: 0.5 });

        canvas.animate(alien, { angle: 360, duration: 5, loop: true });
        canvas.animate(alien, {
            xAlign: [0, 1, 1, 0, 0],
            yAlign: [0, 0, 1, 1, 0],
            loop: true,
            duration: 10,
        });
    },
    async () => await showImage("alien", "flowerTop"),
    async () => await transitions.showWithDissolve({ alias: "alien", component: "helmlok" }),
    async () => await transitions.showWithFade({ alias: "alien", component: "skully" }),
    async () =>
        await transitions.moveIn(
            { alias: "alien", component: "eggHead" },
            { animateOldComponentOut: true },
        ),
    async () =>
        await transitions.zoomIn(
            { alias: "alien", component: "flowerTop" },
            { animateOldComponentOut: true },
        ),
    async () => await transitions.pushIn({ alias: "alien", component: "helmlok" }),
    async () => await transitions.wipeIn({ alias: "alien", component: "skully" }, { angle: 45 }),
    async () => await transitions.irisIn({ alias: "alien", component: "eggHead" }),
    async () =>
        await transitions.splitIn(
            { alias: "alien", component: "flowerTop" },
            { orientation: "horizontal" },
        ),
    async () => await transitions.flashIn({ alias: "alien", component: "helmlok" }),
    async () => await transitions.blurIn({ alias: "alien", component: "skully" }),
    async () => await transitions.pixelateIn({ alias: "alien", component: "eggHead" }),
]);

export const heredityFactorRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/canvas/heredity-factor",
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
