import type { LessonBlock } from "@/db/schema";

export const INTERNSHIP = {
  internName: "M KISHAN SAI",
  credentialId: "INN-RAI-2026-KS001",
  program: "Robotics Technology & AI Internship",
  organization: "INNOMENTIS",
  location: "Bengaluru",
  startDate: "01/10/26",
  endDate: "01/11/26",
  issueDate: "01/11/26",
  ceoName: "SIVA M",
  directorName: "AJITH KONDURU",
  focus: "Robotics and Artificial Intelligence",
  contribution: "Contributed in building an AI automated Electric car.",
  tagline: "Innovate. Build. Achieve",
};

export type SeedModule = {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  accent: string;
  durationMinutes: number;
  orderIndex: number;
  skills: string[];
  lessons: {
    id: string;
    slug: string;
    title: string;
    orderIndex: number;
    durationMinutes: number;
    summary: string;
    blocks: LessonBlock[];
  }[];
};

export const CURRICULUM: SeedModule[] = [
  {
    id: "mod-robotics-foundations",
    slug: "robotics-foundations",
    title: "Robotics Foundations & Anatomy",
    category: "Robotics",
    description:
      "Understand how robots sense, think and act — from joints and actuators to the microcontroller brain that drives a mobile platform.",
    icon: "Bot",
    accent: "cyan",
    durationMinutes: 180,
    orderIndex: 1,
    skills: ["Sense–Think–Act", "Actuators", "Microcontrollers", "Drive trains"],
    lessons: [
      {
        id: "les-rf-1",
        slug: "what-is-a-robot",
        title: "What Is a Robot? The Sense–Think–Act Loop",
        orderIndex: 1,
        durationMinutes: 35,
        summary: "The universal architecture behind every robot, from factory arms to self-driving cars.",
        blocks: [
          {
            paragraphs: [
              "A robot is a machine that senses its environment, makes decisions using a controller, and performs physical actions through actuators. These three stages — Sense, Think, Act — form the control loop repeated dozens of times per second in an autonomous vehicle.",
              "In the AI automated electric car built during the internship, ultrasonic sensors and a camera provide Sense; an onboard controller running obstacle and lane logic provides Think; motors and steering provide Act.",
            ],
            bullets: [
              "Sense: sensors convert the physical world (distance, light, acceleration) into electrical signals.",
              "Think: the microcontroller or computer runs perception and decision code.",
              "Act: motor drivers deliver power to wheels and steering mechanisms.",
            ],
            keyPoint: "Every intelligent machine — including a self-driving EV — is a closed Sense → Think → Act loop.",
          },
          {
            heading: "Autonomy vs. Remote Control",
            paragraphs: [
              "A remote-controlled car only acts on human commands. An autonomous car closes the loop itself: it detects an obstacle, decides to slow or steer, and executes the manoeuvre without a joystick. The internship project graduated from wired control to sensor-driven autonomy across the four weeks.",
            ],
          },
        ],
      },
      {
        id: "les-rf-2",
        slug: "actuators-and-dof",
        title: "Actuators, Degrees of Freedom & Drive Trains",
        orderIndex: 2,
        durationMinutes: 45,
        summary: "How motors create motion and why wheel geometry decides how a robot turns.",
        blocks: [
          {
            paragraphs: [
              "An actuator turns energy into motion. Mobile robots commonly use DC geared motors for propulsion and servo motors for steering or sensor mounts. A gearbox trades speed for torque, allowing a small motor to move a heavy car chassis.",
              "Degrees of freedom (DoF) count the independent motions a mechanism can perform. A differential-drive car has two driven wheels whose speed difference turns the chassis; an Ackermann-steered car pivots its front wheels like a real automobile.",
            ],
            bullets: [
              "Differential drive: left/right wheel speed difference → simple, zero-radius turns.",
              "Ackermann steering: front wheels pivot → stable at higher speed, like a real car.",
              "Caster wheel or rear casters keep the chassis balanced.",
              "Motor driver boards (L298N, BTS7960) handle the high current motors need.",
            ],
            keyPoint: "Match the drive geometry to the task: differential for tight indoor courses, Ackermann for road-like EV behaviour.",
          },
        ],
      },
      {
        id: "les-rf-3",
        slug: "sensors-the-robots-senses",
        title: "Sensors: The Robot's Senses",
        orderIndex: 3,
        durationMinutes: 50,
        summary: "Distance, motion, orientation and contact — the sensor palette of a smart car.",
        blocks: [
          {
            paragraphs: [
              "Sensors are transducers: they convert physical quantities into numbers the controller can read. The AI EV combined several low-cost sensors so that no single failure blinds the vehicle — the first lesson in sensor fusion.",
            ],
            bullets: [
              "Ultrasonic (HC-SR04): measures echo time to estimate obstacle distance (2–400 cm).",
              "Infrared (IR): detects reflected light for edge/lane following and close proximity.",
              "IMU (MPU6050): accelerometer + gyroscope for tilt, heading and motion.",
              "Wheel encoders: count pulses to estimate distance travelled (odometry).",
              "Camera / Pi Camera: rich visual input for lanes, signs and object detection.",
            ],
            keyPoint: "No sensor is perfect. Ultrasonics fail on soft angled surfaces; cameras fail in glare. Combining sensors makes the robot robust.",
          },
          {
            heading: "Reading a Sensor the Right Way",
            paragraphs: [
              "Always sample repeatedly, reject outliers, and convert raw units into physical units (centimetres, m/s, degrees). Calibration — measuring a known reference — turns raw pulses into trustworthy data.",
            ],
          },
        ],
      },
      {
        id: "les-rf-4",
        slug: "microcontrollers-and-embedded-brains",
        title: "Microcontrollers & Embedded Brains",
        orderIndex: 4,
        durationMinutes: 50,
        summary: "Arduino, ESP32 and Raspberry Pi: choosing the right controller for each job.",
        blocks: [
          {
            paragraphs: [
              "A microcontroller (MCU) runs one program close to the hardware with precise timing — ideal for reading echo pulses and generating motor PWM signals. A single-board computer like the Raspberry Pi runs a full operating system and is better for vision and AI models.",
              "The internship car used a layered architecture: a real-time controller handled motors and ultrasonic safety, while a higher-level board ran camera perception and sent steering/speed commands over serial or Wi-Fi.",
            ],
            bullets: [
              "Arduino UNO/Nano: simple C++ sketches, huge tutorial ecosystem, 5 V logic.",
              "ESP32: built-in Wi-Fi/Bluetooth, more processing power, great for IoT telemetry.",
              "Raspberry Pi: Linux + Python, runs OpenCV and lightweight neural networks.",
              "Communication: UART/serial, I²C for IMUs/OLED, PWM for motor speed.",
            ],
            keyPoint: "Split real-time control (motors, safety stop) from heavy cognition (vision, planning) across two boards for a reliable robot.",
          },
        ],
      },
    ],
  },
  {
    id: "mod-ev-powertrain",
    slug: "electric-vehicle-powertrain",
    title: "Electric Vehicle & Powertrain Systems",
    category: "Electric Mobility",
    description:
      "Battery packs, motor drivers, power distribution and chassis integration — the engineering behind the automated electric car.",
    icon: "CarFront",
    accent: "gold",
    durationMinutes: 170,
    orderIndex: 2,
    skills: ["EV architecture", "BLDC motors", "BMS & power", "Chassis integration"],
    lessons: [
      {
        id: "les-ev-1",
        slug: "ev-architecture",
        title: "EV Architecture: Battery, Motor & Inverter",
        orderIndex: 1,
        durationMinutes: 40,
        summary: "The energy chain from stored electrons to spinning wheels.",
        blocks: [
          {
            paragraphs: [
              "An electric vehicle replaces the engine, fuel tank and gearbox with three core blocks: a traction battery stores DC energy; an inverter or motor driver converts it into controlled AC or switched DC; and an electric motor delivers torque to the wheels.",
              "In the prototype, a lithium-ion pack (typically 2S/3S 18650 cells or a LiPo pack) feeds a motor driver that powers geared DC drive motors, while a separate regulated BEC supplies the controller and sensors — isolating noisy motor power from sensitive electronics.",
            ],
            bullets: [
              "Energy flow: Battery → Protection/Fuse → Driver/Inverter → Motor → Wheels.",
              "Control flow: Controller → PWM/direction pins → Driver → Motor.",
              "Separate logic and motor supplies reduce brown-outs and sensor noise.",
            ],
            keyPoint: "Power electronics and control electronics must be designed together — common grounding and adequate current rating prevent random resets.",
          },
        ],
      },
      {
        id: "les-ev-2",
        slug: "motors-and-drivers",
        title: "DC/BLDC Motors & Motor Drivers",
        orderIndex: 2,
        durationMinutes: 45,
        summary: "PWM speed control, direction H-bridges and choosing torque for the chassis.",
        blocks: [
          {
            paragraphs: [
              "A brushed DC motor spins when voltage is applied; reversing polarity reverses direction. An H-bridge driver uses four switches to reverse voltage and pulse-width modulation (PWM) to vary average voltage — hence speed.",
              "Brushless DC (BLDC) motors are more efficient and longer-lived but require an electronic speed controller (ESC) that commutates the three phases. The project platform used geared brushed motors for simplicity and torque at low speed.",
            ],
            bullets: [
              "PWM duty cycle ≈ average voltage ≈ motor speed under load.",
              "Never exceed the driver's continuous current rating; stalls draw maximum current.",
              "Add flyback protection — most modern drivers include it internally.",
              "Tune acceleration ramps to avoid wheel slip and current spikes.",
            ],
            keyPoint: "Stall current, not running current, sizes your motor driver and fuse. Always design for the worst case.",
          },
        ],
      },
      {
        id: "les-ev-3",
        slug: "battery-safety-and-bms",
        title: "Battery Management & Safe Power",
        orderIndex: 3,
        durationMinutes: 40,
        summary: "Cell chemistry, BMS protection, fusing and safe charging practices in the lab.",
        blocks: [
          {
            paragraphs: [
              "Lithium cells offer high energy density but demand respect: over-charge, over-discharge, short circuits and physical damage can cause thermal runaway. A Battery Management System (BMS) balances cells and disconnects the pack on over/under-voltage or over-current.",
              "The team used fused power switches, insulated connectors, strain-relieved wiring and a dedicated charging bag/area. Low-voltage alarms prevented over-discharging the pack during long tuning sessions.",
            ],
            bullets: [
              "Series (S) raises voltage; parallel (P) raises capacity (mAh).",
              "Use the correct charger chemistry (Li-ion vs LiPo vs LiFePO4).",
              "Size the main fuse close to the battery's maximum safe current.",
              "Check connectors and cell voltages before every run.",
            ],
            keyPoint: "Safety is a feature: fuse the pack, insulate terminals, never leave charging batteries unattended.",
          },
        ],
      },
      {
        id: "les-ev-4",
        slug: "chassis-steering-integration",
        title: "Chassis, Steering & System Integration",
        orderIndex: 4,
        durationMinutes: 45,
        summary: "Mounting electronics, wiring harnesses and bringing the whole car to life.",
        blocks: [
          {
            paragraphs: [
              "Mechanical integration turns a pile of parts into a car. The team layered the chassis: batteries low and central for a low centre of gravity, drive motors and wheels at the rear, steering/sensor mast at the front, and controllers on standoffs for airflow and access.",
              "A clean wiring harness — colour-coded power (red/black), signal wires grouped, connectors labelled — made debugging fast. The final integration day followed a checklist: mechanical torque check → power-only smoke test → motor direction test → sensor test → autonomous test.",
            ],
            bullets: [
              "Keep the centre of gravity low and between the wheels to prevent tip-over.",
              "Strain-relieve every cable that moves with steering or suspension.",
              "Label both ends of every connector; photograph the first working build.",
              "Bring systems up one at a time before full autonomous runs.",
            ],
            keyPoint: "A methodical bring-up checklist turns integration day from chaos into a repeatable procedure — exactly the mindset taught to educators.",
          },
        ],
      },
    ],
  },
  {
    id: "mod-perception",
    slug: "sensors-perception",
    title: "Sensors & Perception for Autonomy",
    category: "Robotics",
    description:
      "From ultrasonic echo timing to LiDAR point clouds and camera features — how the car builds a model of the world.",
    icon: "Radar",
    accent: "cyan",
    durationMinutes: 190,
    orderIndex: 3,
    skills: ["Ultrasonic", "LiDAR", "OpenCV vision", "Sensor fusion"],
    lessons: [
      {
        id: "les-sp-1",
        slug: "ultrasonic-ir-sensing",
        title: "Ultrasonic & Infrared Obstacle Sensing",
        orderIndex: 1,
        durationMinutes: 45,
        summary: "Time-of-flight math, beam width and tuning reliable stop distances.",
        blocks: [
          {
            paragraphs: [
              "The HC-SR04 emits an 8-cycle 40 kHz ultrasonic burst and times the returning echo. Distance equals sound speed × echo time ÷ 2 (the pulse travels to the obstacle and back). At 20 °C sound travels about 343 m/s, so distance(cm) ≈ echo(µs) / 58.",
              "A single sensor gives a wide cone and can miss thin legs or angled walls. The car used three forward sensors (left, centre, right) to estimate obstacle position and choose a clearance direction.",
            ],
            bullets: [
              "Trigger with a 10 µs HIGH pulse, then measure the echo pulse width.",
              "Timeout echoes beyond range to avoid blocking the control loop.",
              "Median-filter 3–5 readings to reject spurious spikes.",
              "Mount sensors at bumper height, not aimed at the floor.",
            ],
            keyPoint: "Use the echo time-of-flight equation and median filtering to turn a cheap sensor into a reliable safety layer.",
          },
        ],
      },
      {
        id: "les-sp-2",
        slug: "lidar-point-clouds",
        title: "LiDAR Principles & Point Clouds",
        orderIndex: 2,
        durationMinutes: 45,
        summary: "Laser ranging, 360° scans and how point clouds reveal obstacles and walls.",
        blocks: [
          {
            paragraphs: [
              "LiDAR (Light Detection and Ranging) fires laser pulses and measures their return time or phase shift. A spinning 2D LiDAR produces hundreds of distance measurements per revolution — a 'scan' of polar points that becomes a point cloud when converted to Cartesian coordinates.",
              "The virtual Drive Lab simulator models nine ray-cast rangefinders around the car, the same geometric idea as a LiDAR scan: each ray reports the distance to the nearest obstacle or track edge.",
            ],
            bullets: [
              "Polar to Cartesian: x = r·cos(θ), y = r·sin(θ).",
              "Clusters of nearby points describe object shapes and walls.",
              "RANSAC and similar algorithms fit lines/circles to detect lanes and cones.",
              "LiDAR works in darkness but can be confused by glass and heavy rain/fog.",
            ],
            keyPoint: "A LiDAR scan is just an array of (angle, distance) pairs — the simulator's ray sensors let you experiment with this idea in the browser.",
          },
        ],
      },
      {
        id: "les-sp-3",
        slug: "camera-vision-pixels-to-features",
        title: "Camera Vision: From Pixels to Features",
        orderIndex: 3,
        durationMinutes: 50,
        summary: "Colour spaces, edges, contours and lane detection with OpenCV.",
        blocks: [
          {
            paragraphs: [
              "A digital image is a grid of pixels, each with red, green and blue intensities. OpenCV lets us convert colour spaces (BGR→HSV), blur noise, threshold colours, detect edges with Canny, and find contours or Hough lines.",
              "For road following, the pipeline region-of-interests the lower part of the frame, detects white/yellow lane edges, and computes a steering error from the lane centre — a classic technique that needs no machine learning at all.",
            ],
            bullets: [
              "HSV thresholding is more robust than RGB for coloured cones and tape lines.",
              "Gaussian blur before edge detection removes speckle noise.",
              "Region of interest ignores irrelevant upper-frame background.",
              "Hough transform turns edge pixels into lane line segments.",
            ],
            keyPoint: "Classical CV (threshold → edges → lines/contours) solves many classroom driving challenges before introducing neural networks.",
          },
        ],
      },
      {
        id: "les-sp-4",
        slug: "sensor-fusion",
        title: "Sensor Fusion: Combining Signals",
        orderIndex: 4,
        durationMinutes: 50,
        summary: "Why redundant, complementary sensors beat any single perfect sensor.",
        blocks: [
          {
            paragraphs: [
              "Sensor fusion combines readings from multiple sensors so the resulting world model is more reliable than any one source. Ultrasonics give accurate short-range distance but no colour; the camera recognises objects but estimates distance poorly; encoders measure travelled distance but drift over time; the IMU tracks orientation between encoder ticks.",
              "A simple fusion strategy is voting/weighted confidence: trust ultrasonic emergency stop within 25 cm regardless of vision, slow down when either camera or ranger reports an obstacle, and fuse encoder + IMU with a complementary filter for heading.",
            ],
            bullets: [
              "Redundancy: two sensors covering the front prevent one failure causing a crash.",
              "Complementarity: one sensor's strength covers another's weakness.",
              "Time-synchronise readings and timestamp every measurement.",
              "Kalman and complementary filters smooth noisy state estimates.",
            ],
            keyPoint: "Fuse for safety first: a conservative arbitration layer (nearest valid obstacle wins) is perfect for a classroom autonomous EV.",
          },
        ],
      },
    ],
  },
  {
    id: "mod-ai-ml",
    slug: "ai-machine-learning",
    title: "AI & Machine Learning for Robotics",
    category: "Artificial Intelligence",
    description:
      "How machines learn from data, how neural networks see objects, and how AI models run on the edge inside a moving car.",
    icon: "BrainCircuit",
    accent: "violet",
    durationMinutes: 200,
    orderIndex: 4,
    skills: ["ML fundamentals", "Neural networks", "YOLO detection", "Edge AI"],
    lessons: [
      {
        id: "les-ai-1",
        slug: "what-is-ai",
        title: "What Is AI? Rule-Based vs Learning Systems",
        orderIndex: 1,
        durationMinutes: 40,
        summary: "Distinguishing artificial intelligence, machine learning and robotics.",
        blocks: [
          {
            paragraphs: [
              "Artificial Intelligence is the broad field of making machines perform tasks that normally need human intelligence. Machine Learning is a subset where systems improve from data instead of being explicitly programmed for every case. Robotics is the physical body that can act in the world.",
              "The internship car used both flavours: explicit rules ('if front distance < 30 cm, stop and steer toward the clearer side') for safety, and learned models (vision-based object/lane detection) for perception where writing every rule is impossible.",
            ],
            bullets: [
              "Rule-based: transparent, deterministic, great for safety-critical behaviour.",
              "ML-based: handles variation (lighting, object shapes) using training data.",
              "Data → model → prediction → action is the modern AI pipeline.",
            ],
            keyPoint: "Production robots combine hand-crafted safety rules with learned perception — never letting an uncertain AI override a hard stop.",
          },
        ],
      },
      {
        id: "les-ai-2",
        slug: "how-neural-networks-learn",
        title: "How Neural Networks Learn",
        orderIndex: 2,
        durationMinutes: 50,
        summary: "Neurons, weights, loss and gradient descent explained intuitively.",
        blocks: [
          {
            paragraphs: [
              "A neural network is layers of simple units that compute weighted sums of inputs followed by a non-linear activation. Each connection has a weight; training adjusts thousands or millions of weights so the network's predictions match labelled examples.",
              "During training, a loss function quantifies prediction error, and backpropagation computes how each weight contributed to that error. Gradient descent then nudges weights in the direction that reduces loss — repeated over many batches and epochs.",
            ],
            bullets: [
              "Forward pass: data flows input → hidden layers → prediction.",
              "Loss: a number measuring how wrong the prediction is.",
              "Backpropagation + gradient descent: the learning update.",
              "More diverse data and epochs improve generalisation — until overfitting.",
            ],
            keyPoint: "Learning = repeatedly making predictions, measuring error, and slightly adjusting weights to reduce that error.",
          },
        ],
      },
      {
        id: "les-ai-3",
        slug: "computer-vision-object-detection",
        title: "Computer Vision & Object Detection (YOLO)",
        orderIndex: 3,
        durationMinutes: 55,
        summary: "Classification vs detection, bounding boxes, confidence and the YOLO family.",
        blocks: [
          {
            paragraphs: [
              "Image classification answers 'what is in this picture?'; object detection additionally answers 'where?' with bounding boxes and class labels. YOLO (You Only Look Once) is a fast single-stage detector that predicts boxes and classes in one pass, making it popular for real-time robots and cars.",
              "A model such as YOLOv8n can run on a Raspberry Pi with a Coral USB accelerator or on a laptop sending detections to the car. For classroom projects, pretrained classes (person, bottle, cell phone) can trigger behaviours like stopping for a 'pedestrian' or a stop-sign marker.",
            ],
            bullets: [
              "Bounding box: (x, y, width, height) around an object.",
              "Confidence score: how sure the model is of the detection.",
              "Non-maximum suppression removes duplicate overlapping boxes.",
              "Custom classes (cones, signs) need labelled images and fine-tuning.",
            ],
            keyPoint: "Real-time detection turns the camera into a semantic sensor: the car reacts not just to 'something ahead' but to what the object is.",
          },
        ],
      },
      {
        id: "les-ai-4",
        slug: "edge-ai-on-the-car",
        title: "Edge AI: Deploying Models on the Car",
        orderIndex: 4,
        durationMinutes: 55,
        summary: "Model optimisation, inference timing and closing the perceive–decide–act loop.",
        blocks: [
          {
            paragraphs: [
              "Edge AI means running the model on the device itself rather than sending video to the cloud. This removes network latency, protects privacy and works offline — essential for a fast-moving car that cannot wait for a server round-trip to avoid a collision.",
              "Deployment typically exports a trained model to a lightweight format (ONNX, TensorFlow Lite, NCNN), optionally quantises weights from float32 to int8 for speed, and runs inference in a loop while a separate high-priority task handles ultrasonic safety and motor control.",
            ],
            bullets: [
              "Measure inference latency in milliseconds; target ≥ 10–15 FPS for slow indoor cars.",
              "Quantisation trades a little accuracy for large speed/memory gains.",
              "Run safety-critical stopping on the microcontroller, independent of the AI board.",
              "Log frames and decisions to improve the next dataset.",
            ],
            keyPoint: "Deploy AI where the action happens, but architect a non-AI safety supervisor that can always stop the vehicle.",
          },
        ],
      },
    ],
  },
  {
    id: "mod-navigation",
    slug: "autonomous-navigation",
    title: "Self-Driving: Localization, Planning & Control",
    category: "Artificial Intelligence",
    description:
      "The classic autonomous stack — know where you are, plan a safe path, and steer the car smoothly along it while avoiding obstacles.",
    icon: "Route",
    accent: "cyan",
    durationMinutes: 185,
    orderIndex: 5,
    skills: ["Odometry", "A* & waypoints", "Lane following", "PID & avoidance"],
    lessons: [
      {
        id: "les-an-1",
        slug: "localization-odometry",
        title: "Localization & Odometry: Where Am I?",
        orderIndex: 1,
        durationMinutes: 45,
        summary: "Dead reckoning with encoders and IMUs, and why uncertainty grows.",
        blocks: [
          {
            paragraphs: [
              "Before planning, a robot must estimate its pose — position (x, y) and heading θ. Wheel odometry counts encoder pulses: distance per pulse = wheel circumference ÷ pulses-per-revolution. Differential drive then computes heading change from the difference in left/right wheel travel.",
              "Odometry drifts because wheels slip, tyres compress and dimensions are approximate. Sensor fusion with an IMU and occasional absolute references (markers, known start point, SLAM) keeps the estimate bounded.",
            ],
            bullets: [
              "distance = pulses × (2πr / PPR).",
              "Differential heading: Δθ ≈ (d_right − d_left) / wheelbase.",
              "Drift accumulates — fuse exteroceptive fixes regularly.",
              "The Drive Lab tracks distance, laps and heading the same way.",
            ],
            keyPoint: "Odometry is cheap and smooth in the short term but drifts; combine it with sensors that observe the external world.",
          },
        ],
      },
      {
        id: "les-an-2",
        slug: "path-planning-astar-waypoints",
        title: "Path Planning: Waypoints, A* & Pure Pursuit",
        orderIndex: 2,
        durationMinutes: 50,
        summary: "From a global route on a map to a smooth local trajectory the controller can follow.",
        blocks: [
          {
            paragraphs: [
              "The global planner finds a route from start to goal. On a grid, A* searches cells using cost-so-far plus a heuristic estimate to the goal, efficiently finding the shortest collision-free path. In a closed track, a list of waypoints around the centreline serves as the reference path.",
              "The local planner/controller then chooses how to follow it. Pure Pursuit picks a look-ahead point on the path and steers toward it; the look-ahead distance grows with speed for stability. The browser simulator implements exactly this: dense centreline points, a look-ahead target, and proportional steering.",
            ],
            bullets: [
              "A* = Dijkstra's cost + heuristic guidance (e.g. straight-line distance).",
              "Waypoints compress a track into an ordered list of coordinates.",
              "Pure Pursuit steering angle ∝ angle to the look-ahead point.",
              "Re-plan or add avoidance offsets when sensors detect obstacles.",
            ],
            keyPoint: "Plan globally, act locally: follow a reference path but continuously bend it around sensed obstacles.",
          },
        ],
      },
      {
        id: "les-an-3",
        slug: "lane-detection-road-following",
        title: "Lane Detection & Road Following",
        orderIndex: 3,
        durationMinutes: 40,
        summary: "Steering from lane-centre error and robust strategies for gaps and junctions.",
        blocks: [
          {
            paragraphs: [
              "A lane-following controller computes lateral error — how far the car's camera centre is from the detected lane centre — and steering error angle. A proportional controller commands steer = Kp × error; adding derivative damping (PD) prevents oscillation, and integral action removes steady offset (PID).",
              "For a single centre line or coloured tape, the same idea applies: find the line centroid in the bottom region of interest and steer to keep it centred.",
            ],
            bullets: [
              "error = laneCentreX − imageCentreX (in pixels).",
              "PD control: steer = Kp·error + Kd·(error − lastError).",
              "Smooth the target across frames to avoid jerky steering.",
              "Lost-line handling: keep last heading briefly, then stop/search.",
            ],
            keyPoint: "Steering is a feedback control problem: measure error, apply correction, tune Kp/Kd until the car is both responsive and stable.",
          },
        ],
      },
      {
        id: "les-an-4",
        slug: "obstacle-avoidance-logic",
        title: "Obstacle Avoidance & Safety State Machines",
        orderIndex: 4,
        durationMinutes: 50,
        summary: "Cruise, slow, avoid, stop — designing transparent autonomous behaviour.",
        blocks: [
          {
            paragraphs: [
              "Reliable robots use a state machine so behaviour is predictable. In CRUISE the car follows the path at target speed; when forward rangefinders report an obstacle within a caution distance it enters SLOW; within avoidance range it compares left and right clearance and steers toward the open side (AVOID); if the path remains blocked it STOPs and waits.",
              "The Drive Lab visualises these states live in the telemetry panel and writes a decision log — the same explainability pattern used in real autonomous systems and a great teaching tool.",
            ],
            bullets: [
              "Encode distances as zones: safe / caution / danger.",
              "Choose avoidance direction from comparative left–right clearance.",
              "Always include a hard-stop layer independent of planning.",
              "Log every state transition for debugging and review.",
            ],
            keyPoint: "A small explicit state machine (CRUISE → SLOW → AVOID → STOP) makes autonomous behaviour understandable, testable and safe.",
          },
        ],
      },
    ],
  },
  {
    id: "mod-pedagogy",
    slug: "teaching-robotics-ai",
    title: "Teaching Robotics & AI in Classrooms",
    category: "Pedagogy",
    description:
      "Project-based learning, block-to-Python coding pathways and assessment rubrics that empower educators to run modern tech labs.",
    icon: "GraduationCap",
    accent: "gold",
    durationMinutes: 160,
    orderIndex: 6,
    skills: ["Project-based learning", "Block → Python", "Challenge design", "Rubrics"],
    lessons: [
      {
        id: "les-pd-1",
        slug: "project-based-learning-kits",
        title: "Project-Based Learning with Robotics Kits",
        orderIndex: 1,
        durationMinutes: 40,
        summary: "Organising groups, kits and milestones around a build that culminates in a running EV.",
        blocks: [
          {
            paragraphs: [
              "Project-Based Learning (PBL) organises a unit around a tangible artefact and a public demonstration. The Internship's capstone — an AI automated electric car — naturally carries physics, electronics, coding and AI concepts, giving every lesson a purpose.",
              "Educators can run the same arc in school: week 1 assembly and safety, week 2 sensing, week 3 autonomy logic, week 4 vision/AI and a demo day. Defined roles (hardware lead, code lead, test lead, documenter) rotate so every learner touches each domain.",
            ],
            bullets: [
              "Start with a working minimal build, then layer features.",
              "Milestones must be demonstrable: wheels turn → stops at obstacle → follows lane → reacts to camera.",
              "Use checklists and peer review at each milestone.",
              "Reserve demo day for families/other classes to raise stakes and pride.",
            ],
            keyPoint: "A capstone robot gives abstract concepts a reason to exist — sequence lessons so each one unlocks a new capability of the same car.",
          },
        ],
      },
      {
        id: "les-pd-2",
        slug: "coding-pathways-blocks-to-python",
        title: "Coding Pedagogy: From Blocks to Python",
        orderIndex: 2,
        durationMinutes: 40,
        summary: "Scratch/mBlock → Arduino C++ → Python/OpenCV with smooth transitions.",
        blocks: [
          {
            paragraphs: [
              "Novices succeed with block-based coding because syntax errors disappear and feedback is immediate. The transition to text code works best when blocks map visibly to real statements: a 'set motor speed' block corresponds to analogWrite() or motor.run().",
              "A practical pathway is: block coding for sequence and loops → Arduino C++ sketches for sensors and motors → Python on Raspberry Pi for OpenCV and AI. Maintain one shared project (the car) across the transition so learners never restart from irrelevant exercises.",
            ],
            bullets: [
              "Teach variables, conditionals and loops once, in the context of the car.",
              "Use live sensor plots to make data and thresholds visible.",
              "Provide heavily commented starter code and change-one-parameter tasks.",
              "Pair programming and code review normalize reading errors.",
            ],
            keyPoint: "Don't switch projects when switching languages — evolve the same car's code from blocks to Python and keep motivation high.",
          },
        ],
      },
      {
        id: "les-pd-3",
        slug: "hands-on-ev-challenges",
        title: "Designing Hands-On EV Challenges",
        orderIndex: 3,
        durationMinutes: 40,
        summary: "Graduated challenge cards: straight line, obstacle stop, slalom, lane follow, AI sign reaction.",
        blocks: [
          {
            paragraphs: [
              "Good challenges are graduated, measurable and fun. Each challenge card states the mission, allowed hardware, scoring (success, time, smoothness) and constraints (no collisions, battery limit). Learners iterate with real feedback from the track.",
              "The browser Drive Lab mirrors these challenges without hardware: learners tune AI vs manual modes, place cones and compare distance, top speed and obstacles avoided — perfect pre-lab or absent-student work.",
            ],
            bullets: [
              "Challenge 1: drive a 3 m straight and stop on the line.",
              "Challenge 2: detect and stop before a cone without touching it.",
              "Challenge 3: slalom through three cones without collision.",
              "Challenge 4: follow a lane/tape loop for one full lap.",
              "Challenge 5: react to a camera-detected stop marker or pedestrian.",
            ],
            keyPoint: "Challenge cards with clear success criteria turn open tinkering into deliberate practice and make assessment objective.",
          },
        ],
      },
      {
        id: "les-pd-4",
        slug: "assessment-rubrics-debugging-teamwork",
        title: "Assessing Builds, Debugging & Teamwork",
        orderIndex: 4,
        durationMinutes: 40,
        summary: "Rubrics that value process, troubleshooting and collaboration — not only the winning robot.",
        blocks: [
          {
            paragraphs: [
              "Robotics assessment should reward the engineering process: debugging journals, versioned code, test logs and honest demo results. A rubric across four dimensions — functional performance, engineering quality, computational thinking and teamwork/communication — gives every learner a path to excellence.",
              "Debugging is teachable: reproduce the fault, isolate subsystems with the bring-up checklist, form one hypothesis, change one variable, and record the result. Celebration of 'productive failure' encourages the persistence the certificate specifically praises: enthusiasm, dedication and commitment to continuous learning.",
            ],
            bullets: [
              "Functional: does the car meet the challenge success criteria?",
              "Engineering: wiring, safety, code clarity and version history.",
              "Thinking: use of sensor data, tuning decisions and iteration log.",
              "Teamwork: roles, documentation, peer teaching and demo explanation.",
            ],
            keyPoint: "Assess the journey — debugging logs and explained decisions — as rigorously as the final demo, and nurture continuous learning.",
          },
        ],
      },
    ],
  },
];

export const QUIZ_BANK = [
  {
    id: "q1",
    module: "Robotics Foundations",
    question: "What are the three stages of the core robotics control loop?",
    options: ["Plan → Code → Deploy", "Sense → Think → Act", "Input → Store → Delete", "Scan → Charge → Drive"],
    answer: 1,
    explanation: "Robots sense the environment, think with a controller, and act through actuators — repeatedly, in a closed loop.",
  },
  {
    id: "q2",
    module: "EV Systems",
    question: "Which component converts battery DC into controlled power for the motor?",
    options: ["The chassis", "The motor driver / inverter", "The ultrasonic sensor", "The encoder"],
    answer: 1,
    explanation: "A motor driver (or inverter for AC/BLDC) switches and regulates battery power to control motor speed and direction.",
  },
  {
    id: "q3",
    module: "Sensors",
    question: "An ultrasonic echo returns after 2000 µs. Using distance(cm) ≈ echo(µs)/58, the obstacle is about…",
    options: ["11.6 cm", "34.5 cm", "58 cm", "200 cm"],
    answer: 1,
    explanation: "2000 / 58 ≈ 34.5 cm. The ÷58 factor already accounts for the round trip of the sound pulse.",
  },
  {
    id: "q4",
    module: "Sensors",
    question: "Why fuse several different sensors instead of relying on one?",
    options: [
      "To make the car heavier",
      "Because sensors are cheaper in packs",
      "Each sensor has weaknesses; complementary sensors improve reliability",
      "To increase code length",
    ],
    answer: 2,
    explanation: "Ultrasonics, cameras, encoders and IMUs fail in different conditions — fusion covers individual weaknesses.",
  },
  {
    id: "q5",
    module: "AI",
    question: "What does 'training' a neural network mainly adjust?",
    options: ["The monitor brightness", "The connection weights", "The computer's RAM", "The wheel diameter"],
    answer: 1,
    explanation: "Training updates the model's weights via backpropagation and gradient descent to reduce prediction error.",
  },
  {
    id: "q6",
    module: "AI",
    question: "Why run AI perception on the edge (on the car) rather than only in the cloud?",
    options: [
      "It makes the car look nicer",
      "Lower latency and offline operation for safety-critical reactions",
      "Edge models are always more accurate",
      "Cloud computers cannot process images",
    ],
    answer: 1,
    explanation: "On-device inference avoids network round-trips, works offline and enables fast obstacle reactions.",
  },
  {
    id: "q7",
    module: "Navigation",
    question: "In the avoidance state machine, what should happen when the front path stays blocked after slowing?",
    options: [
      "Immediately delete the program",
      "Compare left/right clearance, steer toward the open side, or stop if blocked",
      "Speed up to push through",
      "Turn off all sensors",
    ],
    answer: 1,
    explanation: "AVOID selects the clearer side using comparative clearance; if no gap exists, the safe action is STOP.",
  },
  {
    id: "q8",
    module: "Navigation",
    question: "What is the role of a PID/PD controller in lane following?",
    options: [
      "To charge the battery",
      "To convert measured lane-centre error into smooth steering corrections",
      "To label training images",
      "To design the chassis",
    ],
    answer: 1,
    explanation: "Feedback control maps lateral/heading error to steering; derivative damping suppresses oscillation.",
  },
  {
    id: "q9",
    module: "Pedagogy",
    question: "Which sequencing best supports beginners learning robotics with one shared EV project?",
    options: [
      "Random unrelated exercises in three languages",
      "Blocks first, then Arduino C++ for sensors/motors, then Python/OpenCV for AI — evolving the same car",
      "Start directly with advanced neural-network deployment",
      "Only watch theory videos without building",
    ],
    answer: 1,
    explanation: "A block → C++ → Python pathway on the same capstone car keeps motivation and context continuous.",
  },
  {
    id: "q10",
    module: "EV Systems",
    question: "What size should the main battery fuse / driver current rating be based on?",
    options: [
      "The colour of the wires",
      "The motor's worst-case stall current",
      "The average LED current",
      "The laptop charger rating",
    ],
    answer: 1,
    explanation: "Stall current is the maximum the motor can draw; protection and drivers must withstand or interrupt it safely.",
  },
];
