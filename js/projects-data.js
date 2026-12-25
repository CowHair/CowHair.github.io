// Every project card and detail page is built from this list.
// Fill in "role" to show a "My part" paragraph.
// Gallery items, in the order shown:
//   { "image": "assets/images/photo.jpg", "caption": "..." }
//   { "video": "assets/videos/clip.mp4", "poster": "assets/videos/clip.jpg", "caption": "..." }
//   { "youtube": "VIDEO_ID", "caption": "..." }
// The first image is also the picture on the project card.
const PROJECTS = [
  {
    "id": "cansat",
    "title": "Can-size Satellite",
    "meta": "Firmware lead · team of 6 · 2026",
    "summary": "A can-sized satellite that relays emergency signals from a custom hiker radio to a ground station.",
    "stat": "1st place in Canada",
    "role": "",
    "link": "https://github.com/CowHair/YannyOrLora",
    "art": "",
    "overview": "Built for the CanSat design challenge. A hiker without phone coverage sends a message from a handheld radio, and the CanSat passes it on to a ground station.",
    "features": [
      "I led firmware on a team of six",
      "Won First place in Canada",
      "Emergency messages travel over LoRa radio",
      "Invited to Eurpean Space Agency in Amsterdam to represent Canada",
      "Presented in person to European Space Agency engineers"
    ],
    "tech": [
      "Embedded firmware",
      "LoRa",
      "Radio communication"
    ],
    "gallery": [
      {
        "video": "assets/videos/cansat-launch.mp4",
        "poster": "assets/videos/cansat-launch.jpg",
        "caption": "Launch day: the rocket lifting off."
      },
      {
        "image": "assets/images/IMG_8342.jpg",
        "caption": "The CanSat without lid."
      },
      {
        "image": "assets/images/IMG_8351.jpg",
        "caption": "Inside the CanSat."
      },
      {
        "image": "assets/images/cansat-and-its-ground-radio-hardware.jpg",
        "caption": "The CanSat beside our ground radio hardware."
      },
      {
        "image": "assets/images/radio-electronics.jpg",
        "caption": "The radio electronics."
      },
      {
        "image": "assets/images/IMG_8391.jpg",
        "caption": "Photo beside the rocket."
      },
      {
        "image": "assets/images/TeamMainPhoto.jpg",
        "caption": "Team Photo."
      },
    ]
  },
  {
    "id": "black-hole",
    "title": "Black hole lensing simulator",
    "meta": "C++ and OpenGL · 2026",
    "summary": "A real-time simulator showing how a black hole bends light.",
    "stat": "One light ray traced per pixel",
    "role": "",
    "link": "https://github.com/CowHair/Gravitational_Lensing_Simulator",
    "art": "",
    "overview": "Traces light through Schwarzschild spacetime in a fragment shader to draw the shadow, photon ring and Einstein rings.",
    "features": [
      "Adaptive step sizes with a switchable Euler or RK4 integrator",
      "Orbit camera and toggles for sky, disk and object",
      "A 2D CPU prototype checked the physics before moving to the GPU"
    ],
    "tech": [
      "C++",
      "OpenGL",
      "GLSL"
    ],
    "gallery": [
      {
        "image": "assets/images/simulator-render-of-a-black-hole.jpg",
        "caption": "The accretion disk bent around the black hole’s shadow."
      },
      {
        "image": "assets/images/lensing-of-a-chessboard-sky.jpg",
        "caption": "A chessboard sky makes the bending of light easy to see."
      }
    ]
  },
  {
    "id": "kinesis",
    "title": "Kinesis",
    "meta": "Wearable and web app",
    "summary": "An exercise tracker that pairs a wrist sensor with your camera to follow your reps.",
    "stat": "Motion sensor plus camera tracking",
    "role": "",
    "link": "https://github.com/CowHair/Kinesis",
    "art": "",
    "overview": "An Arduino wearable sends motion data over Bluetooth to a web app, which also watches your pose through the camera.",
    "features": [
      "Guided exercises such as arm rainbows, bicep curls and squats",
      "Calibrates the range of motion for each person",
      "Tracks user's movement using TensorFlow",
      "Heart rate sensor and small OLED display on the hardware"
    ],
    "tech": [
      "Arduino Nano",
      "Bluetooth LE",
      "React",
      "TypeScript",
      "TensorFlow.js"
    ],
    "gallery": [
      {
        "video": "assets/videos/DemoKinesis.mp4",
        "caption": "Demonstration of Kinesis."
      },
      {
        "image": "assets/images/kinesisdevice.png",
        "caption": "Kinesis wrist device."
      },
      {
        "image": "assets/images/webapp.png",
        "caption": "Kinesis webapp."
      },
      {
        "image": "assets/images/3-4ec4825b.jpg",
        "caption": "Photo of myself wearing the wrist device."
      }
    ]
  },
  // {
  //   "id": "rfid",
  //   "title": "RFID/NFC testing device",
  //   "meta": "Embedded security · 2026 to present",
  //   "summary": "A low-cost, open-source alternative to the Flipper Zero for RFID and NFC research.",
  //   "stat": "5-button on-device controls",
  //   "role": "",
  //   "link": "",
  //   "art": "  .--------.\n  | ((( )))|\n  |  RFID  |\n  | o o o  |\n  '--------'",
  //   "overview": "A handheld tool for studying how contactless cards work and where they are weak.",
  //   "features": [
  //     "Card reading and emulation with a PN532 module",
  //     "MIFARE Classic analysis using known encryption keys",
  //     "Custom wiring and buttons for on-device navigation"
  //   ],
  //   "tech": [
  //     "C/C++",
  //     "Arduino",
  //     "PN532"
  //   ],
  //   "gallery": []
  // },
  {
    "id": "grabbit",
    "title": "Grabbit",
    "meta": "HersHack winner · wearable safety prototype",
    "summary": "A hair claw clip designed for woman safety to record evidence and call for help when triggered.",
    "stat": "1st place at HersHack",
    "role": "",
    "link": "https://github.com/CowHair/Grabbit",
    "art": "",
    "overview": "A wearable that captures tamper-resistant evidence and pairs it with legal and survivor care guidance.",
    "features": [
      "Button and on-device scream detection",
      "Camera and microphone to record when system is triggered",
      "Connect phone app through bluetooth",
      "GPS tracking and custome safe word",
      "SHA-256 manifests show if files were changed"
    ],
    "tech": [
      "ESP32",
      "Bluetooth LE",
      "Edge Impulse",
      "FastAPI",
      "React"
    ],
    "gallery": [
      {
        "image": "assets/images/hairclip.png",
        "caption": "Wearable Grabbit device."
      },
      {
        "image": "assets/images/teamwithdevice.png",
        "caption": "Wearable Grabbit device."
      },
      {
        "image": "assets/images/device.png",
        "caption": "Wearable Grabbit device."
      },
      {
        "image": "assets/images/pitching.png",
        "caption": "Pitching to the judges."
      },
      {
        "image": "assets/images/hershackworking.png",
        "caption": "Working on Grabbit."
      },
      {
        "image": "assets/images/teamherhacks.png",
        "caption": "Team winning image."
      }
    ]
  },
  {
    "id": "scootsense",
    "title": "ScootSense",
    "meta": "Hack the Valley",
    "summary": "A kick scooter turned into a moving sensor for potholes, air pollution and litter.",
    "stat": "Motion sampled 50 times a second",
    "role": "",
    "link": "https://github.com/CowHair/ScootSense",
    "art": "",
    "overview": "Sensors on the scooter find road and street problems and turn them into a shared city map.",
    "features": [
      "An accelerometer detects potholes and rough road",
      "A camera spots litter with a YOLO model running on a Raspberry Pi",
      "Faces are blurred on the device before anything is sent"
    ],
    "tech": [
      "Raspberry Pi 5",
      "Python",
      "Node.js",
      "YOLO",
      "OpenCV"
    ],
    "gallery": [
      {
        "video": "assets/videos/DemoScootsense.mp4",
        "caption": "Demonstration of Scootsense."
      },
      {
        "image": "assets/images/1-4ec4825b.jpg",
        "caption": "Scootsense hardware."
      },
      {
        "image": "assets/images/2-4ec4825b.jpg",
        "caption": "Backview of hardware."
      },
      {
        "image": "assets/images/rasberrypi.jpg",
        "caption": "Topview of hardware."
      },
      {
        "image": "assets/images/IMG_8487.jpg",
        "caption": "Team Photo."
      }
    ]
  }
];
