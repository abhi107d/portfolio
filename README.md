# Portfolio of Abhishek C

A 3D portfolio built with Three.js: <https://abhi107d.github.io/portfolio/>

![The scanner on the first screen](docs/preview.jpg)

Scrolling moves a camera through a small factory hall. Each station shows one kind of work I do, and the logic behind it runs in the browser:

| Station | What runs |
| --- | --- |
| 3D scanning | Gray code and phase-shift patterns are projected on an impeller. The point cloud is read back from a depth picture taken by the simulated camera, so hidden areas stay empty. |
| Inspection line | Each flange is photographed and measured: outer diameter, number of holes, damaged edge. The result decides whether the ejector fires. |
| Robot cell | A 6-axis arm with inverse kinematics. You can drive it with the pointer. The joint angles are packed into a Modbus RTU frame with a real CRC. |
| Board inspection | A camera on a gantry photographs the board tile by tile and compares it with a good board. Remove a component and it finds the gap. |
| Sign language | 21 hand points are turned into a sign with a simple rule on the finger positions. |

The machines are simulations made for this site. They use no customer data and no company code.

Below the stations are recordings and screenshots of software I work on (`docs/media/`). They are shown as examples of my work and are not free to reuse.

## Run it

```
npm install
npm run dev     # http://localhost:4173
npm test
npm run build   # writes docs/app.js
```

`docs/` is the published site. The source is in `src/`: `scan.js`, `line.js`, `robot.js`, `board.js` and `hand.js` are the stations, `vision.js` holds the image processing, `modbus.js` the protocol frames, and `main.js` the camera path.

The page respects the "reduce motion" setting and falls back to plain text when 3D is not available.

Fonts: Archivo and Martian Mono, both under the SIL Open Font License.
