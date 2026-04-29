// scientific terms data
const terms = [
    {
        name: "Photosynthesis",
        category: "Biology",
        simple: "The process by which plants make food using sunlight.",
        detailed: "Photosynthesis is a biochemical process in which green plants, algae, and some bacteria convert light energy into chemical energy stored in glucose. Chlorophyll in the chloroplasts absorbs light, and carbon dioxide and water are transformed into oxygen and glucose.",
        example: "A leaf converting sunlight into energy to grow."
    },
    {
        name: "Gravity",
        category: "Physics",
        simple: "A force that pulls objects toward one another.",
        detailed: "Gravity is a natural phenomenon by which all things with mass or energy are brought toward one another. On Earth, it gives weight to physical objects and causes apples to fall from trees.",
        example: "Dropping a ball; it always falls to the ground."
    },
    {
        name: "Atom",
        category: "Chemistry",
        simple: "The smallest unit of an element that retains its properties.",
        detailed: "An atom consists of a nucleus containing protons and neutrons, surrounded by electrons. It is the basic building block of matter.",
        example: "A single oxygen atom within a molecule of water."
    },
    {
        name: "Algorithm",
        category: "Computer Science",
        simple: "A step-by-step procedure for solving a problem.",
        detailed: "An algorithm is a finite set of well-defined instructions typically used by a computer to perform a task or solve a class of problems.",
        example: "A recipe for baking a cake."
    },
    {
        name: "Derivative",
        category: "Mathematics",
        simple: "A measure of how a function changes as its input changes.",
        detailed: "The derivative of a function at a point is the slope of the tangent line to the function's graph at that point. It represents instantaneous rate of change.",
        example: "Velocity is the derivative of position with respect to time."
    },
    {
        name: "Mitosis",
        category: "Biology",
        simple: "A type of cell division that results in two daughter cells.",
        detailed: "Mitosis is the process where a single cell divides to produce two genetically identical daughter cells, ensuring growth and tissue repair in multicellular organisms.",
        example: "Skin cells dividing to heal a cut."
    },
    {
        name: "Newton's Second Law",
        category: "Physics",
        simple: "Force equals mass times acceleration.",
        detailed: "This law states that the acceleration of an object is directly proportional to the net force acting upon it and inversely proportional to its mass (F = ma).",
        example: "Pushing a car: more force means greater acceleration."
    },
    {
        name: "Molecule",
        category: "Chemistry",
        simple: "A group of atoms bonded together.",
        detailed: "A molecule is the smallest unit of a chemical compound that can take part in a chemical reaction, consisting of two or more atoms held together by chemical bonds.",
        example: "A water molecule contains two hydrogen atoms and one oxygen atom."
    },
    {
        name: "Binary Tree",
        category: "Computer Science",
        simple: "A tree data structure with at most two children per node.",
        detailed: "In computer science, a binary tree is a hierarchical structure in which each node has up to two child nodes, commonly referred to as the left and right child.",
        example: "A decision tree used in algorithms."
    },
    {
        name: "Integral",
        category: "Mathematics",
        simple: "The area under a curve.",
        detailed: "The integral of a function represents the accumulation of quantities, often visualized as the area under a curve on a graph. It's the inverse operation of differentiation.",
        example: "Calculating the total distance traveled given a velocity function."
    },
    {
        name: "Entropy",
        category: "Physics",
        simple: "A measure of disorder in a system.",
        detailed: "Entropy quantifies the amount of energy in a physical system that is not available to do work and is associated with the number of microscopic configurations consistent with the macroscopic state.",
        example: "Ice melting into water increases entropy."
    },
    {
        name: "DNA",
        category: "Biology",
        simple: "The molecule that carries genetic information.",
        detailed: "Deoxyribonucleic acid (DNA) is a double-helical molecule composed of nucleotides, encoding the instructions used in the development and functioning of living organisms.",
        example: "Human DNA determines eye color."
    },
    {
        name: "Catalyst",
        category: "Chemistry",
        simple: "A substance that speeds up a chemical reaction without being consumed.",
        detailed: "A catalyst lowers the activation energy of a reaction, increasing the reaction rate while remaining unchanged at the end of the process.",
        example: "Enzymes acting as biological catalysts in the body."
    },
    {
        name: "Queue",
        category: "Computer Science",
        simple: "A FIFO data structure where elements are processed in order of arrival.",
        detailed: "A queue is an abstract data type in which elements are added at the rear and removed from the front, following first-in-first-out semantics.",
        example: "People lining up at a ticket counter."
    },
    {
        name: "Evolution",
        category: "Biology",
        simple: "The gradual change in species over time.",
        detailed: "Evolution is the process by which populations of organisms change over generations through mechanisms like natural selection and mutation.",
        example: "Finches on the Galápagos Islands developing different beaks."
    },
    {
        name: "Cell",
        category: "Biology",
        simple: "The basic unit of life.",
        detailed: "A cell is the smallest structural and functional unit of an organism, often called the building block of life.",
        example: "A red blood cell carrying oxygen."
    },
    {
        name: "Ecosystem",
        category: "Biology",
        simple: "A community of living organisms and their environment.",
        detailed: "An ecosystem includes all the living things in a particular area, interacting with each other and with their nonliving environments.",
        example: "A pond with fish, plants, and water."
    },
    {
        name: "Homeostasis",
        category: "Biology",
        simple: "The maintenance of a stable internal environment.",
        detailed: "Homeostasis is the ability of a living organism to keep internal conditions stable despite changes in the external environment.",
        example: "Sweating to cool down body temperature."
    },
    {
        name: "Plate Tectonics",
        category: "Biology",
        simple: "The movement of Earth's lithospheric plates.",
        detailed: "Plate tectonics is the theory explaining the movement of large plates forming Earth's crust, causing earthquakes, volcanoes, and continents to shift.",
        example: "The Himalayas formed by colliding tectonic plates."
    },
    {
        name: "Electron",
        category: "Physics",
        simple: "A negatively charged subatomic particle.",
        detailed: "An electron is a fundamental particle with a negative charge that orbits the nucleus of an atom.",
        example: "Electric current is the flow of electrons through a wire."
    },
    {
        name: "Kinetic Energy",
        category: "Physics",
        simple: "Energy of motion.",
        detailed: "Kinetic energy is the energy an object possesses due to its motion, calculated as ½mv² where m is mass and v is velocity.",
        example: "A moving car has kinetic energy."
    },
    {
        name: "Refraction",
        category: "Physics",
        simple: "Bending of light as it passes through different media.",
        detailed: "Refraction occurs when a wave changes speed as it passes from one medium to another, causing it to change direction.",
        example: "A straw appearing bent in a glass of water."
    },
    {
        name: "Thermodynamics",
        category: "Physics",
        simple: "The study of heat and energy transfer.",
        detailed: "Thermodynamics deals with the relationships between heat, work, temperature, and energy in systems.",
        example: "A steam engine converting heat to work."
    },
    {
        name: "Quantum Mechanics",
        category: "Physics",
        simple: "The physics of very small particles.",
        detailed: "Quantum mechanics is the branch of physics that describes the behavior of particles at atomic and subatomic scales.",
        example: "Electrons occupying discrete energy levels in an atom."
    },
    {
        name: "Acceleration",
        category: "Physics",
        simple: "Change in velocity over time.",
        detailed: "Acceleration is the rate at which an object's velocity changes, measured in meters per second squared (m/s²).",
        example: "A car speeding up from a stoplight."
    },
    {
        name: "Voltage",
        category: "Physics",
        simple: "Electric potential difference between two points.",
        detailed: "Voltage is the measure of electric potential energy per unit charge between two points in a circuit.",
        example: "A 9‑volt battery powering a toy."
    },
    {
        name: "Oxidation",
        category: "Chemistry",
        simple: "Loss of electrons by a substance.",
        detailed: "Oxidation is a chemical reaction in which an atom or molecule loses one or more electrons.",
        example: "Rust forming on iron."
    },
    {
        name: "pH",
        category: "Chemistry",
        simple: "Measure of acidity or alkalinity.",
        detailed: "pH is a scale from 0 to 14 that indicates the concentration of hydrogen ions in a solution.",
        example: "Lemon juice has a low pH (acidic)."
    },
    {
        name: "Polymer",
        category: "Chemistry",
        simple: "Large molecule made of repeating units.",
        detailed: "A polymer is a substance composed of macromolecules formed by repeated subunits (monomers) chemically bonded together.",
        example: "Plastic is often a polymer of ethylene."
    },
    {
        name: "Chemical Bond",
        category: "Chemistry",
        simple: "Force holding atoms together.",
        detailed: "A chemical bond is an attraction between atoms that allows the formation of chemical substances.",
        example: "Hydrogen and oxygen atoms bonding to form water."
    },
    {
        name: "Stoichiometry",
        category: "Chemistry",
        simple: "Calculation of reactants and products in reactions.",
        detailed: "Stoichiometry involves using balanced chemical equations to calculate the amounts of substances consumed and produced.",
        example: "Determining how much oxygen is needed to burn a given amount of methane."
    },
    {
        name: "Hypothesis",
        category: "Biology",
        simple: "A testable explanation for an observation.",
        detailed: "A hypothesis is a proposed explanation made on the basis of limited evidence as a starting point for further investigation.",
        example: "Predicting that plants grow faster under blue light."
    },
    {
        name: "Matrix",
        category: "Mathematics",
        simple: "A rectangular array of numbers.",
        detailed: "A matrix is a grid of numbers arranged in rows and columns, used in linear algebra for transformations and systems of equations.",
        example: "Using a matrix to rotate a point in 2D space."
    },
    {
        name: "Theorem",
        category: "Mathematics",
        simple: "A statement proven using logic and axioms.",
        detailed: "A theorem is a mathematical statement that has been logically demonstrated based on previously established theorems and axioms.",
        example: "Pythagorean theorem relating sides of a right triangle."
    },
    {
        name: "Probability",
        category: "Mathematics",
        simple: "The chance that an event will occur.",
        detailed: "Probability quantifies the likelihood of an event, expressed as a number between 0 and 1.",
        example: "Rolling a fair die has a 1/6 probability of landing on any given number."
    },
    {
        name: "Vector",
        category: "Mathematics",
        simple: "A quantity with magnitude and direction.",
        detailed: "A vector is represented by an arrow in space and is used to describe physical quantities like force and velocity.",
        example: "Wind blowing northeast at 10 m/s."
    },
    {
        name: "Differential Equations",
        category: "Mathematics",
        simple: "Equations involving derivatives.",
        detailed: "Differential equations relate a function to its derivatives and are used to model dynamic systems.",
        example: "Modeling population growth over time."
    },
    {
        name: "Prime Number",
        category: "Mathematics",
        simple: "A number divisible only by 1 and itself.",
        detailed: "A prime is an integer greater than 1 that has no positive divisors other than 1 and itself.",
        example: "7 is prime because it cannot be divided evenly by any other number except 1 and 7."
    },
    {
        name: "Data Structure",
        category: "Computer Science",
        simple: "A way to organize data for efficient access.",
        detailed: "Data structures like arrays, lists, and trees store and manage data to enable efficient operations.",
        example: "Using a hash table for fast lookups."
    },
    {
        name: "Machine Learning",
        category: "Computer Science",
        simple: "Computers learning from data.",
        detailed: "Machine learning is a field of AI where algorithms improve performance at tasks by learning patterns from data.",
        example: "Spam filters learning to detect unwanted emails."
    },
    {
        name: "Binary Search",
        category: "Computer Science",
        simple: "A fast method to find items in a sorted list.",
        detailed: "Binary search repeatedly divides a sorted array in half to locate a target value with logarithmic time complexity.",
        example: "Looking up a word in a dictionary by skipping to the middle."
    },
    {
        name: "Encryption",
        category: "Computer Science",
        simple: "Scrambling data so only authorized users can read it.",
        detailed: "Encryption uses algorithms to convert plaintext into ciphertext, protecting information from unauthorized access.",
        example: "Secure websites using HTTPS to encrypt data."
    },
    {
        name: "CPU",
        category: "Computer Science",
        simple: "The central processing unit of a computer.",
        detailed: "The CPU performs arithmetic and logic operations that run programs.",
        example: "Intel Core i7 processor in a laptop."
    },
    {
        name: "Operating System",
        category: "Computer Science",
        simple: "Software that manages computer hardware and software resources.",
        detailed: "An operating system provides an interface between users and computer hardware and manages processes, memory, and devices.",
        example: "Windows, Linux, or macOS."
    },
    {
        name: "Database",
        category: "Computer Science",
        simple: "A system for storing and retrieving data.",
        detailed: "Databases organize structured information so it can be efficiently queried and updated.",
        example: "A library catalog storing book records."
    },
    {
        name: "API",
        category: "Computer Science",
        simple: "A set of rules for building software applications.",
        detailed: "An application programming interface allows different software programs to communicate with each other.",
        example: "A weather app using an API to fetch forecasts."
    },
    {
        name: "Big Data",
        category: "Computer Science",
        simple: "Extremely large datasets.",
        detailed: "Big data refers to data sets so large and complex that traditional tools cannot process them efficiently.",
        example: "Social media platforms analyzing billions of user actions."
    },
    {
        name: "Robotics",
        category: "Computer Science",
        simple: "The science of designing robots.",
        detailed: "Robotics involves designing, constructing, and operating robots for tasks that may be hazardous, repetitive, or precise.",
        example: "Factory arms assembling cars."
    },
    {
        name: "Neural Network",
        category: "Computer Science",
        simple: "A model inspired by the human brain.",
        detailed: "Neural networks are interconnected layers of nodes that learn to recognize patterns in data.",
        example: "Image recognition systems detecting faces."
    },
    {
        name: "Software Development Life Cycle",
        category: "Computer Science",
        simple: "Phases of creating software.",
        detailed: "SDLC includes planning, designing, building, testing, and maintenance of software applications.",
        example: "Developing a mobile app from requirements to release."
    },
    {
        name: "Blockchain",
        category: "Computer Science",
        simple: "A distributed ledger of transactions.",
        detailed: "Blockchain is a decentralized database that records transactions across many computers so that records cannot be altered retroactively.",
        example: "Cryptocurrencies like Bitcoin using blockchain."
    },
    {
        name: "Artificial Intelligence",
        category: "Computer Science",
        simple: "Machines performing tasks that require intelligence.",
        detailed: "AI encompasses techniques that enable computers to mimic human cognition, such as learning and problem-solving.",
        example: "Voice assistants understanding spoken commands."
    },
    {
        name: "Bug",
        category: "Computer Science",
        simple: "An error in a computer program.",
        detailed: "A bug is a mistake or flaw in software code that causes unexpected behavior or incorrect results.",
        example: "A calculator app giving wrong sums."
    },
    {
        name: "Debugging",
        category: "Computer Science",
        simple: "Process of finding and fixing bugs.",
        detailed: "Debugging involves identifying, isolating, and correcting errors in code.",
        example: "Using a debugger to step through program execution."
    },
    {
        name: "Cloud Computing",
        category: "Computer Science",
        simple: "Delivery of computing services over the internet.",
        detailed: "Cloud computing provides storage, servers, databases, and software via remote data centers.",
        example: "Using Google Drive to store files online."
    },
    {
        name: "Virtualization",
        category: "Computer Science",
        simple: "Creating virtual versions of resources.",
        detailed: "Virtualization allows multiple operating systems or applications to run on the same hardware by abstracting physical resources.",
        example: "Running Windows inside a virtual machine on a Mac."
    },
    {
        name: "Internet of Things",
        category: "Computer Science",
        simple: "Network of interconnected devices.",
        detailed: "IoT refers to everyday objects embedded with sensors and connectivity to exchange data over the internet.",
        example: "A smart thermostat adjusting temperature remotely."
    },
    {
        name: "Cybersecurity",
        category: "Computer Science",
        simple: "Protecting systems from digital attacks.",
        detailed: "Cybersecurity involves practices and technologies designed to safeguard networks, devices, and data from unauthorized access.",
        example: "Using antivirus software to block malware."
    },
    {
        name: "Augmented Reality",
        category: "Computer Science",
        simple: "Overlay of digital content onto the real world.",
        detailed: "AR enhances a user's perception of reality by superimposing computer-generated images or information on a view of the physical environment.",
        example: "Using a phone app to see virtual furniture in your room."
    },
    {
        name: "Mutation",
        category: "Biology",
        simple: "A change in the DNA sequence.",
        detailed: "A mutation is a permanent alteration in the DNA sequence that can be inherited by offspring.",
        example: "Eye color changing due to a genetic mutation."
    },
    {
        name: "Apex Predator",
        category: "Biology",
        simple: "An animal at the top of the food chain.",
        detailed: "An apex predator has no natural enemies and hunts other animals for food.",
        example: "A lion in the African savanna."
    },
    {
        name: "Biome",
        category: "Biology",
        simple: "A large region with similar climate and organisms.",
        detailed: "Biomes are large ecological areas characterized by specific climate patterns, vegetation, and wildlife.",
        example: "The rainforest biome with high rainfall and diverse species."
    },
    {
        name: "Osmosis",
        category: "Biology",
        simple: "Movement of water across a membrane.",
        detailed: "Osmosis is the movement of solvent molecules across a semipermeable membrane toward higher solute concentration.",
        example: "A raisin absorbing water and becoming plump."
    },
    {
        name: "Symbiosis",
        category: "Biology",
        simple: "A close relationship between two different organisms.",
        detailed: "Symbiosis describes the close interaction between two species, which can be beneficial (mutualism), harmful (parasitism), or neutral (commensalism).",
        example: "Clownfish and anemone living together."
    },
    {
        name: "Antibody",
        category: "Biology",
        simple: "A protein that fights infections.",
        detailed: "Antibodies are proteins produced by the immune system to identify and neutralize harmful pathogens.",
        example: "Fighting off a cold virus with antibodies."
    },
    {
        name: "Photon",
        category: "Physics",
        simple: "A particle of light.",
        detailed: "A photon is the fundamental particle of light and electromagnetic radiation.",
        example: "The light particles emitted by a light bulb."
    },
    {
        name: "Friction",
        category: "Physics",
        simple: "Force opposing motion between surfaces.",
        detailed: "Friction is a force that resists motion when two surfaces are in contact.",
        example: "A sliding block slowing down on a rough surface."
    },
    {
        name: "Wavelength",
        category: "Physics",
        simple: "Distance between consecutive waves.",
        detailed: "Wavelength is the distance between two consecutive points on a wave that are in the same phase.",
        example: "Red light having a longer wavelength than blue light."
    },
    {
        name: "Amplitude",
        category: "Physics",
        simple: "Maximum displacement of a wave.",
        detailed: "Amplitude is the maximum distance a wave vibrates from its central position.",
        example: "A loud sound has a larger amplitude than a quiet sound."
    },
    {
        name: "Frequency",
        category: "Physics",
        simple: "Number of waves passing a point per second.",
        detailed: "Frequency measures how many complete waves occur in a unit of time.",
        example: "A high-pitched sound has higher frequency than a low-pitched sound."
    },
    {
        name: "Ionization",
        category: "Chemistry",
        simple: "Process of creating ions by adding or removing electrons.",
        detailed: "Ionization occurs when an atom or molecule gains or loses electrons, becoming charged.",
        example: "Lightning ionizing air molecules."
    },
    {
        name: "Isomer",
        category: "Chemistry",
        simple: "Molecules with same atoms but different arrangements.",
        detailed: "Isomers have identical molecular formulas but different structural arrangements and properties.",
        example: "Glucose and fructose are isomers."
    },
    {
        name: "Valence",
        category: "Chemistry",
        simple: "Combining power of an element.",
        detailed: "Valence is the number of electrons in the outer shell that can form bonds.",
        example: "Carbon has a valence of 4."
    },
    {
        name: "Combustion",
        category: "Chemistry",
        simple: "A chemical reaction with heat and light.",
        detailed: "Combustion is a rapid chemical reaction between fuel and oxygen that releases heat and light.",
        example: "Fire burning wood."
    },
    {
        name: "Equation",
        category: "Mathematics",
        simple: "A statement that two expressions are equal.",
        detailed: "An equation contains an equals sign showing that both sides have the same value.",
        example: "2x + 3 = 7"
    },
    {
        name: "Exponential Growth",
        category: "Mathematics",
        simple: "Rapid increase growing by a constant factor.",
        detailed: "Exponential growth occurs when a quantity increases by the same percentage over equal time intervals.",
        example: "Bacteria doubling in population every hour."
    },
    {
        name: "Logarithm",
        category: "Mathematics",
        simple: "The inverse operation of exponentiation.",
        detailed: "A logarithm answers the question: to what power must the base be raised to get a number?",
        example: "log₂(8) = 3 because 2³ = 8"
    },
    {
        name: "Recursion",
        category: "Computer Science",
        simple: "A function calling itself to solve a problem.",
        detailed: "Recursion is a programming technique where a function calls itself with simpler inputs until reaching a base case.",
        example: "Calculating factorial: 5! = 5 * 4!"
    },
    {
        name: "Sorting Algorithm",
        category: "Computer Science",
        simple: "Process of arranging items in order.",
        detailed: "Sorting algorithms rearrange items in a specific order, such as ascending or descending.",
        example: "Alphabetizing a list of names."
    },
    {
        name: "Compiler",
        category: "Computer Science",
        simple: "Program that converts source code to machine code.",
        detailed: "A compiler translates code written by programmers into executable computer instructions.",
        example: "C++ compiler creating an .exe file."
    },
    {
        name: "Syntax",
        category: "Computer Science",
        simple: "Rules for writing code correctly.",
        detailed: "Syntax defines the correct structure and format of programming languages.",
        example: "Using parentheses correctly in Python."
    },
    {
        name: "Bandwidth",
        category: "Computer Science",
        simple: "Maximum data transfer rate.",
        detailed: "Bandwidth measures the maximum amount of data that can be transmitted over a connection in a given time.",
        example: "High-speed internet with greater bandwidth."
    },
    {
        name: "Latency",
        category: "Computer Science",
        simple: "Delay in data transmission.",
        detailed: "Latency is the time it takes for data to travel from source to destination.",
        example: "Lag in online gaming."
    },
    {
        name: "Galaxy",
        category: "Astronomy",
        simple: "A massive collection of stars and space.",
        detailed: "A galaxy is a gravitationally bound system of billions or trillions of stars, gas, and dust.",
        example: "The Milky Way galaxy."
    },
    {
        name: "Black Hole",
        category: "Astronomy",
        simple: "Extremely dense region where light cannot escape.",
        detailed: "A black hole is a region of spacetime where gravity is so strong that nothing can escape once inside.",
        example: "Sagittarius A* at the center of the Milky Way."
    },
    {
        name: "Supernova",
        category: "Astronomy",
        simple: "Massive explosion of a dying star.",
        detailed: "A supernova is a transient astronomical event that occurs during the final stages of a star's life.",
        example: "A bright explosion visible from Earth."
    },
    {
        name: "Orbit",
        category: "Astronomy",
        simple: "Curved path of an object around another.",
        detailed: "An orbit is the curved path followed by an object around another object due to gravitational forces.",
        example: "Earth orbiting the Sun."
    },
    {
        name: "Radiation",
        category: "Physics",
        simple: "Emission of energy as particles or waves.",
        detailed: "Radiation is energy emitted from a source, including light, heat, and nuclear particles.",
        example: "Heat radiating from a fire."
    },
    {
        name: "Velocity",
        category: "Physics",
        simple: "Speed in a specific direction.",
        detailed: "Velocity is a vector quantity that describes the rate and direction of motion.",
        example: "A car moving at 60 km/h northward."
    },
    {
        name: "Torque",
        category: "Physics",
        simple: "Rotational force.",
        detailed: "Torque measures the tendency of a force to rotate an object about an axis.",
        example: "Tightening a bolt with a wrench."
    },
    {
        name: "Buoyancy",
        category: "Physics",
        simple: "Upward force on objects in fluids.",
        detailed: "Buoyancy is the upward force exerted by a fluid on an object submerged in it.",
        example: "A ship floating on water."
    },
    {
        name: "Concentration",
        category: "Chemistry",
        simple: "Amount of solute in a given volume.",
        detailed: "Concentration measures how much solute is dissolved in a solution.",
        example: "Sugar concentration in sweetened tea."
    },
    {
        name: "Precipitation",
        category: "Chemistry",
        simple: "Formation of solid from a solution.",
        detailed: "Precipitation occurs when a solute comes out of a solution to form a solid.",
        example: "A white powder forming when mixing two clear solutions."
    },
    {
        name: "Extraction",
        category: "Chemistry",
        simple: "Separation of desired components from a mixture.",
        detailed: "Extraction involves separating and concentrating specific substances from a mixture.",
        example: "Brewing tea by extracting flavor from leaves."
    },
    {
        name: "Exothermic",
        category: "Chemistry",
        simple: "Reaction that releases heat.",
        detailed: "An exothermic reaction releases energy as heat to the surroundings.",
        example: "Combustion burning fuel."
    },
    {
        name: "Endothermic",
        category: "Chemistry",
        simple: "Reaction that absorbs heat.",
        detailed: "An endothermic reaction absorbs energy from the surroundings.",
        example: "A cold pack getting colder."
    },
    {
        name: "Neuron",
        category: "Biology",
        simple: "Cell that transmits electrical signals.",
        detailed: "A neuron is a specialized cell that processes and transmits information in the nervous system.",
        example: "Brain cells communicating thoughts."
    },
    {
        name: "Synapse",
        category: "Biology",
        simple: "Connection between two neurons.",
        detailed: "A synapse is the junction where neurotransmitters transfer signals between neurons.",
        example: "Communication between brain cells."
    },
    {
        name: "Hormone",
        category: "Biology",
        simple: "Chemical messenger in the body.",
        detailed: "Hormones are signaling molecules produced by endocrine glands that regulate bodily functions.",
        example: "Adrenaline causing the fight-or-flight response."
    },
    {
        name: "Enzyme",
        category: "Biology",
        simple: "Protein that speeds up chemical reactions.",
        detailed: "Enzymes are biological catalysts that accelerate chemical reactions in living organisms.",
        example: "Saliva enzyme breaking down food."
    },
    {
        name: "Carbohydrate",
        category: "Chemistry",
        simple: "Organic compound with carbon, hydrogen, oxygen.",
        detailed: "Carbohydrates are organic molecules including sugars, starches, and cellulose.",
        example: "Glucose providing quick energy."
    },
    {
        name: "Protein",
        category: "Chemistry",
        simple: "Organic compound made of amino acids.",
        detailed: "Proteins are large molecules composed of amino acids that perform diverse functions.",
        example: "Muscle tissue made of proteins."
    },
    {
        name: "Lipid",
        category: "Chemistry",
        simple: "Fat or oil molecule.",
        detailed: "Lipids are hydrophobic molecules used for energy storage and cell membranes.",
        example: "Olive oil used in cooking."
    },
    {
        name: "Fossil",
        category: "Geology",
        simple: "Preserved remains of ancient organisms.",
        detailed: "Fossils are the preserved remnants or traces of ancient life forms.",
        example: "Dinosaur bones found in rock formations."
    },
    {
        name: "Erosion",
        category: "Geology",
        simple: "Wearing away of rock or soil.",
        detailed: "Erosion is the process by which rock or soil is worn away by wind, water, or ice.",
        example: "A canyon carved by a river."
    },
    {
        name: "Sediment",
        category: "Geology",
        simple: "Small particles of rock or mineral.",
        detailed: "Sediment consists of small fragments of rock and mineral material deposited by water or wind.",
        example: "Sand and silt on a river bottom."
    },
    {
        name: "Metamorphosis",
        category: "Biology",
        simple: "Complete physical transformation.",
        detailed: "Metamorphosis is a biological process involving a dramatic change in form and structure.",
        example: "A caterpillar transforming into a butterfly."
    },
    {
        name: "Circadian Rhythm",
        category: "Biology",
        simple: "Daily biological cycle.",
        detailed: "Circadian rhythm is the approximately 24-hour cycle of biological processes.",
        example: "Sleeping at night and being awake during the day."
    },
    {
        name: "Immunity",
        category: "Biology",
        simple: "Ability to resist disease.",
        detailed: "Immunity is the body's ability to defend itself against pathogens.",
        example: "Getting vaccinated to build immunity."
    },
    {
        name: "Mutation Rate",
        category: "Biology",
        simple: "Frequency of genetic changes.",
        detailed: "Mutation rate measures how often mutations occur in DNA.",
        example: "Cancer cells having a high mutation rate."
    }
];

module.exports = terms;
