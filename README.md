# Portfolio of Abhishek C

A 3D portfolio built with Three.js: <https://abhi107d.github.io/portfolio/>

![The VizBot smart camera on the first screen](docs/preview.jpg)

The start page shows a low-poly portrait that looks at the pointer, next to VizBot, the smart camera I work on. The camera is modelled in code. Scrolling takes it apart: the lens, cut open to show its glass and aperture blades, then the front plate, the filter, the sensor board, the processor board and the housing. A slider closes the aperture and changes the picture on the sensor. The view then goes through the lens into a small factory hall. Each station shows one kind of work I do, and the logic behind it runs in the browser:

| Station | What runs |
| --- | --- |
| 3D scanning | Gray code and phase-shift patterns are projected on an impeller. The point cloud is read back from a depth picture taken by the simulated camera, so hidden areas stay empty. |
| Inspection line | Each flange is photographed and measured: outer diameter, number of holes, damaged edge. The result decides whether the ejector fires, and rejected parts fall into the crate as rigid bodies. |
| Grain sorter | Grains fall past a line-scan camera. The picture grows line by line, each grain is found and judged from its pixels, and one of 24 air nozzles is timed to blow the bad ones out. |
| Robot cell | A 6-axis arm with inverse kinematics carries parts from one tray to the other. You can drive it with the pointer. The joint angles are packed into a Modbus RTU frame with a real CRC. |
| Board inspection | A camera on a gantry photographs the board tile by tile and compares it with a good board. Remove a component and it finds the gap. |
| Sign language | 21 hand points are turned into a sign with a simple rule on the finger positions. |
| Experience | Gauge blocks, each as tall as the time it stands for, and a height gauge that measures them while you scroll. The newest block grows by one plate a month, and the rim around one of its plates is a freelance project of that month. |

The machines are simulations made for this site. They use no customer data and no company code.

Between the stations and the experience are recordings and screenshots of software I work on (`docs/media/`). They are shown as examples of my work and are not free to reuse.

Five smaller projects are small 3D scenes that you can play with: a laser that turns metal parts into height maps, a machine simulator with faults you can switch on, an update server with six machines, two sensors beside a belt, and a servo arm that copies a hand. One hidden canvas draws all five, and only the ones on the screen run. At the end, a wiring board shows which tools each project used and what I use every tool for.

## Run it

```
npm install
npm run dev     # http://localhost:4173
npm test
npm run build   # writes the scripts in docs/: app.js first, then the 3D part
node scripts/glide.mjs 1530x684   # with the server running: scrolls the page and reports any jump of the 3D view
node scripts/swipe.mjs 390x664    # goes through the page on a phone by finger, touchpad, wheel and keys: one swipe, one view
node scripts/early.mjs 390x664    # swipes before the script of the page has arrived
node scripts/stills.mjs           # makes the still pictures of the smaller projects again
```

`docs/` is the published site. The source is in `src/`: `eye.js` and `lens.js` are the camera, `scan.js`, `line.js`, `sort.js`, `robot.js`, `board.js` and `hand.js` are the stations, `vision.js` holds the image processing, `modbus.js` the protocol frames, `pile.js` the physics of the falling parts, `me.js` the portrait (made with `tools/portrait/`), `gauge.js` and `years.js` the experience, `demos.js` the smaller projects (`studio.js` and `ink.js` draw them, the scenes are `laser.js`, `faults.js`, `update.js`, `sensors.js` and `servo.js`), `tools.js`, `tools.data.js` and `wires.js` the wiring board, `light.js` and `picture.js` the lighting, and `main.js` the path through the page. `page.js` starts first and is small: it measures the page (`layout.js`) and takes over the swipes (`stops.js`), then it loads the 3D part.

The page measures how fast the computer draws and picks its picture quality to match. On phones the models fill the screen and the words come in two steps below them. There one swipe moves the page by exactly one view, however fast it is, and the same goes for a touchpad, a mouse wheel and the arrow keys. This works before the 3D part has loaded: until `app.js` is there, a few lines in `index.html` hold the page still and keep the swipe. And the scenes are built only while the page stands still (`src/rest.js`), so no swipe has to wait for them. On a PC, where the page scrolls freely, a scene that is needed is built at once. The page respects the "reduce motion" setting and falls back to text and pictures when 3D is not available.

Fonts: Archivo and Martian Mono, both under the SIL Open Font License.
