/* =====================================================================
   journey.js: THE ENGINEERING JOURNEY (ten stops)
   =====================================================================

   Stops appear in the order written here. Each stop opens to show its story, technical context, lessons, related projects, photographs and documents.

   FIELDS
     id            short unique word, used in links (#stop-jkuat)
     chapter       "Chapter 1" … "Chapter 9"
     chapterTitle  the chapter's name
     kind          short type label shown on the card, e.g. "Compulsory
                   attachment", "Voluntary research", "Academic coursework", "Leadership". Keeps the Journey distinct from the
                   factual Experience records.
     stop          short name shown on the journey map and card
     title         role, course or attachment title
     org           organisation name shown in the panel
     orgUrl        verified official website or LinkedIn page, or "" for plain text
     when          dates, e.g. "May – Jul 2023 · after second year"
     where         location line, or ""
     status        "Completed" | "In progress" | "Planned"
     summary       one or two sentences, visible when the stop is closed
     story         the narrative paragraph, visible when the stop is open
     note          optional caveat shown in the panel, or ""
     context       technical context (bullet points)
     lessons       what I took from it (bullet points)
     projects      ids from projects.js (each opens its pop-up)
     lab           optional { id, label } pointing at a Lab Notes entry
     links         optional [{ label, href }]
     photos        optional flat list, kept for backwards compatibility
     photoGroups   optional [{ label, layout, photos }], rendered as a landscape slideshow
                   with ONE shared label per group and no per-photo captions
     documents     optional [{ label, href, note }] (checked and redacted files only)

   Only mark a stop "Completed" when the work is finished and documented.
   Infrastructure that is not built and tested stays "Planned".
   ===================================================================== */

const JOURNEY = [
  {
    id: "jkuat", chapter: "Chapter 1", chapterTitle: "Enrolment to JKUAT", kind: "Academic coursework", stop: "Enrolment to JKUAT", title: "Bachelor of Science in Electrical and Electronic Engineering", org: "Jomo Kenyatta University of Agriculture and Technology (JKUAT)", orgUrl: "https://www.jkuat.ac.ke/", when: "Ongoing · expected graduation August 2027", where: "", status: "In progress", summary: "I enrolled in Electrical and Electronic Engineering and my heart was not in it at first, the math was a lot, and I never developed much interest until the Lectrotel attachment.", story: "I enrolled at JKUAT for Electrical and Electronic Engineering, and for a long time my heart was not in it. The math was a lot, and I never developed much interest in EEE at first. Everything that came later, power infrastructure, embedded systems, cloud, sits on this foundation, but the interest itself had to be rekindled elsewhere first, at the Lectrotel Microsystems attachment.", note: "", context: [
      "Electrical and electronic engineering fundamentals, which I use to reason about circuits, power and firmware.", "Electrical machines and transformers, which connect directly to my work at Kenya Power."
    ], lessons: [
      "My heart was not in EEE at enrolment, the math was a lot, and I never developed much interest until the Lectrotel Microsystems attachment.", "Once the interest came alive, the theory underneath everything finally had a point, I like understanding not only how something works, but how to design it, build it, test it and keep it working."
    ], projects: ["ac-wiring", "kicad-pcb"], lab: null, links: [], photoGroups: [
      { label: "", layout: "slideshow", photos: [
      {
        src: "images/jkuat/dustpan-angle.jpg", alt: "Folded galvanized-steel dustpan held in hand, seen at an angle showing the rivet detail"
      },
      {
        src: "images/jkuat/dustpan-front.jpg", alt: "Front view of the folded galvanized-steel dustpan held in hand, the pointed collecting edge facing the camera"
      },
      {
        src: "images/jkuat/dustpan-back-marked.jpg", alt: "Back face of the galvanized dustpan showing an embossed reversed stamp across the top edge, held in one hand with its strap"
      },
      {
        src: "images/jkuat/dustpan-back-alt.jpg", alt: "The flat back face of the dustpan from a slightly different angle, embossed reversed stamp across the top edge"
      }
    ] }
    ], documents: []
  }, {
    id: "kenya-power", chapter: "Chapter 2", chapterTitle: "EEE is just poles and transformers now huuuuh....?", kind: "Compulsory attachment", stop: "Kenya Power", title: "Industrial Attachment - Kenya Power", org: "Kenya Power", orgUrl: "https://www.kplc.co.ke/", when: "May – Jul 2023 · after second year", where: "Primarily Roysambu Substation, with rotations through Parklands Substation and the Industrial Area transformer workshop", status: "Completed", summary: "My first look inside electrical infrastructure, distribution transformers, power lines, cable maintenance and substation operations.", story: "Following my second year I completed a three month industrial attachment at Kenya Power. Roysambu is where I saw the field work, poles, fuses and the substation yard. Parklands had the things that look like cabinets, the big boxy outdoor enclosures. On one visit we were let inside the station itself, among the protection and control panels with their relays and mimic boards, which I did not understand at the time. The Industrial Area was where damaged distribution transformers came to be opened up, repaired and serviced, the rewinding section with its ovens and benches. We also made supply runs to the Ruaraka substation. It introduced me to practical electrical infrastructure, distribution transformers, power lines, cable maintenance and substation operations, and it gave me an important foundation in power systems.", note: "", context: [
      "Roysambu, field work, pole work, fuse replacement and the substation yard.", "Industrial Area, transformer repair and servicing, rewinding, ovens, coil handling and tank work.", "Parklands, the boxy cabinet like outdoor enclosures.", "Ruaraka, supply runs to the substation.", "Distribution transformers, maintenance and repair.", "Overhead lines and cable maintenance, including repairs to damaged underground cables.", "Substation operations, with assistance on switching procedures."
    ], lessons: [
      "Infrastructure is unforgiving. Procedures, safety and careful switching are part of the engineering, not an optional extra.", "A system has to be designed to be maintained, not just to work on the day it is installed."
    ], projects: [], lab: null, links: [], photoGroups: [
      { label: "Roysambu and the field, poles, fuses, the yard and the underground cable team", layout: "slideshow", photos: [
      {
        src: "images/kenya-power/pole-transformer-lv.jpeg", alt: "A pole-mounted transformer with its LV wiring, field work up on the pole line"
      },
      {
        src: "images/kenya-power/transformer-fuse-cartridges.jpeg", alt: "Hand holding transformer fuse cartridges outdoors during field inspection"
      },
      {
        src: "images/kenya-power/pole-units-storage.jpg", alt: "Two boxy grey outdoor units with finned radiators standing on a grass yard"
      },
      {
        src: "images/kenya-power/transformer-yard.jpeg", alt: "Outdoor storage yard with pole-type transformers lined up and a wall behind"
      },
      {
        src: "images/kenya-power/transformer-yard-bushings.jpeg", alt: "Rows of pole-type transformers with bushings in the storage yard"
      },
      {
        src: "images/kenya-power/roysambu-underground-cable-termination.jpg", alt: "Underground team hands terminating a three-core copper cable beside a gas cylinder, the conductors wrapped in clear tape and the breakout taped green and red"
      },
      {
        src: "images/kenya-power/roysambu-underground-cable-ends.jpg", alt: "Three prepared cable ends with grey sleeves and green tape, laid on bare ground beside the trench and the kerb"
      },
      {
        src: "images/kenya-power/transformer-nameplate-100kva.jpeg", alt: "Nameplate of a 3-phase 100 kVA distribution transformer, 11000 V to 433 V, ONAN, Dyn11, Kenya Power property"
      },
      {
        src: "images/kenya-power/transformer-oil-service.jpeg", alt: "Transformer oil service, oil and hoses in the service bay"
      },
    ] },
      { label: "Parklands, inside the station, the protection and control panels", layout: "slideshow", photos: [
      {
        src: "images/kenya-power/parklands-tx1-cb-relay-control-panel.jpg", alt: "Tx1 66 kV circuit breaker relay and control panel with a mimic diagram, indicator lamps, a DUA1200-W relay and a trip supervision relay behind glass"
      },
      {
        src: "images/kenya-power/parklands-panel-meters-relays.jpg", alt: "Panel with ammeter and kV meter, selector switches and indicator lamps, a Siemens SIPROTEC relay, an MVAJ master trip relay and feeder relays on the section beside it"
      },
      {
        src: "images/kenya-power/parklands-cathedral-line-protection-panel.jpg", alt: "Cathedral 66 kV line protection and control panel with an NR Electric PCS-931 line differential relay above a PCS-9611 feeder relay and a PCS-9705 bay control unit"
      },
      {
        src: "images/kenya-power/parklands-nr-bay-control-mimic.jpg", alt: "Lower section of the same NR panel with the PCS-9705 bay control unit above the 66 kV busbar mimic, selector switches and a green bus indicator lamp"
      },
      {
        src: "images/kenya-power/parklands-welbeck-feeder-panel.jpg", alt: "Welbeck feeder panel with an ABB DPU 2000R relay, ammeter, three-phase AMR energy meter and circuit breaker control switches, the meter serial redacted"
      },
      {
        src: "images/kenya-power/parklands-tx2-protection-panel.jpg", alt: "23MVA 66/11kV Tx2 protection panel with an annunciator, a PMU, an 11 kV overcurrent and earth fault relay, differential protection relay, MiCOM earth fault relays and a Siemens trip relay"
      },
    ] },
      { label: "Industrial Area, transformer repair and servicing", layout: "slideshow", photos: [
      {
        src: "images/kenya-power/rewinding-section.jpeg", alt: "Transformer workshop interior with units in various states of repair and a REWINDING SECTION sign on the wall"
      },
      {
        src: "images/kenya-power/oven-no2-workshop.jpeg", alt: "Workshop floor with transformer cores and coils awaiting the OVEN NO. 2 drying oven"
      },
      {
        src: "images/kenya-power/core-laminations-stack.jpeg", alt: "Core limbs with coils being assembled on the workbench during rewinding work"
      },
      {
        src: "images/kenya-power/cores-windings-bench.jpeg", alt: "Cores and windings laid out on the workshop floor next to the repair bench"
      },
      {
        src: "images/kenya-power/transformer-core-closeup.jpeg", alt: "Three-limb core and coil assembly with bushings, close view on the workshop bench"
      },
      {
        src: "images/kenya-power/core-assembly-bushings.jpeg", alt: "A wound three-limb core and coil assembly with HV bushings standing on the workshop floor"
      },
      {
        src: "images/kenya-power/damaged-windings-1.jpeg", alt: "Damaged transformer windings with discolored copper and torn insulation"
      },
      {
        src: "images/kenya-power/damaged-windings-2.jpeg", alt: "Close view of damaged windings with discolored copper after removal"
      },
      {
        src: "images/kenya-power/transformer-tanks-stacked.jpeg", alt: "Rectangular transformer tank housings stacked on the workshop floor, boxy enclosures of the sort also kept at outlying yards"
      },
      {
        src: "images/kenya-power/empty-transformer-tank.jpeg", alt: "An empty transformer tank on the workshop floor after its core and coils came out"
      },
    ] },
      { label: "Ruaraka, the supply runs to the substation", layout: "slideshow", photos: [
      {
        src: "images/kenya-power/substation-cable-drum.jpeg", alt: "A large cable drum on a truck inside a substation yard with transmission towers behind"
      },
    ] }
    ], documents: [
      { label: "Request a copy: Kenya Power - Industrial Attachment Report", href: "mailto:karachomargaret@gmail.com?subject=Request%3A%20Kenya%20Power%20Attachment%20Report%202023", note: "93 pages. Shared on request." }
    ]
  }, {
    id: "lectrotel", chapter: "Chapter 3", chapterTitle: "Discovering Embedded Systems", kind: "Compulsory attachment", stop: "Lectrotel", title: "Industrial Attachment - Lectrotel Microsystems", org: "Lectrotel Microsystems", orgUrl: "https://www.lectrotel.com/", when: "Jun – Aug 2024 · after third year", where: "Gearbox, Avon Centre, Enterprise Road, Industrial Area, Nairobi, Kenya", status: "Completed", summary: "The turning point, electronics and microcontrollers rekindled my interest in EEE. I never utilised the opportunity to its fullest because I fell ill.", story: "Before Lectrotel I understood electronics on paper. There I saw a microcontroller, a few sensors, a circuit and some code become a working system, and for the first time EEE stopped being just math to me. I completed the attachment, the eight weeks JKUAT requires, but I never utilised the opportunity to its fullest because I fell ill and was admitted to hospital. Honestly, it was more research than hands on work. The supervisor would hand me a random PCB and ask me to identify the components on it, and that opened the door to hours of research into the various types of components, surface mount and through hole, and what each of them does. They introduced me to everything even using KiCad for schematic and PCB work and the Arduino IDE. Back then I was still on Windows. Today Ubuntu Linux is my main OS and I use PlatformIO from the terminal instead of the Arduino IDE. The experience still shifted and rejuvenated my energy towards EEE, and it set my direction because I bought my first Arduino kit afterwards and kept experimenting on my own. The photographs below are all I could retrieve from the attachment.", note: "", context: [
      "The supervisor would hand me a random PCB and tell me to identify the components on it.", "A lot of research, surface mount and through hole, the component families, and what each part does.", "More research than actually building, which is how the fundamentals sunk in.", "They introduced me to everything even using KiCad and the Arduino IDE. I use PlatformIO from the terminal nowadays.", "At the time I was still on Windows, today Ubuntu Linux is my main OS.", "Board-level familiarity, identifying components, following circuits and recognising common modules and connectors.", "Component identification and soldering practice.", "Breadboard circuits, a 555-based flashing LED and a speed-controlled LED with a 100 kΩ potentiometer.", "C language, and an introduction to Arduino.", "Programming microcontrollers, including Atmega and STM32.", "Microcontroller peripherals, GPIO, inputs, outputs and the interfaces visible on the boards, plus I2C, UART, SPI, ADC and timers with block diagrams.", "Microcontroller internals, bus widths, Harvard vs von Neumann memory, registers, stack pointers and interrupts, RISC vs CISC.", "Circuit design in KiCad, alongside seeing how boards are assembled and handled: hierarchy, symbols, pins, netlists, footprints, plotting and ngspice.", "Block diagrams: AC source, transformer, rectifier, filter, DC out.", "Some front-end web development exposure: HTML, CSS and JavaScript.", "First hands-on 3D printing session, week ending 28 June 2024, watching an enclosure get printed for a PCB.", "A seven-segment display attempt that did not work out; I substituted a button and an LED to see the chain through.", "Exposure to Lectrotel's work: vehicle speed governors and fleet management, a solar pump controller, an IoT smart solar energy meter, energy metering and environmental monitoring; 3D printing is among their services."
    ], lessons: [
      "The Lectrotel attachment was the turning point, a microcontroller, a few components and some code could give an idea life.", "Illness cut the placement short, I left with foundations, not fluency.", "Buying my own Arduino kit afterwards was the compounding move."
    ], projects: [], lab: { id: "arduino-foundations", label: "Lab note: the first Arduino kit and the learning notes" }, links: [], photoGroups: [
      { label: "The Lectrotel bench, component identification on unfamiliar boards", layout: "slideshow", photos: [
      {
        src: "images/lectrotel/display-back.jpg", alt: "Back of a UniVision M242-12864-7-V1.0 128 by 64 display PCB with an FPC connector, SPI header and GND VCC SCK SDA RES DC CS pins"
      },
      {
        src: "images/lectrotel/ethernet-module.jpg", alt: "Close-up of a blue SPI Ethernet module showing the HanRun RJ45 jack, crystal and 2 by 7 pin header with dupont wires"
      },
      {
        src: "images/lectrotel/ethernet-module-back.jpg", alt: "Blue SPI Ethernet module held in a hand, 2 by 7 header and dupont wires visible"
      },
      {
        src: "images/lectrotel/l298n-motor-driver.jpg", alt: "Blue L298N dual H-bridge motor driver with green screw terminals marked MOTOR A and MOTOR B and red black and white wires attached"
      },
      {
        src: "images/lectrotel/gsm-gnss-control-board.jpg", alt: "Green client control board held in a hand, with a blue relay, terminal blocks, SIM holder, buzzer and a SIM868 module, identifiers withheld"
      },
      {
        src: "images/lectrotel/power-control-board.jpg", alt: "Populated industrial board marked PCC1302 with large electrolytic capacitors, terminal banks, red housings and live-terminal warning labels"
      },
      {
        src: "images/lectrotel/prepaid-meter-ciu.jpg", alt: "A prepaid-meter customer interface unit with keypad, LCD and display codes 01, 06 and 07, barcode and serial redacted"
      },
      {
        src: "images/lectrotel/sdm530c-meter.jpg", alt: "Eastron SDM530C DIN-rail three-phase energy meter with 3 by 230 over 400 V marking"
      },
      {
        src: "images/lectrotel/green-populated-pcb.jpg", alt: "Green populated PCB with a black circular component, several small blue trimmers and a handwritten-notes background cropped out"
      },
    ] }
    ], documents: [
      { label: "Request a copy: Lectrotel Microsystems - Industrial Attachment Report", href: "mailto:karachomargaret@gmail.com?subject=Request%3A%20Lectrotel%20Attachment%20Report%202024", note: "56 pages. Shared on request." }
    ]
  }, {
    id: "aws-linux", chapter: "Chapter 4", chapterTitle: "Discovering Linux", kind: "Independent learning", stop: "AWS & Linux", title: "AWS Cloud Foundations coursework and the dual-boot experiment", org: "AWS Certified Cloud Practitioner", orgUrl: "https://aws.amazon.com/certification/certified-cloud-practitioner/", when: "Jan – Apr 2025 coursework · exam passed Jun 2025 · gap year", where: "", status: "Completed", summary: "Cloud, networking and Linux coursework turned curiosity into a dual-boot experiment. The first attempts failed, so I went back and repaired them.", story: "During a gap year I took AWS Cloud Foundations coursework, which introduced cloud infrastructure, networking, computing systems and Linux, and later earned the AWS Certified Cloud Practitioner credential in June 2025. Curiosity led me to dual-boot Ubuntu and Windows on my laptop. Windows interfering with the Ubuntu partition turned into partitioning problems and a first attempt that failed, and I ignored it for months. When I was later invited to the Nakuja Project I was forced to correct my dual boot, the invitation is what pushed me to finally fix it. The Nakuja work then introduced me to the Git workflow and to working with PlatformIO from the terminal, including flashing a microcontroller from the terminal. Those two points of pressure made me far more comfortable with operating systems, partitions, boot configurations and development environments.", note: "", context: [
      "18 hands-on lab modules covering Linux, networking, security, Python, databases and AWS architecture.", "Partitioning, boot configuration and cross-OS conflicts during the dual-boot repair, forced by the Nakuja invitation."
    ], lessons: [
      "When a boot fails, change one thing at a time and write down what you changed.", "A failed experiment is only wasted if you walk away from it. Come back with a clearer plan."
    ], projects: ["dual-boot", "ventoy-usb"], lab: { id: "dual-boot-debug", label: "Lab note: the dual-boot that fought back" }, links: [], photos: [], documents: [
      { label: "AWS Certified Cloud Practitioner", href: "https://www.credly.com/badges/17f2d6cd-12b8-4468-b288-af90e0f40949", note: "Credential earned June 2025. Certificate copy available on request." }
    ]
  }, {
    id: "self-taught-arduino-linux", chapter: "Chapter 5", chapterTitle: "Hardware and Linux Terminal Autodidact", kind: "Self-taught learning", stop: "Hardware and Linux Terminal Autodidact", title: "Self-taught Arduino and Linux terminal practice, after AWS Cloud Foundations", org: "Self-taught", orgUrl: "", when: "May – Jun 2025 · gap year", where: "", status: "Completed", summary: "Between AWS and the Nakuja Project, I kept learning on my own: Paul McWhorter’s Arduino course and everyday Linux practice.", story: "After the AWS coursework and before the Nakuja Project, I kept teaching myself. Paul McWhorter’s Arduino course took me from blink to analog I/O, through counters, PWM, conditionals and loops. In parallel, Linux stopped being a course topic and became the environment I reached for: the terminal, Git, repositories and the workshop habits that later carried into embedded work.", note: "", context: [
      "Paul McWhorter’s Arduino course, May 2025: blinking LEDs, binary counters, analog read and write, Serial Monitor, conditionals and loops.", "Arduino IDE, breadboarding, wiring, ADC, PWM and basic debugging by changing one thing at a time.", "Linux as a working environment: Ubuntu terminal practice carried forward into PlatformIO, repositories and later embedded workflow.", "Git and GitHub for the Arduino-Embedded-Foundations repository."
    ], lessons: [
      "The basics are not beneath the ambitious work; they are the ambitious work made repeatable.", "A wrong reading is a wiring, code or assumption problem until proven otherwise.", "Linux felt natural once it was the place where real work happened."
    ], projects: ["arduino-fundamentals"], lab: { id: "arduino-foundations", label: "Lab note: Arduino & microcontroller fundamentals" }, links: [
      { label: "Paul McWhorter's Arduino course (YouTube)", href: "https://www.youtube.com/playlist?list=PLGs0VKk2DiYx6CMdOQR_hmJ2NbB4mZQn-" }, { label: "Arduino-Embedded-Foundations repo (GitHub)", href: "https://github.com/margaretkaracho/Arduino-Embedded-Foundations" }
    ], photos: [], photoGroups: [
      { label: "From the first blinking LED to for loops, then the builds beyond the course", layout: "slideshow", photos: [
      {
        src: "images/arduino/01-blinking-leds.jpeg", alt: "Lesson 1, Arduino Uno with a breadboard, coloured LEDs and jumper wires", video: "https://youtu.be/y-y6oTbItpY"
      }, {
        src: "images/arduino/two-bit-binary-counter.jpeg", alt: "The two-bit binary counter, two LEDs as the two bits, on a breadboard photographed on a keyboard", video: "https://youtu.be/a0Opr0JLVPk"
      }, {
        src: "images/arduino/four-bit-binary-counter.jpeg", alt: "The four-bit binary counter, four red LEDs as the four bits, on the notebook with handwritten notes", video: "https://youtu.be/-F1eAVhAcW0"
      }, {
        src: "images/arduino/05-analog-read.jpeg", alt: "Lesson 5, Arduino Uno powered on with its L and ON LEDs lit, connected to a breadboard with two resistors"
      }, {
        src: "images/arduino/07-potentiometer-analog-read.jpeg", alt: "Lesson 7, Arduino Uno on a breadboard wired to a potentiometer, sitting on a yellow sheet of paper"
      }, {
        src: "images/arduino/07-potentiometer-serial-monitor.jpeg", alt: "Lesson 7, laptop screen showing the Arduino IDE Serial Monitor printing lines of potentiometer voltage readings"
      }, {
        src: "images/arduino/08-if-statements.jpeg", alt: "Lesson 8, Arduino Uno on a breadboard with a potentiometer and an LED, wired over a keyboard"
      }, {
        src: "images/arduino/09-if-statements-three-leds.jpeg", alt: "Three coloured LEDs, red, yellow and green, wired as traffic lights the way Paul McWhorter builds them, with a potentiometer on a wooden desk"
      }, {
        src: "images/arduino/09-three-leds-alt-angle.jpeg", alt: "The traffic light build from another angle, Paul McWhorter's lesson open on the laptop behind"
      }, {
        src: "images/arduino/10-dimmable-leds.jpeg", alt: "Lesson 10, Arduino Uno wired to a breadboard with a potentiometer and a single red LED on a wooden desk"
      }, {
        src: "images/arduino/11-for-loop-two-leds.jpeg", alt: "Lesson 11, Arduino Uno wired to a breadboard with two LEDs and series resistors on a wooden desk"
      }, {
        src: "images/arduino/uno-breadboard-powered.jpeg", alt: "Beyond the course, Arduino Uno powered on via USB, lying on a yellow sheet of paper next to a breadboard with two resistors"
      }, {
        src: "images/arduino/uno-lcd-seven-segment.jpeg", alt: "Beyond the course, Arduino Uno wired to a breadboard carrying a 16 by 2 character LCD with a blue backlight and a red 7-segment display showing 1, over a keyboard"
      }, {
        src: "images/arduino/mega-led-keyboard.jpeg", alt: "Beyond the course, Arduino Mega 2560 on a laptop keyboard, wired to two breadboards with red and yellow LEDs lit"
      }, {
        src: "images/arduino/timer-ic-flasher-white-led.jpeg", alt: "Beyond the course, breadboard with an 8-pin DIP IC, potentiometer, diode, resistors, capacitors and a white LED, on a gold cloth"
      }, {
        src: "images/arduino/timer-ic-flasher-red-led.jpeg", alt: "Beyond the course, the same 8-pin DIP IC breadboard build, photographed with its red LED lit"
      }
    ] }
    ], documents: []
  }, {
    id: "nakuja", chapter: "Chapter 6", chapterTitle: "Linux Stops Being an Experiment", kind: "Voluntary research", stop: "Nakuja Project", title: "Voluntary Research Contributor, Flight Recovery Team, Nakuja Project (N4 rocket)", org: "Nakuja Project", orgUrl: "https://nakujaproject.com/", when: "Feb – Mar 2026", where: "", status: "Completed", summary: "Invited to the N4 rocket flight recovery team. School kept my involvement brief, so I did not participate in a lot.", story: "In early 2026 I was invited to the Nakuja Project and joined the flight recovery team working on the N4 rocket. My time there was brief because school work took most of my attention, so I did not participate in a lot. What I did there shaped me though, because the team introduced me to the Git workflow and to PlatformIO from the terminal, including flashing a microcontroller from the terminal. The invitation is what forced me to finally correct the broken dual boot I had been ignoring for months, and working there is what pulled me from Windows into Ubuntu as my main OS, especially for terminal based work. Looking back, that is the point where Linux stopped being an experiment and became the environment I reach for.", note: "", context: [
      "Invited to the project, which is what forced the dual-boot repair.", "ESP32 firmware flashing with PlatformIO from the Ubuntu terminal.", "The Git workflow, repositories, branches and pull requests.", "Flashing a microcontroller from the terminal.", "Brief involvement because of school work, so I did not participate in a lot."
    ], lessons: [
      "A terminal workflow is repeatable: a command you can run again beats a sequence of clicks you have to remember.", "Linux became part of how I approach engineering, not just the operating system I boot into."
    ], projects: ["nakuja"], lab: null, links: [
      { label: "Nakuja Project", href: "https://nakujaproject.com/" },
      { label: "N4 flight computer, flight software on GitHub", href: "https://github.com/nakujaproject/N4-Flight-Software" }
    ], photoGroups: [
      { label: "", layout: "slideshow", photos: [
      {
        src: "images/nakuja/n4-flight-computer.jpg", alt: "The N4 flight computer board: green PCB with ESP-32S module, GPS, XBee footprint and SD card breakout"
      }
    ] }
    ], documents: []
  }, {
    id: "jkuat-school-tours", chapter: "Chapter 7", chapterTitle: "JKUAT School Tours", kind: "Academic excursion", stop: "JKUAT School Tours", title: "JKUAT School Tours - HVDC KETRACO station, Suswa", org: "Jomo Kenyatta University of Agriculture and Technology (JKUAT)", orgUrl: "https://www.jkuat.ac.ke/", when: "2026 · between the Nakuja Project and my first project", where: "Suswa, Kenya - HVDC KETRACO converter station", status: "Completed", summary: "A university-organised tour to the KETRACO converter station at Suswa, the Kenyan end of the Ethiopia-Kenya HVDC interconnector.", story: "Between the Nakuja Project and my first project, JKUAT ran a school tour to the KETRACO converter station at Suswa in Narok County. It was a short, organised visit, and photography was restricted to a couple of frames from behind the fence. What I saw behind it was big, a lattice HVDC tower with its outdoor control cabinet, and inside the converter area rows of Siemens power transformers standing in concrete blast-wall cells. My eyes kept going to the huge inductors in the DC circuits, the smoothing reactors that keep the 500 kV current steady and limit fault currents. Honestly they look wrong in their size until you remember what they are taming. Some background makes the place make sense. The Ethiopia-Kenya HVDC Interconnector, also called the Eastern Electricity Highway Project, is a bipolar ±500 kV line with a transfer capacity of 2,000 MW, running roughly 1,045 km from Wolayta Sodo in Ethiopia to Suswa in Kenya. It was built by KETRACO and the Ethiopian Electric Power Company, with the converter station awarded to a Siemens and Isolux consortium, and it was financed by the African Development Bank, the French Development Agency, the World Bank and the Government of Kenya. The Kenyan side was commissioned at the end of 2021. Why it matters to Kenya. Before the link, Kenya imported almost no bulk power from Ethiopia and bought capacity at international market prices. Now the country buys Ethiopian hydropower instead, and KETRACO puts the saving at more than 90 billion shillings in bulk purchase costs since completion, with support for about nine million customers and availability above 99 percent. The same station also anchors power trade in the Eastern Africa Power Pool, with the 400 kV line towards Isinya opening the door for trade with Tanzania, and it is the natural meeting point for geothermal from Olkaria and wind from Lake Turkana on one side and imported hydro on the other. Every major source of clean power in the country passes through this kind of infrastructure, which is why a tour behind a fence in Narok County ended up mattering to how I see the grid. The photographs below are mine from the visit. The third image is not mine, it shows the same interconnector on the Ethiopian side and is included from Wikimedia Commons under CC BY-SA 2.0.", note: "", context: [
      "Bipolar ±500 kV, 2,000 MW line, about 1,045 km from Wolayta Sodo in Ethiopia to Suswa in Kenya.", "Commissioned at the end of 2021, built by KETRACO and the Ethiopian Electric Power Company.", "Converter station by a Siemens and Isolux consortium, financed by the AfDB, AFD, the World Bank and the Government of Kenya.", "Ethiopia sells Kenya up to 400 MW of hydropower under a power purchase agreement.", "KETRACO attributes savings of more than 90 billion shillings in bulk purchase costs to the link.", "The huge inductors inside are smoothing reactors that keep the DC current steady.", "Suswa converges Ethiopian hydro, Olkaria geothermal and Lake Turkana wind, and anchors Eastern Africa Power Pool trade."
    ], lessons: [
      "Some engineering is only visible at full scale, organised tours connect the classroom to the grid."
    ], projects: [], lab: null, links: [
      { label: "HVDC Suswa KETRACO station, shared photo album", href: "https://share.google/bRsZFYtLjEpup3ByF" },
      { label: "The Ethiopia-Kenya HVDC Interconnector on KETRACO", href: "https://www.ketraco.co.ke/transmission/projects/completed/eastern-electricity-highway-project-eehp-kenya-ethiopia" },
      { label: "Lineman photo on Wikimedia Commons (CC BY-SA 2.0, credit: Rod Waddington)", href: "https://commons.wikimedia.org/wiki/File:Ethiopia-Kenya_HVDC_Interconnector,_Lineman_in_Ethiopia.jpg" }
    ], photoGroups: [
      { label: "Suswa HVDC, behind the fence. My two photographs from the visit", layout: "slideshow", photos: [
      {
        src: "images/jkuat-school-tours/hvdc-tower.jpg", alt: "Lattice HVDC transmission tower behind a chain-link fence with an outdoor control cabinet in the foreground"
      },
      {
        src: "images/jkuat-school-tours/hvdc-transformers.jpg", alt: "Siemens power transformers with cooling fans standing in concrete blast-wall cells at the converter station"
      }
    ] },
      { label: "He walks the line, the Ethiopia-Kenya HVDC interconnector under construction. Photo: Rod Waddington, shared under CC BY-SA 2.0 via Wikimedia Commons", layout: "slideshow", photos: [
      {
        src: "images/jkuat-school-tours/hvdc-lineman-cc-by-sa-2.0.jpg", alt: ""
      }
    ] }
    ], documents: []
  }, {
    id: "malito", chapter: "Chapter 8", chapterTitle: "Building the First Real System", kind: "Academic project · Microprocessors II", stop: "My first project", title: "My first project", org: "Jomo Kenyatta University of Agriculture and Technology (JKUAT)", orgUrl: "https://www.jkuat.ac.ke/", when: "May 2026 · fourth year", where: "JKUAT lab", status: "Completed", summary: "How Project Malito became my first project: an ESP32 irrigation rig for the Microprocessors II course requirement. It opened my eyes to what I could do.", story: "Project Malito was my first project ever, and this is how it earned that place. For Microprocessors II, it took shape as an ESP32 irrigation rig. It was the first time code went from the terminal to an ESP32, and the first encounter with solenoid valves; the first valve chosen was pressure-dependent rather than electrically operated. PlatformIO from the terminal was a first too, and the Arduino basics were self-taught to get there. A group project, and an eye-opener: real building teaches more than the semester around it. It is now the basis of the proposed final-year project; Malito v2, Precision Irrigation of Saline Soils in Coastal Kenya, a PLC-based multi-zone irrigation control system; not yet approved by my supervisor.", note: "", context: [
      "ESP32 NodeMCU-32S on Blynk, with PlatformIO from the terminal, first time for both.", "Soil moisture, TDS water-quality, DHT11 and ultrasonic tank-level sensing across five crop moisture profiles, with a 16×2 I²C LCD and automatic irrigation.", "First encounter with solenoid valves, the first one I chose was pressure-dependent rather than electrically operated.", "Group project for the Microprocessors II course requirement, May 2026, the Arduino basics were self-taught."
    ], lessons: [
      "My first project taught me more than the semester around it, real building is the best teacher.", "Component selection hides constraints you do not know exist until you buy the wrong one."
    ], projects: ["malito"], lab: null, links: [
      { label: "The build write-up", href: "projects/malito-v1.html" }
    ], photoGroups: [
      { label: "My first project, the build and the test bench", layout: "slideshow", photos: [
      {
        src: "images/malito-v1-rig.jpg", alt: "Project Malito v1 test rig in the JKUAT lab: a header tank on a wooden frame, a farm-tank bucket with a sensor above it, an enclosure and a black 12 V battery"
      },
      {
        src: "images/malito-tft-trial.jpeg", alt: "TFT display module tested for Project Malito, its screen glowing white with jumper wires attached"
      }
    ] }
    ], documents: [
      { label: "Project Malito v1, project overview (PDF)", href: "documents/project-malito-overview-redacted.pdf", note: "Three pages." }
    ]
  }, {
    id: "simple-electrics", chapter: "Chapter 9", chapterTitle: "Building Systems for the Real World", kind: "Compulsory attachment", stop: "Simple Electrics", title: "Industrial Attachment - Simple Electrics", org: "Simple Electrics", orgUrl: "https://www.simpleelectrics.co.ke/", when: "Jul – Sep 2026 · after fourth year", where: "", status: "Completed", summary: "The whole loop in one attachment: components, firmware, power, integration and testing. I worked on the Cooking Oil ATM and the Light and Hope Kids Tracker.", story: "This was my final university-required industrial attachment. The work covered an ESP32 Cooking Oil ATM with sensors, payment integration, pump and heater control, and a regulated power supply designed in KiCad, an ATM I made to completion. I also worked on the Light and Hope Kids Tracker prototype: ESP32 electronics, GPS-related functionality, soldering and circuit troubleshooting. These experiences strengthened my interest in the complete engineering process, from components and firmware through integration and testing to functional prototypes. (My first project was earlier, May 2026, as a Microprocessors II course project, see chapter 8.)", note: "", context: [
      "ESP32 firmware with an I²C LCD, keypad, RFID, flow sensing, a relay-controlled pump and heater, and M-Pesa payment through Cloudflare Workers.", "Regulated power supply designed in KiCad: transformer isolation, rectification and 12 V, 5 V and 3.3 V rails.", "Soldering and battery voltage-monitoring troubleshooting on the tracker prototype.", "Introduction to FDM 3D printing on a Creality printer, my first print did not complete because the bed did not warm up properly (the exact filament type was not available).", "Fault-finding walkthrough on a client control board, isolating a shorted section and replacing the faulty component, the exact fault was not followed up."
    ], lessons: [
      "When a device misbehaves, isolate one layer at a time. Keypad mapping, compile errors and wiring faults can look identical from the outside.", "Integration is where most of the surprises live, so test the parts together early."
    ], projects: ["oil-atm", "kids-tracker"], lab: null, links: [], photoGroups: [
      { label: "Development boards on the bench, the STM32s, the blue shields and the Raspberry Pi", layout: "slideshow", photos: [
      {
        src: "images/simple-electrics/stm32-nucleo-atm-doc.jpg", alt: "An STM32 Nucleo-144 development board held up in front of a printed COOKING OIL ATM document on the bench"
      },
      {
        src: "images/simple-electrics/stm32-minimal.jpg", alt: "Blue STM32 minimal development board with yellow pin headers"
      },
      {
        src: "images/simple-electrics/gprs-shield-uno.jpg", alt: "Underside of a blue GPRS Shield for Arduino UNO showing the SIM card holder and antenna connector"
      },
      {
        src: "images/simple-electrics/sim900-imei-redacted.jpg", alt: "Blue SIM900 GSM/GPRS shield with its identity sticker redacted and antenna attached"
      },
      {
        src: "images/simple-electrics/rpi3-camera.jpg", alt: "Raspberry Pi 3 Model B+ with a camera module attached via a white ribbon cable"
      },
      {
        src: "images/simple-electrics/rpi3-camera-keyboard.jpg", alt: "Close-up of the Pi 3 Model B+ camera ribbon and the board, keyboard behind"
      }

    ] },
      { label: "Cooking Oil ATM, made to completion", layout: "slideshow", photos: [
      {
        src: "images/oil-atm/oil-atm-finished-machine.jpg", alt: "Finished Cooking Oil ATM with Simple Electrics branding, top-mounted control panel and measuring cup"
      },
      {
        src: "images/oil-atm/oil-atm-price-screen.jpg", alt: "Control panel close-up with LCD showing price 260 Ksh per litre and M-Pesa, Cash and Admin options"
      },
      {
        src: "images/oil-atm/oil-atm-panel-in-hand.jpg", alt: "White control panel held in hand showing LCD window, 4 by 4 keypad and red switch"
      },
      {
        src: "images/oil-atm/oil-atm-lcd-calibration.jpg", alt: "LCD showing a flow calibration routine while pumping 1.00 L with pulses counted"
      },
      {
        src: "images/oil-atm/oil-atm-bench-calibration.jpg", alt: "Bench calibration setup with ESP32, keypad, LCD, flow sensor and relay wired on a table"
      },
      {
        src: "images/oil-atm/oil-atm-controller-inside.jpg", alt: "Inside the white controller enclosure showing relays, power terminals and hand-wired stripboard"
      },
      {
        src: "images/oil-atm/oil-atm-cabinet-build.jpg", alt: "Film-faced plywood cabinet sections laid in a row before assembly"
      },
      {
        src: "images/oil-atm/oil-atm-plywood-panels.jpg", alt: "Stacks of film-faced plywood panels sorted by size on a tiled floor"
      },
      {
        src: "images/oil-atm/oil-atm-hopper-tools.jpg", alt: "Top of the Cooking Oil ATM showing the white control box, black hopper cut-out and hand tools"
      }

    ] },
      { label: "Light and Hope Kids Tracker prototype", layout: "slideshow", photos: [
      {
        src: "images/kids-tracker/tracker-enclosure.jpg", alt: "Black enclosed Light and Hope tracker unit with OLED panel, push button, red switch and two indicator lamps"
      },
      {
        src: "images/kids-tracker/tracker-oled-live.jpg", alt: "OLED screen reading Light and Hope, 86 percent battery and System OK, with the live coordinates deliberately obscured"
      },
      {
        src: "images/kids-tracker/tracker-oled-sos.jpg", alt: "OLED screen showing SOS and a three second keep-holding countdown"
      },
      {
        src: "images/kids-tracker/tracker-breadboard.jpg", alt: "Wide view of the breadboard tracker prototype with ESP-32, GPS module, OLED and jumper wiring"
      },
      {
        src: "images/kids-tracker/tracker-stripboard.jpg", alt: "Hand-soldered stripboard from the solder side showing drawn tracks and the attached battery"
      },
      {
        src: "images/kids-tracker/tracker-battery-chain.jpg", alt: "Hand holding the TP4056 USB-C charging module, step-up converter and LiPo pouch cell"
      },
      {
        src: "images/kids-tracker/tracker-multimeter-bench.jpg", alt: "Hands testing the tracker power section with a multimeter reading 5.869 volts"
      },
      {
        src: "images/kids-tracker/tracker-soldering-schematic.jpg", alt: "Soldering iron station, bench power supply, solder spool and a printed ESP32 GPS GSM schematic sheet"
      },
      {
        src: "images/kids-tracker/esp32-gps-in-hand.jpg", alt: "Hand holding an ESP-32S development board with the blue GPS module behind it"
      },
      {
        src: "images/kids-tracker/esp32-jumpers-in-hand.jpg", alt: "ESP-32S held in hand showing the attached jumper wires and headers"
      },
      {
        src: "images/kids-tracker/ubuntu-probook-terminal.jpg", alt: "HP ProBook running Ubuntu next to an external keyboard and mouse"
      },
      {
        src: "images/kids-tracker/ubuntu-firmware-log.jpg", alt: "HP ProBook screen full of dense build or debug output"
      }

    ] },
      { label: "Tools, parts and bench work", layout: "slideshow", photos: [
      {
        src: "images/simple-electrics/fault-finding-board.jpg", alt: "Hand holding a populated power control PCB with transformer, relays and terminal blocks"
      },
      {
        src: "images/simple-electrics/touch-keys-red.jpg", alt: "Red capacitive touch key strip PCB with nine TOUCH pads"
      },
      {
        src: "images/simple-electrics/good-pumps-12v.jpg", alt: "Label of a GOOD PUMPS 12 V 6 L per minute 70 W diaphragm pump"
      },
      {
        src: "images/simple-electrics/resistor-stock.jpg", alt: "A container of paper-taped axial resistors, bench stock"
      },
      {
        src: "images/simple-electrics/creality-3d-printer.jpg", alt: "A Creality 3D printer on the attachment workshop desk with Cooking Oil ATM prototypes behind it"
      },
      {
        src: "images/simple-electrics/mini-pcb-drill-kit.jpg", alt: "Red case containing a small rotary drill with bits and collet attachments"
      },
      {
        src: "images/simple-electrics/kada-936-soldering-station.jpg", alt: "KADA 936 constant-temperature soldering station and stand after unboxing"
      }

    ] }
    ], documents: []
  }, {
    id: "ruge-labs", chapter: "Chapter 10", chapterTitle: "Charting My Own Path", kind: "RUGE LABS", stop: "RUGE LABS", title: "Technical Director - RUGE LABS", org: "RUGE LABS · emerging multidisciplinary engineering enterprise", orgUrl: "http://rugelabs.com", when: "Oct 2026 – Present", where: "", status: "In progress", summary: "I lead technical direction for RUGE LABS, preparing the ground to consolidate my executive role as Founder. My role is to make sure RUGE LABS comes to exist. The infrastructure ideas here are planned, not built.", story: "I currently serve as Technical Director of RUGE LABS, preparing the ground to consolidate my executive role as Founder. My role is to make sure RUGE LABS comes to exist. That means leading its engineering architecture, technical direction and systems-integration strategy, and building the foundations for future operational capabilities from the ground up. While developing that architecture, I began exploring how existing hardware could support local development, testing environments, file storage and deployment experiments. Two ideas sit on my roadmap: an Ubuntu Server on the former Windows HDD in my laptop, and a Linux NAS built from an older Dell laptop. Neither is built or tested yet. This portfolio describes my role. It is not the company's website.", note: "", context: [
      "Systems architecture, technical standards and the digital foundations of the enterprise, across RUGE Systems, RUGE Works, RUGE Electronica and RUGE Academy.", "Planned: Ubuntu Server on a repurposed HDD, for local development and services.", "Planned: Linux NAS for centralised storage, backups and local network access."
    ], lessons: [
      "Write down the architecture and the test criteria before calling anything operational.", "A backup you have never restored is a hope, not a backup."
    ], projects: ["ubuntu-server", "nas"], lab: { id: "infra-plan", label: "Lab note: the Ubuntu Server and NAS plan" }, links: [], photos: [], documents: []
  }
];
