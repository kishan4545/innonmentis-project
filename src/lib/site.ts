export const SITE = {
  name: "AutoNova Lab",
  legalName: "AutoNova · Robotics × AI EV Lab",
  intern: "M Kishan Sai",
  internInitials: "KS",
  program: "Robotics Technology & AI Internship",
  org: "INNOMENTIS",
  orgTagline: "Innovate. Build. Achieve",
  city: "Bengaluru",
  window: "01/10/26 – 01/11/26",
  credentialId: "INN-RAI-2026-KS001",
  email: "kishan.sai@autonova-lab.dev",
};

export const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/simulator", label: "Drive Lab" },
  { href: "/learn", label: "Learn" },
  { href: "/project", label: "The Build" },
  { href: "/dashboard", label: "Dashboard" },
];

export const HOME_STATS = [
  { value: 32, suffix: " days", label: "Intensive internship", decimals: 0 },
  { value: 24, suffix: "", label: "Hands-on lessons", decimals: 0 },
  { value: 6, suffix: "", label: "Robotics & AI modules", decimals: 0 },
  { value: 1, suffix: "", label: "AI automated EV built", decimals: 0 },
];

export const CAPABILITIES = [
  {
    icon: "Radar",
    title: "360° Obstacle Sensing",
    text: "Ultrasonic + IR rangefinders and a rotating LiDAR-style scan build a live distance map around the chassis.",
    tag: "Perception",
  },
  {
    icon: "BrainCircuit",
    title: "On-Device AI Vision",
    text: "Camera-based lane, cone and object detection with a deployable edge model — no cloud round-trip.",
    tag: "AI",
  },
  {
    icon: "Route",
    title: "Waypoint Path Planning",
    text: "A* global routes, a centreline waypoint loop and pure-pursuit look-ahead steering around the track.",
    tag: "Navigation",
  },
  {
    icon: "ShieldCheck",
    title: "Safety State Machine",
    text: "CRUISE → SLOW → AVOID → STOP with an independent microcontroller hard-stop layer.",
    tag: "Safety",
  },
  {
    icon: "BatteryCharging",
    title: "EV Powertrain",
    text: "Fused lithium pack, BMS protection, H-bridge motor drivers and tuned PWM acceleration ramps.",
    tag: "Mobility",
  },
  {
    icon: "GraduationCap",
    title: "Educator-Ready Curriculum",
    text: "Challenge cards, block-to-Python pathways and rubrics for teaching modern robotics in classrooms.",
    tag: "Pedagogy",
  },
];

export const PIPELINE = [
  {
    id: "perception",
    step: "01",
    icon: "ScanEye",
    title: "Perception",
    subtitle: "Turning the physical world into data",
    description:
      "Ultrasonic echo timing, IR proximity, wheel encoders, an IMU and a camera stream raw measurements. Each reading is filtered, calibrated and time-stamped.",
    outputs: ["Distance matrix", "Camera frames", "Wheel ticks", "IMU heading"],
    tech: ["HC-SR04", "MPU6050", "Pi Camera", "OpenCV"],
  },
  {
    id: "fusion",
    step: "02",
    icon: "Combine",
    title: "Sensor Fusion",
    subtitle: "One reliable world model from many sensors",
    description:
      "A weighted arbitration layer combines redundant sensors: the nearest valid obstacle wins for safety, while encoder + IMU fusion produces a smooth pose estimate.",
    outputs: ["Obstacle list", "Pose (x, y, θ)", "Confidence scores"],
    tech: ["Median filters", "Complementary filter", "Voting arbitration"],
  },
  {
    id: "planning",
    step: "03",
    icon: "Map",
    title: "Planning",
    subtitle: "Deciding the safe route and manoeuvre",
    description:
      "A waypoint centreline defines the track. The planner selects a look-ahead target, offsets it around detected cones, and runs the CRUISE–SLOW–AVOID–STOP state machine.",
    outputs: ["Target waypoint", "Avoidance offset", "Driving state"],
    tech: ["A*", "Pure Pursuit", "FSM", "Costmaps"],
  },
  {
    id: "control",
    step: "04",
    icon: "SlidersHorizontal",
    title: "Control",
    subtitle: "Smooth steering, throttle and braking",
    description:
      "A PD controller converts path error into steering angle while a speed governor scales target velocity for curves and caution zones. PWM ramps prevent wheel slip and current spikes.",
    outputs: ["Steering angle", "PWM throttle", "Brake command"],
    tech: ["PID / PD", "PWM", "Accel ramps", "Dead-man stop"],
  },
  {
    id: "powertrain",
    step: "05",
    icon: "Zap",
    title: "Powertrain",
    subtitle: "Electrons become motion",
    description:
      "The fused lithium pack feeds H-bridge drivers that commutate the geared DC motors. A separate regulated rail powers logic and sensors for noise-free, reset-free runs.",
    outputs: ["Wheel torque", "Traction", "Regulated 5 V logic"],
    tech: ["Li-ion + BMS", "BTS7960 / L298N", "DC gear motors", "Fusing"],
  },
];

export const BOM = [
  { part: "Chassis + 4 wheels", qty: 1, role: "Layered acrylic/metal frame with low CG", category: "Mechanical" },
  { part: "Geared DC motors", qty: 2, role: "Rear-wheel traction with torque gearbox", category: "Mechanical" },
  { part: "Servo steering kit", qty: 1, role: "Ackermann-style front wheel pivot", category: "Mechanical" },
  { part: "Arduino / ESP32 controller", qty: 1, role: "Real-time motor + ultrasonic safety loop", category: "Compute" },
  { part: "Raspberry Pi + camera", qty: 1, role: "OpenCV vision and edge AI inference", category: "Compute" },
  { part: "HC-SR04 ultrasonic", qty: 3, role: "Left / centre / right obstacle ranging", category: "Sensors" },
  { part: "IR + IMU (MPU6050)", qty: 2, role: "Line/edge detection and heading", category: "Sensors" },
  { part: "Wheel encoder pair", qty: 2, role: "Odometry distance and speed", category: "Sensors" },
  { part: "Li-ion pack + BMS", qty: 1, role: "Fused traction power with cell protection", category: "Power" },
  { part: "Motor driver (H-bridge)", qty: 1, role: "PWM speed and direction control", category: "Power" },
];

export const TIMELINE = [
  {
    week: "Week 1",
    dates: "01 – 07 Oct 2026",
    title: "Foundations & Chassis Build",
    points: [
      "Sense–Think–Act architecture and robotics anatomy",
      "EV energy chain, battery safety and power distribution",
      "Assembled chassis, motors, steering and wiring harness",
      "First bring-up: motor direction, PWM speed and smoke test",
    ],
    milestone: "Car drives under wired control",
  },
  {
    week: "Week 2",
    dates: "08 – 14 Oct 2026",
    title: "Sensors & Embedded Control",
    points: [
      "Ultrasonic/IR calibration and median filtering",
      "IMU heading and encoder odometry",
      "Arduino/ESP32 real-time safety loop",
      "CRUISE–STOP obstacle behaviour on the bench track",
    ],
    milestone: "Car stops before obstacles reliably",
  },
  {
    week: "Week 3",
    dates: "15 – 21 Oct 2026",
    title: "AI Vision & Navigation",
    points: [
      "OpenCV lane/line detection and HSV masking",
      "Neural-network fundamentals and YOLO object detection",
      "Waypoint following, Pure Pursuit and PD steering",
      "Sensor fusion arbitration and avoidance state machine",
    ],
    milestone: "Autonomous lap with cone avoidance",
  },
  {
    week: "Week 4",
    dates: "22 Oct – 01 Nov 2026",
    title: "Integration, Demo & Pedagogy",
    points: [
      "Edge AI deployment and latency tuning",
      "Full-track integration runs and reliability fixes",
      "Educator workshops: challenge cards and assessment rubrics",
      "Demo day, project documentation and certification",
    ],
    milestone: "AI automated Electric car demonstrated",
  },
];

export const FAQS = [
  {
    q: "What exactly did M Kishan Sai build?",
    a: "As part of the Innomentis Robotics Technology & AI Internship, Kishan contributed to building an AI automated Electric car — a sensor-driven prototype that perceives lanes and obstacles, plans a path, and controls its own steering and speed with an independent safety stop layer.",
  },
  {
    q: "Is the Drive Lab simulator the same software used on the car?",
    a: "The browser Drive Lab models the same core algorithms — ray-based ranging (LiDAR-style), waypoint/Pure-Pursuit steering, PD control and the CRUISE–SLOW–AVOID–STOP state machine — so learners can experiment with the autonomy logic before flashing it to hardware.",
  },
  {
    q: "How can I verify the certificate?",
    a: "Open the Verify page and enter credential ID INN-RAI-2026-KS001. The record is checked against the PostgreSQL database and returns the digitally rendered certificate with a verification QR code.",
  },
  {
    q: "Can educators reuse this curriculum?",
    a: "Yes. The Learn section contains six modules and 24 lessons covering robotics, EV systems, perception, AI, navigation and classroom pedagogy, plus graduated EV challenge cards and assessment rubrics designed for educators.",
  },
];

export const SCENARIO_META: Record<
  string,
  { label: string; description: string; coneCount: number; accent: string }
> = {
  "city-loop": {
    label: "City Loop",
    description: "A flowing closed circuit with mixed corners and scattered traffic cones.",
    coneCount: 9,
    accent: "#38e1ff",
  },
  slalom: {
    label: "Cone Slalom",
    description: "A tight gate sequence that rewards precise steering and speed control.",
    coneCount: 11,
    accent: "#f5c451",
  },
  "obstacle-field": {
    label: "Obstacle Field",
    description: "Dense random barriers and cones testing sensor fusion and avoidance.",
    coneCount: 16,
    accent: "#a78bfa",
  },
  "open-arena": {
    label: "Open Arena",
    description: "Free-drive sandbox with a few cones — ideal for manual driving.",
    coneCount: 5,
    accent: "#34d399",
  },
};
