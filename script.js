const NODES =[
  // Mathematics foundations
  { id: "boolean", label: "Boolean\nAlgebra", year: 1854, category: "Mathematics", color: "#4ade80",
    subtitle: "George Boole — The Algebra of Logic",
    problem: "How can human logical reasoning be expressed mathematically? Philosophers could argue, but couldn't compute.",
    how: "Boole defined a system where variables are either TRUE (1) or FALSE (0), and operations AND, OR, NOT combine them. Every logical statement becomes arithmetic.",
    math: "A AND B = A × B\nA OR B  = A + B − AB\nNOT A   = 1 − A\nIf A=1, B=0: A AND B = 0",
    impact: "Every circuit in every computer, phone, and server runs on Boolean logic. The AND gate, OR gate, NOT gate — all Boolean. Without Boole, no digital hardware.",
    people: ["George Boole"],
    connects: ["turing", "transistor"]
  },
  { id: "binary", label: "Binary\nSystem", year: 1679, category: "Mathematics", color: "#4ade80",
    subtitle: "Leibniz — Everything as 0 and 1",
    problem: "Decimal numbers (0-9) are natural for humans. But can all math be done with just two states — on and off?",
    how: "Leibniz showed any number can be expressed in base-2. 5 = 101 in binary. Each position doubles in value: 4+0+1=5. Two states = two digits = all numbers.",
    math: "Decimal → Binary\n  5  →  101\n  13 →  1101\n  255 → 11111111\n  2^8 = 256 possible values",
    impact: "Computers store everything — text, images, video, code — as sequences of 0s and 1s. Your entire phone's memory is billions of switches, each either 0 or 1.",
    people: ["Gottfried Wilhelm Leibniz"],
    connects: ["boolean", "eniac"]
  },
  { id: "turing", label: "Turing\nMachine", year: 1936, category: "Mathematics", color: "#4ade80",
    subtitle: "Alan Turing — What Can Be Computed?",
    problem: "Is there a mathematical definition of 'computation'? Can we know in advance if a problem is solvable?",
    how: "Turing described an abstract machine: a tape of symbols, a read/write head, and a set of rules. Proved any computation possible by any algorithm can be done by this machine.",
    math: "State machine: (state, symbol) → (new_state, new_symbol, direction)\nChurch-Turing Thesis:\n  Anything computable = computable by Turing Machine\n  Your laptop is a Turing Machine",
    impact: "Defined computation itself before computers existed. Proved some problems are fundamentally unsolvable (halting problem). Gave us the theoretical foundation every programming language is built on.",
    people: ["Alan Turing"],
    connects: ["eniac", "stored-program", "boolean"]
  },
  { id: "info-theory", label: "Information\nTheory", year: 1948, category: "Mathematics", color: "#4ade80",
    subtitle: "Claude Shannon — The Mathematics of Communication",
    problem: "How much information can a channel carry? What is the minimum bits needed to represent any message?",
    how: "Shannon defined 'bit' (binary digit) as the unit of information. Proved every message has a minimum compressed size (entropy) and every channel has a maximum capacity (channel capacity theorem).",
    math: "Entropy H = -Σ p(x) log₂ p(x)\nChannel capacity C = B log₂(1 + S/N)\nwhere B=bandwidth, S/N=signal-to-noise",
    impact: "Everything — Wi-Fi, 4G, JPEG, MP3, ZIP files, streaming — uses Shannon's theorems. Your internet speed is bounded by Shannon's channel capacity equation from 1948.",
    people: ["Claude Shannon"],
    connects: ["arpanet", "tcp-ip", "transistor"]
  },

  // Computing
  { id: "eniac", label: "ENIAC", year: 1945, category: "Computing", color: "#EF9F27",
    subtitle: "Mauchly & Eckert — The First Computer",
    problem: "The US Army needed to compute artillery firing tables. Each one took 12 hours by hand. Hundreds of thousands were needed. Humans couldn't scale.",
    how: "18,000 vacuum tubes acting as electronic switches. Each ring of 10 tubes = one decimal digit. 5,000 additions per second. Programmed by physically rewiring 3,000+ cables and setting 6,000 switches.",
    math: "Speed: 5,000 additions/sec\nStorage: 10-digit decimal numbers × 20 accumulators\nPower: 150 kW\nSize: 167 m² · 30 tonnes",
    impact: "Proved electronic computing was possible. First large-scale Monte Carlo simulations. First weather forecasting model. Direct ancestor of every computer since.",
    people: ["John Mauchly", "J. Presper Eckert", "Kay McNulty", "Betty Jennings", "Frances Bilas"],
    connects: ["transistor", "stored-program", "binary"]
  },
  { id: "stored-program", label: "Stored\nProgram", year: 1945, category: "Computing", color: "#EF9F27",
    subtitle: "Von Neumann — Programs as Data",
    problem: "ENIAC had to be physically rewired to change programs. Could the program itself be stored in memory like data, so it could be changed by software?",
    how: "Von Neumann architecture: CPU + Memory + I/O. Program instructions live in the same memory as data. The CPU fetches, decodes, and executes each instruction in sequence. All modern computers work this way.",
    math: "Fetch: PC → Memory[PC] → IR\nDecode: IR → operation + operands\nExecute: ALU(operands) → result\nPC = PC + 1 (repeat)",
    impact: "Made programs changeable without rewiring hardware. Defined the architecture of literally every computer made since 1950. Your CPU right now runs this exact cycle billions of times per second.",
    people: ["John von Neumann", "Alan Turing"],
    connects: ["eniac", "transistor", "operating-sys"]
  },
  { id: "transistor", label: "Transistor", year: 1947, category: "Computing", color: "#EF9F27",
    subtitle: "Bell Labs — The Switch That Changed Everything",
    problem: "Vacuum tubes worked but were huge, hot, unreliable, and power-hungry. ENIAC had 18,000 and one burned out every few days.",
    how: "A transistor is a semiconductor switch — a solid piece of silicon that can be switched on/off by applying a small voltage. No moving parts. No filament. No glass. Microscopic.",
    math: "Vacuum tube: ~7.5 cm tall\nFirst transistor: ~1.3 cm\nToday's transistor: 3 nm (3 billionths of a metre)\n1 iPhone chip: 16 billion transistors",
    impact: "Made miniaturization possible. Led to integrated circuits → microprocessors → personal computers. Moore's Law — transistors double every ~2 years — directly measures this invention compounding.",
    people: ["William Shockley", "John Bardeen", "Walter Brattain"],
    connects: ["integrated-circuit", "eniac", "stored-program", "info-theory"]
  },
  { id: "integrated-circuit", label: "Integrated\nCircuit", year: 1958, category: "Computing", color: "#EF9F27",
    subtitle: "Jack Kilby — Many Transistors, One Chip",
    problem: "Even transistors had to be wired together manually. A complex circuit needed thousands of hand-soldered connections — slow, expensive, error-prone.",
    how: "Kilby put multiple transistors, resistors, and capacitors onto one small piece of semiconductor material. One chip = entire circuit. Texas Instruments then Intel refined it into mass production.",
    math: "1958: 1 transistor per chip\n1971: 2,300 (Intel 4004)\n1989: 1,000,000 (Intel 486)\n2023: 16,000,000,000 (Apple M2)\nDoubling time ≈ 18-24 months",
    impact: "Enabled the microprocessor, personal computer, and every device with a 'chip' today. The $1 trillion semiconductor industry exists because of this moment.",
    people: ["Jack Kilby", "Robert Noyce"],
    connects: ["transistor", "microprocessor", "moore"]
  },
  { id: "moore", label: "Moore's\nLaw", year: 1965, category: "Computing", color: "#EF9F27",
    subtitle: "Gordon Moore — The Exponential Prediction",
    problem: "Was there a predictable pattern to how fast chips improved? Could we rely on computing getting cheaper and faster?",
    how: "Moore observed transistor count doubled roughly every 2 years. This became a self-fulfilling prophecy — the entire industry set roadmaps around it.",
    math: "N(t) = N₀ × 2^(t/2)\nwhere t = years since 1965\n2023: N ≈ 10^10 (10 billion)\nCost per transistor fell ~10^9× since 1965",
    impact: "60 years of predictable exponential improvement enabled long-term software planning. Every app, cloud service, and AI model is built on the assumption that hardware keeps improving.",
    people: ["Gordon Moore"],
    connects: ["integrated-circuit", "microprocessor"]
  },
  { id: "microprocessor", label: "Micro-\nprocessor", year: 1971, category: "Computing", color: "#EF9F27",
    subtitle: "Intel 4004 — The CPU on a Chip",
    problem: "Computers still filled rooms. Could an entire CPU be put on a single chip, making computers small and cheap enough for anyone?",
    how: "Intel's 4004 put 2,300 transistors on a chip the size of a fingernail. It was programmable, general-purpose, and mass-producible. The entire CPU — fetch, decode, execute — on one piece of silicon.",
    math: "Intel 4004 (1971): 2,300 transistors, 4-bit\nIntel 8080 (1974): 4,500 transistors, 8-bit\nIntel Pentium (1993): 3.1M transistors, 32-bit\nApple M3 (2023): 25B transistors, 64-bit",
    impact: "Made personal computers possible. Every smartphone, laptop, server, smart appliance runs a microprocessor. Without the 4004, computing stays in universities and corporations.",
    people: ["Federico Faggin", "Ted Hoff", "Stan Mazor"],
    connects: ["integrated-circuit", "personal-computer", "moore"]
  },
  { id: "personal-computer", label: "Personal\nComputer", year: 1977, category: "Computing", color: "#EF9F27",
    subtitle: "Apple II / Altair — Computing for Everyone",
    problem: "Computers were still for institutions. Could an individual own and operate one at home, without a PhD?",
    how: "The Apple II came pre-assembled with keyboard, monitor output, and BASIC programming language. You plugged it in and it worked. The Altair 8800 (1975) started the movement; Apple made it mainstream.",
    math: "Apple II: 1 MHz CPU, 4KB RAM ($1,298 in 1977)\nAdjusted for inflation: ~$6,000 today\nToday's cheapest laptop: 3,000× faster, 1,000,000× more memory, 1/10th the price",
    impact: "Democratized computing. Created the software industry. VisiCalc (first spreadsheet) on Apple II alone justified the computer's cost for businesses. Gates and Jobs built empires on this shift.",
    people: ["Steve Jobs", "Steve Wozniak", "Bill Gates"],
    connects: ["microprocessor", "operating-sys", "www"]
  },
  { id: "operating-sys", label: "Operating\nSystem", year: 1969, category: "Software", color: "#f472b6",
    subtitle: "Unix — The OS That Runs the World",
    problem: "Each computer needed custom software. Programs couldn't move between machines. There was no standard way for software to use hardware.",
    how: "Unix (Bell Labs, 1969) created the abstraction of an OS: a kernel managing hardware, a file system, processes, and a shell to type commands. Everything became a 'file'. C language was created alongside it.",
    math: "Process scheduling: priority queues\nFile system: tree structure (B-tree)\nMemory management: virtual addressing\n  Virtual address → Page table → Physical address",
    impact: "Unix → Linux → Android (3 billion phones). Unix → BSD → macOS → iOS. Windows adopted Unix concepts. The internet runs on Linux. You are using a Unix descendant right now.",
    people: ["Ken Thompson", "Dennis Ritchie", "Brian Kernighan"],
    connects: ["personal-computer", "stored-program", "arpanet", "linux"]
  },
  { id: "linux", label: "Linux", year: 1991, category: "Software", color: "#f472b6",
    subtitle: "Linus Torvalds — Free OS for Everyone",
    problem: "Unix was proprietary and expensive. The internet was growing but servers needed an OS anyone could use, modify, and redistribute freely.",
    how: "Linus Torvalds, a 21-year-old Finnish student, wrote a Unix-like kernel and posted it online: 'I'm doing a (free) operating system (just a hobby).' The internet helped him build it collaboratively.",
    math: "1991: 10,000 lines of code\n2023: 27,000,000+ lines of code\n~4,300 contributors/year\nPowers 96.4% of top 1M web servers",
    impact: "The internet runs on Linux. Android runs on Linux. Supercomputers run Linux. AWS, Google Cloud, Azure all run Linux underneath. The most impactful open-source project in history.",
    people: ["Linus Torvalds", "Richard Stallman"],
    connects: ["operating-sys", "cloud", "internet"]
  },

  // Networking
  { id: "packet-switching", label: "Packet\nSwitching", year: 1965, category: "Networking", color: "#60a5fa",
    subtitle: "Baran & Davies — Break Data into Pieces",
    problem: "Old telephone networks had one fixed path per call. If any part was destroyed (like in nuclear war), communication failed completely. How to make communication survive partial network failure?",
    how: "Break any message into small 'packets'. Each packet travels independently through the network and can take different routes. At destination, packets are reassembled in order.",
    math: "Message M = {P₁, P₂, ..., Pₙ}\nEach Pᵢ = (data, seq_num, checksum)\nReassembly: sort by seq_num, concatenate\nMSS (max segment size) ≈ 1460 bytes",
    impact: "The internet runs on this. Every web request, video stream, and message is packets. The resilient decentralized design is why the internet has no single point of failure.",
    people: ["Paul Baran", "Donald Davies"],
    connects: ["arpanet", "tcp-ip", "info-theory"]
  },
  { id: "arpanet", label: "ARPANET", year: 1969, category: "Networking", color: "#60a5fa",
    subtitle: "DARPA — The First Internet",
    problem: "US military researchers at different universities needed to share expensive computers remotely. No network existed that could connect multiple institutions.",
    how: "Connected 4 universities (UCLA, Stanford, UC Santa Barbara, Utah) using IMP (Interface Message Processors) — specialized computers that routed packets. First message sent October 29, 1969.",
    math: "Initial topology: 4 nodes, 6 edges\nFirst message: 'LOGIN' → crashed after 'LO'\nPacket speed: 50 kbit/s\n1971: 15 nodes · 1981: 213 nodes · 1984: 1,000+ nodes",
    impact: "Direct ancestor of the internet. Proved packet switching worked at scale. Established email (1971), FTP (1971). Created the culture of open, collaborative network development.",
    people: ["Lawrence Roberts", "Vint Cerf", "Bob Kahn", "Leonard Kleinrock"],
    connects: ["packet-switching", "tcp-ip", "email"]
  },
  { id: "tcp-ip", label: "TCP/IP", year: 1974, category: "Networking", color: "#60a5fa",
    subtitle: "Cerf & Kahn — The Language of the Internet",
    problem: "Dozens of incompatible networks existed — ARPANET, ALOHANET, SATNET. They couldn't talk to each other. How to create a universal protocol any network could adopt?",
    how: "TCP (Transmission Control Protocol): reliable delivery with sequence numbers and acknowledgements. IP (Internet Protocol): addressing and routing. Together they became the universal standard adopted January 1, 1983.",
    math: "IP addressing: 32-bit (IPv4) → 2³² = 4.3B addresses\nIPv6: 128-bit → 2¹²⁸ = 340 undecillion\nTCP handshake: SYN → SYN-ACK → ACK\nCongestion control: AIMD (additive increase, multiplicative decrease)",
    impact: "The 'internet' is literally just networks running TCP/IP. Every device with an IP address uses this. Cerf and Kahn are called 'fathers of the internet'.",
    people: ["Vint Cerf", "Bob Kahn"],
    connects: ["arpanet", "internet", "packet-switching", "dns"]
  },
  { id: "email", label: "Email", year: 1971, category: "Networking", color: "#60a5fa",
    subtitle: "Ray Tomlinson — @ Changes Everything",
    problem: "Messages on ARPANET could only go to users on the same computer. How to send a message to a specific user on a different computer on the network?",
    how: "Ray Tomlinson chose @ to separate username from machine name: user@machine. Simple. Invented SMTP protocol to route messages. First email sent between two machines side by side in the same room.",
    math: "SMTP protocol:\n  HELO, MAIL FROM:, RCPT TO:, DATA\nMessage format: RFC 2822\n  From: · To: · Subject: · Date: · Body\nFirst email content: 'QWERTYUIOP' (test string)",
    impact: "Email predates the World Wide Web by 20 years. 347 billion emails sent per day in 2023. The @ symbol became the defining symbol of the digital age.",
    people: ["Ray Tomlinson"],
    connects: ["arpanet", "internet"]
  },
  { id: "dns", label: "DNS", year: 1983, category: "Networking", color: "#60a5fa",
    subtitle: "Paul Mockapetris — Names Instead of Numbers",
    problem: "ARPANET used a single text file (HOSTS.TXT) listing all computer IP addresses. Everyone downloaded it manually. As the internet grew, this became impossible to maintain.",
    how: "DNS is a distributed database organized as a tree: root → .com/.org/.in → google.com → www.google.com. When you type google.com, your computer asks a DNS resolver which returns the IP address.",
    math: "DNS lookup:\n  Browser → Resolver → Root → TLD → Authoritative\n  google.com → 142.250.195.46\nCaching: TTL (time to live) controls refresh\nGlobal DNS: 13 root server clusters",
    impact: "Without DNS, you'd type IP addresses to visit websites. DNS handles 3.7 trillion queries per day. The backbone of human-readable internet navigation.",
    people: ["Paul Mockapetris", "Jon Postel"],
    connects: ["tcp-ip", "internet", "www"]
  },
  { id: "internet", label: "Internet\nBorn", year: 1983, category: "Networking", color: "#60a5fa",
    subtitle: "January 1, 1983 — Flag Day",
    problem: "Multiple incompatible networks needed to become one unified global network. There needed to be a hard cutover date when everyone switched simultaneously.",
    how: "On January 1, 1983, all ARPANET nodes switched to TCP/IP. This 'flag day' is considered the birth of the modern internet. Networks that adopted TCP/IP could now talk to all others.",
    math: "1983: ~500 hosts\n1990: 300,000 hosts\n2000: 93 million hosts\n2023: 5+ billion users\nGrowth: roughly exponential for 40 years",
    impact: "The single most transformative communication infrastructure in human history. Changed commerce, science, culture, politics, warfare, relationships, and knowledge.",
    people: ["Vint Cerf", "Bob Kahn", "Jon Postel"],
    connects: ["tcp-ip", "dns", "www", "linux"]
  },
  { id: "www", label: "World\nWide Web", year: 1991, category: "Networking", color: "#60a5fa",
    subtitle: "Tim Berners-Lee — The Web on the Internet",
    problem: "The internet existed but required technical knowledge to use. Scientists at CERN couldn't share documents easily. How to make internet resources linkable and accessible to anyone?",
    how: "Three inventions: URL (address for every resource), HTTP (protocol to request/send pages), HTML (language to write pages). First browser + server built at CERN. First website: info.cern.ch (still live).",
    math: "HTTP request:\n  GET /index.html HTTP/1.1\n  Host: example.com\nURL structure:\n  protocol://domain/path?query#fragment\nHTML: markup language → browser renders visually",
    impact: "The web is what most people mean by 'the internet'. Enabled e-commerce, Wikipedia, social media, streaming, search, remote work. Tim Berners-Lee gave it to the world for free.",
    people: ["Tim Berners-Lee", "Robert Cailliau"],
    connects: ["internet", "dns", "search", "https"]
  },
  { id: "https", label: "HTTPS /\nTLS", year: 1994, category: "Networking", color: "#60a5fa",
    subtitle: "Netscape — Making the Web Safe",
    problem: "HTTP sent everything in plain text. Anyone on the network could read your passwords, credit cards, messages. The web couldn't be used for commerce or anything private.",
    how: "TLS (Transport Layer Security) uses asymmetric cryptography for handshake (RSA/ECC), symmetric encryption for data (AES), and hash functions for integrity (SHA). The padlock in your browser is TLS.",
    math: "RSA: encrypt C = Mᵉ mod n · decrypt M = Cᵈ mod n\nDiffie-Hellman: shared secret = gᵃᵇ mod p\nAES-256: 2²⁵⁶ possible keys ≈ atoms in the universe\nTLS handshake: 1-2 round trips before data flows",
    impact: "E-commerce, online banking, private messaging — none would exist without HTTPS. 95% of web traffic is now encrypted. The mathematical foundations are pure number theory.",
    people: ["Taher ElGamal", "Martin Hellman", "Whitfield Diffie"],
    connects: ["www", "internet"]
  },
  { id: "search", label: "Search\nEngines", year: 1998, category: "Networking", color: "#60a5fa",
    subtitle: "Google — PageRank and the Index of the Web",
    problem: "By 1998, the web had hundreds of millions of pages. How do you find what you want? Existing search returned results by keyword count — easily gamed, often useless.",
    how: "Larry Page's insight: a page linked to by many important pages is itself important. PageRank is an eigenvector of the web's link matrix. Google built a global index and ranked by this algorithm.",
    math: "PageRank: PR(A) = (1-d) + d × Σ PR(T)/C(T)\nwhere d=damping factor≈0.85\n      T=pages linking to A\n      C(T)=outbound links from T\nSolves: eigenvector of web's adjacency matrix",
    impact: "Made the web's knowledge accessible. Changed how humanity finds information. Google processes 8.5 billion searches per day. SEO became a multi-billion dollar industry.",
    people: ["Larry Page", "Sergey Brin"],
    connects: ["www", "cloud", "machine-learning"]
  },
  { id: "cloud", label: "Cloud\nComputing", year: 2006, category: "Networking", color: "#60a5fa",
    subtitle: "Amazon AWS — Computing as Utility",
    problem: "Every company had to buy, host, and maintain its own servers. Huge upfront cost, often idle, needed specialized staff. Why not rent computing like electricity?",
    how: "AWS (Amazon Web Services, 2006) offered virtual servers, storage, and databases on-demand. You pay per hour of use. Virtualization technology splits one physical server into many virtual ones.",
    math: "Virtualization: 1 physical server → N virtual machines\nEconomics: pay $0.023/GB storage vs $200,000 SAN\nElasticity: scale from 1 to 1,000 servers in minutes\nGlobal: 32 AWS regions, 102 availability zones",
    impact: "Enabled the startup era — Airbnb, Uber, Instagram built on AWS. Netflix, Spotify, LinkedIn all run on cloud. Changed software from a product to a service (SaaS). $650B market today.",
    people: ["Andy Jassy", "Werner Vogels", "Jeff Bezos"],
    connects: ["internet", "linux", "machine-learning", "search"]
  },
  { id: "mobile-internet", label: "Mobile\nInternet", year: 2007, category: "Networking", color: "#60a5fa",
    subtitle: "iPhone + 3G — The Internet in Your Pocket",
    problem: "The internet existed on desktops. Mobile phones were for calls and texts. Could a touch-screen computer with internet access fit in a pocket and be simple enough for anyone?",
    how: "iPhone combined: multitouch screen, full web browser (not WAP), App Store ecosystem, GPS, camera. 3G/4G networks provided wireless broadband. The mobile web became the dominant web.",
    math: "2007: 1.2B internet users (mostly desktop)\n2023: 5.4B internet users (60%+ mobile)\n4G LTE peak: 1 Gbps theoretical\n5G: 10 Gbps · latency < 1ms",
    impact: "Shifted internet access from desks to everywhere. Created app economy ($935B). Changed commerce, media, social interaction, navigation, photography. 6.8 billion smartphone users today.",
    people: ["Steve Jobs", "Jony Ive"],
    connects: ["www", "cloud", "social-media"]
  },
  { id: "social-media", label: "Social\nMedia", year: 2004, category: "Software", color: "#f472b6",
    subtitle: "Facebook / Twitter — Networks of People",
    problem: "The web was mostly one-way publishing. Could people create and share content themselves, and connect with others in a network structure?",
    how: "Social networks model human connections as a graph. News Feed uses ranking algorithms. Engagement algorithms maximize time-on-site. Content recommendation is a machine learning problem.",
    math: "Social graph: G = (V, E)\n  V = users · E = friendships/follows\nFeed ranking: score = f(recency, engagement, affinity)\nNetwork effect: value ∝ n² (Metcalfe's Law)\nViralilty: R₀ (reproduction number) of content",
    impact: "Changed political discourse, revolutions, mental health, advertising, journalism, celebrity, and human connection. 4.9 billion social media users globally. Largest attention networks ever built.",
    people: ["Mark Zuckerberg", "Jack Dorsey", "Reid Hoffman"],
    connects: ["www", "mobile-internet", "machine-learning"]
  },

  // AI
  { id: "neural-nets", label: "Neural\nNetworks", year: 1958, category: "AI", color: "#a78bfa",
    subtitle: "Rosenblatt — The Perceptron",
    problem: "Could a machine learn from examples the way brains do, rather than being explicitly programmed with rules?",
    how: "The perceptron: a node with weighted inputs. Output = 1 if Σ(wᵢxᵢ) > threshold, else 0. Weights updated based on errors. A simple neuron that learned from data.",
    math: "Output: y = σ(Σ wᵢxᵢ + b)\nWeight update: wᵢ ← wᵢ + α(y_true - y_pred)xᵢ\nActivation: σ(z) = 1/(1+e^(-z)) (sigmoid)\n  or max(0,z) (ReLU)",
    impact: "Seed of deep learning. Modern neural networks are billions of perceptrons layered together. Every image recognition system, voice assistant, and LLM is built on this 1958 idea.",
    people: ["Frank Rosenblatt", "Warren McCulloch", "Walter Pitts"],
    connects: ["machine-learning", "deep-learning", "turing"]
  },
  { id: "machine-learning", label: "Machine\nLearning", year: 1980, category: "AI", color: "#a78bfa",
    subtitle: "Backpropagation — Teaching Networks to Learn",
    problem: "Perceptrons could only learn simple patterns (linearly separable). Could multi-layer networks learn complex patterns, and could they be trained efficiently?",
    how: "Backpropagation: compute error at output, use chain rule of calculus to propagate gradients backwards through each layer, update every weight. Rumelhart, Hinton, Williams formalized this in 1986.",
    math: "Forward: a^l = σ(W^l · a^(l-1) + b^l)\nLoss: L = Σ(ŷ - y)²\nBackward: ∂L/∂W^l = δ^l · (a^(l-1))ᵀ\nGradient descent: W ← W - α · ∂L/∂W",
    impact: "Made neural networks practically trainable. Every ML model trained today uses some variant of backpropagation. The $1.5 trillion AI industry traces back to this algorithm.",
    people: ["Geoffrey Hinton", "David Rumelhart", "Ronald Williams", "Yann LeCun"],
    connects: ["neural-nets", "deep-learning", "search", "cloud"]
  },
  { id: "deep-learning", label: "Deep\nLearning", year: 2012, category: "AI", color: "#a78bfa",
    subtitle: "AlexNet — The ImageNet Moment",
    problem: "Neural networks with many layers existed but were hard to train and didn't clearly outperform other methods. Could GPUs + big data + better architectures change this?",
    how: "AlexNet (2012) won ImageNet with 15.3% error vs 26.2% for the runner-up — an astonishing gap. Used: deep CNNs, GPU training, ReLU activations, dropout regularization. The 'deep learning era' began.",
    math: "CNN: convolution f(x) = (x * w)(t) = Σ x(τ)w(t-τ)\nParameters: AlexNet ≈ 60M · GPT-4 ≈ 1.76T\nImageNet: 1.2M images, 1000 classes\nAlexNet error: 15.3% → SOTA 2023: < 1%",
    impact: "Triggered the modern AI explosion. Every face recognition, object detection, medical imaging AI, voice recognition, and generative AI system uses deep learning architectures descended from this.",
    people: ["Geoffrey Hinton", "Alex Krizhevsky", "Ilya Sutskever"],
    connects: ["machine-learning", "neural-nets", "llm", "cloud"]
  },
  { id: "transformer", label: "Transformer\nArchitecture", year: 2017, category: "AI", color: "#a78bfa",
    subtitle: "Google — Attention is All You Need",
    problem: "Recurrent networks (LSTMs) processed language sequentially — slow and lost context over long sequences. Could a parallel architecture with 'attention' work better?",
    how: "Self-attention: every word attends to every other word simultaneously. Multi-head attention runs this in parallel across different representation spaces. No recurrence = massively parallelizable on GPUs.",
    math: "Attention(Q,K,V) = softmax(QKᵀ/√dₖ)V\n  Q=queries · K=keys · V=values\n  dₖ=key dimension (for scaling)\nPositional encoding: PE(pos,2i) = sin(pos/10000^(2i/d))",
    impact: "BERT, GPT, T5, LLaMA, Claude, Gemini — all transformers. Changed NLP completely. Now used in vision, audio, protein folding. The most impactful architecture in AI history.",
    people: ["Ashish Vaswani", "Noam Shazeer", "Jakob Uszkoreit", "Llion Jones"],
    connects: ["deep-learning", "llm"]
  },
  { id: "llm", label: "Large Language\nModels", year: 2020, category: "AI", color: "#a78bfa",
    subtitle: "GPT-3 — Language at Scale",
    problem: "Could a transformer trained on vast text learn not just language patterns but reasoning, coding, translation, and general problem-solving?",
    how: "Train a huge transformer on nearly all of the internet's text. Predict the next token, billions of times. Scale laws showed: bigger model + more data = dramatically better emergent capabilities.",
    math: "Scaling law: L(N,D) = Nᵅ × Dᵝ + const\nGPT-3: 175B parameters · 300B tokens training\nGPT-4: ~1.76T parameters (estimated)\nTokens: subword units ≈ 0.75 words each",
    impact: "ChatGPT reached 100M users in 60 days — fastest product adoption in history. Changing software development, writing, education, customer service, legal, medical, and research.",
    people: ["Ilya Sutskever", "Sam Altman", "Dario Amodei", "Alec Radford"],
    connects: ["transformer", "deep-learning", "cloud"]
  },
];

const LINKS = [
  // Math foundations
  { source: "binary", target: "boolean", strength: 0.8 },
  { source: "boolean", target: "turing", strength: 0.9 },
  { source: "turing", target: "eniac", strength: 0.9 },
  { source: "turing", target: "stored-program", strength: 0.8 },
  { source: "binary", target: "eniac", strength: 0.7 },
  { source: "info-theory", target: "packet-switching", strength: 0.8 },
  { source: "info-theory", target: "tcp-ip", strength: 0.7 },
  { source: "info-theory", target: "transistor", strength: 0.5 },
  // Computing chain
  { source: "eniac", target: "transistor", strength: 0.9 },
  { source: "eniac", target: "stored-program", strength: 0.8 },
  { source: "transistor", target: "integrated-circuit", strength: 0.95 },
  { source: "integrated-circuit", target: "moore", strength: 0.8 },
  { source: "integrated-circuit", target: "microprocessor", strength: 0.95 },
  { source: "moore", target: "microprocessor", strength: 0.7 },
  { source: "microprocessor", target: "personal-computer", strength: 0.9 },
  { source: "stored-program", target: "operating-sys", strength: 0.8 },
  { source: "personal-computer", target: "operating-sys", strength: 0.8 },
  { source: "operating-sys", target: "linux", strength: 0.9 },
  // Networking chain
  { source: "packet-switching", target: "arpanet", strength: 0.95 },
  { source: "arpanet", target: "tcp-ip", strength: 0.95 },
  { source: "arpanet", target: "email", strength: 0.8 },
  { source: "tcp-ip", target: "dns", strength: 0.8 },
  { source: "tcp-ip", target: "internet", strength: 0.95 },
  { source: "dns", target: "internet", strength: 0.7 },
  { source: "internet", target: "www", strength: 0.95 },
  { source: "www", target: "https", strength: 0.8 },
  { source: "www", target: "search", strength: 0.85 },
  { source: "internet", target: "linux", strength: 0.7 },
  { source: "linux", target: "cloud", strength: 0.8 },
  { source: "search", target: "cloud", strength: 0.7 },
  { source: "cloud", target: "machine-learning", strength: 0.8 },
  { source: "internet", target: "social-media", strength: 0.7 },
  { source: "www", target: "mobile-internet", strength: 0.8 },
  { source: "mobile-internet", target: "social-media", strength: 0.7 },
  // AI chain
  { source: "turing", target: "neural-nets", strength: 0.6 },
  { source: "neural-nets", target: "machine-learning", strength: 0.9 },
  { source: "machine-learning", target: "deep-learning", strength: 0.95 },
  { source: "deep-learning", target: "transformer", strength: 0.9 },
  { source: "transformer", target: "llm", strength: 0.95 },
  { source: "cloud", target: "deep-learning", strength: 0.7 },
  { source: "cloud", target: "llm", strength: 0.8 },
  { source: "search", target: "machine-learning", strength: 0.7 },
  { source: "social-media", target: "machine-learning", strength: 0.6 },
];

let allNodes = JSON.parse(JSON.stringify(NODES));
let allLinks = JSON.parse(JSON.stringify(LINKS));
let simulation, svg, linkSel, nodeSel, labelSel, zoom;
let currentYear = 2024;
let selectedNode = null;

const W = () => window.innerWidth;
const H = () => window.innerHeight - 52;

function init() {
  const container = d3.select('#graph');
  svg = container;

  zoom = d3.zoom()
    .scaleExtent([0.3, 3])
    .on('zoom', (e) => { g.attr('transform', e.transform); });
  svg.call(zoom);

  const g = svg.append('g').attr('id', 'main-g');

  // Defs
  const defs = svg.append('defs');
  defs.append('marker')
    .attr('id', 'arrow')
    .attr('viewBox', '0 -5 10 10')
    .attr('refX', 22).attr('refY', 0)
    .attr('markerWidth', 6).attr('markerHeight', 6)
    .attr('orient', 'auto')
    .append('path').attr('d', 'M0,-5L10,0L0,5').attr('fill', 'rgba(255,255,255,0.15)');

  // Links
  linkSel = g.append('g').attr('class', 'links')
    .selectAll('line')
    .data(allLinks)
    .enter().append('line')
    .attr('class', 'link')
    .attr('stroke', 'rgba(255,255,255,0.12)')
    .attr('stroke-width', d => d.strength * 1.5)
    .attr('marker-end', 'url(#arrow)');

  // Nodes
  const nodeG = g.append('g').attr('class', 'nodes')
    .selectAll('g')
    .data(allNodes)
    .enter().append('g')
    .attr('class', 'node-g')
    .attr('data-id', d => d.id)
    .style('cursor', 'pointer')
    .call(d3.drag()
      .on('start', dragstarted)
      .on('drag', dragged)
      .on('end', dragended))
    .on('click', (e, d) => { e.stopPropagation(); openPanel(d); })
    .on('mouseenter', (e, d) => showTooltip(e, d))
    .on('mousemove', (e) => moveTooltip(e))
    .on('mouseleave', hideTooltip);

  // Circle
  nodeG.append('circle')
    .attr('class', 'node-circle')
    .attr('r', d => getRadius(d))
    .attr('fill', d => d.color + '22')
    .attr('stroke', d => d.color)
    .attr('stroke-width', 1.5);

  // Year label (inside)
  nodeG.append('text')
    .attr('class', 'node-year')
    .attr('text-anchor', 'middle')
    .attr('dy', '-0.6em')
    .attr('font-size', '9px')
    .attr('fill', d => d.color)
    .attr('opacity', 0.7)
    .text(d => d.year);

  // Name label
  nodeG.append('text')
    .attr('class', 'node-label')
    .attr('text-anchor', 'middle')
    .attr('dy', '0.4em')
    .attr('font-size', '10px')
    .attr('font-weight', '500')
    .attr('fill', '#f0ede6')
    .each(function(d) {
      const parts = d.label.split('\n');
      const el = d3.select(this);
      if (parts.length > 1) {
        el.attr('dy', '-0.1em');
        parts.forEach((p, i) => {
          el.append('tspan')
            .attr('x', 0)
            .attr('dy', i === 0 ? 0 : '1.1em')
            .text(p);
        });
      } else {
        el.text(d.label);
      }
    });

  nodeSel = nodeG;

  // Simulation
  simulation = d3.forceSimulation(allNodes)
    .force('link', d3.forceLink(allLinks).id(d => d.id).distance(d => 120 / d.strength).strength(d => d.strength * 0.3))
    .force('charge', d3.forceManyBody().strength(-300))
    .force('center', d3.forceCenter(W() / 2, H() / 2))
    .force('collision', d3.forceCollide().radius(d => getRadius(d) + 20))
    .force('x', d3.forceX(W() / 2).strength(0.05))
    .force('y', d3.forceY(H() / 2).strength(0.05))
    .on('tick', ticked);

  svg.on('click', () => closePanel());
  updateCount();
}

function getRadius(d) {
  const connections = allLinks.filter(l =>
    (typeof l.source === 'object' ? l.source.id : l.source) === d.id ||
    (typeof l.target === 'object' ? l.target.id : l.target) === d.id
  ).length;
  return Math.max(22, Math.min(36, 16 + connections * 2.5));
}

function ticked() {
  linkSel
    .attr('x1', d => d.source.x)
    .attr('y1', d => d.source.y)
    .attr('x2', d => d.target.x)
    .attr('y2', d => d.target.y);

  nodeSel.attr('transform', d => `translate(${d.x},${d.y})`);
}

function dragstarted(e, d) {
  if (!e.active) simulation.alphaTarget(0.3).restart();
  d.fx = d.x; d.fy = d.y;
}
function dragged(e, d) { d.fx = e.x; d.fy = e.y; }
function dragended(e, d) {
  if (!e.active) simulation.alphaTarget(0);
  d.fx = null; d.fy = null;
}

function openPanel(d) {
  selectedNode = d;
  document.getElementById('p-category').textContent = d.category;
  document.getElementById('p-category').style.color = d.color;
  document.getElementById('p-year').textContent = d.year;
  document.getElementById('p-title').textContent = d.label.replace('\n', ' ');
  document.getElementById('p-subtitle').textContent = d.subtitle;

  // Highlight node
  d3.selectAll('.node-circle')
    .attr('stroke-width', n => n.id === d.id ? 3 : 1.5)
    .attr('fill', n => n.id === d.id ? d.color + '44' : n.color + '22');
  d3.selectAll('.link')
    .attr('stroke', l => {
      const sid = typeof l.source === 'object' ? l.source.id : l.source;
      const tid = typeof l.target === 'object' ? l.target.id : l.target;
      return (sid === d.id || tid === d.id) ? d.color : 'rgba(255,255,255,0.08)';
    })
    .attr('stroke-opacity', l => {
      const sid = typeof l.source === 'object' ? l.source.id : l.source;
      const tid = typeof l.target === 'object' ? l.target.id : l.target;
      return (sid === d.id || tid === d.id) ? 0.8 : 0.15;
    });

  const connectedIds = d.connects || [];
  const connectedNodes = allNodes.filter(n => connectedIds.includes(n.id));

  const body = document.getElementById('p-body');
  body.innerHTML = `
    <div class="panel-section">
      <div class="panel-section-label">the problem</div>
      <p>${d.problem}</p>
    </div>
    <div class="panel-section">
      <div class="panel-section-label">how it worked</div>
      <p>${d.how}</p>
      <div class="math-box">${d.math}</div>
    </div>
    <div class="panel-section">
      <div class="panel-section-label">why it mattered</div>
      <div class="impact-box">${d.impact}</div>
    </div>
    <div class="panel-section">
      <div class="panel-section-label">key people</div>
      <div>${(d.people || []).map(p => `<span class="person-chip">● ${p}</span>`).join('')}</div>
    </div>
    ${connectedNodes.length ? `
    <div class="panel-section">
      <div class="panel-section-label">led to / connected with</div>
      <div class="connected-nodes">
        ${connectedNodes.map(n => `<span class="conn-tag" onclick="jumpToNode('${n.id}')" style="border-color:${n.color}33;color:${n.color}">${n.label.replace('\n',' ')}</span>`).join('')}
      </div>
    </div>` : ''}
  `;

  document.getElementById('panel').classList.add('open');
}

function jumpToNode(id) {
  const node = allNodes.find(n => n.id === id);
  if (node) openPanel(node);
}

function closePanel() {
  document.getElementById('panel').classList.remove('open');
  selectedNode = null;
  d3.selectAll('.node-circle')
    .attr('stroke-width', 1.5)
    .attr('fill', d => d.color + '22');
  d3.selectAll('.link')
    .attr('stroke', 'rgba(255,255,255,0.12)')
    .attr('stroke-opacity', 0.3);
}

function filterByYear(val) {
  currentYear = parseInt(val);
  document.getElementById('year-display').textContent = val;
  d3.selectAll('.node-g').each(function(d) {
    const visible = d.year <= currentYear;
    d3.select(this).attr('opacity', visible ? 1 : 0.08).style('pointer-events', visible ? 'all' : 'none');
  });
  d3.selectAll('.link').each(function(d) {
    const sid = typeof d.source === 'object' ? d.source : allNodes.find(n => n.id === d.source);
    const tid = typeof d.target === 'object' ? d.target : allNodes.find(n => n.id === d.target);
    const visible = sid && tid && sid.year <= currentYear && tid.year <= currentYear;
    d3.select(this).attr('opacity', visible ? 0.3 : 0.03);
  });
  updateCount();
}

function filterNodes(query) {
  const q = query.toLowerCase();
  d3.selectAll('.node-g').each(function(d) {
    const match = !q || d.label.toLowerCase().includes(q) || d.category.toLowerCase().includes(q) || String(d.year).includes(q);
    d3.select(this).attr('opacity', match ? 1 : 0.1);
  });
}

function updateCount() {
  const visible = allNodes.filter(n => n.year <= currentYear).length;
  document.getElementById('node-count').textContent = `${visible} / ${allNodes.length} inventions`;
}

function zoomIn() { svg.transition().call(zoom.scaleBy, 1.4); }
function zoomOut() { svg.transition().call(zoom.scaleBy, 0.7); }
function resetZoom() { svg.transition().call(zoom.transform, d3.zoomIdentity.translate(0, 0).scale(1)); }

function showTooltip(e, d) {
  const tt = document.getElementById('tooltip');
  tt.textContent = `${d.label.replace('\n',' ')} · ${d.year} · ${d.category}`;
  tt.style.opacity = 1;
  moveTooltip(e);
}
function moveTooltip(e) {
  const tt = document.getElementById('tooltip');
  tt.style.left = (e.clientX + 12) + 'px';
  tt.style.top = (e.clientY - 30) + 'px';
}
function hideTooltip() {
  document.getElementById('tooltip').style.opacity = 0;
}

window.addEventListener('resize', () => {
  if (simulation) {
    simulation.force('center', d3.forceCenter(W() / 2, H() / 2))
              .force('x', d3.forceX(W() / 2).strength(0.05))
              .force('y', d3.forceY(H() / 2).strength(0.05))
              .alpha(0.3).restart();
  }
});

init();
