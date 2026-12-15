/* =====================================================================
   projects.js: PROJECTS AND LAB NOTES (the main file to edit)
   =====================================================================

   ADD OR CHANGE A PROJECT
     Copy one block from { to }, paste it above the closing ];, then edit the fields.

   FIELDS
     id        short unique word used in links, e.g. #project-malito
     category  ONE of the six Project Categories (the context the project
               originated in, NOT the technical field):
               "Academic" | "Personal" | "Attachment" | "Research" |
               "Learning" | "RUGE LABS"
               (filter buttons are built from these words automatically)
     context   short phrase naming the origin, e.g. "Microprocessors II
               Course Requirement" or "Fourth-Year Industrial Attachment,
               Simple Electrics". Shown in the pop-up, separate from category.
     cores     Technical Cores this project belongs to (the technical field).
               Use these exact names, in any order. A project may have several:
               "Systems Engineering" | "Embedded Systems" |
               "Electrical Engineering" | "Linux & Infrastructure" |
               "IoT & Connectivity" | "Software Development"
               Clicking a Technical Core card filters the project grid by core.
     title     name shown on the card and in the pop-up
     tag       small label on the photo, e.g. "Embedded · IoT"
     date      shown on the card. Use "Date to be confirmed" when unknown.
     status    one of the words below. Use them exactly:
                 "Completed"       finished and documented
                 "Prototype"       built and demonstrated at prototype level
                 "Prototype v1"    first prototype version (use "Prototype" otherwise)
                 "In development"  active work right now
                 "Proposed"        on the roadmap, not yet built or tested
               Infrastructure stays "Proposed" until it has been built AND tested.
               Never mark a project "Completed" without evidence.
     featured  true = shown in Featured Projects (at most five)
     image     cover photo: "images/your-photo.jpg", or "" for the placeholder.
               The cover is what shows on the project card.
     gallery   optional list of photos for the pop-up gallery. Each entry:
                 { src: "images/photo.jpg", alt: "Descriptive alt text", caption: "Optional caption" }
               Leave as [] when there are no photos yet. The cover (image)
               is shown first in the gallery automatically if it is set.
     summary   one or two sentences for the card
     details   bullet points shown in the pop-up
     stack     tools and parts used
     journey   id of the Engineering Journey stop this belongs to (see journey.js), or ""
     link      optional write-up page, e.g. "projects/malito-v1.html"
     repo      optional GitHub repository URL

   PHOTOS
     Upload to the images/ folder. Lowercase names with hyphens, under ~500 KB, landscape. Then set image: "images/that-file.jpg" for the cover and add
     entries to gallery: [] for extra photos. Only use authentic photographs
     of your own work, no stock or AI-generated hardware imagery.
   ===================================================================== */

const PROJECTS = [
  {
    id: "malito", category: "Academic", context: "Microprocessors II Course Requirement", cores: ["Embedded Systems", "IoT & Connectivity"], title: "Project Malito, Smart Irrigation & Water Management", tag: "IoT · Agriculture", date: "May 2026", status: "Prototype v1", featured: true, image: "images/malito-v1-rig.jpg", gallery: [
      {
        src: "images/malito/wiring-plan.jpg", alt: "Printed ESP32 NODEMCU-32S ESP-32S Kit pinout sheet with handwritten wiring notes assigning sensors and outputs to pins", caption: "The pinout sheet I used as the wiring plan, with my handwritten notes: A0 soil moisture, DHT22, relay gate line, red/green/orange LEDs, common GND, I²C LCD SDA/SCL, and trigger/echo lines for both tanks plus the flow sensor as a divider input. Underlying sheet © mischianti.org, CC BY-NC-ND."
      },
      {
        src: "images/malito/esp32-board.jpg", alt: "NodeMCU ESP-32S development board held in hand, showing the Espressif logo and pin headers", caption: "The NodeMCU ESP-32S board itself, v1.1, before wiring. The brain of the rig."
      },
      {
        src: "images/malito/bench-fittings.jpg", alt: "Bench during assembly: a sensor module resting in a clear plastic tray, PTFE tape, angle brackets and wires on a wooden board", caption: "Component stage: a small module in its parts tray, thread-seal tape and fittings laid out during assembly."
      },
      {
        src: "images/malito/bench-overview.jpg", alt: "Workbench during assembly: tank buckets staged, reference sheets pinned above, and the delivery line test-fitted along the backboard", caption: "The assembly bench: wiring reference sheets pinned above, the bucket tanks staged, and the delivery line with brass couplings test-fitted on the backboard. A repurposed Tilly cooking-fat bucket serves as a tank; the branding is kept, nothing is cropped."
      },
      {
        src: "images/malito/valve-coupling.jpg", alt: "Hand holding a white solenoid valve body joined to a stainless 1/2 inch 304 coupling and a brass barb with clear tubing attached", caption: "The heart of the plumbing: solenoid valve body, ½″ 304 stainless coupling and brass barb, with the clear delivery tube attached."
      },
      {
        src: "images/malito/overhead-plumbing.jpg", alt: "High-angle view of both tank buckets and the valve between them on the backboard, LED strip rails mounted behind", caption: "High-angle view of the tanks and valve between them, with the LED strip rail mounted on the backboard behind."
      },
      {
        src: "images/malito/front-overview.jpg", alt: "Front view of the rig on its wooden frame: translucent header tub, repurposed Tilly bucket, pump and taped control box, with the LED strip on the backboard", caption: "The assembled rig from the front: header tub on the shelf, the Tilly bucket as reservoir, the pump beside it, and the taped control box on the left. As photographed during assembly, before enclosure."
      },
      {
        src: "images/malito/workshop-context.jpg", alt: "The rig standing on its bench in the room, with a monitor, keyboard and chair at the workbench", caption: "The rig in context on the bench, monitor on the desk. Photographed during assembly; the finish at this stage was deliberately tape-and-timber, the electronics work comes first."
      },
      {
        src: "images/malito-v1-rig.jpg", alt: "Project Malito v1 test rig in the JKUAT lab: a header tank on a wooden frame, a farm-tank bucket with a sensor above it, an enclosure and a black 12 V battery", caption: "The v1 test rig in the JKUAT lab, photographed during school term, May 2026."
      },
      {
        src: "images/esp32-pinout.jpg", alt: "ESP32 NodeMCU-32S Kit pinout diagram used as the reference for the v1 wiring", caption: "ESP32 NodeMCU-32S Kit pinout used for the v1 wiring. Diagram © mischianti.org, CC BY-NC-ND."
      },
      {
        src: "images/malito-tft-trial.jpeg", alt: "TFT display module tested for Project Malito, its screen glowing white with jumper wires attached", caption: "TFT display module tested while evaluating options for Malito, the v1 build shipped with the 16×2 I²C LCD instead."
      }
    ], summary: "ESP32 irrigation platform built to test remote, automatic irrigation. A farmer in Nairobi could monitor and water a hypothetical farm in Kisumu from a phone.", details: [
      "Soil moisture, TDS water-quality, DHT11 temperature/humidity and ultrasonic tank-level sensing on a NodeMCU-32S.", "Automatic irrigation across five crop moisture profiles (cactus to spinach): the pump and solenoid valve switch on when the soil is dry and off at the target moisture.", "Dual flow sensors compare water pumped with water reaching the crops, with a live total-usage calculation.", "Blynk app and web dashboard: manual, automatic and drain/maintenance modes.", "Sensor health checks flag faulty sensors; a buzzer signals faults; a 16×2 I²C LCD shows local status.", "Firmware in C++ (Arduino framework), built with PlatformIO under Linux.", "Basis of the proposed fifth-year project, Malito v2: Precision Irrigation of Saline Soils in Coastal Kenya (PLC-based multi-zone irrigation with salinity monitoring). The proposal is not yet approved by the supervisor."
    ], stack: ["ESP32 NodeMCU-32S", "Blynk", "PlatformIO", "C++", "DHT11", "TDS sensor", "YF-S201 flow sensors", "HC-SR04", "Relay module", "16×2 I²C LCD"], journey: "malito", link: "projects/malito-v1.html", repo: ""
  }, {
    id: "oil-atm", category: "Attachment", context: "Fourth-Year Industrial Attachment - Simple Electrics", cores: ["Embedded Systems", "IoT & Connectivity"], title: "Cooking Oil ATM", tag: "Embedded · Payments", date: "Jul – Sep 2026 · Simple Electrics", status: "Product built", featured: true, image: "", gallery: [
      {
        src: "images/oil-atm/oil-atm-finished-machine.jpg", alt: "Finished Cooking Oil ATM with Simple Electrics branding, top-mounted control panel and measuring cup", caption: "The finished Cooking Oil ATM: Simple Electrics branding, the top-mounted control panel and the measuring cup on its shelf. Photographed in the attachment workshop."
      }, {
        src: "images/oil-atm/oil-atm-price-screen.jpg", alt: "Control panel close-up with LCD showing price 260 Ksh per litre and M-Pesa, Cash and Admin options", caption: "The vend screen on the LCD: 'Price: 260 Ksh/L', M-Pesa/Cash/Admin options and R:0.0L. WiFi reads OFF in this frame."
      }, {
        src: "images/oil-atm/oil-atm-panel-in-hand.jpg", alt: "White control panel held in hand showing LCD window, 4 by 4 keypad and red switch", caption: "The control panel in hand before final mounting: LCD window, 4×4 keypad, red switch and the parts list page beside it."
      }, {
        src: "images/oil-atm/oil-atm-lcd-calibration.jpg", alt: "LCD showing a flow calibration routine while pumping 1.00 L with pulses counted", caption: "The flow calibration routine on the LCD while pumping 1.00 L: pulse counter and stop/cancel options."
      }, {
        src: "images/oil-atm/oil-atm-bench-calibration.jpg", alt: "Bench calibration setup with ESP32, keypad, LCD, flow sensor and relay wired on a table", caption: "Bench calibration of the pump and flow sensor: ESP32, keypad, LCD, relays and the flow sensor on the mat."
      }, {
        src: "images/oil-atm/oil-atm-controller-inside.jpg", alt: "Inside the white controller enclosure showing relays, power terminals and hand-wired stripboard", caption: "Inside the white enclosure: twin relays, terminal blocks and the hand-wired stripboard above them."
      }, {
        src: "images/oil-atm/oil-atm-cabinet-build.jpg", alt: "Film-faced plywood cabinet sections laid in a row before assembly", caption: "The machine's cabinet sections cut from film-faced plywood before assembly."
      }, {
        src: "images/oil-atm/oil-atm-plywood-panels.jpg", alt: "Stacks of film-faced plywood panels sorted by size on a tiled floor", caption: "Film-faced plywood stock sorted by panel size before assembly."
      }, {
        src: "images/oil-atm/oil-atm-hopper-tools.jpg", alt: "Top of the Cooking Oil ATM showing the white control box, black hopper cut-out and hand tools", caption: "The top section during fit-out: control box, black dispenser cut-out and tools. The Simple Electrics phone number on the workshop poster behind was cropped out of this published copy."
      }
    ], summary: "ESP32 vending machine for cooking oil, made to completion at Simple Electrics: keypad, RFID, flow-metered dispensing, relay-controlled pump and heater, and M-Pesa payment.", details: [
      "I²C LCD and 4×4 keypad user interface; RFID for registered customers.", "Flow sensors meter the dispensed volume; relays drive the pump and heater.", "M-Pesa payment integration through Cloudflare Workers.", "Designed the regulated power supply in KiCad: transformer isolation, rectification, and 12 V / 5 V / 3.3 V rails.", "Debugged firmware compilation, keypad mapping and hardware-integration issues.", "Photographs in the pop-up gallery document the build from plywood through bench calibration to the finished machine.", "Client firmware source, credentials and private account details are not published. Three terminal screenshots were excluded because they show command history, a development hostname, an ESP32 MAC address, or client code."
    ], stack: ["ESP32", "KiCad", "RFID RC522", "Flow sensors", "Relays", "M-Pesa Daraja", "Cloudflare Workers"], journey: "simple-electrics", link: "", repo: ""
  }, {
    id: "kids-tracker", category: "Attachment", context: "Fourth-Year Industrial Attachment - Simple Electrics", cores: ["Embedded Systems", "IoT & Connectivity"], title: "Light and Hope Kids Tracker Prototype", tag: "Embedded · GPS", date: "2026 · Simple Electrics", status: "Prototype", featured: true, image: "", gallery: [
      {
        src: "images/kids-tracker/tracker-enclosure.jpg", alt: "Black enclosed Light and Hope tracker unit with OLED panel, push button, red switch and two indicator lamps", caption: "The assembled Light and Hope tracker: 'System: OK' and 'WiFi: Disconnected' on the OLED. Photographed against a cooking-oil crate on the bench."
      }, {
        src: "images/kids-tracker/tracker-oled-live.jpg", alt: "OLED screen reading Light and Hope, 86 percent battery and System OK, with the live coordinates deliberately obscured", caption: "The live status screen: 86% battery, 'System: OK'. The live GPS coordinates are deliberately obscured before publication. Breadboard stage."
      }, {
        src: "images/kids-tracker/tracker-oled-sos.jpg", alt: "OLED screen showing SOS and a three second keep-holding countdown", caption: "The SOS hold-to-activate countdown on the OLED. Breadboard stage."
      }, {
        src: "images/kids-tracker/tracker-breadboard.jpg", alt: "Wide view of the breadboard tracker prototype with ESP-32, GPS module, OLED and jumper wiring", caption: "The full breadboard prototype: ESP-32, GPS module, OLED and the jumper forest around them."
      }, {
        src: "images/kids-tracker/tracker-stripboard.jpg", alt: "Hand-soldered stripboard from the solder side showing drawn tracks and the attached battery", caption: "The strip-board build, solder side: drawn tracks, the charger module and the LiPo attached directly."
      }, {
        src: "images/kids-tracker/tracker-battery-chain.jpg", alt: "Hand holding the TP4056 USB-C charging module, step-up converter and LiPo pouch cell", caption: "The battery chain in hand: TP4056 USB-C charger, step-up converter and LiPo pouch cell."
      }, {
        src: "images/kids-tracker/tracker-multimeter-bench.jpg", alt: "Hands testing the tracker power section with a multimeter reading 5.869 volts", caption: "Bench check of the power section, multimeter reading 5.869 V."
      }, {
        src: "images/kids-tracker/tracker-soldering-schematic.jpg", alt: "Soldering iron station, bench power supply, solder spool and a printed ESP32 GPS GSM schematic sheet", caption: "Soldering station and bench supply on the mat; a printed 'ESP32 + GPS + GSM' schematic sheet sits beside the wired charger and converter build."
      }, {
        src: "images/kids-tracker/esp32-gps-in-hand.jpg", alt: "Hand holding an ESP-32S development board with the blue GPS module behind it", caption: "The ESP-32S held up beside the GPS module and breadboard."
      }, {
        src: "images/kids-tracker/esp32-jumpers-in-hand.jpg", alt: "ESP-32S held in hand showing the attached jumper wires and headers", caption: "The ESP-32S with its jumper header fitted."
      }, {
        src: "images/kids-tracker/ubuntu-probook-terminal.jpg", alt: "HP ProBook running Ubuntu next to an external keyboard and mouse", caption: "The Ubuntu workstation on the bench during development."
      }, {
        src: "images/kids-tracker/ubuntu-firmware-log.jpg", alt: "HP ProBook screen full of dense build or debug output", caption: "The Ubuntu workstation showing dense build or debug output during bring-up; the content is intentionally unreadable at this size."
      }
    ], summary: "ESP32 GPS safety device for children, with location tracking and battery monitoring.", details: [
      "Built and soldered the prototype board.", "GPS module interfaced to the ESP32 for location reporting.", "Troubleshot the battery voltage-monitoring divider circuit.", "Bench photographs document the breadboard bring-up, strip-board build and the enclosed prototype; they are in the pop-up gallery.", "One live GPS coordinate display was deliberately obscured before publication; client designs and code stay out of this portfolio."
    ], stack: ["ESP32", "GPS module", "Li-ion battery", "Soldering"], journey: "simple-electrics", link: "", repo: ""
  }, {
    id: "nas", category: "Learning", context: "AI-assisted infrastructure learning project", cores: ["Linux & Infrastructure"], title: "Linux Network-Attached Storage (NAS)", tag: "Linux · Infrastructure", date: "Target Dec 2026", status: "Proposed", featured: false, image: "images/linux/dell-inspiron-11-sticker.jpg", gallery: [
        {
        src: "images/linux/dell-inspiron-11-sticker.jpg", alt: "Dell Inspiron 11 3000 Series sticker on a laptop palm rest", caption: "A Dell Inspiron 11 3000-series laptop sticker photographed for the planned repurposed-hardware work. The NAS is not built or tested yet."
      }
    ], summary: "A planned Linux NAS, built from a repurposed Dell laptop, for centralised file storage, backups and local network access.", details: [
      "Roadmap item: not yet built, tested or in service.", "Repurposes an older Dell laptop instead of buying a NAS appliance.", "Planned use: centralised file storage and backup management for the local network.", "Backup and restore must be tested before this is described as operational."
    ], stack: ["Ubuntu Server", "Samba", "SSH"], journey: "ruge-labs", link: "", repo: ""
  }, {
    id: "ubuntu-server", category: "Learning", context: "AI-assisted infrastructure learning project", cores: ["Linux & Infrastructure"], title: "Ubuntu Server on a Repurposed HDD", tag: "Linux · Infrastructure", date: "Target Nov 2026", status: "Proposed", featured: false, image: "", gallery: [], summary: "Plan to repurpose the laptop's former Windows HDD as an Ubuntu Server for local development, storage and network services.", details: [
      "Roadmap item: not yet built, tested or in service.", "Intended use: a local development environment and network services."
    ], stack: ["Ubuntu Server", "Partitioning", "Networking"], journey: "ruge-labs", link: "", repo: ""
  }, {
    id: "dual-boot", category: "Learning", context: "Linux and operating-system experimentation", cores: ["Linux & Infrastructure"], title: "Dual-Boot Linux Workstation & Security Testing Setup", tag: "Linux · Security", date: "Jan 2026", status: "Completed", featured: true, image: "images/linux/grub-boot-menu.jpg", gallery: [
        {
        src: "images/linux/grub-boot-menu.jpg", alt: "GRUB boot menu listing Ubuntu, Advanced options for Ubuntu, Memory test, Windows Boot Manager on /dev/sda1 and UEFI Firmware Settings", caption: "GRUB boot menu listing Ubuntu, advanced Ubuntu options, memory test, Windows Boot Manager on /dev/sda1 and UEFI firmware settings. No usernames or personal paths are shown."
      }
    ], summary: "Windows/Ubuntu dual-boot workstation with a sandboxed Kali Linux VM for hands-on security practice.", details: [
      "Early attempts failed: partitioning problems, and Windows interfering with the Ubuntu installation. The setup was repaired.", "Managed partitions and resolved cross-OS file-system conflicts.", "Configured a Kali Linux virtual machine on the Ubuntu host."
    ], stack: ["Ubuntu", "Kali Linux", "VirtualBox"], journey: "aws-linux", link: "", repo: ""
  }, {
    id: "ac-wiring", category: "Personal", context: "Independent practical electrical work", cores: ["Electrical Engineering"], title: "Domestic AC Wiring", tag: "Electrical · Installation", date: "Sep 2025", status: "Completed", featured: false, image: "", gallery: [], summary: "Planned, routed and wired domestic AC circuits with single and double outlets, PVC trunking and cable management.", details: [
      "Practical work for a domestic installation; exact scope and photos pending."
    ], stack: ["240 V AC", "PVC trunking", "Circuit planning"], journey: "jkuat", link: "", repo: ""
  }, {
    id: "nakuja", category: "Research", context: "Voluntary Research Contribution", cores: ["Embedded Systems", "Software Development"], title: "Nakuja N4 Rocket, Flight Recovery Firmware Support", tag: "Embedded · Aerospace", date: "Feb – Mar 2026", status: "Completed", featured: true, image: "images/nakuja/n4-flight-computer.jpg", gallery: [
      {
        src: "images/nakuja/n4-flight-computer.jpg", alt: "The N4 flight computer board: green PCB with ESP-32S module, GY-NEO6MV2 GPS, XBee footprint and HW-125 microSD breakout", caption: "The N4 flight computer board I worked on: ESP-32S processor, GY-NEO6MV2 GPS, XBee-S3B footprint, HW-125 microSD breakout and N4 FLIGHT COMPUTER silkscreen. Photographed on my bench."
      }
    ], summary: "Invited to the flight recovery team. School kept my involvement brief. I flashed firmware with PlatformIO from the Ubuntu terminal and supported code tasks.", details: [
      "Contribution: ESP32 firmware flashing with PlatformIO from the Ubuntu terminal.", "Supported code-related tasks for the recovery subsystem, alongside the rocketry team."
    ], stack: ["ESP32", "PlatformIO", "Ubuntu"], journey: "nakuja", link: "", repo: "https://github.com/nakujaproject/N4-Flight-Software"
  }, {
    id: "kicad-pcb", category: "Academic", context: "Fourth-year Integrated Circuits class, JKUAT", cores: ["Electrical Engineering"], title: "KiCad PCB Design Assignment", tag: "Electrical · PCB Design", date: "Jan 2026", status: "Completed", featured: false, image: "images/kicad/unregulated-12v-full.jpg", gallery: [
      {
        src: "images/kicad/unregulated-switching-crop.jpg", alt: "Cropped view of the switching section of the unregulated 12 V supply schematic in KiCad", caption: "Detail of the switching section: the NE555P timer, IRF9540N high-side switch and 1N5822 flyback diode."
      },
      {
        src: "images/kicad/regulated-lm7812.jpg", alt: "Regulated power supply schematic in KiCad with an LM7812 regulator after the rectifier stage", caption: "The regulated variant: same front end, with an LM7812 (U2) post-regulator after the rectifier."
      }
    ], summary: "KiCad schematics for my fourth-year Integrated Circuits assignments: an unregulated 12 V supply and a regulated LM7812 variant, around January 2026.", details: [
      "Two schematic captures from the Integrated Circuits class: 'A) UnRegulated Power Supply 12V' (transformer, four 1N4007 diodes in a bridge, 1000 µF/25 V reservoir, NE555P driving an IRF9540N high-side switch, 1N5822 flyback diode, 100 µH inductor, 470 µF output and a 2.5 Ω test load) and 'A) Regulated Power Supply' (the same front end with an LM7812 post-regulator).", "KiCad was first introduced at Lectrotel Microsystems; the class worked in KiCad by choice. Any CAD package was allowed.", "Any schematic files from the Lectrotel attachment that I once had are lost to the dual-boot saga; these are fresh Integrated Circuits class assignments from around January 2026.", "Shown as completed on the strength of the finished schematics above; no PCB layout is claimed."
    ], stack: ["KiCad"], journey: "jkuat", link: "", repo: ""
  }, {
    id: "arduino-fundamentals", category: "Learning", context: "Independent embedded learning during the gap year, after AWS Cloud Foundations, following Paul McWhorter's Arduino course on YouTube", cores: ["Embedded Systems", "Software Development"], title: "The first Arduino kit and microcontroller fundamentals", tag: "Embedded · Arduino", date: "May 2025 · gap year", status: "Completed", featured: false, image: "images/arduino/01-blinking-leds.jpeg", gallery: [
      {
        src: "images/arduino/01-blinking-leds.jpeg", alt: "Arduino Uno with a breadboard, coloured LEDs and jumper wires", video: "https://youtu.be/y-y6oTbItpY", caption: "Lesson 1, Blinking LEDs. Digital outputs on pins 13, 12 and 11, each with its own timing pattern."
      }, {
        src: "images/arduino/four-bit-binary-counter.jpeg", alt: "The four-bit binary counter, four red LEDs as the four bits, on the notebook with handwritten notes", video: "https://youtu.be/-F1eAVhAcW0", caption: "The four-bit binary counter, four red LEDs as the four bits, notebook beside it."
      }, {
        src: "images/arduino/05-analog-read.jpeg", alt: "Arduino Uno powered on with its L and ON LEDs lit, connected to a breadboard with two resistors", caption: "Lesson 5, Analog read. Reading a voltage on A3 and computing it in volts: (5.0 / 1023.0) × readVal."
      }, {
        src: "images/arduino/07-potentiometer-analog-read.jpeg", alt: "Arduino Uno on a breadboard wired to a potentiometer, sitting on a yellow sheet of paper", caption: "Lesson 7, Potentiometer analog read. Analog input on A2, voltage computed from the 0–1023 range and printed on the Serial Monitor."
      }, {
        src: "images/arduino/07-potentiometer-serial-monitor.jpeg", alt: "Laptop screen showing the Arduino IDE Serial Monitor printing lines of potentiometer voltage readings", caption: "Lesson 7, the Serial Monitor printing live potentiometer voltages from the Uno."
      }, {
        src: "images/arduino/08-if-statements.jpeg", alt: "Arduino Uno on a breadboard with a potentiometer and an LED, wired over a keyboard", caption: "Lesson 8, If statements. A potentiometer sets the voltage; an LED switches on when the reading exceeds 4.0 V."
      }, {
        src: "images/arduino/09-if-statements-three-leds.jpeg", alt: "Three coloured LEDs, red, yellow and green, wired as traffic lights the way Paul McWhorter builds them, with a potentiometer on a wooden desk", caption: "The three coloured LEDs, red, yellow and green, wired as traffic lights the way Paul McWhorter builds them in his course."
      }, {
        src: "images/arduino/09-three-leds-alt-angle.jpeg", alt: "The traffic light build from another angle, Paul McWhorter's lesson open on the laptop behind", caption: "The traffic light build from another angle, Paul McWhorter's lesson open on the laptop behind."
      }, {
        src: "images/arduino/10-dimmable-leds.jpeg", alt: "Arduino Uno wired to a breadboard with a potentiometer and a single red LED on a wooden desk", caption: "Lesson 10, Dimmable LEDs. analogWrite with a value scaled from the potentiometer: (255.0 / 1023.0) × potVal."
      }, {
        src: "images/arduino/11-for-loop-two-leds.jpeg", alt: "Arduino Uno wired to a breadboard with two LEDs and series resistors on a wooden desk", caption: "Lesson 11, For loops. Three yellow blinks, then five red blinks, driven by for-loops instead of repeated code."
      }, {
        src: "images/arduino/uno-breadboard-powered.jpeg", alt: "Arduino Uno powered on via USB, lying on a yellow sheet of paper next to a breadboard with two resistors", caption: "Workbench shot from the course: the Uno powered up beside the breadboard."
      }, {
        src: "images/arduino/two-bit-binary-counter.jpeg", alt: "The two-bit binary counter, two LEDs as the two bits, on a breadboard photographed on a keyboard", video: "https://youtu.be/a0Opr0JLVPk", caption: "The two-bit binary counter, two LEDs as the two bits, photographed on a keyboard."
      }, {
        src: "images/arduino/uno-lcd-seven-segment.jpeg", alt: "Arduino Uno wired to a breadboard carrying a 16 by 2 character LCD with a blue backlight and a red 7-segment display showing 1, over a keyboard", caption: "Arduino build driving a 16×2 character LCD (blue backlight) and a red 7-segment display showing 1."
      }, {
        src: "images/arduino/mega-led-keyboard.jpeg", alt: "Arduino Mega 2560 on a laptop keyboard, wired to two breadboards with red and yellow LEDs lit", caption: "Arduino Mega 2560 wired to a breadboard with red and yellow LEDs."
      }, {
        src: "images/arduino/timer-ic-flasher-white-led.jpeg", alt: "Breadboard with an 8-pin DIP IC, potentiometer, diode, resistors, capacitors and a white LED, on a gold cloth", caption: "Stand-alone flasher built around an 8-pin DIP IC with discrete components, from the same self-teaching period, extending beyond the Arduino course."
      }, {
        src: "images/arduino/timer-ic-flasher-red-led.jpeg", alt: "The same 8-pin DIP IC breadboard build, photographed with its red LED lit", caption: "The same stand-alone flasher, photographed with its red LED lit, same self-teaching period."
      }
    ], summary: "A collection of early Arduino builds from self-taught study during the gap year, following Paul McWhorter's Arduino course, end to end from blink to analog I/O.", details: [
      "Self-taught following Paul McWhorter's Arduino course on YouTube, this was the gap year after the AWS Cloud Foundations coursework, between third and fourth year.", "Lesson progression: 1 blinking LEDs · 2–3 4-bit and 5-bit binary counters · 4–5 analog write and analog read · 6 Serial Monitor · 7 potentiometer analog read · 8–9 if statements (one, then three LEDs) · 10 dimmable LEDs · 11 for loops.", "5_AnalogRead sketch computes volts from the 0–1023 ADC range; 7_potentiometer_analog_read prints the voltage on the Serial Monitor; 8 and 9 switch LEDs on voltage thresholds; 10 drives PWM from a potentiometer.", "Photos are my own; the ones numbered to match the repo are verified byte-identical to the copies in the Arduino-Embedded-Foundations repo.", "Lessons 3's five-bit build, 4 and 6 (analog write/PWM and Serial Monitor printing) are documented in the repo but have no photographs; the counters are represented by the two-bit and four-bit builds, both filmed on the Ruge Labs channel, and the timer-IC flashers and the Mega 2560 and LCD builds sit outside the repo but belong to the same self-teaching period.", "Source sketches, the repo's remaining photos and the recorded demo clips live in the GitHub repository, the card links to it."
    ], stack: ["Arduino Uno", "Arduino Mega 2560", "C++ (Arduino sketches)", "Arduino IDE", "Breadboard", "LEDs", "Potentiometer", "16×2 character LCD"], journey: "self-taught-arduino-linux", link: "", repo: "https://github.com/margaretkaracho/Arduino-Embedded-Foundations"
  }, {
    id: "ventoy-usb", category: "Learning", context: "Linux and operating-system experimentation", cores: ["Linux & Infrastructure"], title: "Ventoy Multiboot USB Toolkit", tag: "Linux · Boot Toolkit", date: "In development", status: "In development", featured: false, image: "images/linux/ventoy-boot-menu.jpg", gallery: [
        {
        src: "images/linux/ventoy-boot-menu.jpg", alt: "Ventoy boot menu with Boot in normal mode, Boot in wimboot mode, File checksum and Return to previous menu options", caption: "Ventoy boot menu photographed during setup: Boot in normal mode, Boot in wimboot mode, File checksum and Return to previous menu. No usernames, device UUIDs or personal files are shown."
      }
    ], summary: "Three USB drives, three jobs: a Ventoy OS collection (64 GB), a RUGE engineering toolkit (16 GB) and an experimental black box (~4 GB). The selected architecture is documented in full; installation is not yet verified.", details: [
      "USB 1, Ventoy 64 GB: multi-boot OS collection (Windows 10, Ubuntu 24.04.5.1, Fedora, Rocky, openSUSE, Mint, Arch, Alpine, Void, FreeBSD, NetBSD, Kali) plus Clonezilla, GParted, Memtest86+, ShredOS and SystemRescue, with a pending selection list (NixOS, FreeDOS, Ultimate Boot CD, rEFInd, Hiren's BootCD PE, Tails, Security Onion, Qubes OS).", "USB 1 last reported about 29 GB free; 17 ISO filenames reported present; Kali download/completion status unverified; pending items not confirmed copied.", "USB 2, RUGE Engineering Toolkit 16 GB: EFI rescue (Super Grub2 Disk, UEFI Shell, netboot.xyz.efi), Debian Live with persistence (8 GB), RUGE_VAULT (~5.3 GB: TinyCore CorePlus, ImHex, Cutter, PulseView, OpenBoardView, firmware analysis scripts) and ~2 GB reserved. Selected layout proposal, not a verified installation, not established as a Ventoy drive.", "USB 3, BLACKBOX ~4 GB: fault testing, capacity verification and untrusted experiments, kept separate from the trusted drives. No verified files yet.", "Not marked completed until the drives are built, boot-tested and the page numbers a fresh free-space check.", "The photograph shows no usernames, device UUIDs or personal files."
    ], stack: ["Ventoy", "USB drives", "GRUB", "netboot.xyz", "Debian Live", "Super Grub2 Disk", "ImHex", "Cutter", "PulseView", "OpenBoardView", "Memtest86+", "SystemRescue"], journey: "aws-linux", link: "projects/ventoy-usb.html", repo: ""
  }
];

/* -------- LAB NOTES -----------------------------------------------------
   Short build logs, debugging notes, reflections and plans.
   type:  "Write-up" | "Debugging" | "Reflection" | "Proposed"
   link:  optional page (leave "" if there is no write-up yet)
   ----------------------------------------------------------------------- */
const LAB_NOTES = [
  {
    id: "malito-v1", type: "Write-up", date: "May 2026", title: "Project Malito v1", thumb: "images/malito-v1-rig.jpg", blurb: "The full system definition of v1. What it does, the complete pin map, the crop thresholds and the indicator logic, how automatic, manual and drain modes work, sensor health checks, the firmware as a download, and what v2 should fix.", link: "projects/malito-v1.html", linkLabel: "Read write-up →"
  }, {
    id: "arduino-foundations", type: "Write-up", date: "May 2025 · gap year", title: "The first Arduino kit and microcontroller fundamentals", thumb: "images/arduino/01-blinking-leds.jpeg", blurb: "It began with the first Arduino kit after Lectrotel, experimenting independently at my own pace. Eleven sketches following Paul McWhorter's Arduino course during the gap year, plus adjacent builds: 1 blinking LEDs · 2 four-bit binary counter · 3 five-bit binary counter · 4 analog write (PWM) · 5 analog read · 6 Serial Monitor · 7 potentiometer analog read · 8 if statements (one LED) · 9 if statements (three LEDs) · 10 dimmable LEDs · 11 for loops, plus stand-alone 8-pin DIP flasher builds from the same period. The full write-up documents every lesson with its picture, its code and the notes behind it.", link: "projects/arduino-foundations.html", linkLabel: "Read the full walkthrough →", photos: [
      {
        src: "images/arduino/01-blinking-leds.jpeg", alt: "Lesson 1, Arduino Uno with a breadboard, coloured LEDs and jumper wires", video: "https://youtu.be/y-y6oTbItpY", caption: "Lesson 1, where the run started."
      }, {
src: "images/arduino/two-bit-binary-counter.jpeg", alt: "The two-bit binary counter, two LEDs as the two bits, on a breadboard photographed on a keyboard", video: "https://youtu.be/a0Opr0JLVPk", caption: "The two-bit binary counter."
      }, {
        src: "images/arduino/four-bit-binary-counter.jpeg", alt: "The four-bit binary counter, four red LEDs as the four bits, over a notebook with handwritten notes", video: "https://youtu.be/-F1eAVhAcW0", caption: "The four-bit binary counter."
      }, {
        src: "images/arduino/uno-breadboard-powered.jpeg", alt: "Arduino Uno powered on via USB, lying on a yellow sheet of paper next to a breadboard with two resistors", caption: "The first Arduino kit, powered up."
      }, {
                src: "images/arduino/11-for-loop-two-leds.jpeg", alt: "Lesson 11, Arduino Uno wired to a breadboard with two LEDs and series resistors on a wooden desk", caption: "Lesson 11, the last of the course sketches."
      }
    ]
  }, {
    id: "dual-boot-debug", type: "Debugging", date: "2025 – early 2026", title: "The dual-boot that fought back", thumb: "images/linux/grub-boot-menu.jpg", blurb: "AWS coursework led me to dual-boot Ubuntu and Windows. Windows interfering with the Ubuntu partition turned into partitioning problems and a first attempt that failed. I ignored it for months until I was invited to the Nakuja Project, which forced the fix. Nakuja taught me the Git workflow, and PlatformIO flashing an ESP32 from the terminal. Later I lost work in BOTH Windows 11 and the Ubuntu partition. I downgraded to Windows 10, then switched off the SSD port that the Ubuntu drive sat on, so Windows could not write into it, and restricted file permissions further before bringing Ubuntu back. Looking back, the saga mostly taught me the relevance of Linux in embedded systems, and it was the strongest start to my systems engineering journey. The practical lesson stands too. Map your partitions, know which OS owns which block device, and never dual-boot without a way to freeze one side out.", link: "projects/dual-boot.html", linkLabel: "Read the full story →"
  }, {
    id: "first-3d-print", type: "Build log", date: "Jul – Sep 2026 · Simple Electrics", title: "The first 3D print, at Simple Electrics", thumb: "images/lab-notes/blender-2020-screen.jpg", blurb: "The first attempt at 3D modelling was in 2020, when I first got my laptop. I was thrilled — I downloaded numerous programs, hoping to use all of them, and one of them was Blender. The two photographs below are obviously attempts at 3D modelling: a self-directed multi-object scene in Blender 2.79 on an HP laptop, never finished and never printed. I did not really understand what I was doing; I thought I could make a cartoon movie or something. The softwares made my laptop hang constantly, so I gave up on the whole idea. For years I just watched 3D-printing videos on YouTube, and it felt like something so far out of reach, till I saw the first 3D printer in real life at Lectrotel Microsystems in June 2024 — watching an enclosure get printed for a PCB. I never got to use it myself. At the Simple Electrics attachment I did not waste the chance to attempt the first 3D print: the first print that was fully mine, my model and my settings. A simple design to learn the design-to-print pipeline — a circular shape with a circle inside it. Ultimaker Cura did not work for me, so I used PrusaSlicer. The exact filament type was not available, and when the bed would not warm up properly, the print did not finish. The lesson was that the slicer profile and the physical filament cannot be negotiated with; both have to agree before the nozzle moves. 3D printing is a fabrication skill, not a project on its own, which is why it lives here in the lab notes. It is also why it now sits under Fabrication & Manufacturing in my Technical Cores.", link: "", linkLabel: "", photos: [
      {
        src: "images/lab-notes/blender-2020-screen.jpg", alt: "Blender 2.79 on an HP laptop screen: a 3D model under construction, showing the outliner and a vertex count above 83,000", caption: "Blender 2.79 on an HP laptop, 2020: an early self-directed model in progress. The header reads v2.79 with over 83,000 vertices across 22 objects; the Outliner lists the pieces (Sphere.007 among them). Never finished, never printed."
      }, {
        src: "images/lab-notes/blender-2020-two-views.jpg", alt: "Split viewports of the same Blender 2.79 scene: two perspectives on the multi-object model", caption: "Split viewports of the same scene in Blender 2.79, 2020. This is where the 3D interest started, years before Simple Electrics and the design-to-print pipeline this note is about."
      }
    ]
  }, {
    id: "infra-plan", type: "Proposed", date: "Roadmap", title: "The first attempt at a homelab", thumb: "images/linux/dell-inspiron-11-sticker.jpg", blurb: "The story begins, of course, with trying to make the Windows HDD partition into a server and the other Dell laptop into a NAS server. Neither is built or tested yet. As things go, this note will be updated with what was tested, including backup and restore, and what failed.", link: "", linkLabel: ""
  }
];
