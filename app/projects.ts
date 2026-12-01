type Project = {
  title: string;
  description: string;
  award?: string;
  links?: { label: string; href: string }[];
  photos?: { src: string; alt: string; caption: string }[];
};

export const projects: Project[] = [
  {
    title: "GaitGuard",
    description: "I built a wearable fall-detection prototype around an ESP32, a three-axis accelerometer and a motion sensor. After an impact, it checks posture and stillness before triggering an alert. A live dashboard shows the motion signals, and a button lets the wearer cancel a false alarm.",
    award: "Best Philanthropic Hack · Bitcamp 2026",
    links: [
      { label: "Source code", href: "https://github.com/Schugh26/GaitGuard" },
      { label: "Bitcamp submission", href: "https://devpost.com/software/gaitguard-fk2tb7" },
    ],
    photos: [
      { src: "/projects/gaitguard/hardware.webp", alt: "Breadboard and wiring inside the open red GaitGuard enclosure", caption: "Inside the prototype" },
      { src: "/projects/gaitguard/sensor.webp", alt: "Assembled red enclosure with a white motion sensor on its face", caption: "Enclosed sensor unit" },
      { src: "/projects/gaitguard/dashboard.webp", alt: "GaitGuard dashboard with steady signals and a normal state indicator", caption: "Dashboard during normal operation" },
      { src: "/projects/gaitguard/fall_state.webp", alt: "Dashboard with changing motion traces and a red fall alert", caption: "Dashboard after a detected fall" },
    ],
  },
  {
    "title": "CMOS VLSI Design",
    "description": "I designed CMOS logic in Cadence Virtuoso, starting with an inverter and NAND gate and progressing to a transmission-gate flip-flop. I used transient waveforms to check the flip-flop’s operation and verified that its physical layout passed design-rule checks.",
    "links": [
      {
        "label": "Project repository",
        "href": "https://github.com/Schugh26/CMOS-VLSI-Design-Cadence"
      }
    ],
    "photos": [
      {
        "src": "/projects/cmos/schematic.webp",
        "alt": "Cadence schematic of the transmission-gate flip-flop",
        "caption": "Flip-flop schematic"
      },
      {
        "src": "/projects/cmos/layout.webp",
        "alt": "Flip-flop layout and design-rule check in Cadence",
        "caption": "Physical layout and DRC result"
      },
      {
        "src": "/projects/cmos/waveform.webp",
        "alt": "Transient simulation of the flip-flop",
        "caption": "Transient verification"
      }
    ]
  },
  {
    "title": "CrashTest",
    "description": "CrashTest grew out of a loose sensor connection that made an ESP32 behave intermittently. The hardware-in-the-loop test bench checks whether the firmware detects a sensor fault, enters its safe state, and resumes stable operation. A FREE-WILi console displays the outcome, and a dashboard records the evidence for each run.",
    "links": [
      {
        "label": "Project repository",
        "href": "https://github.com/Schugh26/CrashTest"
      }
    ],
    "photos": [
      {
        "src": "/projects/crashtest/recovery.webp",
        "alt": "FREE-WILi console during a recovery check",
        "caption": "Checking recovery"
      },
      {
        "src": "/projects/crashtest/pass.webp",
        "alt": "Physical test console displaying a passing result",
        "caption": "Validation complete"
      },
      {
        "src": "/projects/crashtest/dashboard.webp",
        "alt": "CrashTest dashboard showing a passing validation run",
        "caption": "Test dashboard"
      }
    ]
  },
  {
    "title": "Traffic Signal Controller",
    "description": "I programmed a dsPIC33 in embedded C to run a four-state traffic controller. Three digital inputs determine the next state, LEDs display the signal pattern, and a 16×2 LCD shows the current state. An external interrupt returns the controller to its starting state.",
    "links": [
      {
        "label": "Project repository",
        "href": "https://github.com/Schugh26/Traffic-Signal"
      }
    ]
  },
];
