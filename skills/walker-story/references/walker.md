# Walker: a subject that moves as you scroll

One pinned screen. Scrolling scrubs a short clip that has been cut into still frames, so the subject walks, turns or unfolds exactly as far as the reader has scrolled, and freezes when they stop.

Use it when the movement is the point (an animal, a person, a product turning). It costs one clip and no 3D work. For depth between still layers use the Layers route instead.

## 1. Pick the clip

- The subject itself must move. A locked pose with a moving camera reads as a sliding photo.
- It should **enter the frame and leave it**. Check the first and last frames before anything else.
- Steady camera, one direction of travel, the whole body in frame, licence that allows the use. Record the source URL and licence with the project.
- Watch every candidate clip at several points. A thumbnail hides frozen holds and clipped tails.

When no clip has both ends:

- Missing exit: keep a frame with no subject in it and pan the camera past the subject, filling the new area from that empty plate (mirrored and cross-faded). Mirroring works for foliage and texture and fails on anything with letters or a clear left and right.
- Clipped part (a tail, a foot): cut it from a sister clip with an image matte (for example the `isnet-general-use` model in rembg) and graft it on. On a small server turn onnxruntime's memory arena off.

Say in the handoff which parts are filmed and which are made. A synthetic exit is never presented as footage.

## 2. Cut the frames

```sh
python3 skills/walker-story/walker/frames.py clip.mp4 site/one --frames 115 --focus 0.5
```

It writes `f/` (1440x810) and `m/` (840x630, 4:3) as webp and prints the `data-count`. Frames are chosen by cumulative motion, so pauses drop out.

- **Too slow per swipe?** Shorten the section (`--run`), or cut fewer frames out of dead time. 300vh for about 115 frames moves briskly.
- **Weight:** one set per visitor. About 7 MB desktop and 4.5 MB phone is the working ceiling for one scene. Frames load only near the screen.

## 3. Put it on the page

Copy `skills/walker-story/walker/walker.js` and `walker.css`. The markup is in the header of `walker.js` and in `skills/walker-story/walker/chapter.example.html`. Give the canvas an `aria-label` that says what happens. Headline and copy are real text over the canvas, never inside the frames, and only if the scene needs them.

What the engine already does: caps the canvas at 2x pixels and 1920 wide, loads coarse to fine so scrubbing works early, draws the nearest loaded frame, eases slightly then stops dead, switches to the 4:3 set on tall screens, and shows one still (`data-still`) with no pinning under reduced motion.

## 4. Prove it

```sh
python3 -m http.server -d site 8000 &
python3 skills/walker-story/walker/verify.py http://localhost:8000/index.html
```

Then look at screenshots of the start, middle and end on desktop and phone: enters, whole in frame, leaves. A passing script does not prove that. A real iPhone (Safari) check is still a person's job; say so if it has not happened.
