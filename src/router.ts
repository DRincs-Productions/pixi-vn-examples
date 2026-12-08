import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { addCanvasComponentsRoute } from "./routes/canvas/add-canvas-components";
import { addImageContainerRoute } from "./routes/canvas/add-image-container";
import { addListenerGivenEventRoute } from "./routes/canvas/add-listener-given-event";
import { alignRoute } from "./routes/canvas/align";
import { blurinTransitionRoute } from "./routes/canvas/blurin-transition";
import { blurPulseRoute } from "./routes/canvas/blur-pulse";
import { bounceRoute } from "./routes/canvas/bounce";
import { chromaticAberrationRoute } from "./routes/canvas/chromatic-aberration";
import { desaturateRoute } from "./routes/canvas/desaturate";
import { dissolveTransitionRoute } from "./routes/canvas/dissolve-transition";
import { fadeRoute } from "./routes/canvas/fade";
import { fadeTransitionRoute } from "./routes/canvas/fade-transition";
import { filtersExampleRoute } from "./routes/canvas/filters-example";
import { flashinTransitionRoute } from "./routes/canvas/flashin-transition";
import { getCanvasComponentsRoute } from "./routes/canvas/get-canvas-components";
import { glitchRoute } from "./routes/canvas/glitch";
import { glitchinTransitionRoute } from "./routes/canvas/glitchin-transition";
import { glowPulseRoute } from "./routes/canvas/glow-pulse";
import { heredityFactorRoute } from "./routes/canvas/heredity-factor";
import { hopRoute } from "./routes/canvas/hop";
import { imageSpriteAddRoute } from "./routes/canvas/image-sprite-add";
import { imageSpriteShowRoute } from "./routes/canvas/image-sprite-show";
import { irisinTransitionRoute } from "./routes/canvas/irisin-transition";
import { mirrorRoute } from "./routes/canvas/mirror";
import { motionSequenceRoute } from "./routes/canvas/motion-sequence";
import { animatorKitRoute } from "./routes/canvas/animatorkit";
import { moveRoute } from "./routes/canvas/move";
import { moveinTransitionRoute } from "./routes/canvas/movein-transition";
import { noisedissolveinTransitionRoute } from "./routes/canvas/noisedissolvein-transition";
import { nodRoute } from "./routes/canvas/nod";
import { performanceRoute } from "./routes/canvas/performance";
import { persistentFiltersExampleRoute } from "./routes/canvas/persistent-filters-example";
import { pinchinTransitionRoute } from "./routes/canvas/pinchin-transition";
import { pixelateinTransitionRoute } from "./routes/canvas/pixelatein-transition";
import { positionWithPercentageRoute } from "./routes/canvas/position-with-percentage";
import { pulseRoute } from "./routes/canvas/pulse";
import { punchRoute } from "./routes/canvas/punch";
import { pushinTransitionRoute } from "./routes/canvas/pushin-transition";
import { radialBlurRoute } from "./routes/canvas/radial-blur";
import { removeAllCanvasComponentsRoute } from "./routes/canvas/remove-all-canvas-components";
import { removeCanvasComponentsRoute } from "./routes/canvas/remove-canvas-components";
import { rippleinTransitionRoute } from "./routes/canvas/ripplein-transition";
import { rotateRoute } from "./routes/canvas/rotate";
import { sequenceRoute } from "./routes/canvas/sequence";
import { shakeRoute } from "./routes/canvas/shake";
import { shockwaveRoute } from "./routes/canvas/shockwave";
import { showImageContainerRoute } from "./routes/canvas/show-image-container";
import { splitinTransitionRoute } from "./routes/canvas/splitin-transition";
import { swayRoute } from "./routes/canvas/sway";
import { textCanvasRoute } from "./routes/canvas/text-canvas";
import { textCanvasStyleRoute } from "./routes/canvas/text-canvas-style";
import { twistinTransitionRoute } from "./routes/canvas/twistin-transition";
import { tvinTransitionRoute } from "./routes/canvas/tvin-transition";
import { vignettePulseRoute } from "./routes/canvas/vignette-pulse";
import { warpinTransitionRoute } from "./routes/canvas/warpin-transition";
import { wiggleRoute } from "./routes/canvas/wiggle";
import { wipeinTransitionRoute } from "./routes/canvas/wipein-transition";
import { zoomRoute } from "./routes/canvas/zoom";
import { zoominTransitionRoute } from "./routes/canvas/zoomin-transition";
import { choiceMenusRoute } from "./routes/narration/choice-menus";
import { inkCanvasBasicRoute } from "./routes/ink/canvas/basic";
import { inkShowComponentRoute } from "./routes/ink/canvas/show-component";
import { inkShowContainerRoute } from "./routes/ink/canvas/show-container";
import { inkCharacterDialogueTextRoute } from "./routes/ink/character/dialogue-text";
import { inkCharacterDialogueRoute } from "./routes/ink/character/dialogue";
import { inkCharacterEditRoute } from "./routes/ink/character/edit";
import { inkCharacterEmotionsRoute } from "./routes/ink/character/emotions";
import { inkGettingStartedRoute } from "./routes/ink/getting-started";
import { inkInputRoute } from "./routes/ink/input";
import { inkCssRoute } from "./routes/ink/markup/css";
import { inkMarkdownAdvancedRoute } from "./routes/ink/markup/markdown-advanced";
import { inkMarkdownRoute } from "./routes/ink/markup/markdown";
import { inkNewLinesRoute } from "./routes/ink/markup/new-lines";
import { inkCallRoute } from "./routes/ink/narration/call";
import { inkContinueRoute } from "./routes/ink/narration/continue";
import { inkJumpRoute } from "./routes/ink/narration/jump";
import { inkPauseRoute } from "./routes/ink/narration/pause";
import { inkSoundRoute } from "./routes/ink/sound";
import { live2dExpressionRoute } from "./routes/live2d/expression";
import { live2dMotionRoute } from "./routes/live2d/motion";
import { live2dMotionJsRoute } from "./routes/live2d/motion-js";
import { live2dShowRoute } from "./routes/live2d/show";
import { live2dStopMotionsRoute } from "./routes/live2d/stop-motions";
import { minigameSnakeRoute } from "./routes/minigame/snake";
import { rigby2dShowRoute } from "./routes/rigby2d/show";
import { rigby2dAnimationRoute } from "./routes/rigby2d/animation";
import { rigby2dTracksRoute } from "./routes/rigby2d/tracks";
import { rigby2dAnimejsRoute } from "./routes/rigby2d/animejs";
import { rigby2dAnimationSequenceRoute } from "./routes/rigby2d/animation-sequence";
import { rigby2dClearTracksRoute } from "./routes/rigby2d/clear-tracks";
import { spineAnimationRoute } from "./routes/spine/animation";
import { spineAnimationSequenceRoute } from "./routes/spine/animation-sequence";
import { spineClearTracksRoute } from "./routes/spine/clear-tracks";
import { spineIdleRoute } from "./routes/spine/idle";
import { spineMotionRoute } from "./routes/spine/motion";
import { spineSkinRoute } from "./routes/spine/skin";
import { choicesAlreadyMadeRoute } from "./routes/narration/choices-already-made";
import { currentDialogueRoute } from "./routes/narration/current-dialogue";
import { dialogueGlueRoute } from "./routes/narration/dialogue-glue";
import { inputPromptRoute } from "./routes/narration/input-prompt";
import { returningDifferentStepListsRoute } from "./routes/narration/returning-different-step-lists";
import { soundRoute } from "./routes/sound/sound";
import { animatedSpriteShowRoute } from "./routes/animated-sprite/animated-sprite-show";
import { animatedSpriteAddRoute } from "./routes/animated-sprite/animated-sprite-add";
import { animatedSpritePlayPauseRoute } from "./routes/animated-sprite/animated-sprite-play-pause";
import { animatedSpriteFramesRoute } from "./routes/animated-sprite/animated-sprite-frames";
import { animatedSpriteDurationsRoute } from "./routes/animated-sprite/animated-sprite-durations";
import { videoSpriteAddRoute } from "./routes/video/video-sprite-add";
import { videoSpriteLoopingRoute } from "./routes/video/video-sprite-looping";
import { videoSpritePlayPauseRoute } from "./routes/video/video-sprite-play-pause";
import { videoSpriteRestartRoute } from "./routes/video/video-sprite-restart";
import { videoSpriteShowRoute } from "./routes/video/video-sprite-show";
import { rootRoute } from "./routes/__root";

export const queryClient = new QueryClient();

const routeTree = rootRoute.addChildren([
    // narration
    currentDialogueRoute,
    dialogueGlueRoute,
    returningDifferentStepListsRoute,
    choiceMenusRoute,
    inputPromptRoute,
    choicesAlreadyMadeRoute,
    // canvas
    performanceRoute,
    moveRoute,
    animatorKitRoute,
    rotateRoute,
    fadeRoute,
    zoomRoute,
    mirrorRoute,
    sequenceRoute,
    motionSequenceRoute,
    heredityFactorRoute,
    dissolveTransitionRoute,
    fadeTransitionRoute,
    moveinTransitionRoute,
    pushinTransitionRoute,
    zoominTransitionRoute,
    wipeinTransitionRoute,
    irisinTransitionRoute,
    splitinTransitionRoute,
    flashinTransitionRoute,
    blurinTransitionRoute,
    pixelateinTransitionRoute,
    filtersExampleRoute,
    persistentFiltersExampleRoute,
    glitchinTransitionRoute,
    twistinTransitionRoute,
    warpinTransitionRoute,
    rippleinTransitionRoute,
    noisedissolveinTransitionRoute,
    tvinTransitionRoute,
    pinchinTransitionRoute,
    bounceRoute,
    pulseRoute,
    hopRoute,
    wiggleRoute,
    nodRoute,
    swayRoute,
    punchRoute,
    glitchRoute,
    chromaticAberrationRoute,
    shockwaveRoute,
    radialBlurRoute,
    blurPulseRoute,
    vignettePulseRoute,
    desaturateRoute,
    glowPulseRoute,
    positionWithPercentageRoute,
    alignRoute,
    imageSpriteShowRoute,
    imageSpriteAddRoute,
    showImageContainerRoute,
    addImageContainerRoute,
    addCanvasComponentsRoute,
    getCanvasComponentsRoute,
    removeCanvasComponentsRoute,
    removeAllCanvasComponentsRoute,
    addListenerGivenEventRoute,
    shakeRoute,
    textCanvasRoute,
    textCanvasStyleRoute,
    // animated sprite
    animatedSpriteShowRoute,
    animatedSpriteAddRoute,
    animatedSpritePlayPauseRoute,
    animatedSpriteFramesRoute,
    animatedSpriteDurationsRoute,
    // video
    videoSpriteShowRoute,
    videoSpriteAddRoute,
    videoSpritePlayPauseRoute,
    videoSpriteLoopingRoute,
    videoSpriteRestartRoute,
    // sound
    soundRoute,
    // spine
    spineIdleRoute,
    spineSkinRoute,
    spineAnimationRoute,
    spineMotionRoute,
    spineAnimationSequenceRoute,
    spineClearTracksRoute,
    // rigby2d
    rigby2dShowRoute,
    rigby2dAnimationRoute,
    rigby2dTracksRoute,
    rigby2dAnimejsRoute,
    rigby2dAnimationSequenceRoute,
    rigby2dClearTracksRoute,
    // live2d
    live2dShowRoute,
    live2dMotionRoute,
    live2dExpressionRoute,
    live2dMotionJsRoute,
    live2dStopMotionsRoute,
    // minigame
    minigameSnakeRoute,
    // ink
    inkGettingStartedRoute,
    inkCharacterDialogueRoute,
    inkCharacterDialogueTextRoute,
    inkCharacterEditRoute,
    inkCharacterEmotionsRoute,
    inkJumpRoute,
    inkCallRoute,
    inkPauseRoute,
    inkInputRoute,
    inkContinueRoute,
    inkNewLinesRoute,
    inkMarkdownRoute,
    inkMarkdownAdvancedRoute,
    inkCssRoute,
    inkShowComponentRoute,
    inkShowContainerRoute,
    inkCanvasBasicRoute,
    inkSoundRoute,
]);

export const router = createRouter({
    routeTree,
    context: { queryClient },
});

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router;
    }
}
