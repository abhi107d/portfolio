// What I do with every tool, and which tools each project joins. The names are the ones on the page.
export const TOOLS = {
  'STM32': 'I write its firmware in C: an encoder board that triggers the cameras, a depth sensor, and the ejectors of the grain sorter.',
  'Arduino': 'My first firmware for the gantry of the circuit board inspector, and the servos of my college robot arm.',
  'ESP32': 'Small use so far: I connected one to our PC software.',
  'Raspberry Pi': 'The computer inside the smart camera. I bring up new boards and build the system image.',
  'NVIDIA Jetson': 'Runs the smart camera software, and ran my defect models in the internship.',
  'Encoders': 'They tell how far the belt has moved, so every picture belongs to the right part.',
  'Sensors': 'Part sensors, a depth sensor for the height and an eddy current tester for the material.',
  'Camera triggers': 'The picture is taken at the moment the part is in front of the lens.',
  'I2C, UART, GPIO': 'How a board talks to its sensors, lights and valves.',

  'Basler Pylon': 'For Basler cameras. One camera layer in our software covers them and the other brands.',
  'Aravis, GenICam': 'For industrial cameras on Linux, also when the maker offers no Linux software.',
  'Line-scan cameras': 'They record falling parts and grains line by line, as one endless picture.',
  'OpenCV': 'In nearly everything I build: edges, contours, blobs, stitching, comparing with a good part.',
  'Calibration': 'Turns pixels into millimetres, using a sheet of dots.',
  'Measurement': 'Height, width, diameter and gaps of parts.',
  'Text and codes': 'Reads printed text, barcodes and QR codes.',
  '3D scanning': 'Stripes from a projector or a laser line become a point cloud.',

  'PyTorch': 'Prototypes of defect models during my internship.',
  'TensorFlow': 'The network that reads the signs in SIGN-BRIDGE.',
  'ONNX Runtime': 'Runs trained models inside our C++ programs.',
  'CUDA': 'Puts the models on the graphics card, so they keep up with the line.',
  'Detection': 'Finds where a part or a defect is.',
  'Classification': 'Says which kind it is.',
  'Segmentation': 'Marks a defect pixel by pixel.',
  'Anomaly detection': 'Learns only from good parts and reports whatever looks different.',

  'C++17': 'My main language. QualViz, the smart camera and the board inspector are written in it.',
  'C': 'Firmware for the STM32 and Arduino boards.',
  'Python': 'The 3D scanner, the update server, the monitoring app and test scripts.',
  'TypeScript': 'The web console of the smart camera.',
  'SQL': 'Results, users and batch records in SQLite.',
  'Multithreading': 'Cameras, inspection and the PLC link run side by side, so none waits for another.',
  'Linux': 'Most of our machines run Ubuntu. I set them up, tune the network and build the installer.',
  'Qt 5 and 6': 'Windows, live screens, charts and network code of the C++ programs.',
  'PySide6, PyQt6': 'Desktop programs in Python: the 3D scanner and the monitoring app.',
  'Django': 'The server that sends new versions to the machines.',
  'CMake, qmake': 'Build the C++ programs on Linux and Windows.',
  'Git': 'Every change, every day.',
  'GitLab CI/CD': 'Builds, packages and publishes a new version by itself, on build machines I set up.',
  'Docker': 'The basics: building an image and running it.',

  'Modbus RTU, ASCII, TCP': 'The link I use most between our software and a PLC, a robot or a sensor.',
  'SLMP': 'For Mitsubishi PLCs.',
  'EtherNet/IP': 'For the PLC of a five-camera machine that inspects battery terminals.',
  'RS-232, RS-485': 'Serial lines to PLCs, meters and sensors.',
  'Delta and INVT PLCs': 'I map the registers and write the programs: a Delta PLC in the grain sorter, an INVT PLC on the gantry of the circuit board inspector.',
  'Motion control': 'The motion controller of the circuit board inspector is an INVT PLC. Its program came from my Arduino firmware: homing, limits, speed, camera trigger and lights.',
  'Robots': 'I tested the link to a Mitsubishi robot controller, and a pick and place robot takes its position from our software.',

  'Debugging': 'I reproduce the fault, follow it through the logs and fix the cause, also on the running machine.',
  'Log analysis': 'My log analyser follows every part and shows where one was lost.',
  'Root cause analysis': 'The fix comes only after I know why it happened.',
  'gdb': 'Shows the exact line when a C++ program crashes.',
  'Simulators': 'They play the PLC, the encoder and the cameras, so the software can be tested without a machine.',
  'Automated tests': 'Python tests that check the Modbus link by themselves.',
};

const list = (text) => text.split(' | ');
export const PROJECTS = [
  {
    name: 'Inspection software',
    line: 'QualViz runs machines that inspect parts on a moving line. I work on all of it, from the camera trigger to the link with the PLC.',
    uses: list('STM32 | Encoders | Sensors | Camera triggers | I2C, UART, GPIO | Basler Pylon | Aravis, GenICam | OpenCV | Measurement | Text and codes | ONNX Runtime | CUDA | Detection | Classification | Segmentation | C++17 | C | Multithreading | Linux | Qt 5 and 6 | CMake, qmake | Git | Modbus RTU, ASCII, TCP | SLMP | EtherNet/IP | RS-232, RS-485 | Delta and INVT PLCs | Robots | Debugging | Log analysis | Root cause analysis | gdb | Simulators'),
  },
  {
    name: 'Smart camera',
    line: 'VizBot inspects on its own and is set up from a web browser. I rebuilt the software inside it and made the system image that sets up every new unit.',
    uses: list('Raspberry Pi | NVIDIA Jetson | I2C, UART, GPIO | OpenCV | ONNX Runtime | C++17 | TypeScript | SQL | Linux | Qt 5 and 6 | CMake, qmake | Git | Modbus RTU, ASCII, TCP | Debugging'),
  },
  {
    name: 'Circuit boards',
    line: 'A gantry moves the camera over the board. Its motion controller is an INVT PLC. I wrote the application and the program in the PLC.',
    uses: list('Camera triggers | Basler Pylon | Aravis, GenICam | OpenCV | Calibration | C++17 | Qt 5 and 6 | CMake, qmake | Git | Modbus RTU, ASCII, TCP | Delta and INVT PLCs | Motion control | Debugging'),
  },
  {
    name: '3D scanner',
    line: 'Stripe patterns or a laser line give the height of every point. I wrote the scanning programs and the calibration.',
    uses: list('Aravis, GenICam | OpenCV | Calibration | Measurement | 3D scanning | C++17 | Python | Qt 5 and 6 | PySide6, PyQt6 | Git'),
  },
  {
    name: 'Grain sorter',
    line: 'A camera sees the grain fall, and air nozzles blow out the bad ones. I wrote the program, the PLC logic and the firmware. It is still being tested.',
    uses: list('STM32 | Line-scan cameras | OpenCV | Calibration | C++17 | C | Qt 5 and 6 | Git | Modbus RTU, ASCII, TCP | Delta and INVT PLCs | Debugging'),
  },
  {
    name: 'Remote updates',
    line: 'A new version is built, packaged and sent to the chosen machines. A machine where it crashes goes back to the old one.',
    uses: list('C++17 | Python | Linux | Qt 5 and 6 | Django | Git | GitLab CI/CD'),
  },
  {
    name: 'Etching line',
    line: 'Freelance work for HAL. The program shows and records a line of 14 tanks. My part was the link to the PLC, a simulator for it and the installer.',
    uses: list('Python | SQL | PySide6, PyQt6 | Modbus RTU, ASCII, TCP | RS-232, RS-485 | Delta and INVT PLCs | Simulators | Automated tests'),
  },
  {
    name: 'Defect models',
    line: 'Prototypes that find surface defects, run on a Jetson Nano during my internship.',
    uses: list('NVIDIA Jetson | OpenCV | PyTorch | Detection | Python'),
  },
  {
    name: 'Sign language',
    line: 'SIGN-BRIDGE, my college project, turns sign language into text.',
    uses: list('OpenCV | TensorFlow | Classification | Python'),
  },
];
