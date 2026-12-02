// Auto-generated from the web roadmap pages. Do not edit by hand.
export type RoadmapItem = { id: number; title: string; difficulty: string; link: string };
export type RoadmapGroup = { key: string; label: string; storagePrefix: string; items: RoadmapItem[] };

export const ROADMAP_CONTENT: Record<string, RoadmapGroup[]> = {
  "foundation": [
    {
      "key": "foundation-os",
      "label": "Operating Systems",
      "items": [
        {
          "id": 101,
          "title": "What is an Operating System and what are its primary functions?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/functions-of-operating-system/"
        },
        {
          "id": 102,
          "title": "Explain the difference between a process and a thread.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/videos/process-vs-threads-in-operating-system/"
        },
        {
          "id": 103,
          "title": "What are the various states of a process during its lifecycle?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/videos/process-states-in-operating-system/"
        },
        {
          "id": 104,
          "title": "What is a Process Control Block (PCB) and what information does it hold?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/process-control-block-in-os/"
        },
        {
          "id": 105,
          "title": "Explain Context Switching and the overheads associated with it.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/context-switch-in-operating-system/"
        },
        {
          "id": 106,
          "title": "What is CPU Scheduling and why is it necessary?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/videos/scheduling-algorithms-in-operating-system/"
        },
        {
          "id": 107,
          "title": "Explain First-Come, First-Served (FCFS) CPU scheduling algorithm.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/program-for-fcfs-cpu-scheduling-set-1/"
        },
        {
          "id": 108,
          "title": "Explain Shortest Job First (SJF) scheduling (Preemptive and Non-Preemptive).",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/shortest-job-first-or-sjf-cpu-scheduling/"
        },
        {
          "id": 109,
          "title": "Explain Round Robin (RR) CPU scheduling algorithm with time quanta.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/round-robin-scheduling-in-operating-system/"
        },
        {
          "id": 110,
          "title": "Explain Priority Scheduling and the problem of starvation (with aging solution).",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/starvation-and-aging-in-operating-systems/"
        },
        {
          "id": 111,
          "title": "What is Multi-level Queue and Multi-level Feedback Queue Scheduling?",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/operating-systems/difference-between-multilevel-queue-mlq-and-multi-level-feedback-queue-mlfq-cpu-scheduling-algorithms/"
        },
        {
          "id": 112,
          "title": "What is Inter-Process Communication (IPC)? Explain Shared Memory vs Message Passing.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/inter-process-communication-ipc/"
        },
        {
          "id": 113,
          "title": "What is the Critical Section Problem? What are the three requirements to solve it?",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/operating-systems/critical-section-in-synchronization/"
        },
        {
          "id": 114,
          "title": "Explain Peterson's Solution for two-process synchronization.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/videos/peterson-solution-in-operating-systems/"
        },
        {
          "id": 115,
          "title": "What are Mutexes and Semaphores? Explain Binary vs Counting Semaphores.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/mutex-vs-semaphore/"
        },
        {
          "id": 116,
          "title": "Explain the Producer-Consumer (Bounded Buffer) synchronization problem.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/operating-systems/producer-consumer-problem-using-semaphores-set-1/"
        },
        {
          "id": 117,
          "title": "Explain the Readers-Writers classic synchronization problem.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/operating-systems/readers-writers-problem-set-1-introduction-and-readers-preference-solution/"
        },
        {
          "id": 118,
          "title": "Explain the Dining Philosophers classic synchronization problem.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/operating-systems/dining-philosopher-problem-using-semaphores/"
        },
        {
          "id": 119,
          "title": "What is a Deadlock? What are the four necessary Coffman conditions for a deadlock?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/introduction-of-deadlock-in-operating-system/"
        },
        {
          "id": 120,
          "title": "Explain Resource Allocation Graphs (RAG) and how they detect deadlocks.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/resource-allocation-graph-rag-in-operating-system/"
        },
        {
          "id": 121,
          "title": "Explain Deadlock Avoidance and the Banker's Algorithm in detail.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dsa/bankers-algorithm-in-operating-system/"
        },
        {
          "id": 122,
          "title": "What are the methods for handling deadlocks (Prevention, Avoidance, Detection, Ignorance)?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/deadlock-prevention/"
        },
        {
          "id": 123,
          "title": "What is logical vs physical address space and what is the role of the MMU?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/logical-and-physical-address-in-operating-system/"
        },
        {
          "id": 124,
          "title": "Explain Contiguous Memory Allocation and Partition Allocation (First Fit, Best Fit, Worst Fit).",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/partition-allocation-methods-in-memory-management/"
        },
        {
          "id": 125,
          "title": "Explain Fragmentation (Internal vs External Fragmentation) and how compaction helps.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/difference-between-internal-and-external-fragmentation/"
        },
        {
          "id": 126,
          "title": "What is Paging? Explain page tables, pages, frames, and translation mechanisms.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/paging-in-operating-system/"
        },
        {
          "id": 127,
          "title": "What is a Translation Lookaside Buffer (TLB) and how does it speed up address translation?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/translation-lookaside-buffer-tlb-in-paging/"
        },
        {
          "id": 128,
          "title": "What is Hierarchical (Multi-level) Paging and Inverted Page Tables?",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/operating-systems/two-level-paging-and-multi-level-paging-in-os/"
        },
        {
          "id": 129,
          "title": "What is Segmentation? How is it different from Paging?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/difference-between-paging-and-segmentation/"
        },
        {
          "id": 130,
          "title": "What is Virtual Memory? Explain Demand Paging and Page Faults.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/what-is-demand-paging-in-operating-system/"
        },
        {
          "id": 131,
          "title": "Explain the FIFO (First-In-First-Out) Page Replacement Algorithm and Belady's Anomaly.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dsa/program-page-replacement-algorithms-set-2-fifo/"
        },
        {
          "id": 132,
          "title": "Explain the Optimal Page Replacement Algorithm (OPT/MIN).",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/optimal-page-replacement-algorithm/"
        },
        {
          "id": 133,
          "title": "Explain the Least Recently Used (LRU) Page Replacement Algorithm.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/videos/least-recently-used-lru-page-replacement-algorithm-in-os/"
        },
        {
          "id": 134,
          "title": "What is Thrashing? Explain working-set model and page-fault frequency to control thrashing.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/operating-systems/techniques-to-handle-thrashing/"
        },
        {
          "id": 135,
          "title": "What is a File System? Explain File allocation methods (Contiguous, Linked, Indexed).",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/file-allocation-methods/"
        },
        {
          "id": 136,
          "title": "Explain Directory Structures (Single level, Two-level, Tree-structured, Acyclic Graph).",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/structures-of-directory-in-operating-system/"
        },
        {
          "id": 137,
          "title": "What is Disk Scheduling? Explain FCFS and SSTF Disk Scheduling algorithms.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/disk-scheduling-algorithms/"
        },
        {
          "id": 138,
          "title": "Explain SCAN, C-SCAN, LOOK, and C-LOOK Disk Scheduling algorithms.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/scan-elevator-disk-scheduling-algorithms/"
        },
        {
          "id": 139,
          "title": "Explain Raid Levels (RAID 0, RAID 1, RAID 5, RAID 6, RAID 10) and their trade-offs.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/raid-redundant-arrays-of-independent-disks/"
        },
        {
          "id": 140,
          "title": "What are System Calls? Explain user mode vs kernel mode protection.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/introduction-of-system-call/"
        },
        {
          "id": 141,
          "title": "What is a Spooling and how does it differ from Buffering?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/difference-between-spooling-and-buffering/"
        },
        {
          "id": 142,
          "title": "What is the Fork System Call? Explain child and parent process creation.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/fork-system-call/"
        },
        {
          "id": 143,
          "title": "Explain Zombie processes vs Orphan processes in Linux.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/zombie-and-orphan-processes-in-c/"
        },
        {
          "id": 144,
          "title": "What is cache memory and explain temporal vs spatial locality.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/locality-of-reference-and-cache-operation-in-cache-memory/"
        },
        {
          "id": 145,
          "title": "Explain how virtual address is translated in a system with cache and TLB.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/operating-systems/translation-lookaside-buffer-tlb-in-paging/"
        },
        {
          "id": 146,
          "title": "What is dynamic loading vs dynamic linking and shared libraries?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/static-and-dynamic-linking-in-operating-systems/"
        },
        {
          "id": 147,
          "title": "Explain the working of UNIX Inodes and file lookup resolution.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/operating-systems/inode-in-operating-system/"
        },
        {
          "id": 148,
          "title": "What is memory-mapped I/O vs isolated I/O?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/memory-mapped-i-o-and-isolated-i-o/"
        },
        {
          "id": 149,
          "title": "What is DMA (Direct Memory Access) and why is it important?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/direct-memory-access-dma-in-computer-architecture/"
        },
        {
          "id": 150,
          "title": "Explain the difference between Monolithic, Microkernel, and Hybrid OS architectures.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/operating-systems/difference-between-microkernel-and-monolithic-kernel/"
        }
      ],
      "storagePrefix": "foundation-os-completed"
    },
    {
      "key": "foundation-cn",
      "label": "Computer Networks",
      "items": [
        {
          "id": 201,
          "title": "What is a Computer Network? Explain LAN, MAN, and WAN.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/types-of-area-networks-lan-man-and-wan/"
        },
        {
          "id": 202,
          "title": "Explain the OSI Reference Model and list its seven layers.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/osi-model-full-form-in-computer-networking/"
        },
        {
          "id": 203,
          "title": "Explain the TCP/IP Reference Model and compare it with the OSI Model.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/tcp-ip-model/"
        },
        {
          "id": 204,
          "title": "What is the difference between a Hub, Switch, and Router?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/difference-between-hub-switch-and-router/"
        },
        {
          "id": 205,
          "title": "What is MAC addressing and how does it differ from IP addressing?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/introduction-of-mac-address-in-computer-network/"
        },
        {
          "id": 206,
          "title": "What are transmission modes? Explain Simplex, Half-Duplex, and Full-Duplex.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/transmission-modes-in-computer-networks/"
        },
        {
          "id": 207,
          "title": "What is framing in the Data Link Layer? List the methods.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/framing-in-data-link-layer/"
        },
        {
          "id": 208,
          "title": "Explain Flow Control techniques (Stop and Wait, Sliding Window protocols).",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/stop-and-wait-arq/"
        },
        {
          "id": 209,
          "title": "Explain Go-Back-N (GBN) and Selective Repeat (SR) protocols.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/computer-networks/sliding-window-protocol-set-2-receiver-side/"
        },
        {
          "id": 210,
          "title": "What are the main error detection and correction techniques (Parity, checksum, CRC, Hamming code)?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/error-detection-in-computer-networks/"
        },
        {
          "id": 211,
          "title": "Explain the working of CSMA/CD used in Ethernet.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/carrier-sense-multiple-access-csma/"
        },
        {
          "id": 212,
          "title": "Explain the working of CSMA/CA used in Wireless Networks.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/collision-avoidance-in-wireless-networks/"
        },
        {
          "id": 213,
          "title": "What are IPv4 addresses and what are Classful vs Classless (CIDR) addressing?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/introduction-of-classful-ip-addressing/"
        },
        {
          "id": 214,
          "title": "Explain Subnetting and how to calculate subnet masks.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/computer-networks/introduction-to-subnetting/"
        },
        {
          "id": 215,
          "title": "What is the ARP (Address Resolution Protocol) and how does it work?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/arp-reverse-arprapr-inverse-arpinarp-and-proxy-arp/"
        },
        {
          "id": 216,
          "title": "Explain ICMP (Internet Control Message Protocol) and its use in ping/traceroute.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/internet-control-message-protocol-icmp/"
        },
        {
          "id": 217,
          "title": "What is DHCP (Dynamic Host Configuration Protocol) and explain the DORA process.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/dynamic-host-configuration-protocol-dhcp/"
        },
        {
          "id": 218,
          "title": "What is NAT (Network Address Translation) and why is it used (SNAT vs DNAT vs PAT)?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/network-address-translation-nat/"
        },
        {
          "id": 219,
          "title": "Explain the difference between Link State (OSPF) and Distance Vector (RIP) routing algorithms.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/computer-networks/difference-between-distance-vector-routing-and-link-state-routing/"
        },
        {
          "id": 220,
          "title": "What is BGP (Border Gateway Protocol) and when is it used?",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/computer-networks/border-gateway-protocol-bgp/"
        },
        {
          "id": 221,
          "title": "What is IPv6 and what are its key features compared to IPv4?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/internet-protocol-version-6-ipv6/"
        },
        {
          "id": 222,
          "title": "Explain the difference between TCP and UDP protocols.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/differences-between-tcp-and-udp/"
        },
        {
          "id": 223,
          "title": "Explain the TCP Three-Way Handshake connection establishment process.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/tcp-3-way-handshake-process/"
        },
        {
          "id": 224,
          "title": "Explain the TCP Connection Termination process (Four-Way Handshake).",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/tcp-connection-termination/"
        },
        {
          "id": 225,
          "title": "What is Flow Control in TCP? Explain the sliding window mechanism.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/tcp-flow-control/"
        },
        {
          "id": 226,
          "title": "Explain TCP Congestion Control (Slow Start, Congestion Avoidance, Fast Retransmit, Fast Recovery).",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/computer-networks/tcp-congestion-control/"
        },
        {
          "id": 227,
          "title": "What are TCP flags (SYN, ACK, FIN, RST, PSH, URG) and their functions?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/tcp-flags/"
        },
        {
          "id": 228,
          "title": "What is the DNS (Domain Name System) and explain iterative vs recursive query resolution.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/domain-name-system-dns-in-application-layer/"
        },
        {
          "id": 229,
          "title": "Explain HTTP vs HTTPS protocols in detail.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/html/explain-working-of-https/"
        },
        {
          "id": 230,
          "title": "Explain HTTP Request methods (GET, POST, PUT, DELETE, PATCH, OPTIONS).",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/http-request-methods/"
        },
        {
          "id": 231,
          "title": "Explain HTTP Status Codes (1xx, 2xx, 3xx, 4xx, 5xx) and common examples.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/http-status-codes/"
        },
        {
          "id": 232,
          "title": "What are cookies and sessions? How do they enable statefulness over stateless HTTP?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/http-cookies/"
        },
        {
          "id": 233,
          "title": "What is HTTP/2 and HTTP/3 (QUIC) and what improvements do they offer over HTTP/1.1?",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/computer-networks/http-1-1-vs-http-2-what-is-the-difference/"
        },
        {
          "id": 234,
          "title": "Explain the working of SMTP, POP3, and IMAP protocols for email.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/simple-mail-transfer-protocol-smtp/"
        },
        {
          "id": 235,
          "title": "What is FTP and SFTP, and how do they differ?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/file-transfer-protocol-ftp-in-application-layer/"
        },
        {
          "id": 236,
          "title": "What is Socket Programming? Explain TCP sockets vs UDP sockets.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/socket-programming-cc/"
        },
        {
          "id": 237,
          "title": "What is cryptography? Explain Symmetric vs Asymmetric encryption.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/difference-between-symmetric-and-asymmetric-key-encryption/"
        },
        {
          "id": 238,
          "title": "Explain the working of SSL/TLS handshake for securing connections.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/computer-networks/secure-socket-layer-ssl/"
        },
        {
          "id": 239,
          "title": "What are Digital Signatures and Digital Certificates? What is a CA (Certificate Authority)?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/digital-signatures-certificates/"
        },
        {
          "id": 240,
          "title": "What is a Firewall and what are Packet Filtering vs Stateful Inspection Firewalls?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/introduction-of-firewall-in-computer-network/"
        },
        {
          "id": 241,
          "title": "What is a VPN (Virtual Private Network) and how does it work?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/virtual-private-network-vpn-introduction/"
        },
        {
          "id": 242,
          "title": "Explain DDoS (Distributed Denial of Service) attacks and prevention strategies.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/deniel-service-prevention/"
        },
        {
          "id": 243,
          "title": "What is IP spoofing and ARP poisoning/spoofing?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/what-is-ip-spoofing/"
        },
        {
          "id": 244,
          "title": "Explain how Traceroute commands discover routers along a path.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/traceroute-command-in-linux-with-examples/"
        },
        {
          "id": 245,
          "title": "What is transmission delay, propagation delay, queuing delay, and processing delay?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/types-of-delays-in-computer-network/"
        },
        {
          "id": 246,
          "title": "What is a Proxy Server? Explain Forward Proxy vs Reverse Proxy.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/what-is-proxy-server/"
        },
        {
          "id": 247,
          "title": "What are network topologies? Explain Star, Mesh, Ring, and Bus topologies.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/types-of-network-topology/"
        },
        {
          "id": 248,
          "title": "What is Wi-Fi? Explain WPA2 and WPA3 security standards.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/computer-networks/introduction-of-wireless-security/"
        },
        {
          "id": 249,
          "title": "What is Port Forwarding and how is it used?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/what-is-port-forwarding/"
        },
        {
          "id": 250,
          "title": "What is Multiplexing? Explain FDM, TDM, and WDM in physical layer.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/computer-networks/multiplexing-frequency-division-and-time-division/"
        }
      ],
      "storagePrefix": "foundation-cn-completed"
    },
    {
      "key": "foundation-dbms",
      "label": "DBMS",
      "items": [
        {
          "id": 301,
          "title": "What is a Database Management System (DBMS) and what are its advantages over File Systems?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms/dbms-introduction/"
        },
        {
          "id": 302,
          "title": "Explain the 3-schema Architecture (Internal, Conceptual, External) and Data Independence.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms/three-schema-architecture/"
        },
        {
          "id": 303,
          "title": "What is an Entity-Relationship (ER) model? Explain Entity, Attribute, and Relationship.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms/introduction-of-er-model/"
        },
        {
          "id": 304,
          "title": "Explain weak entity sets and how they are represented in ER diagrams.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/weak-entity-sets-in-dbms/"
        },
        {
          "id": 305,
          "title": "Explain Super Key, Candidate Key, Primary Key, and Alternate Key.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms/types-of-keys-in-relational-model-candidate-super-primary-alternate-and-foreign/"
        },
        {
          "id": 306,
          "title": "What is a Foreign Key and how does it enforce Referential Integrity?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sql/foreign-key-constraint-in-sql/"
        },
        {
          "id": 307,
          "title": "Explain the differences between DDL, DML, DCL, and TCL commands in SQL.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sql/sql-ddl-dml-tcl-dcl/"
        },
        {
          "id": 308,
          "title": "What are Joins in SQL? Explain Inner, Left, Right, Full, and Self Joins.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/sql/sql-join-set-1-inner-left-right-and-full-joins/"
        },
        {
          "id": 309,
          "title": "What is the difference between WHERE and HAVING clauses in SQL?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sql/difference-between-where-and-having-clause/"
        },
        {
          "id": 310,
          "title": "Explain SQL Subqueries (Nested, Correlated Subqueries).",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/sql/sql-subquery/"
        },
        {
          "id": 311,
          "title": "What are SQL Common Table Expressions (CTEs) and recursive CTEs?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/sql/cte-in-sql/"
        },
        {
          "id": 312,
          "title": "Explain Window Functions in SQL (ROW_NUMBER, RANK, DENSE_RANK, LEAD, LAG).",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/sql/window-functions-in-sql/"
        },
        {
          "id": 313,
          "title": "What is Database Normalization and why is it performed?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms/introduction-of-database-normalization/"
        },
        {
          "id": 314,
          "title": "Explain First Normal Form (1NF) with examples.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms/first-normal-form-1nf/"
        },
        {
          "id": 315,
          "title": "Explain Second Normal Form (2NF) and the concept of Partial Dependency.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/second-normal-form-2nf/"
        },
        {
          "id": 316,
          "title": "Explain Third Normal Form (3NF) and the concept of Transitive Dependency.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/third-normal-form-3nf/"
        },
        {
          "id": 317,
          "title": "Explain Boyce-Codd Normal Form (BCNF) and how it differs from 3NF.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dbms/boyce-codd-normal-form-bcnf/"
        },
        {
          "id": 318,
          "title": "What is Fourth Normal Form (4NF) and Multivalued Dependency?",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dbms/multivalued-dependency-in-dbms/"
        },
        {
          "id": 319,
          "title": "What is Lossless Join Decomposition and Dependency Preservation?",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dbms/lossless-join-and-dependency-preserving-decomposition/"
        },
        {
          "id": 320,
          "title": "What are ACID properties in Database Transactions? Explain each.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms/acid-properties-in-dbms/"
        },
        {
          "id": 321,
          "title": "Explain transaction states and state transitions.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms/transaction-states-in-dbms/"
        },
        {
          "id": 322,
          "title": "What is Conflict Serializability and how is it tested using Precedence Graphs?",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dbms/conflict-serializability-in-dbms/"
        },
        {
          "id": 323,
          "title": "What is View Serializability and how does it compare to Conflict Serializability?",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dbms/view-serializability-in-dbms/"
        },
        {
          "id": 324,
          "title": "What are Concurrency Control problems (Dirty Read, Unrepeatable Read, Lost Update, Phantom Read)?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/concurrency-problems-in-dbms-transactions/"
        },
        {
          "id": 325,
          "title": "What is Transaction Isolation levels in SQL (Read Uncommitted, Read Committed, Repeatable Read, Serializable)?",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dbms/transaction-isolation-levels-dbms/"
        },
        {
          "id": 326,
          "title": "Explain Lock-Based Protocols: Shared (S) and Exclusive (X) locks.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/lock-based-concurrency-control-protocol-in-dbms/"
        },
        {
          "id": 327,
          "title": "Explain Two-Phase Locking (2PL), Strict 2PL, and Rigorous 2PL.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dbms/two-phase-locking-protocol/"
        },
        {
          "id": 328,
          "title": "Explain Timestamp-Ordering Protocol for concurrency control.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dbms/timestamp-based-concurrency-control/"
        },
        {
          "id": 329,
          "title": "How is Deadlock handled in transactions? Explain Wait-Die and Wound-Wait schemes.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dbms/deadlock-in-dbms/"
        },
        {
          "id": 330,
          "title": "What is Log-Based Recovery? Explain Deferred database modification vs Immediate modification.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/log-based-recovery-in-dbms/"
        },
        {
          "id": 331,
          "title": "What is the role of Checkpoints in database recovery systems?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/dbms-checkpoint/"
        },
        {
          "id": 332,
          "title": "What is Database Indexing and why does it speed up queries?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms/indexing-in-databases/"
        },
        {
          "id": 333,
          "title": "Explain Primary Index, Secondary Index, and Clustered Index.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/difference-between-clustered-and-non-clustered-index/"
        },
        {
          "id": 334,
          "title": "Explain B-Tree and B+ Tree indexing structures.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dsa/difference-between-b-tree-and-b-tree/"
        },
        {
          "id": 335,
          "title": "What is Hashing in DBMS? Explain Static vs Dynamic Hashing.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/hashing-in-dbms/"
        },
        {
          "id": 336,
          "title": "Explain the difference between SQL (Relational) and NoSQL (Non-Relational) databases.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms/sql-vs-nosql-which-one-is-better-to-use/"
        },
        {
          "id": 337,
          "title": "What is a View in SQL and what are Inline Views and Materialized Views?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/sql/sql-views/"
        },
        {
          "id": 338,
          "title": "What are Triggers in SQL and when should they be used?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/sql/sql-trigger-student-database/"
        },
        {
          "id": 339,
          "title": "What are Stored Procedures and how do they differ from SQL Functions?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sql/difference-between-stored-procedure-and-function-in-sql/"
        },
        {
          "id": 340,
          "title": "Explain SQL injection and standard practices to prevent it.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sql/sql-injection/"
        },
        {
          "id": 341,
          "title": "What is database sharding vs partitioning?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/database-sharding-a-system-design-concept/"
        },
        {
          "id": 342,
          "title": "What is replication? Explain Master-Slave and Master-Master replication.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/data-replication-in-dbms/"
        },
        {
          "id": 343,
          "title": "What is a Data Warehouse and how does it differ from an Operational Database (OLTP vs OLAP)?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms/difference-between-oltp-and-olap-in-dbms/"
        },
        {
          "id": 344,
          "title": "Explain the CAP Theorem and its application in distributed databases.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dbms/the-cap-theorem-in-dbms/"
        },
        {
          "id": 345,
          "title": "Explain the difference between DELETE, TRUNCATE, and DROP commands in SQL.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sql/difference-between-delete-drop-and-truncate/"
        },
        {
          "id": 346,
          "title": "What is Database Pooling (Connection Pooling) and why is it needed?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/what-is-database-connection-pooling/"
        },
        {
          "id": 347,
          "title": "Explain functional dependencies and how to find candidate keys using attribute closures.",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dbms/functional-dependency-and-attribute-closure/"
        },
        {
          "id": 348,
          "title": "What is RAID? Explain the major RAID levels and write performance.",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/operating-systems/raid-redundant-arrays-of-independent-disks/"
        },
        {
          "id": 349,
          "title": "Explain Star Schema vs Snowflake Schema in Data Warehouses.",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dbms/difference-between-star-schema-and-snowflake-schema/"
        },
        {
          "id": 350,
          "title": "What is a Cursor in SQL and when should we avoid using it?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sql/sql-cursor/"
        }
      ],
      "storagePrefix": "foundation-dbms-completed"
    }
  ],
  "system-design": [
    {
      "key": "system-design-hld-databases",
      "label": "Databases",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2001,
          "title": "Relational Databases",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2002,
          "title": "B+ Tree Indexing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2003,
          "title": "Understand node structure (internal vs leaf nodes)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2004,
          "title": "Understand branching factor",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2005,
          "title": "Understand disk I/O reduction logic",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2006,
          "title": "Clustered vs Non-Clustered Index",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2007,
          "title": "Storage layout difference",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2008,
          "title": "Performance implications",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2009,
          "title": "Covering Index",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2010,
          "title": "Understand index-only scan",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2011,
          "title": "When it avoids table lookup",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2012,
          "title": "Query Execution Plan",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2013,
          "title": "Read EXPLAIN output",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2014,
          "title": "Identify full table scan",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2015,
          "title": "Identify index scan",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2016,
          "title": "Write-Ahead Logging (WAL)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2017,
          "title": "Understand log-first write principle",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2018,
          "title": "Crash recovery flow",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2019,
          "title": "Checkpointing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2020,
          "title": "Why checkpoints exist",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2021,
          "title": "Trade-off between frequency & performance",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2022,
          "title": "ACID (Implementation Level)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2023,
          "title": "Atomicity via WAL",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2024,
          "title": "Consistency via constraints",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2025,
          "title": "Isolation via locking/MVCC",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2026,
          "title": "Durability via fsync",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2027,
          "title": "Locking vs MVCC",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2028,
          "title": "Read/write blocking behavior",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2029,
          "title": "Snapshot visibility",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2030,
          "title": "Isolation Levels",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2031,
          "title": "Dirty Read",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2032,
          "title": "Non-Repeatable Read",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2033,
          "title": "Phantom Read",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2034,
          "title": "MVCC Mechanics",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2035,
          "title": "Version chains",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2036,
          "title": "Snapshot creation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2037,
          "title": "Snapshot Isolation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2038,
          "title": "Repeatable Read vs Serializable",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2039,
          "title": "Write Skew Problem",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2040,
          "title": "Replication",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2041,
          "title": "Leader-Follower Architecture",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2042,
          "title": "Sync vs Async Replication",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2043,
          "title": "Replication Lag",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2044,
          "title": "Read-After-Write Consistency",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2045,
          "title": "Failover Process",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2046,
          "title": "Scaling Databases",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2047,
          "title": "Vertical Scaling",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2048,
          "title": "Horizontal Scaling",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2049,
          "title": "Read Replica Limits",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2050,
          "title": "Write Bottleneck",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2051,
          "title": "Cross-Region Replication Trade-offs",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2052,
          "title": "Strong vs Eventual Consistency",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2053,
          "title": "Sharding / Partitioning",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2054,
          "title": "Range-Based Sharding",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2055,
          "title": "Hash-Based Sharding",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2056,
          "title": "Directory-Based Sharding",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2057,
          "title": "Consistent Hashing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2058,
          "title": "Rebalancing Strategy",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2059,
          "title": "Hot Partition Issue",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2060,
          "title": "Cross-Shard Joins",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2061,
          "title": "Global Secondary Indexes",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2062,
          "title": "NoSQL",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2063,
          "title": "Key-Value Stores",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2064,
          "title": "Document Databases",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2065,
          "title": "Column Stores",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2066,
          "title": "Graph Databases",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2067,
          "title": "When to Prefer Each",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2068,
          "title": "Denormalization Trade-offs",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2069,
          "title": "Eventual Consistency Behavior",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2070,
          "title": "Secondary Index Limitations",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2071,
          "title": "Multi-Leader Conflicts",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2072,
          "title": "Split Brain",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-caching",
      "label": "Caching",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2073,
          "title": "Core Patterns",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2074,
          "title": "Cache-Aside",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2075,
          "title": "Write-Through",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2076,
          "title": "Write-Back",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2077,
          "title": "Write-Around",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2078,
          "title": "Cache Warming",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2079,
          "title": "TTL Strategy Design",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2080,
          "title": "Eviction Policies",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2081,
          "title": "LRU",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2082,
          "title": "LFU",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2083,
          "title": "FIFO",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2084,
          "title": "Random Eviction",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2085,
          "title": "Memory Fragmentation (Internal vs External)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2086,
          "title": "Consistency",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2087,
          "title": "Cache Invalidation Strategies",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2088,
          "title": "Double Delete Pattern",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2089,
          "title": "Stale Data Window",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2090,
          "title": "Read-After-Write Inconsistency",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2091,
          "title": "Failure Scenarios",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2092,
          "title": "Cache Stampede",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2093,
          "title": "Thundering Herd",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2094,
          "title": "Hot Key Problem",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2095,
          "title": "Cache Penetration",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2096,
          "title": "Cold Start Problem",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2097,
          "title": "Redis Internals",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2098,
          "title": "Single-Threaded Event Loop",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2099,
          "title": "Why Redis Is Fast",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2100,
          "title": "RDB Persistence",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2101,
          "title": "AOF Persistence",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2102,
          "title": "Replication Model",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2103,
          "title": "Sentinel",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2104,
          "title": "Cluster Mode",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2105,
          "title": "Slot-Based Sharding",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-async-processing",
      "label": "Async Processing",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2106,
          "title": "Messaging Fundamentals",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2107,
          "title": "At-Most-Once",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2108,
          "title": "At-Least-Once",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2109,
          "title": "Exactly-Once (Practical Meaning)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2110,
          "title": "Idempotency",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2111,
          "title": "Dead Letter Queue",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2112,
          "title": "Retry Strategies",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2113,
          "title": "Backpressure Handling",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2114,
          "title": "Kafka Internals",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2115,
          "title": "Topic Architecture",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2116,
          "title": "Partition Strategy",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2117,
          "title": "Partition Key Selection",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2118,
          "title": "Ordering Guarantees",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2119,
          "title": "Offset Management",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2120,
          "title": "Consumer Groups",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2121,
          "title": "Rebalancing Process",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2122,
          "title": "ISR (In-Sync Replicas)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2123,
          "title": "Leader Election",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2124,
          "title": "Retention Policies",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2125,
          "title": "Log Compaction",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2126,
          "title": "Pull Model Rationale",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2127,
          "title": "Failure Modes",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2128,
          "title": "Producer Retry Duplication",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2129,
          "title": "Consumer Crash Mid-Processing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2130,
          "title": "Broker Failure",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2131,
          "title": "Network Partition",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2132,
          "title": "Data Loss Scenarios",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-load-balancing-resiliency",
      "label": "Load Balancing & Resiliency",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2133,
          "title": "Load Balancers",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2134,
          "title": "L4 vs L7",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2135,
          "title": "Round Robin",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2136,
          "title": "Least Connections",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2137,
          "title": "Consistent Hashing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2138,
          "title": "Health Checks",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2139,
          "title": "Sticky Sessions",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2140,
          "title": "Circuit Breaker",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2141,
          "title": "Closed State",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2142,
          "title": "Open State",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2143,
          "title": "Half-Open State",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2144,
          "title": "Fail Fast Principle",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2145,
          "title": "Cascading Failure Prevention",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2146,
          "title": "Leader Election",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2147,
          "title": "Quorum Concept",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2148,
          "title": "Raft Basics",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2149,
          "title": "Heartbeats",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2150,
          "title": "Majority Consensus Logic",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-estimation-practice",
      "label": "Estimation Practice",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2151,
          "title": "QPS Estimation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2152,
          "title": "Storage Estimation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2153,
          "title": "Bandwidth Estimation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2154,
          "title": "Peak vs Average Traffic",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2155,
          "title": "Read/Write Ratio Impact",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2156,
          "title": "2-Minute Estimation Drill",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-api-design-principles",
      "label": "API Design Principles",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2157,
          "title": "When to use (gRPC vs REST)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2158,
          "title": "Protobuf advantages",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2159,
          "title": "REST best practices",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2160,
          "title": "Stateless",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2161,
          "title": "Uniform interface",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2162,
          "title": "HATEOAS",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2163,
          "title": "GraphQL vs REST",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2164,
          "title": "Over-fetching vs under-fetching",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2165,
          "title": "Versioning strategies",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2166,
          "title": "URL versioning",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2167,
          "title": "Header-based versioning",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2168,
          "title": "Query parameter versioning",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2169,
          "title": "Idempotency",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2170,
          "title": "Idempotency-Key header",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2171,
          "title": "Pagination",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2172,
          "title": "Offset-based pagination",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2173,
          "title": "Cursor-based pagination",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2174,
          "title": "Sorting & Filtering best practices",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2175,
          "title": "Server-side sorting",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2176,
          "title": "Multi-field sorting",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2177,
          "title": "Filtering with query params",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2178,
          "title": "Index optimization",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2179,
          "title": "Avoid over-fetching",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-dns-traffic-routing",
      "label": "DNS & Traffic Routing",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2180,
          "title": "DNS Resolution Flow",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2181,
          "title": "Recursive vs Iterative Resolution",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2182,
          "title": "Root → TLD → Authoritative flow",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2183,
          "title": "Role of DNS Resolver",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2184,
          "title": "DNS Caching Layers",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2185,
          "title": "Browser Cache",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2186,
          "title": "OS Cache",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2187,
          "title": "ISP Resolver Cache",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2188,
          "title": "TTL impact on freshness",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2189,
          "title": "Geo-based Routing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2190,
          "title": "Latency-based routing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2191,
          "title": "Geo DNS vs Anycast",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2192,
          "title": "DNS Load Balancing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2193,
          "title": "Round Robin DNS",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2194,
          "title": "Health check limitations",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2195,
          "title": "Failover challenges",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-cdn",
      "label": "CDN",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2196,
          "title": "CDN Architecture",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2197,
          "title": "Global edge network",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2198,
          "title": "Cache hierarchy",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2199,
          "title": "Edge vs Origin",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2200,
          "title": "Cache hit vs miss flow",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2201,
          "title": "Origin shielding",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2202,
          "title": "Push vs Pull CDN",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2203,
          "title": "Preload vs On-demand caching",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2204,
          "title": "Cache Strategies",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2205,
          "title": "Static vs Dynamic content caching",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2206,
          "title": "TTL tuning",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2207,
          "title": "Cache invalidation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2208,
          "title": "Performance Optimization",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2209,
          "title": "Latency reduction",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2210,
          "title": "Bandwidth savings",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-proxies",
      "label": "Proxies",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2211,
          "title": "Forward Proxy",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2212,
          "title": "Client-side proxying",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2213,
          "title": "Use cases (privacy, filtering)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2214,
          "title": "Reverse Proxy",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2215,
          "title": "Server-side proxying",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2216,
          "title": "Load distribution",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2217,
          "title": "Proxy vs Load Balancer",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2218,
          "title": "L7 overlap",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2219,
          "title": "Routing vs distribution",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2220,
          "title": "VPN vs Proxy",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2221,
          "title": "Encryption differences",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2222,
          "title": "Network-level vs app-level",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-core-distributed-system-characteristics",
      "label": "Core Distributed System Characteristics",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2223,
          "title": "Scalability",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2224,
          "title": "Horizontal scaling patterns",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2225,
          "title": "Auto-scaling triggers",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2226,
          "title": "Availability",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2227,
          "title": "SLA / SLO basics",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2228,
          "title": "Downtime impact",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2229,
          "title": "Latency vs Throughput",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2230,
          "title": "Tail latency (P99)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2231,
          "title": "Tradeoffs",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2232,
          "title": "Concurrency & Coordination",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2233,
          "title": "Locks vs lock-free systems",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2234,
          "title": "Distributed coordination basics",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2235,
          "title": "Observability",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2236,
          "title": "Metrics (CPU, memory, QPS)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2237,
          "title": "Logging",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2238,
          "title": "Tracing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2239,
          "title": "Resilience & Error Handling",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2240,
          "title": "Retry storms",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2241,
          "title": "Backoff strategies",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2242,
          "title": "Fault Tolerance",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2243,
          "title": "Redundancy strategies",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2244,
          "title": "Failover mechanisms",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-network-essentials",
      "label": "Network Essentials",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2245,
          "title": "HTTP vs HTTPS",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2246,
          "title": "TLS handshake basics",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2247,
          "title": "Certificate validation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2248,
          "title": "Encryption overhead vs security benefits",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2249,
          "title": "TCP vs UDP",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2250,
          "title": "Connection-oriented vs connectionless",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2251,
          "title": "Reliability (retransmission, ordering)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2252,
          "title": "Use cases (APIs vs streaming/gaming)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2253,
          "title": "HTTP Versions",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2254,
          "title": "HTTP/1.1: Head-of-line blocking",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2255,
          "title": "HTTP/1.1: Keep-alive connections",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2256,
          "title": "HTTP/2: Multiplexing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2257,
          "title": "HTTP/2: Header compression (HPACK)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2258,
          "title": "HTTP/3: QUIC over UDP",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2259,
          "title": "HTTP/3: Reduced latency (0-RTT)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2260,
          "title": "URL vs URI vs URN",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2261,
          "title": "URI as identifier",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2262,
          "title": "URL as locator",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2263,
          "title": "URN as name-based identifier",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-data-integrity-system-signals",
      "label": "Data Integrity & System Signals",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2264,
          "title": "Checksum",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2265,
          "title": "Data integrity verification",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2266,
          "title": "Corruption detection",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2267,
          "title": "Heartbeat Mechanism",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2268,
          "title": "Node liveness detection",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2269,
          "title": "Failure detection timing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2270,
          "title": "Leader–Follower Pattern",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2271,
          "title": "Write leader",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2272,
          "title": "Read replicas",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2273,
          "title": "Failover switching",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2274,
          "title": "Quorum Concept",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2275,
          "title": "Read quorum (R)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2276,
          "title": "Write quorum (W)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2277,
          "title": "R + W > N rule",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-security",
      "label": "Security",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2278,
          "title": "Authentication",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2279,
          "title": "Session-based auth",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2280,
          "title": "Token-based auth",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2281,
          "title": "Authorization",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2282,
          "title": "RBAC",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2283,
          "title": "ABAC",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2284,
          "title": "OAuth vs JWT",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2285,
          "title": "Token flow",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2286,
          "title": "Stateless authentication",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2287,
          "title": "Encryption",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2288,
          "title": "At rest",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2289,
          "title": "In transit (TLS)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2290,
          "title": "DDoS Protection",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2291,
          "title": "Rate limiting",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2292,
          "title": "Traffic filtering",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2293,
          "title": "CDN protection",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-distributed-file-systems",
      "label": "Distributed File Systems",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2294,
          "title": "DFS Architecture",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2295,
          "title": "Master node",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2296,
          "title": "Worker nodes",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2297,
          "title": "Storage Model",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2298,
          "title": "Block-based storage",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2299,
          "title": "File chunking",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2300,
          "title": "Replication",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2301,
          "title": "Multi-node redundancy",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2302,
          "title": "Data consistency",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2303,
          "title": "Fault Handling",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2304,
          "title": "Node failure recovery",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2305,
          "title": "Re-replication mechanisms",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-bloom-filters",
      "label": "Bloom Filters",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2306,
          "title": "Core Concept",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2307,
          "title": "Probabilistic membership check",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2308,
          "title": "Internal Working",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2309,
          "title": "Hash functions",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2310,
          "title": "Bit array mapping",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2311,
          "title": "Tradeoffs",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2312,
          "title": "False positives",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2313,
          "title": "No false negatives",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2314,
          "title": "Use Cases",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2315,
          "title": "Cache filtering",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2316,
          "title": "Database query optimization",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-real-time-communication",
      "label": "Real-Time Communication",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2317,
          "title": "Long Polling",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2318,
          "title": "Client waits for response",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2319,
          "title": "WebSockets",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2320,
          "title": "Full-duplex communication",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2321,
          "title": "Server-Sent Events (SSE)",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2322,
          "title": "One-way streaming",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2323,
          "title": "Tradeoffs",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2324,
          "title": "Scalability vs latency",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-hld-system-design-tradeoffs",
      "label": "System Design Tradeoffs",
      "storagePrefix": "system-design-hld-completed",
      "items": [
        {
          "id": 2325,
          "title": "CAP Theorem",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2326,
          "title": "Consistency vs Availability",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2327,
          "title": "Partition tolerance",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2328,
          "title": "PACELC Theorem",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2329,
          "title": "Latency vs Consistency tradeoff",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2330,
          "title": "Real-world Tradeoffs",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2331,
          "title": "Strong vs Eventual consistency",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2332,
          "title": "Cost vs performance",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 2333,
          "title": "Simplicity vs scalability",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-lld-week-1-oop-fundamentals-solid",
      "label": "Week 1 — OOP Fundamentals + SOLID",
      "storagePrefix": "system-design-lld-completed",
      "items": [
        {
          "id": 3001,
          "title": "Abstraction",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3002,
          "title": "Abstract classes",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3003,
          "title": "Interfaces",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3004,
          "title": "Implement abstraction from scratch in Java",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3005,
          "title": "Encapsulation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3006,
          "title": "Access modifiers",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3007,
          "title": "Data hiding",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3008,
          "title": "Implement encapsulation from scratch in Java",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3009,
          "title": "Inheritance",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3010,
          "title": "Types of inheritance in Java",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3011,
          "title": "Method overriding",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3012,
          "title": "Implement inheritance from scratch",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3013,
          "title": "Polymorphism",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3014,
          "title": "Compile-time polymorphism",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3015,
          "title": "Runtime polymorphism",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3016,
          "title": "Dynamic method dispatch",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3017,
          "title": "Object Relationships",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3018,
          "title": "Association",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3019,
          "title": "Aggregation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3020,
          "title": "Composition",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3021,
          "title": "Composition vs Inheritance",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3022,
          "title": "Implement same example using inheritance",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3023,
          "title": "Implement same example using composition",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3024,
          "title": "Compare trade-offs",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3025,
          "title": "Object Design Fundamentals",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3026,
          "title": "Identity vs state vs behavior",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3027,
          "title": "High cohesion",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3028,
          "title": "Low coupling",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3029,
          "title": "Immutability",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3030,
          "title": "Immutable objects",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3031,
          "title": "final keyword and immutability",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3032,
          "title": "Design an immutable class",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3033,
          "title": "Single Responsibility Principle",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3034,
          "title": "Identify SRP violation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3035,
          "title": "Refactor bad code",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3036,
          "title": "Design responsibilities correctly",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3037,
          "title": "Dependency Injection",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3038,
          "title": "Constructor injection",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3039,
          "title": "Dependency vs implementation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3040,
          "title": "Open/Closed Principle",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3041,
          "title": "Identify OCP violation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3042,
          "title": "Refactor bad code",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3043,
          "title": "Design for extension",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3044,
          "title": "Liskov Substitution Principle",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3045,
          "title": "Identify LSP violation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3046,
          "title": "Refactor bad code",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3047,
          "title": "Interface Segregation Principle",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3048,
          "title": "Identify ISP violation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3049,
          "title": "Split large interfaces",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3050,
          "title": "Dependency Inversion Principle",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3051,
          "title": "Identify DIP violation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3052,
          "title": "Depend on abstractions",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3053,
          "title": "Refactor bad code",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-lld-week-2-java-design-fundamentals-design-patterns",
      "label": "Week 2 — Java Design Fundamentals + Design Patterns",
      "storagePrefix": "system-design-lld-completed",
      "items": [
        {
          "id": 3054,
          "title": "Java Collections for LLD",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3055,
          "title": "List / Set / Map selection",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3056,
          "title": "HashMap internals relevant to LLD",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3057,
          "title": "Queue / Deque usage",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3058,
          "title": "equals() and hashCode()",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3059,
          "title": "Contract between equals and hashCode",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3060,
          "title": "Implement correctly for domain objects",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3061,
          "title": "Generics",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3062,
          "title": "Generic classes and methods",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3063,
          "title": "Bounded generics",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3064,
          "title": "Generics in reusable LLD components",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3065,
          "title": "Enums and Value Objects",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3066,
          "title": "Enums for domain states/types",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3067,
          "title": "Value object design",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3068,
          "title": "Exception and Error Design",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3069,
          "title": "Checked vs unchecked exceptions",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3070,
          "title": "Domain-specific exceptions",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3071,
          "title": "Failure handling in LLD",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3072,
          "title": "Interface Design",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3073,
          "title": "Small focused interfaces",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3074,
          "title": "Program to interfaces",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3075,
          "title": "Avoid unnecessary abstractions",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3076,
          "title": "Strategy Pattern",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3077,
          "title": "Payment methods — Card / UPI / Wallet",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3078,
          "title": "Add new strategy without modifying existing code",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3079,
          "title": "Identify when Strategy is appropriate",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3080,
          "title": "Factory Pattern",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3081,
          "title": "Multi-type entity creation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3082,
          "title": "Factory vs direct object creation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3083,
          "title": "Add a new entity type",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3084,
          "title": "Builder Pattern",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3085,
          "title": "Complex object construction",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3086,
          "title": "Optional parameters",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3087,
          "title": "Observer Pattern",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3088,
          "title": "Notification system",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3089,
          "title": "Observer registration/removal",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3090,
          "title": "Multiple observers",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3091,
          "title": "Decorator Pattern",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3092,
          "title": "Pizza / Coffee add-on pricing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3093,
          "title": "Stack multiple decorators",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3094,
          "title": "Singleton Pattern",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3095,
          "title": "Configuration manager",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3096,
          "title": "Thread-safe Singleton",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3097,
          "title": "Singleton drawbacks",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3098,
          "title": "Pattern Review",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3099,
          "title": "Choose pattern from requirements",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3100,
          "title": "Implement one pattern from memory",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3101,
          "title": "Explain alternatives and trade-offs",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-lld-week-3-lld-core-problems",
      "label": "Week 3 — LLD Core Problems",
      "storagePrefix": "system-design-lld-completed",
      "items": [
        {
          "id": 3102,
          "title": "Parking Lot",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3103,
          "title": "Requirements gathering",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3104,
          "title": "Identify entities and responsibilities",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3105,
          "title": "Identify relationships",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3106,
          "title": "Class design",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3107,
          "title": "Interfaces and abstractions",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3108,
          "title": "Implement core classes",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3109,
          "title": "Complete implementation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3110,
          "title": "Vehicle and parking spot types",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3111,
          "title": "Pricing / ticket handling",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3112,
          "title": "Vending Machine",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3113,
          "title": "Requirements",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3114,
          "title": "State identification",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3115,
          "title": "State transition design",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3116,
          "title": "State pattern implementation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3117,
          "title": "Inventory management",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3118,
          "title": "Payment and refund handling",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3119,
          "title": "State Machines",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3120,
          "title": "Identify states and transitions",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3121,
          "title": "Model invalid transitions",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3122,
          "title": "Elevator System",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3123,
          "title": "Requirements and constraints",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3124,
          "title": "Identify entities",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3125,
          "title": "Define elevator states",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3126,
          "title": "Class design",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3127,
          "title": "Request scheduling",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3128,
          "title": "Handle concurrent requests and edge cases",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-lld-week-4-advanced-lld-interview-practice",
      "label": "Week 4 — Advanced LLD + Interview Practice",
      "storagePrefix": "system-design-lld-completed",
      "items": [
        {
          "id": 3129,
          "title": "LRU Cache",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3130,
          "title": "Requirements",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3131,
          "title": "Identify required data structures",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3132,
          "title": "Design class structure",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3133,
          "title": "Data Structure Design",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3134,
          "title": "HashMap + Doubly Linked List",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3135,
          "title": "Maintain O(1) get and put",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3136,
          "title": "Complete implementation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3137,
          "title": "Eviction logic",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3138,
          "title": "Edge-case testing",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3139,
          "title": "Thread Safety",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3140,
          "title": "Identify shared mutable state",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3141,
          "title": "Design thread-safe cache access",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3142,
          "title": "Rate Limiter",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3143,
          "title": "Requirements and constraints",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3144,
          "title": "Token Bucket design",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3145,
          "title": "Token Bucket implementation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3146,
          "title": "Sliding Window design",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3147,
          "title": "Sliding Window implementation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3148,
          "title": "Compare Token Bucket vs Sliding Window",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3149,
          "title": "Concurrency Fundamentals",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3150,
          "title": "Race conditions",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3151,
          "title": "synchronized / locks",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3152,
          "title": "Atomic operations",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3153,
          "title": "Splitwise",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3154,
          "title": "Requirements",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3155,
          "title": "Identify entities and relationships",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3156,
          "title": "Design expense splitting model",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3157,
          "title": "Domain Modeling",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3158,
          "title": "Expense / User / Group / Balance",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3159,
          "title": "Different split strategies",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3160,
          "title": "Implement core functionality",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3161,
          "title": "Implement settlement",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3162,
          "title": "Handle equal / exact / percentage splits",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3163,
          "title": "Extensibility",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3164,
          "title": "Add new split strategy",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3165,
          "title": "Apply Strategy appropriately",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3166,
          "title": "Identify SOLID principles used",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3167,
          "title": "BookMyShow",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3168,
          "title": "Cold requirements gathering",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3169,
          "title": "Identify entities and relationships",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3170,
          "title": "Design class structure",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3171,
          "title": "Interview Simulation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3172,
          "title": "Design without preparation",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3173,
          "title": "Explain design decisions",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3174,
          "title": "Discuss scalability and concurrency concerns",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3175,
          "title": "Handle interviewer change requests",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3176,
          "title": "Final Review",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3177,
          "title": "OOP fundamentals",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3178,
          "title": "SOLID principles",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3179,
          "title": "Design patterns",
          "difficulty": "MEDIUM",
          "link": ""
        },
        {
          "id": 3180,
          "title": "LLD problem-solving approach",
          "difficulty": "MEDIUM",
          "link": ""
        }
      ]
    },
    {
      "key": "system-design-problems",
      "label": "System Design Problems",
      "storagePrefix": "system-design-problems-completed",
      "items": [
        {
          "id": 501,
          "title": "Designing a URL Shortening Service (TinyURL)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/how-to-design-a-url-shortening-service-like-tinyurl-system-design/"
        },
        {
          "id": 502,
          "title": "Designing Pastebin (Distributed text storage)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/design-a-document-sharing-service-like-pastebin/"
        },
        {
          "id": 503,
          "title": "Designing Instagram (Photo sharing & feed creation)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/system-design-instagram/"
        },
        {
          "id": 504,
          "title": "Designing Dropbox / Google Drive (Distributed file sync)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/design-a-distributed-file-storage-service-like-dropbox/"
        },
        {
          "id": 505,
          "title": "Designing Facebook Messenger / WhatsApp (Real-time chat)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/whatsapp-system-design/"
        },
        {
          "id": 506,
          "title": "Designing Twitter / X (Timeline generation & high write throughput)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/design-twitter-system-design/"
        },
        {
          "id": 507,
          "title": "Designing YouTube / Netflix (Video streaming at scale)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/system-design-netflix/"
        },
        {
          "id": 508,
          "title": "Designing Typeahead Suggestion (Search Autocomplete query service)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/design-a-search-autocomplete-system/"
        },
        {
          "id": 509,
          "title": "Designing an API Rate Limiter (Token bucket vs sliding window)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/design-an-api-rate-limiter/"
        },
        {
          "id": 510,
          "title": "Designing Twitter Search (Distributed text indexing)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/designing-twitter-search-system-design/"
        },
        {
          "id": 511,
          "title": "Designing a Web Crawler (Scalable web page fetching & parsing)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/design-a-web-crawler/"
        },
        {
          "id": 512,
          "title": "Designing Facebook Newsfeed (Feed aggregation & push/pull distribution)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/design-facebook-newsfeed-system-design/"
        },
        {
          "id": 513,
          "title": "Designing Yelp / Nearby Friends (Proximity Server & Quadtrees)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/designing-yelp-or-nearby-friends-proximity-server/"
        },
        {
          "id": 514,
          "title": "Designing Uber / Lyft Backend (Geospatial routing & matching)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/system-design-of-uber-app/"
        },
        {
          "id": 515,
          "title": "Designing Ticketmaster (High concurrency seats reservation)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/designing-ticketmaster-system-design/"
        },
        {
          "id": 516,
          "title": "YouTube Likes Counter (High-throughput sharded counters)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/design-a-highly-scalable-likes-counter-for-youtube/"
        },
        {
          "id": 517,
          "title": "Designing Reddit / HackerNews (Upvoting, rankings & nesting comments)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/designing-reddit-or-hackernews-system-design/"
        },
        {
          "id": 518,
          "title": "Designing a Notification Service (Push notification gateways)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/design-a-notification-service-system-design/"
        },
        {
          "id": 519,
          "title": "Designing Google Calendar (Scheduling, invites & multi-timezone booking)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/design-google-calendar-system-design/"
        },
        {
          "id": 520,
          "title": "Designing Recommendation System (Netflix Collaborative Filtering)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/designing-a-recommendation-system-system-design/"
        },
        {
          "id": 521,
          "title": "Designing Gmail / Email Service (SMTP, IMAP, & search indices)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/design-an-email-service-like-gmail/"
        },
        {
          "id": 522,
          "title": "Designing Google News (Clustering algorithms & scraping feeds)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/design-google-news-system-design/"
        },
        {
          "id": 523,
          "title": "Designing Unique ID Generator in Distributed Systems (Snowflake)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/design-a-unique-id-generator-in-distributed-systems/"
        },
        {
          "id": 524,
          "title": "Designing Code Judging System (LeetCode / execution sandbox)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/designing-an-online-judge-system-like-leetcode/"
        },
        {
          "id": 525,
          "title": "Designing a Payment System (Idempotency & transaction state machine)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/design-a-payment-system-system-design/"
        },
        {
          "id": 526,
          "title": "Designing Flash Sale System (High concurrency queue-based buying)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/how-to-design-a-flash-sale-system/"
        },
        {
          "id": 527,
          "title": "Designing Reminder Alert System (Distributed Cron & scheduler)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/designing-a-distributed-scheduler-or-reminder-service/"
        }
      ]
    }
  ],
  "backend": [
    {
      "key": "backend-java",
      "label": "Java Core & JVM",
      "items": [
        {
          "id": 601,
          "title": "OOP Concept: Inheritance in Java",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/inheritance-in-java/"
        },
        {
          "id": 602,
          "title": "OOP Concept: Polymorphism in Java",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/polymorphism-in-java/"
        },
        {
          "id": 603,
          "title": "OOP Concept: Encapsulation in Java",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/encapsulation-in-java/"
        },
        {
          "id": 604,
          "title": "OOP Concept: Abstraction in Java",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/abstraction-in-java-2/"
        },
        {
          "id": 605,
          "title": "Abstract Class vs Interface in Java",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/difference-between-abstract-class-and-interface-in-java/"
        },
        {
          "id": 606,
          "title": "Java Access Modifiers (private, default, protected, public)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/access-modifiers-java/"
        },
        {
          "id": 607,
          "title": "Method Overriding vs Method Overloading in Java",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/difference-between-method-overloading-and-method-overriding-in-java/"
        },
        {
          "id": 608,
          "title": "Constructor in Java & Constructor Chaining",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/constructors-in-java/"
        },
        {
          "id": 609,
          "title": "The \"this\" and \"super\" keywords in Java",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 610,
          "title": "String, StringBuffer, and StringBuilder in Java",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/string-vs-stringbuilder-vs-stringbuffer-in-java/"
        },
        {
          "id": 611,
          "title": "String Constant Pool (SCP) in Java",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/string-vs-stringbuilder-vs-stringbuffer-in-java/"
        },
        {
          "id": 612,
          "title": "Exception Handling: Checked vs Unchecked Exceptions",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/checked-vs-unchecked-exceptions-in-java/"
        },
        {
          "id": 613,
          "title": "Try-Catch-Finally block & Try-with-resources in Java",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 614,
          "title": "Custom Exceptions in Java",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 615,
          "title": "Java Collections Framework Overview",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/collections-in-java-2/"
        },
        {
          "id": 616,
          "title": "ArrayList vs LinkedList in Java",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/arraylist-vs-linkedlist-in-java/"
        },
        {
          "id": 617,
          "title": "HashSet vs TreeSet in Java",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/hashset-vs-treeset-in-java/"
        },
        {
          "id": 618,
          "title": "HashMap Internals & Hashing Collision resolution",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/internal-working-of-hashmap-java/"
        },
        {
          "id": 619,
          "title": "LinkedHashMap and WeakHashMap in Java",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 620,
          "title": "TreeMap and SortedMap in Java",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 621,
          "title": "Comparable vs Comparator in Java",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 622,
          "title": "Vector vs ArrayList in Java",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 623,
          "title": "Java Generics: Wildcards and Type Erasure",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/generics-in-java/"
        },
        {
          "id": 624,
          "title": "Multithreading: Lifecycle of a Thread in Java",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 625,
          "title": "Creating Threads: Runnable interface vs Thread class",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 626,
          "title": "Thread Synchronization & Lock Synchronization",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 627,
          "title": "Inter-thread Communication: wait(), notify(), and notifyAll()",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/inter-thread-communication-java/"
        },
        {
          "id": 628,
          "title": "Volatile Keyword in Java Memory Model",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/volatile-keyword-in-java/"
        },
        {
          "id": 629,
          "title": "ReentrantLock vs Synchronized block in Java",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 630,
          "title": "Thread Safety: AtomicVariables and CAS operations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 631,
          "title": "Executor Framework: ThreadPoolExecutor & ScheduledExecutorService",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 632,
          "title": "Callable vs Runnable in Java",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 633,
          "title": "Concurrent Collections: ConcurrentHashMap Internals",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/collections-in-java-2/"
        },
        {
          "id": 634,
          "title": "CopyOnWriteArrayList & BlockingQueue in Java",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/java-collections-framework/"
        },
        {
          "id": 635,
          "title": "Java Streams API: Intermediate vs Terminal Operations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/java-8-streams-with-examples/"
        },
        {
          "id": 636,
          "title": "JVM Architecture: ClassLoader, Memory Area & Execution Engine",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/jvm-works-jvm-architecture-explained/"
        },
        {
          "id": 637,
          "title": "Java ClassLoaders Hierarchy & Bootstrap ClassLoader",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/classloaders-in-java/"
        },
        {
          "id": 638,
          "title": "Garbage Collection Algorithms in Java (G1 vs CMS)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/garbage-collection-in-java/"
        },
        {
          "id": 639,
          "title": "Z Garbage Collector (ZGC) & low-latency GC design",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/advanced-java-tutorials/"
        },
        {
          "id": 640,
          "title": "Java Memory Model (JMM): Happens-Before relationship",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/java-memory-model-happens-before-relation/"
        },
        {
          "id": 641,
          "title": "Java Memory Tuning: Heap Size vs Stack Size setting",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/advanced-java-tutorials/"
        },
        {
          "id": 642,
          "title": "Java Serialization & Deserialization process",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/serialization-in-java/"
        },
        {
          "id": 643,
          "title": "The \"transient\" and \"volatile\" modifiers in serialization",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/advanced-java-tutorials/"
        },
        {
          "id": 644,
          "title": "Reflection API in Java: Dynamic class loading & method invocation",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/reflection-in-java/"
        },
        {
          "id": 645,
          "title": "Java Annotations: Custom runtime annotations creation",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/advanced-java-tutorials/"
        },
        {
          "id": 646,
          "title": "Functional Interfaces & Lambda expression compiler details",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/advanced-java-tutorials/"
        },
        {
          "id": 647,
          "title": "ForkJoinPool and Parallel Streams in Java",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/advanced-java-tutorials/"
        },
        {
          "id": 648,
          "title": "CompletableFuture in Java: Async programming primitives",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/completablefuture-in-java-with-examples/"
        },
        {
          "id": 649,
          "title": "Design Patterns: Singleton implementation (Double-checked locking)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/singleton-class-java/"
        },
        {
          "id": 650,
          "title": "Design Patterns: Factory vs Abstract Factory patterns in Java",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/advanced-java-tutorials/"
        }
      ],
      "storagePrefix": "backend-java-completed"
    },
    {
      "key": "backend-springboot",
      "label": "Spring Boot & Microservices",
      "items": [
        {
          "id": 701,
          "title": "Spring Framework Architecture & Modules overview",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/spring-boot-tutorial/"
        },
        {
          "id": 702,
          "title": "What is Dependency Injection (DI) & Inversion of Control (IoC)?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dependency-injection-in-spring/"
        },
        {
          "id": 703,
          "title": "Understanding ApplicationContext vs BeanFactory",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/difference-between-beanfactory-and-applicationcontext-in-spring/"
        },
        {
          "id": 704,
          "title": "Spring Bean Scopes (Singleton, Prototype, Request, Session)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/spring-bean-scopes/"
        },
        {
          "id": 705,
          "title": "Spring Bean Lifecycle: Initialization & Destruction phases",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-bean-life-cycle/"
        },
        {
          "id": 706,
          "title": "Spring Annotations: @Component, @Service, @Repository, @Controller",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-annotations/"
        },
        {
          "id": 707,
          "title": "Spring Dependency Injection: Constructor-based vs Setter-based",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dependency-injection-in-spring/"
        },
        {
          "id": 708,
          "title": "Spring Aspect Oriented Programming (AOP) core concepts",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-aop-tutorial-with-examples/"
        },
        {
          "id": 709,
          "title": "AOP: Pointcuts, Advices (Before, After, Around) & JoinPoints",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-aop-tutorial-with-examples/"
        },
        {
          "id": 710,
          "title": "Spring MVC Architecture: DispatcherServlet flow",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/spring-mvc-framework-tutorial/"
        },
        {
          "id": 711,
          "title": "Difference between @Controller and @RestController",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-tutorial/"
        },
        {
          "id": 712,
          "title": "@RequestMapping vs @GetMapping, @PostMapping annotations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-tutorial/"
        },
        {
          "id": 713,
          "title": "Handling Request parameters: @RequestParam, @PathVariable, @RequestBody",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/spring-boot-tutorial/"
        },
        {
          "id": 714,
          "title": "HTTP Status Codes Mapping: @ResponseStatus & ResponseEntity",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-tutorial/"
        },
        {
          "id": 715,
          "title": "Global Exception Handling: @ControllerAdvice & @ExceptionHandler",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/exception-handling-in-spring-boot/"
        },
        {
          "id": 716,
          "title": "Spring Boot Starters: What are they and how do they work?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/spring-boot-tutorial/"
        },
        {
          "id": 717,
          "title": "Spring Boot Auto-Configuration: How @EnableAutoConfiguration works",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-auto-configuration/"
        },
        {
          "id": 718,
          "title": "Spring Boot Configuration: application.properties vs application.yml",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-tutorial/"
        },
        {
          "id": 719,
          "title": "Spring Boot Profiles: Managing Environment-specific configs",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/spring-boot-tutorial/"
        },
        {
          "id": 720,
          "title": "Spring Data JPA: Entity mappings (@Entity, @Table, @Id)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-jpa-tutorial/"
        },
        {
          "id": 721,
          "title": "JPA Relationships: @OneToOne, @OneToMany, @ManyToOne, @ManyToMany",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-jpa-tutorial/"
        },
        {
          "id": 722,
          "title": "Spring Data JPA Repositories: JpaRepository vs CrudRepository",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/spring-boot-jpa-tutorial/"
        },
        {
          "id": 723,
          "title": "JPA Query Methods & @Query Annotation (JPQL vs Native SQL)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-jpa-tutorial/"
        },
        {
          "id": 724,
          "title": "JPA Pagination and Sorting mechanics",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-jpa-tutorial/"
        },
        {
          "id": 725,
          "title": "Understanding Spring Transaction Management (@Transactional)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/spring-transaction-management/"
        },
        {
          "id": 726,
          "title": "Transaction Isolation Levels and Propagation behaviors in Spring",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-tutorial/"
        },
        {
          "id": 727,
          "title": "JPA N+1 Query Problem & how to solve it (FetchType.LAZY vs EAGER)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-jpa-tutorial/"
        },
        {
          "id": 728,
          "title": "JPA Entity lifecycle states: Transient, Managed, Detached, Removed",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/spring-boot-jpa-tutorial/"
        },
        {
          "id": 729,
          "title": "Spring Security Core: SecurityFilterChain and Filter registration",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-security-tutorial/"
        },
        {
          "id": 730,
          "title": "User Authentication: AuthenticationManager and UserDetailsService",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-tutorial/"
        },
        {
          "id": 731,
          "title": "Token-Based Auth: Implementing JWT in Spring Boot Security",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/spring-security-tutorial/"
        },
        {
          "id": 732,
          "title": "Role-Based Access Control (RBAC) in Spring Security",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-security-tutorial/"
        },
        {
          "id": 733,
          "title": "Spring Security OAuth2 Client & Resource Server flow",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-security-tutorial/"
        },
        {
          "id": 734,
          "title": "Spring Boot Actuator: Monitoring endpoints (/health, /metrics)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/spring-boot-actuator/"
        },
        {
          "id": 735,
          "title": "Spring Boot Testing: @SpringBootTest, @WebMvcTest & MockMvc",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/spring-boot-tutorial/"
        },
        {
          "id": 736,
          "title": "Microservices Architecture principles & transition from Monolith",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-boot-microservices-tutorial/"
        },
        {
          "id": 737,
          "title": "Spring Cloud Eureka: Service Registry & Service Discovery",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-cloud-service-registration-and-discovery-using-eureka/"
        },
        {
          "id": 738,
          "title": "Spring Cloud Gateway: Routing, Filters & API Gateways",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-cloud-api-gateway/"
        },
        {
          "id": 739,
          "title": "Feign Client: Declarative REST clients in Spring Boot",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-cloud-declarative-rest-client-using-feign-client/"
        },
        {
          "id": 740,
          "title": "Load Balancing in Microservices: Spring Cloud LoadBalancer",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-boot-microservices-tutorial/"
        },
        {
          "id": 741,
          "title": "Fault Tolerance: Resilience4j Circuit Breaker patterns",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-boot-resilience4j-circuit-breaker/"
        },
        {
          "id": 742,
          "title": "Distributed Configuration Management: Spring Cloud Config Server",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-cloud-config-server-and-config-client/"
        },
        {
          "id": 743,
          "title": "Distributed Tracing: Spring Cloud Sleuth & Zipkin integration",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-boot-microservices-tutorial/"
        },
        {
          "id": 744,
          "title": "Event-Driven Microservices: Spring Cloud Stream & Kafka/RabbitMQ",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-boot-microservices-tutorial/"
        },
        {
          "id": 745,
          "title": "Database-per-Microservice pattern & data synchronization",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-boot-microservices-tutorial/"
        },
        {
          "id": 746,
          "title": "Saga Pattern in Distributed Transactions management",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/saga-design-pattern-in-microservices/"
        },
        {
          "id": 747,
          "title": "API Gateway Rate Limiting & Auth integration in Gateway",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-cloud-api-gateway/"
        },
        {
          "id": 748,
          "title": "Deploying Spring Boot: Dockerfile optimization for JVM",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/containerizing-spring-boot-application-using-docker/"
        },
        {
          "id": 749,
          "title": "Containerizing Spring Boot: Layered JARs & Spring Boot Maven plugin",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-boot-microservices-tutorial/"
        },
        {
          "id": 750,
          "title": "Deploying Spring Boot to Kubernetes: Pod resources & probes",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/spring-boot-microservices-tutorial/"
        }
      ],
      "storagePrefix": "backend-springboot-completed"
    }
  ],
  "frontend": [
    {
      "key": "frontend-javascript",
      "label": "JavaScript",
      "items": [
        {
          "id": 701,
          "title": "What is the Execution Context and what are its phases?",
          "difficulty": "EASY",
          "link": "https://javascript.info/closure"
        },
        {
          "id": 702,
          "title": "Understanding the Call Stack and how JS executes code",
          "difficulty": "MEDIUM",
          "link": "https://developer.mozilla.org/en-US/docs/Glossary/Call_stack"
        },
        {
          "id": 703,
          "title": "Lexical Scope vs Dynamic Scope in JavaScript",
          "difficulty": "HARD",
          "link": "https://javascript.info/closure"
        },
        {
          "id": 704,
          "title": "var vs let vs const: Scoping differences explained",
          "difficulty": "EASY",
          "link": "https://javascript.info/variables"
        },
        {
          "id": 705,
          "title": "Hoisting in JavaScript: Variables, functions, and the Temporal Dead Zone",
          "difficulty": "MEDIUM",
          "link": "https://developer.mozilla.org/en-US/docs/Glossary/Hoisting"
        },
        {
          "id": 706,
          "title": "Primitive Types vs Reference Types in JavaScript",
          "difficulty": "HARD",
          "link": "https://javascript.info/object-copy"
        },
        {
          "id": 707,
          "title": "Type Coercion: == vs === and how JS compares values",
          "difficulty": "EASY",
          "link": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness"
        },
        {
          "id": 708,
          "title": "Truthy and Falsy values: The complete list",
          "difficulty": "MEDIUM",
          "link": "https://developer.mozilla.org/en-US/docs/Glossary/Falsy"
        },
        {
          "id": 709,
          "title": "Function Declarations vs Function Expressions vs Arrow Functions",
          "difficulty": "HARD",
          "link": "https://javascript.info/function-expressions"
        },
        {
          "id": 710,
          "title": "Arrow Functions: Key differences beyond syntax (this, arguments, prototype)",
          "difficulty": "EASY",
          "link": "https://javascript.info/arrow-functions"
        },
        {
          "id": 711,
          "title": "IIFE (Immediately Invoked Function Expressions) and their use cases",
          "difficulty": "MEDIUM",
          "link": "https://developer.mozilla.org/en-US/docs/Glossary/IIFE"
        },
        {
          "id": 712,
          "title": "Closures in JavaScript: How they work and why they matter",
          "difficulty": "HARD",
          "link": "https://javascript.info/closure"
        },
        {
          "id": 713,
          "title": "The classic var vs let closure problem in loops with setTimeout",
          "difficulty": "EASY",
          "link": "https://javascript.info/variables"
        },
        {
          "id": 714,
          "title": "Understanding this keyword: Global, function, and method context",
          "difficulty": "MEDIUM",
          "link": "https://javascript.info/object-methods"
        },
        {
          "id": 715,
          "title": "call, apply, and bind: Explicit function binding",
          "difficulty": "HARD",
          "link": "https://javascript.info/bind"
        },
        {
          "id": 716,
          "title": "Prototype Chain and Prototypal Inheritance",
          "difficulty": "EASY",
          "link": "https://javascript.info/prototypes"
        },
        {
          "id": 717,
          "title": "__proto__ vs prototype: Clearing the confusion",
          "difficulty": "MEDIUM",
          "link": "https://javascript.info/prototypes"
        },
        {
          "id": 718,
          "title": "ES6 Classes: Syntactic sugar over prototypes",
          "difficulty": "HARD",
          "link": "https://javascript.info/prototypes"
        },
        {
          "id": 719,
          "title": "extends and super in JavaScript classes",
          "difficulty": "EASY",
          "link": "https://javascript.info/classes"
        },
        {
          "id": 720,
          "title": "Object Property Descriptors: writable, enumerable, configurable",
          "difficulty": "MEDIUM",
          "link": "https://javascript.info/"
        },
        {
          "id": 721,
          "title": "Object.freeze vs Object.seal vs Object.preventExtensions",
          "difficulty": "HARD",
          "link": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze"
        },
        {
          "id": 722,
          "title": "Shallow Copy vs Deep Copy: Spread, Object.assign, structuredClone",
          "difficulty": "EASY",
          "link": "https://javascript.info/object-copy"
        },
        {
          "id": 723,
          "title": "Destructuring Objects and Arrays with defaults",
          "difficulty": "MEDIUM",
          "link": "https://javascript.info/destructuring-assignment"
        },
        {
          "id": 724,
          "title": "Optional Chaining (?.) and Nullish Coalescing (??)",
          "difficulty": "HARD",
          "link": "https://javascript.info/optional-chaining"
        },
        {
          "id": 725,
          "title": "Array Methods Deep Dive: map, filter, reduce, find, some, every",
          "difficulty": "EASY",
          "link": "https://javascript.info/array-methods"
        },
        {
          "id": 726,
          "title": "The Event Loop: Call Stack, Microtask Queue, and Macrotask Queue",
          "difficulty": "MEDIUM",
          "link": "https://developer.mozilla.org/en-US/docs/Glossary/Call_stack"
        },
        {
          "id": 727,
          "title": "Execution Order: Synchronous code, Microtasks, and Macrotasks",
          "difficulty": "HARD",
          "link": "https://javascript.info/"
        },
        {
          "id": 728,
          "title": "Callbacks and the problem of Callback Hell",
          "difficulty": "EASY",
          "link": "https://javascript.info/"
        },
        {
          "id": 729,
          "title": "Promises: States, Chaining, and Error Propagation",
          "difficulty": "MEDIUM",
          "link": "https://javascript.info/promise-basics"
        },
        {
          "id": 730,
          "title": "Promise.all vs Promise.race vs Promise.allSettled vs Promise.any",
          "difficulty": "HARD",
          "link": "https://javascript.info/promise-api"
        },
        {
          "id": 731,
          "title": "async/await: How it desugars to Promises under the hood",
          "difficulty": "EASY",
          "link": "https://javascript.info/promise-basics"
        },
        {
          "id": 732,
          "title": "Error Handling in Async Code: try/catch and unhandled rejections",
          "difficulty": "MEDIUM",
          "link": "https://javascript.info/"
        },
        {
          "id": 733,
          "title": "CommonJS vs ES Modules: import/export differences",
          "difficulty": "HARD",
          "link": "https://javascript.info/modules-intro"
        },
        {
          "id": 734,
          "title": "Map and Set vs Object and Array: When to use which",
          "difficulty": "EASY",
          "link": "https://javascript.info/map-set"
        },
        {
          "id": 735,
          "title": "WeakMap and WeakSet: Purpose and garbage collection benefits",
          "difficulty": "MEDIUM",
          "link": "https://javascript.info/weakmap-weakset"
        },
        {
          "id": 736,
          "title": "Symbols in JavaScript: What they are and why they exist",
          "difficulty": "HARD",
          "link": "https://javascript.info/symbol"
        },
        {
          "id": 737,
          "title": "Iterators and the Iterator Protocol",
          "difficulty": "EASY",
          "link": "https://javascript.info/"
        },
        {
          "id": 738,
          "title": "Generators: function* and yield explained",
          "difficulty": "MEDIUM",
          "link": "https://javascript.info/generators"
        },
        {
          "id": 739,
          "title": "Garbage Collection in JavaScript: Mark-and-Sweep algorithm",
          "difficulty": "HARD",
          "link": "https://javascript.info/garbage-collection"
        },
        {
          "id": 740,
          "title": "Common Memory Leak Patterns in JavaScript",
          "difficulty": "EASY",
          "link": "https://javascript.info/"
        },
        {
          "id": 741,
          "title": "Debouncing vs Throttling: Concepts and implementation",
          "difficulty": "MEDIUM",
          "link": "https://javascript.info/settimeout-setinterval"
        },
        {
          "id": 742,
          "title": "Event Delegation, Bubbling, and Capturing",
          "difficulty": "HARD",
          "link": "https://javascript.info/event-delegation"
        },
        {
          "id": 743,
          "title": "Custom Error Classes: Extending the Error object",
          "difficulty": "EASY",
          "link": "https://javascript.info/classes"
        },
        {
          "id": 744,
          "title": "Currying and Partial Application in JavaScript",
          "difficulty": "MEDIUM",
          "link": "https://javascript.info/currying"
        },
        {
          "id": 745,
          "title": "Pure Functions and the concept of Side Effects",
          "difficulty": "HARD",
          "link": "https://medium.com/javascript-scene/master-the-javascript-interview-what-is-a-pure-function-d1c8d35d64e5"
        },
        {
          "id": 746,
          "title": "Implementing Polyfills: bind, call, apply, and Promise.all from scratch",
          "difficulty": "EASY",
          "link": "https://javascript.info/bind"
        },
        {
          "id": 747,
          "title": "Event Object Deep Dive: preventDefault, stopPropagation, stopImmediatePropagation",
          "difficulty": "HARD",
          "link": "https://developer.mozilla.org/en-US/docs/Web/API/Event"
        },
        {
          "id": 748,
          "title": "addEventListener options: capture, once, passive",
          "difficulty": "HARD",
          "link": "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"
        },
        {
          "id": 749,
          "title": "DOM Traversal and Manipulation basics (parentNode, childNodes, closest)",
          "difficulty": "HARD",
          "link": "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction"
        },
        {
          "id": 750,
          "title": "requestAnimationFrame vs setTimeout for animations",
          "difficulty": "HARD",
          "link": "https://javascript.info/settimeout-setinterval"
        },
        {
          "id": 751,
          "title": "Intersection Observer and Mutation Observer APIs",
          "difficulty": "HARD",
          "link": "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API"
        },
        {
          "id": 752,
          "title": "Fetch API: Request/Response objects, headers, and error handling",
          "difficulty": "HARD",
          "link": "https://javascript.info/fetch"
        },
        {
          "id": 753,
          "title": "AbortController: Cancelling fetch requests",
          "difficulty": "HARD",
          "link": "https://javascript.info/fetch-abort"
        },
        {
          "id": 754,
          "title": "CORS from a JavaScript perspective: Preflight requests, common errors",
          "difficulty": "HARD",
          "link": "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS"
        },
        {
          "id": 755,
          "title": "Cross-Site Scripting (XSS): How it happens and how JS code prevents it",
          "difficulty": "HARD",
          "link": "https://developer.mozilla.org/en-US/docs/Glossary/Cross-site_scripting"
        },
        {
          "id": 756,
          "title": "Prototype Pollution: What it is and how to guard against it",
          "difficulty": "HARD",
          "link": "https://javascript.info/prototypes"
        },
        {
          "id": 757,
          "title": "eval() and new Function(): Why they are dangerous",
          "difficulty": "HARD",
          "link": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/eval"
        },
        {
          "id": 758,
          "title": "Content Security Policy (CSP) basics as it relates to JS execution",
          "difficulty": "HARD",
          "link": "https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP"
        },
        {
          "id": 759,
          "title": "Array.at(), structuredClone(), and other recent ES additions",
          "difficulty": "HARD",
          "link": "https://javascript.info/"
        },
        {
          "id": 760,
          "title": "Logical Assignment Operators: ||=, &&=, ??=",
          "difficulty": "HARD",
          "link": "https://javascript.info/"
        },
        {
          "id": 761,
          "title": "Private Class Fields (#field) in JavaScript classes",
          "difficulty": "HARD",
          "link": "https://javascript.info/classes"
        },
        {
          "id": 762,
          "title": "Optional Catch Binding: try {} catch {} without an error param",
          "difficulty": "HARD",
          "link": "https://javascript.info/"
        },
        {
          "id": 763,
          "title": "Top-level await in ES Modules",
          "difficulty": "HARD",
          "link": "https://javascript.info/modules-intro"
        },
        {
          "id": 764,
          "title": "JIT Compilation Basics: How V8 optimizes JavaScript (hidden classes, inline caching)",
          "difficulty": "HARD",
          "link": "https://javascript.info/classes"
        },
        {
          "id": 765,
          "title": "Testing Fundamentals: Writing testable JS (pure functions, dependency injection)",
          "difficulty": "HARD",
          "link": "https://medium.com/javascript-scene/master-the-javascript-interview-what-is-a-pure-function-d1c8d35d64e5"
        },
        {
          "id": 766,
          "title": "Mocking in Jest/Vitest: Spies, mocks, and stubs explained",
          "difficulty": "HARD",
          "link": "https://jestjs.io/docs/mock-functions"
        },
        {
          "id": 767,
          "title": "Implement debounce and throttle from scratch",
          "difficulty": "ADVANCED",
          "link": "https://javascript.info/settimeout-setinterval"
        },
        {
          "id": 768,
          "title": "Implement Promise.all and Promise.race polyfills from scratch",
          "difficulty": "ADVANCED",
          "link": "https://javascript.info/promise-api"
        },
        {
          "id": 769,
          "title": "Implement bind, call, and apply polyfills from scratch",
          "difficulty": "ADVANCED",
          "link": "https://javascript.info/polyfills"
        },
        {
          "id": 770,
          "title": "Implement Deep Clone from scratch",
          "difficulty": "ADVANCED",
          "link": "https://javascript.info/"
        },
        {
          "id": 771,
          "title": "Implement curry from scratch",
          "difficulty": "ADVANCED",
          "link": "https://javascript.info/"
        },
        {
          "id": 772,
          "title": "Implement EventEmitter from scratch",
          "difficulty": "ADVANCED",
          "link": "https://javascript.info/"
        },
        {
          "id": 773,
          "title": "Implement Array.prototype.map and Array.prototype.reduce polyfills from scratch",
          "difficulty": "ADVANCED",
          "link": "https://javascript.info/prototypes"
        }
      ],
      "storagePrefix": "frontend-javascript-completed"
    },
    {
      "key": "frontend-react",
      "label": "React",
      "items": [
        {
          "id": 801,
          "title": "What is React and what are its key features?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 802,
          "title": "Understanding Virtual DOM and the Reconciliation process",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/reactjs-virtual-dom/"
        },
        {
          "id": 803,
          "title": "React Elements vs React Components",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 804,
          "title": "Functional Components vs Class Components in React",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 805,
          "title": "State vs Props in React: How data flows",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/reactjs-state-vs-props/"
        },
        {
          "id": 806,
          "title": "The React Component Lifecycle: Mounting, Updating, Unmounting",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/reactjs-lifecycle-of-components/"
        },
        {
          "id": 807,
          "title": "Handling Events in React & SyntheticEvent overview",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 808,
          "title": "Conditional Rendering in React: Ternary operators & short-circuiting",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 809,
          "title": "Understanding Lists & Keys in React: Why keys matter",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 810,
          "title": "Controlled vs Uncontrolled Components & ref usages",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 811,
          "title": "React Hooks: useState for state management",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/reactjs-usestate-hook/"
        },
        {
          "id": 812,
          "title": "React Hooks: useEffect & cleaning up side effects",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/reactjs-useeffect-hook/"
        },
        {
          "id": 813,
          "title": "React Hooks: useContext and sharing global state",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/reactjs-usecontext-hook/"
        },
        {
          "id": 814,
          "title": "React Hooks: useRef for persistent values and DOM access",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/reactjs-useref-hook/"
        },
        {
          "id": 815,
          "title": "React Hooks: useMemo for memoizing expensive calculations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-js-usememo-hook/"
        },
        {
          "id": 816,
          "title": "React Hooks: useCallback for preventing function recreation",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/react-usecallback-hook/"
        },
        {
          "id": 817,
          "title": "React Hooks: useReducer for complex state machines",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 818,
          "title": "Writing Custom Hooks in React for code reuse",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 819,
          "title": "Rules of Hooks in React: Execution order constraints",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 820,
          "title": "Forms Handling in React: Handling multiple inputs",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 821,
          "title": "React Context API vs Prop Drilling",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 822,
          "title": "Error Boundaries in React Class Components",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 823,
          "title": "React Fragments: Why they are used over extra divs",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 824,
          "title": "Higher-Order Components (HOC) pattern in React",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 825,
          "title": "Render Props pattern in React",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 826,
          "title": "React.memo for performance optimization",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-memo/"
        },
        {
          "id": 827,
          "title": "Code Splitting in React using React.lazy and Suspense",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/reactjs-suspense/"
        },
        {
          "id": 828,
          "title": "Strict Mode in React: What features it flags",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 829,
          "title": "Lifting State Up: Sharing state between siblings",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 830,
          "title": "CSS in React: Inline styles, CSS Modules & TailwindCSS integration",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-hooks-tutorial/"
        },
        {
          "id": 831,
          "title": "Next.js Overview: Why Next.js over vanilla React?",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-tutorials/"
        },
        {
          "id": 832,
          "title": "Next.js Routing: App Router (folders structure) vs Pages Router",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-app-routing-system/"
        },
        {
          "id": 833,
          "title": "React Server Components (RSC) vs Client Components",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/react-server-components/"
        },
        {
          "id": 834,
          "title": "Data Fetching in Server Components: fetch() cache options",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/react-server-components/"
        },
        {
          "id": 835,
          "title": "Server-Side Rendering (SSR) vs Static Site Generation (SSG) in Next.js",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-tutorials/"
        },
        {
          "id": 836,
          "title": "Incremental Static Regeneration (ISR) mechanics in Next.js",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/incremental-static-regeneration-isr-in-next-js/"
        },
        {
          "id": 837,
          "title": "Dynamic Routing and Route Parameters in Next.js App Router",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-app-routing-system/"
        },
        {
          "id": 838,
          "title": "Special files in Next.js: layout.js, template.js, loading.js, error.js",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-tutorials/"
        },
        {
          "id": 839,
          "title": "Route Handlers (API Routes) in Next.js App Router",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-app-routing-system/"
        },
        {
          "id": 840,
          "title": "Server Actions in Next.js: Mutating data directly from form submit",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-tutorials/"
        },
        {
          "id": 841,
          "title": "Next.js Optimizations: next/image, next/font, and next/script",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-tutorials/"
        },
        {
          "id": 842,
          "title": "State Management: Redux Toolkit core (Store, Slice, Actions, Reducers)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/redux-toolkit-tutorial/"
        },
        {
          "id": 843,
          "title": "State Management: Zustand for lightweight global state",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-tutorials/"
        },
        {
          "id": 844,
          "title": "State Management: React Query (TanStack Query) for server state caching",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/react-query-tutorial/"
        },
        {
          "id": 845,
          "title": "Optimizing Web Vitals (LCP, FID, CLS) in React & Next.js applications",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-tutorials/"
        },
        {
          "id": 846,
          "title": "SEO Best Practices in Next.js: Metadata APIs and sitemaps generation",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-seo/"
        },
        {
          "id": 847,
          "title": "Internationalization (i18n) routing in Next.js",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-tutorials/"
        },
        {
          "id": 848,
          "title": "React Testing: React Testing Library & Jest setups",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-tutorials/"
        },
        {
          "id": 849,
          "title": "Component Testing: Mocking props, API calls & user interactions",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-tutorials/"
        },
        {
          "id": 850,
          "title": "Deploying React & Next.js to Vercel, Netlify, or Docker container",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-tutorials/"
        }
      ],
      "storagePrefix": "frontend-react-completed"
    },
    {
      "key": "frontend-nextjs",
      "label": "Next.js",
      "items": [
        {
          "id": 851,
          "title": "Next.js Foundations: Evolution from client-side React to Server-First Frameworks",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/nextjs-introduction/"
        },
        {
          "id": 852,
          "title": "Page Router vs App Router layout paradigms and directory routing structures",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/next-js-app-routing-system/"
        },
        {
          "id": 853,
          "title": "React Server Components (RSC) vs Client Components (RCC) execution model and serialization boundaries",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-server-components/"
        },
        {
          "id": 854,
          "title": "Server-Side Rendering (SSR): request-time rendering flow and hydration lifecycle",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/difference-between-ssr-and-ssg-in-next-js/"
        },
        {
          "id": 855,
          "title": "Static Site Generation (SSG): build-time pre-rendering and server delivery advantages",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/difference-between-ssr-and-ssg-in-next-js/"
        },
        {
          "id": 856,
          "title": "Dynamic Rendering: automatic detection of dynamic functions (cookies(), headers(), searchParams)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/nextjs-dynamic-routes/"
        },
        {
          "id": 857,
          "title": "Custom layouts (layout.js) vs nested pages (page.js) and structural rendering",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/next-js-app-routing-system/"
        },
        {
          "id": 858,
          "title": "Templates (template.js): DOM node recreation, state resets, and page animations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/templates-in-nextjs/"
        },
        {
          "id": 859,
          "title": "Static Route Generation: using generateStaticParams() to pre-render dynamic segments",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/nextjs-generatestaticparams/"
        },
        {
          "id": 860,
          "title": "Dynamic Routing: catch-all ([[...slug]]) and optional catch-all routing patterns",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/next-js-dynamic-routing/"
        },
        {
          "id": 861,
          "title": "Route Handlers: custom API endpoints creation (GET, POST, PUT, DELETE) inside App Router",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/route-handlers-in-next-js/"
        },
        {
          "id": 862,
          "title": "Parallel Routes (@folder): rendering multiple pages conditionally in the same layout",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-parallel-routes/"
        },
        {
          "id": 863,
          "title": "Intercepting Routes ((.)folder): contextual route overlays and modals routing",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-intercepting-routes/"
        },
        {
          "id": 864,
          "title": "Suspense-based Streaming: progressive page rendering, chunked HTML transfers, and skeletons",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/reactjs-suspense/"
        },
        {
          "id": 865,
          "title": "Built-in error handling: localizing exceptions via error.js and global-error.js",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/next-js-error-handling/"
        },
        {
          "id": 866,
          "title": "Server Actions: executing secure server-side logic from form actions without API routes",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/server-actions-in-next-js/"
        },
        {
          "id": 867,
          "title": "Server Actions: Progressive enhancement and optimistic UI updates using useOptimistic hook",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/react-useoptimistic-hook/"
        },
        {
          "id": 868,
          "title": "Form Validation: schema verification (Zod/HookForm) inside Server Actions and returning errors",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-form-validation/"
        },
        {
          "id": 869,
          "title": "Route Middleware: intercepts requests, handles redirects, rewrites, and CORS headers",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/next-js-middleware/"
        },
        {
          "id": 870,
          "title": "Internationalized (i18n) routing: dynamic locale resolution and subpath routing",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/internationalization-i18n-in-next-js/"
        },
        {
          "id": 871,
          "title": "next/image Component: layout shifts prevention, modern format encoding, srcSets generation",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/next-js-image-component/"
        },
        {
          "id": 872,
          "title": "next/font Component: zero Cumulative Layout Shift (CLS) font loading, Google/local font caching",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/next-js-font-optimization/"
        },
        {
          "id": 873,
          "title": "next/script Component: script loading strategies (beforeInteractive, afterInteractive, lazyOnload)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/nextjs-script-component/"
        },
        {
          "id": 874,
          "title": "Advanced Caching: Request Memoization (deduplicating fetch requests within a single render pass)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/nextjs-caching/"
        },
        {
          "id": 875,
          "title": "Advanced Caching: Data Cache (persisting fetch data across requests and user sessions)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/nextjs-caching/"
        },
        {
          "id": 876,
          "title": "Advanced Caching: Full Route Cache (caching static HTML & RSC payload at build/revalidation time)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/nextjs-caching/"
        },
        {
          "id": 877,
          "title": "Advanced Caching: Router Cache (client-side memory cache of routes during navigation)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/nextjs-caching/"
        },
        {
          "id": 878,
          "title": "Incremental Static Regeneration (ISR): Time-based revalidation and on-demand cache purge",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/incremental-static-regeneration-isr-in-next-js/"
        },
        {
          "id": 879,
          "title": "Database connectivity: server-side pooling and prisma/mongoose clients instantiation in RSCs",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/connecting-next-js-to-mongodb/"
        },
        {
          "id": 880,
          "title": "Security: preventing SQL Injection, Cross-Site Scripting (XSS), and Cross-Site Request Forgery (CSRF)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/next-js-security/"
        },
        {
          "id": 881,
          "title": "Metadata API: dynamic title, description, open graph tags generation in layout/page headers",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/nextjs-metadata/"
        },
        {
          "id": 882,
          "title": "Draft Mode: previewing unpublished CMS content dynamically by bypassing caching",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/next-js-draft-mode/"
        },
        {
          "id": 883,
          "title": "Next.js Configurations: custom redirects, rewrites, headers, and webpack adjustments in next.config.js",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/next-js-configuration/"
        },
        {
          "id": 884,
          "title": "Standalone build mode: compiling Next.js into a minimal production-ready server folder",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/deploying-next-js-application/"
        },
        {
          "id": 885,
          "title": "Deployment: Vercel serverless functions vs hosting inside self-managed Docker containers",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/deploying-next-js-application/"
        },
        {
          "id": 886,
          "title": "Web Vitals tracking: profiling and reporting LCP, FID, CLS, and INP metrics in Next.js",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/react-web-vitals/"
        },
        {
          "id": 887,
          "title": "Next.js testing setup: configuring Jest, React Testing Library, and testing API route handlers",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/next-js-testing/"
        },
        {
          "id": 888,
          "title": "Server Component Mocking: testing server actions and RSC inputs with mock databases",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/nextjs-mocking/"
        },
        {
          "id": 889,
          "title": "Third-party integrations: configuring MSW (Mock Service Worker) for API mock testing",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/mock-service-worker-msw/"
        },
        {
          "id": 890,
          "title": "Dynamic imports: code-splitting using next/dynamic and bundle chunk optimization",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/code-splitting-in-reactjs/"
        },
        {
          "id": 891,
          "title": "Middleware Authentication: validating session tokens and redirecting unauthenticated traffic",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/next-js-middleware/"
        },
        {
          "id": 892,
          "title": "Next.js Monorepo architectures: setting up workspaces using Turborepo and pnpm",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/turborepo-monorepo-setup/"
        },
        {
          "id": 893,
          "title": "Build caching: optimizing compilation pipelines with remote caching in Turborepo",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/turborepo-monorepo-setup/"
        },
        {
          "id": 894,
          "title": "Dynamic routing fallback: configuring fallback: true vs fallback: blocking in Page Router",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/next-js-dynamic-routing/"
        },
        {
          "id": 895,
          "title": "Dynamic imports: load-on-demand patterns for modular component assets",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/code-splitting-in-reactjs/"
        },
        {
          "id": 896,
          "title": "Security headers: configuring CSP (Content Security Policy), HSTS, and X-Content-Type-Options",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/next-js-security/"
        },
        {
          "id": 897,
          "title": "Edge Runtime: executing light, fast middleware and APIs on Vercel Edge networks",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/nextjs-edge-runtime/"
        },
        {
          "id": 898,
          "title": "Vercel KV and Vercel Postgres integration inside server routes and actions",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/nextjs-integration/"
        },
        {
          "id": 899,
          "title": "Route Segments configs: configuring revalidate, dynamic, fetchCache, and preferredRegion",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/nextjs-route-segment-configs/"
        },
        {
          "id": 900,
          "title": "Next.js Schema migrations: coordinating DB schemas update alongside zero-downtime server updates",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/database-migrations/"
        }
      ],
      "storagePrefix": "frontend-nextjs-completed"
    },
    {
      "key": "frontend-mfe",
      "label": "MicroFrontends",
      "items": [
        {
          "id": 901,
          "title": "Introduction to MicroFrontends (MFE): monolithic UI decomposition and architectural pros/cons",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/micro-frontend-architecture/"
        },
        {
          "id": 902,
          "title": "Integration Strategies: Build-time (npm packages/submodules) vs Run-time (dynamic script loads/iframes)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/micro-frontend-integration-techniques/"
        },
        {
          "id": 903,
          "title": "Orchestration: client-side orchestrators, server-side layouts, and route handlers",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/micro-frontend-integration-techniques/"
        },
        {
          "id": 904,
          "title": "Webpack Module Federation: core concepts of Host, Remote, Container, and Shared packages",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/webpack-module-federation/"
        },
        {
          "id": 905,
          "title": "Module Federation: configuring ModuleFederationPlugin inside standard webpack configurations",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/webpack-module-federation/"
        },
        {
          "id": 906,
          "title": "Dynamically loaded remotes: loading remote entry points at runtime based on environment variables",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/webpack-module-federation/"
        },
        {
          "id": 907,
          "title": "Single-SPA Framework: orchestrating independent apps, lifecycles, and layout engines",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/single-spa-micro-frontend-framework/"
        },
        {
          "id": 908,
          "title": "Single-SPA applications: implementing bootstrap, mount, and unmount lifecycles",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/single-spa-lifecycles/"
        },
        {
          "id": 909,
          "title": "Single-SPA parcels: rendering independent, framework-agnostic micro-UIs dynamically",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/single-spa-lifecycles/"
        },
        {
          "id": 910,
          "title": "SystemJS & Import Maps: loading ES modules dynamically in the browser without bundler compilation",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/systemjs-in-micro-frontends/"
        },
        {
          "id": 911,
          "title": "Library Sharing: singleton package configurations (React, React-DOM) under Module Federation",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/sharing-libraries-in-micro-frontends/"
        },
        {
          "id": 912,
          "title": "Version mismatch: handling shared library incompatibilities using semantic versioning rules",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/sharing-libraries-in-micro-frontends/"
        },
        {
          "id": 913,
          "title": "Server-Side Composition: Composing HTML fragments on the server side using Podium",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/server-side-composition-micro-frontends/"
        },
        {
          "id": 914,
          "title": "Server-Side Composition: Tailor (Zalando) open-source streaming fragment orchestrator",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/server-side-composition-micro-frontends/"
        },
        {
          "id": 915,
          "title": "iFrame-based Microfrontends: sandboxing capabilities, security benefits, and layout limitations",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/iframe-integration-in-micro-frontends/"
        },
        {
          "id": 916,
          "title": "postMessage API: secure cross-document messaging between host window and remote iFrames",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/iframe-integration-in-micro-frontends/"
        },
        {
          "id": 917,
          "title": "Web Components: creating custom elements (window.customElements.define) for framework-agnostic UIs",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/web-components-in-micro-frontends/"
        },
        {
          "id": 918,
          "title": "Shadow DOM: encapsulating DOM structures, scopes, and preventing global style leaks",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/web-components-in-micro-frontends/"
        },
        {
          "id": 919,
          "title": "HTML Templates & Slots: templating reusable micro-elements natively in the browser",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/web-components-in-micro-frontends/"
        },
        {
          "id": 920,
          "title": "Communication: Custom DOM Events (window.dispatchEvent) for decoupled cross-MFE messaging",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/communication-between-micro-frontends/"
        },
        {
          "id": 921,
          "title": "Communication: BroadcastChannel API for synchronized client-side messaging across windows/tabs",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/communication-between-micro-frontends/"
        },
        {
          "id": 922,
          "title": "State Sharing: synchronizing shared states across MFEs using custom Zustand event-emitters",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/state-management-in-micro-frontends/"
        },
        {
          "id": 923,
          "title": "Shared State: global redux store slices, action dispatching propagation in a federated architecture",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/state-management-in-micro-frontends/"
        },
        {
          "id": 924,
          "title": "CSS Isolation: styling namespace configurations, scoped CSS Modules, and local variables",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/css-isolation-in-micro-frontends/"
        },
        {
          "id": 925,
          "title": "Tailwind CSS isolation: using distinct prefixes (tw-) and selectors to prevent styling clashes",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/css-isolation-in-micro-frontends/"
        },
        {
          "id": 926,
          "title": "Shared Design System: publishing components, tokens, and asset paths as shared remote modules",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/design-systems-in-micro-frontends/"
        },
        {
          "id": 927,
          "title": "Asset Management: coordinating static files (fonts, images, SVGs) caching, routing, and hashing",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/micro-frontend-asset-management/"
        },
        {
          "id": 928,
          "title": "Independent CI/CD Pipelines: building, packaging, and deploying remotes without touching the host",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/deploying-micro-frontends/"
        },
        {
          "id": 929,
          "title": "Fault Tolerance: handling loading timeouts, failed remotes, and showing custom crash fallbacks",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/fault-tolerance-in-micro-frontends/"
        },
        {
          "id": 930,
          "title": "Routing Synchronization: coordinating orchestrator navigation state with sub-application route states",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/routing-in-micro-frontends/"
        },
        {
          "id": 931,
          "title": "Performance: optimizing bundle chunking, lazy loading remote bundles, and Cumulative Layout Shift (CLS)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/micro-frontend-performance-optimization/"
        },
        {
          "id": 932,
          "title": "CSS-in-JS challenges: runtime stylesheets injection from remote MFEs inside the host DOM",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/css-isolation-in-micro-frontends/"
        },
        {
          "id": 933,
          "title": "Multi-version runtime coexistence: running different versions of the same library simultaneously",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/version-coexistence-in-micro-frontends/"
        },
        {
          "id": 934,
          "title": "Security in MFEs: CORS policy setups, dynamic origin authorization, and JWT cookie routing",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/micro-frontend-security-best-practices/"
        },
        {
          "id": 935,
          "title": "Automated testing in MFEs: mocking host context for local remote component development",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/testing-micro-frontends/"
        },
        {
          "id": 936,
          "title": "End-to-End Testing: using Playwright and Cypress to test federated container compositions",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/testing-micro-frontends/"
        },
        {
          "id": 937,
          "title": "Monorepo setups: managing host and remote applications under pnpm workspaces and Turborepo",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/turborepo-monorepo-setup/"
        },
        {
          "id": 938,
          "title": "Shared code utilities: organizing shared network helpers, formatters, and authentication utilities",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/sharing-libraries-in-micro-frontends/"
        },
        {
          "id": 939,
          "title": "Dynamic route registration: remote MFEs exposing routes dynamically to a centralized router",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/routing-in-micro-frontends/"
        },
        {
          "id": 940,
          "title": "Zero-Downtime deployments: blue-green deployment strategies for remote bundles on CDNs",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/deploying-micro-frontends/"
        },
        {
          "id": 941,
          "title": "Hot Module Replacement (HMR) challenges in federated monorepos during local development",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/webpack-module-federation/"
        },
        {
          "id": 942,
          "title": "Edge Side Includes (ESI) and server-side templates injection concepts",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/server-side-composition-micro-frontends/"
        },
        {
          "id": 943,
          "title": "Next.js Federated architectures: setting up nextjs-mf plugin for Next.js host/remote structures",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/webpack-module-federation-with-nextjs/"
        },
        {
          "id": 944,
          "title": "Memory leaks management: cleaning up global event listeners, timers, and DOM nodes on unmount",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/fault-tolerance-in-micro-frontends/"
        },
        {
          "id": 945,
          "title": "Dependency updates: tracking and bumping dependencies across independent remote repos safely",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sharing-libraries-in-micro-frontends/"
        },
        {
          "id": 946,
          "title": "Monitoring: logging client-side script errors, performance metrics, and asset load failures per MFE",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/fault-tolerance-in-micro-frontends/"
        },
        {
          "id": 947,
          "title": "Local dev proxy configurations: routing production assets to local development servers",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/deploying-micro-frontends/"
        },
        {
          "id": 948,
          "title": "Analytics tracking: aggregating analytics events from different MFEs under a global dispatcher",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/communication-between-micro-frontends/"
        },
        {
          "id": 949,
          "title": "Offline support: service workers configuration for caching multiple independent federated assets",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/micro-frontend-asset-management/"
        },
        {
          "id": 950,
          "title": "UI shell pattern: creating a container application that handles global navigation, menus, and user profiles",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/micro-frontend-architecture/"
        }
      ],
      "storagePrefix": "frontend-mfe-completed"
    },
    {
      "key": "frontend-machine-coding",
      "label": "Machine Coding",
      "items": [
        {
          "id": 951,
          "title": "Accordion",
          "difficulty": "EASY",
          "link": "https://www.greatfrontend.com/questions/practice/accordion"
        },
        {
          "id": 952,
          "title": "Contact Form",
          "difficulty": "EASY",
          "link": "https://www.greatfrontend.com/questions/practice/contact-form"
        },
        {
          "id": 953,
          "title": "Holy Grail",
          "difficulty": "EASY",
          "link": "https://www.greatfrontend.com/questions/practice/holy-grail"
        },
        {
          "id": 954,
          "title": "Progress Bars",
          "difficulty": "EASY",
          "link": "https://www.greatfrontend.com/questions/practice/progress-bars"
        },
        {
          "id": 955,
          "title": "Mortgage Calculator",
          "difficulty": "EASY",
          "link": "https://www.greatfrontend.com/questions/practice/mortgage-calculator"
        },
        {
          "id": 956,
          "title": "Flight Booker",
          "difficulty": "EASY",
          "link": "https://www.greatfrontend.com/questions/practice/flight-booker"
        },
        {
          "id": 957,
          "title": "Generate Table",
          "difficulty": "EASY",
          "link": "https://www.greatfrontend.com/questions/practice/generate-table"
        },
        {
          "id": 958,
          "title": "Progress Bar",
          "difficulty": "EASY",
          "link": "https://www.greatfrontend.com/questions/practice/progress-bar"
        },
        {
          "id": 959,
          "title": "Temperature Converter",
          "difficulty": "EASY",
          "link": "https://www.greatfrontend.com/questions/practice/temperature-converter"
        },
        {
          "id": 960,
          "title": "Tweet",
          "difficulty": "EASY",
          "link": "https://www.greatfrontend.com/questions/practice/tweet"
        },
        {
          "id": 961,
          "title": "Tabs",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/tabs"
        },
        {
          "id": 962,
          "title": "Data Table",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/data-table"
        },
        {
          "id": 963,
          "title": "Dice Roller",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/dice-roller"
        },
        {
          "id": 964,
          "title": "File Explorer",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/file-explorer"
        },
        {
          "id": 965,
          "title": "Like Button",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/like-button"
        },
        {
          "id": 966,
          "title": "Modal Dialog",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/modal-dialog"
        },
        {
          "id": 967,
          "title": "Star Rating",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/star-rating"
        },
        {
          "id": 968,
          "title": "Todo List",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/todo-list"
        },
        {
          "id": 969,
          "title": "Traffic Light",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/traffic-light"
        },
        {
          "id": 970,
          "title": "Digital Clock",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/digital-clock"
        },
        {
          "id": 971,
          "title": "Tic-tac-toe",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/tic-tac-toe"
        },
        {
          "id": 972,
          "title": "Image Carousel",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/image-carousel"
        },
        {
          "id": 973,
          "title": "Job Board",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/job-board"
        },
        {
          "id": 974,
          "title": "Stopwatch",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/stopwatch"
        },
        {
          "id": 975,
          "title": "Transfer List",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/transfer-list"
        },
        {
          "id": 976,
          "title": "Accordion II",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/accordion-ii"
        },
        {
          "id": 977,
          "title": "Accordion III",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/accordion-iii"
        },
        {
          "id": 978,
          "title": "Analog Clock",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/analog-clock"
        },
        {
          "id": 979,
          "title": "Data Table II",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/data-table-ii"
        },
        {
          "id": 980,
          "title": "File Explorer II",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/file-explorer-ii"
        },
        {
          "id": 981,
          "title": "File Explorer III",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/file-explorer-iii"
        },
        {
          "id": 982,
          "title": "Grid Lights",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/grid-lights"
        },
        {
          "id": 983,
          "title": "Modal Dialog II",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/modal-dialog-ii"
        },
        {
          "id": 984,
          "title": "Modal Dialog III",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/modal-dialog-iii"
        },
        {
          "id": 985,
          "title": "Progress Bars II",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/progress-bars-ii"
        },
        {
          "id": 986,
          "title": "Tabs II",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/tabs-ii"
        },
        {
          "id": 987,
          "title": "Tabs III",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/tabs-iii"
        },
        {
          "id": 988,
          "title": "Progress Bars III",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/progress-bars-iii"
        },
        {
          "id": 989,
          "title": "Birth Year Histogram",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/birth-year-histogram"
        },
        {
          "id": 990,
          "title": "Connect Four",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/connect-four"
        },
        {
          "id": 991,
          "title": "Image Carousel II",
          "difficulty": "MEDIUM",
          "link": "https://www.greatfrontend.com/questions/practice/image-carousel-ii"
        },
        {
          "id": 992,
          "title": "Nested Checkboxes",
          "difficulty": "HARD",
          "link": "https://www.greatfrontend.com/questions/practice/nested-checkboxes"
        },
        {
          "id": 993,
          "title": "Auth Code Input",
          "difficulty": "HARD",
          "link": "https://www.greatfrontend.com/questions/practice/auth-code-input"
        },
        {
          "id": 994,
          "title": "Progress Bars IV",
          "difficulty": "HARD",
          "link": "https://www.greatfrontend.com/questions/practice/progress-bars-iv"
        },
        {
          "id": 995,
          "title": "Data Table III",
          "difficulty": "HARD",
          "link": "https://www.greatfrontend.com/questions/practice/data-table-iii"
        },
        {
          "id": 996,
          "title": "Modal Dialog IV",
          "difficulty": "HARD",
          "link": "https://www.greatfrontend.com/questions/practice/modal-dialog-iv"
        },
        {
          "id": 997,
          "title": "Selectable Cells",
          "difficulty": "HARD",
          "link": "https://www.greatfrontend.com/questions/practice/selectable-cells"
        },
        {
          "id": 998,
          "title": "Wordle",
          "difficulty": "HARD",
          "link": "https://www.greatfrontend.com/questions/practice/wordle"
        },
        {
          "id": 999,
          "title": "Tic-tac-toe II",
          "difficulty": "HARD",
          "link": "https://www.greatfrontend.com/questions/practice/tic-tac-toe-ii"
        },
        {
          "id": 1000,
          "title": "Image Carousel III",
          "difficulty": "HARD",
          "link": "https://www.greatfrontend.com/questions/practice/image-carousel-iii"
        }
      ],
      "storagePrefix": "frontend-machine-coding-completed"
    }
  ],
  "devops-cloud": [
    {
      "key": "devops-cloud-docker",
      "label": "Docker",
      "items": [
        {
          "id": 901,
          "title": "What is Containerization and how does it differ from Virtualization?",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/difference-between-virtualization-and-containerization/"
        },
        {
          "id": 902,
          "title": "Docker Architecture: Client, Host, Daemon, Images, Containers, Registry",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-architecture/"
        },
        {
          "id": 903,
          "title": "Understanding Docker Images vs Docker Containers",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 904,
          "title": "Writing a Dockerfile: Core instructions (FROM, RUN, COPY, ADD)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 905,
          "title": "Dockerfile: CMD vs ENTRYPOINT instructions explained",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/difference-between-cmd-and-entrypoint-in-dockerfile/"
        },
        {
          "id": 906,
          "title": "Docker Image Layers and the Copy-on-Write mechanism",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 907,
          "title": "Managing Docker Container States: run, start, stop, kill, rm",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 908,
          "title": "Persisting Data: Docker Volumes vs Bind Mounts",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-volumes/"
        },
        {
          "id": 909,
          "title": "Persisting Data: Creating and sharing Named Volumes",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-volumes/"
        },
        {
          "id": 910,
          "title": "Docker Networking: Default Bridge network vs Custom User-defined Bridge",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/docker-networking/"
        },
        {
          "id": 911,
          "title": "Docker Networking: Host, Overlay, and None drivers",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-networking/"
        },
        {
          "id": 912,
          "title": "Container Port Forwarding and Port Mapping (-p flag)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 913,
          "title": "Inspecting and Debugging containers: docker inspect & docker logs",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 914,
          "title": "Executing commands inside running container: docker exec",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 915,
          "title": "Environment Variables in Docker: ENV vs ARG instructions",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 916,
          "title": "Reducing Image Size: Multi-stage Docker builds",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/multi-stage-filing-in-docker/"
        },
        {
          "id": 917,
          "title": "Dockerfile Best Practices: Minimizing layers and using .dockerignore",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dockerfile-best-practices/"
        },
        {
          "id": 918,
          "title": "Copying files: Docker COPY vs ADD differences",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 919,
          "title": "Running containers in detached mode vs interactive mode (-d vs -it)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 920,
          "title": "Docker Registry: Authenticating & pushing/pulling images from Docker Hub",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 921,
          "title": "Docker Tags and Image Versioning strategies",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 922,
          "title": "Resource Constraints: Limiting container CPU and Memory usage",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 923,
          "title": "Docker Daemon Configuration and TLS security setups",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 924,
          "title": "Pruning unused Docker resources: system prune, image prune, volume prune",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 925,
          "title": "Docker Commit vs Dockerfile for image creation",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 926,
          "title": "Common Docker commands reference checklist",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 927,
          "title": "Troubleshooting: Resolving Docker Daemon connection errors",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 928,
          "title": "Docker Volume backups: Import and Export processes",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 929,
          "title": "Dockerizing a simple static HTML/JS web server (Nginx)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 930,
          "title": "Dockerizing a Node.js Express application from scratch",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/docker-introduction/"
        },
        {
          "id": 931,
          "title": "What is Docker Compose & why do we use it?",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/what-is-docker-compose/"
        },
        {
          "id": 932,
          "title": "Writing docker-compose.yml: Services, Networks, and Volumes syntax",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/docker-compose-workflow-and-configuration-options/"
        },
        {
          "id": 933,
          "title": "Docker Compose CLI: up, down, start, stop, build, logs commands",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/what-is-docker-compose/"
        },
        {
          "id": 934,
          "title": "Managing multiple environments in Compose: docker-compose.override.yml",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/what-is-docker-compose/"
        },
        {
          "id": 935,
          "title": "Service dependencies in Compose: depends_on vs healthcheck waits",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/what-is-docker-compose/"
        },
        {
          "id": 936,
          "title": "Scale services in Docker Compose: scale flag and replicas",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/what-is-docker-compose/"
        },
        {
          "id": 937,
          "title": "Docker Compose Environment variables (.env file integration)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/what-is-docker-compose/"
        },
        {
          "id": 938,
          "title": "Multi-container networking in Compose: isolated network bridges",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/what-is-docker-compose/"
        },
        {
          "id": 939,
          "title": "Dockerizing microservices: Spring Boot + PostgreSQL compose setup",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/docker-compose-vs-docker-swarm/"
        },
        {
          "id": 940,
          "title": "Docker Swarm Core Concepts: Nodes, Services, Tasks, and Stacks",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/docker-swarm-architecture/"
        },
        {
          "id": 941,
          "title": "Swarm Initialization and cluster join tokens management",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/docker-swarm-architecture/"
        },
        {
          "id": 942,
          "title": "Scaling services dynamically in a Docker Swarm cluster",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/docker-swarm-architecture/"
        },
        {
          "id": 943,
          "title": "Swarm Overlay Networking & Routing Mesh load balancing",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/docker-swarm-architecture/"
        },
        {
          "id": 944,
          "title": "Rolling updates and rollbacks implementation in Docker Swarm",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/docker-swarm-architecture/"
        },
        {
          "id": 945,
          "title": "Securing secrets in Docker Compose and Swarm configurations",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/what-is-docker-compose/"
        },
        {
          "id": 946,
          "title": "Docker Content Trust (DCT) for verifying image signatures",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/docker-compose-vs-docker-swarm/"
        },
        {
          "id": 947,
          "title": "Integrating Docker with CI/CD: Building images on GitHub actions",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/docker-compose-vs-docker-swarm/"
        },
        {
          "id": 948,
          "title": "Vulnerability scanning of Docker Images using Trivy / Docker Scan",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/docker-compose-vs-docker-swarm/"
        },
        {
          "id": 949,
          "title": "Monitoring container resource utilization using docker stats",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/docker-compose-vs-docker-swarm/"
        },
        {
          "id": 950,
          "title": "Deploying Dockerized applications to production: Best practices checklist",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/docker-compose-vs-docker-swarm/"
        }
      ],
      "storagePrefix": "devops-cloud-docker-completed"
    },
    {
      "key": "devops-cloud-kubernetes",
      "label": "Kubernetes",
      "items": [
        {
          "id": 1001,
          "title": "Kubernetes Architecture: Control Plane Components (API Server, etcd, Scheduler, Controller Manager)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/kubernetes-architecture/"
        },
        {
          "id": 1002,
          "title": "Kubernetes Architecture: Worker Node Components (Kubelet, Kube-proxy, Container Runtime)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-architecture/"
        },
        {
          "id": 1003,
          "title": "What is a Pod & why is it the smallest deployable unit?",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1004,
          "title": "Pod Lifecycle states: Pending, Running, Succeeded, Failed, Unknown",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/pod-lifecycle-in-kubernetes/"
        },
        {
          "id": 1005,
          "title": "Configuring Pod Probes: Liveness, Readiness, and Startup Probes",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/liveness-and-readiness-probes-in-kubernetes/"
        },
        {
          "id": 1006,
          "title": "Resource Management: Defining CPU/Memory Requests and Limits in Pods",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1007,
          "title": "Pod Termination Flow & Graceful Shutdown management",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1008,
          "title": "Understanding ReplicaSets and dynamic scale-out controllers",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1009,
          "title": "Deployments: Managing stateless applications & scaling replicas",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-deployments/"
        },
        {
          "id": 1010,
          "title": "Deployment Strategies: RollingUpdate vs Recreate configurations",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1011,
          "title": "Deployment Rollouts & Rollbacks (kubectl rollout undo)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1012,
          "title": "StatefulSets: Scaling stateful databases with stable network/storage identifiers",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-statefulsets/"
        },
        {
          "id": 1013,
          "title": "DaemonSets: Deploying logging and monitoring agents on every node",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/kubernetes-daemonset/"
        },
        {
          "id": 1014,
          "title": "Jobs and CronJobs: Executing batch processes and scheduled tasks",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1015,
          "title": "ConfigMaps: Injecting application configurations dynamically",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1016,
          "title": "Secrets: Securing sensitive API keys, passwords, and tokens",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/kubernetes-secrets/"
        },
        {
          "id": 1017,
          "title": "Kubernetes Security Contexts: Running pods as non-root users",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1018,
          "title": "Service Accounts and Role-Based Access Control (RBAC) in Kubernetes",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/role-based-access-controlrbac-in-kubernetes/"
        },
        {
          "id": 1019,
          "title": "Init Containers: Running initialization tasks before main containers start",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1020,
          "title": "Sidecar Pattern: Deploying helper containers alongside main application",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1021,
          "title": "Horizontal Pod Autoscaler (HPA) based on CPU/Memory utilization",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/horizontal-pod-autoscaling-in-kubernetes/"
        },
        {
          "id": 1022,
          "title": "Vertical Pod Autoscaler (VPA) for dynamic scaling recommendations",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/horizontal-pod-autoscaling-in-kubernetes/"
        },
        {
          "id": 1023,
          "title": "Kubelet garbage collection of unused images and dead containers",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1024,
          "title": "Taints and Tolerations: Restricting pod scheduling on specific nodes",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1025,
          "title": "Node Affinity vs Pod Affinity / Anti-Affinity rules",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1026,
          "title": "Debugging Pods: kubectl describe, logs, and exec utilities",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1027,
          "title": "Ephemeral Containers: Troubleshooting running pods dynamically",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1028,
          "title": "Kubernetes API Primitives and Custom Resource Definitions (CRDs)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1029,
          "title": "Helm Package Manager: Managing Kubernetes releases with charts",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1030,
          "title": "Kustomize: Declarative customizing of Kubernetes configurations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/kubernetes-concepts/"
        },
        {
          "id": 1031,
          "title": "Kubernetes Service Model: Why Pod IP addresses are ephemeral",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-services/"
        },
        {
          "id": 1032,
          "title": "ClusterIP Services: Exposing applications internally inside cluster",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1033,
          "title": "NodePort Services: Exposing applications on a static port on each Node",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1034,
          "title": "LoadBalancer Services: Provisioning cloud-native load balancers",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1035,
          "title": "ExternalName Services: Mapping cluster services to external DNS records",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1036,
          "title": "Kubernetes Ingress: Exposing HTTP/HTTPS routes to external traffic",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-ingress/"
        },
        {
          "id": 1037,
          "title": "Ingress Controllers: Setting up Nginx Ingress or ALB controller",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-ingress/"
        },
        {
          "id": 1038,
          "title": "Kubernetes Network Policies: Securing pod-to-pod network traffic",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-network-policies/"
        },
        {
          "id": 1039,
          "title": "Container Network Interface (CNI): Flannel vs Calico vs Cilium",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1040,
          "title": "CoreDNS in Kubernetes: Service lookup and DNS resolution flow",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1041,
          "title": "Persistent Volumes (PV) & Persistent Volume Claims (PVC) storage model",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/persistent-volume-pv-and-persistent-volume-claim-pvc-in-kubernetes/"
        },
        {
          "id": 1042,
          "title": "Dynamic Volume Provisioning using StorageClasses",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1043,
          "title": "Kubernetes Volume Plugins: HostPath, EmptyDir, and CSI drivers",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1044,
          "title": "Kube-Proxy Modes: Userspace, iptables, and IPVS architectures",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1045,
          "title": "Service Meshes: Overview of Istio and Linkerd sidecars",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1046,
          "title": "Multitenancy in Kubernetes: Managing Namespaces and ResourceQuotas",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-namespaces/"
        },
        {
          "id": 1047,
          "title": "API Server Rate Limiting & Flow Schema configurations",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1048,
          "title": "Kubernetes Cluster Upgrades: Master and Node upgrade strategy",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1049,
          "title": "Backing up cluster state: ETCD backup and restore processes",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        },
        {
          "id": 1050,
          "title": "Best Practices for building production-ready Kubernetes clusters",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/kubernetes-networking-model/"
        }
      ],
      "storagePrefix": "devops-cloud-kubernetes-completed"
    },
    {
      "key": "devops-cloud-aws",
      "label": "AWS",
      "items": [
        {
          "id": 1101,
          "title": "AWS Global Infrastructure: Regions, Availability Zones (AZ), Edge Locations",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/aws-global-infrastructure/"
        },
        {
          "id": 1102,
          "title": "Identity and Access Management (IAM): Users, Groups, Roles, and Policies",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-identity-and-access-management-iam/"
        },
        {
          "id": 1103,
          "title": "IAM Best Practices: Principle of Least Privilege and Multi-Factor Auth (MFA)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-identity-and-access-management-iam/"
        },
        {
          "id": 1104,
          "title": "Elastic Compute Cloud (EC2): Instance Types, AMI, and Key Pairs",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/amazon-elastic-compute-cloud-amazon-ec2/"
        },
        {
          "id": 1105,
          "title": "EC2 Purchasing Options: On-Demand, Savings Plans, Reserved, Spot Instances",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/amazon-elastic-compute-cloud-amazon-ec2/"
        },
        {
          "id": 1106,
          "title": "EC2 Security Groups: Stateful vs Stateless firewalls",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/amazon-elastic-compute-cloud-amazon-ec2/"
        },
        {
          "id": 1107,
          "title": "Elastic Load Balancing (ELB): Application Load Balancer (ALB) vs Network Load Balancer (NLB)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1108,
          "title": "AWS Auto Scaling: Scaling Policies (Target Tracking, Step, Simple)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1109,
          "title": "AWS Lambda: Serverless execution environment, event triggers, and execution timeouts",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-lambda/"
        },
        {
          "id": 1110,
          "title": "AWS Lambda: Cold Start optimization techniques",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/aws-lambda/"
        },
        {
          "id": 1111,
          "title": "Simple Storage Service (S3): Buckets, Objects, and Key-value storage architecture",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/amazon-s3-simple-storage-service/"
        },
        {
          "id": 1112,
          "title": "S3 Storage Classes: Standard, Intelligent-Tiering, Standard-IA, Glacier",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/amazon-s3-simple-storage-service/"
        },
        {
          "id": 1113,
          "title": "S3 Security: Bucket Policies, IAM policies, and Access Control Lists (ACLs)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/aws-identity-and-access-management-iam/"
        },
        {
          "id": 1114,
          "title": "S3 Lifecycle Policies: Automating object transitions and expirations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/amazon-s3-simple-storage-service/"
        },
        {
          "id": 1115,
          "title": "Elastic Block Store (EBS): Volume types (gp3, io2) & Snapshots",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-ebselastic-block-store/"
        },
        {
          "id": 1116,
          "title": "EBS vs Instance Store: Persistent vs Ephemeral storage",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/aws-ebselastic-block-store/"
        },
        {
          "id": 1117,
          "title": "Elastic File System (EFS): Shared network file system for EC2 instances",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/amazon-elastic-compute-cloud-amazon-ec2/"
        },
        {
          "id": 1118,
          "title": "AWS Relational Database Service (RDS): Multi-AZ deployments vs Read Replicas",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/amazon-rds-relational-database-service/"
        },
        {
          "id": 1119,
          "title": "RDS Databases: Automated Backups, Manual Snapshots, and Point-in-Time recovery",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/amazon-rds-relational-database-service/"
        },
        {
          "id": 1120,
          "title": "Amazon DynamoDB: Key-value NoSQL database, Partition Keys, and Sort Keys",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/amazon-dynamodb/"
        },
        {
          "id": 1121,
          "title": "DynamoDB Throughput: Provisioned Capacity (RCU/WCU) vs On-Demand capacity",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/amazon-dynamodb/"
        },
        {
          "id": 1122,
          "title": "DynamoDB Indexing: Local Secondary Indexes (LSI) vs Global Secondary Indexes (GSI)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/amazon-dynamodb/"
        },
        {
          "id": 1123,
          "title": "Amazon ElastiCache: Memcached vs Redis caches deployment",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1124,
          "title": "AWS ECS (Elastic Container Service): Task Definitions, Tasks, and Services",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1125,
          "title": "AWS Fargate: Serverless compute engine for containers in ECS/EKS",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1126,
          "title": "AWS EKS (Elastic Kubernetes Service): Managed control planes and worker node groups",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1127,
          "title": "AWS CloudFormation: Infrastructure as Code (IaC) templates and stack management",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1128,
          "title": "AWS Elastic Beanstalk: Platform as a Service (PaaS) deployment helper",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1129,
          "title": "AWS Step Functions: Orchestrating serverless microservices workflow",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1130,
          "title": "AWS EventBridge: Event-driven serverless event bus integrations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1131,
          "title": "AWS SQS (Simple Queue Service): Standard vs FIFO queue message buffering",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/amazon-sqssimple-queue-service/"
        },
        {
          "id": 1132,
          "title": "AWS SNS (Simple Notification Service): Pub/sub messaging system",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1133,
          "title": "AWS CloudWatch: Logs, Metrics, Alarms, and Event rules monitoring",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1134,
          "title": "AWS CloudTrail: Auditing user activities and API calls operations",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1135,
          "title": "AWS Secrets Manager vs Parameter Store configurations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/aws-cloud-computing/"
        },
        {
          "id": 1136,
          "title": "Virtual Private Cloud (VPC): Subnets, Route Tables, and Internet Gateways (IGW)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/amazon-virtual-private-cloudvpc/"
        },
        {
          "id": 1137,
          "title": "VPC Routing: Public Subnets vs Private Subnets configurations",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/amazon-virtual-private-cloudvpc/"
        },
        {
          "id": 1138,
          "title": "NAT Gateway vs NAT Instance: Exposing private subnet to outbound traffic",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/aws-networking/"
        },
        {
          "id": 1139,
          "title": "VPC Peering: Connecting multiple Virtual Private Clouds securely",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/amazon-virtual-private-cloudvpc/"
        },
        {
          "id": 1140,
          "title": "AWS Transit Gateway: Central hub for interconnecting VPCs and on-premise networks",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/amazon-virtual-private-cloudvpc/"
        },
        {
          "id": 1141,
          "title": "AWS Direct Connect vs Site-to-Site VPN: Hybrid cloud connectivity options",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/aws-networking/"
        },
        {
          "id": 1142,
          "title": "VPC Endpoints (Gateway vs Interface): Private connection to AWS services",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/amazon-virtual-private-cloudvpc/"
        },
        {
          "id": 1143,
          "title": "VPC Flow Logs: Capturing IP traffic information flowing through network interfaces",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/amazon-virtual-private-cloudvpc/"
        },
        {
          "id": 1144,
          "title": "Route 53: Public vs Private Hosted Zones hosting",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/aws-route-53/"
        },
        {
          "id": 1145,
          "title": "Route 53 Routing Policies: Latency, Weighted, Geolocation, Failover",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/aws-route-53/"
        },
        {
          "id": 1146,
          "title": "Amazon CloudFront: Content Delivery Network (CDN) edge caching architecture",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/amazon-cloudfront/"
        },
        {
          "id": 1147,
          "title": "CloudFront Origin Access Control (OAC) for securing S3 buckets",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/amazon-cloudfront/"
        },
        {
          "id": 1148,
          "title": "AWS WAF (Web Application Firewall): Protecting APIs from web exploits",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/aws-waf-web-application-firewall/"
        },
        {
          "id": 1149,
          "title": "AWS Shield: Managed DDoS protection for CloudFront and ALB deployments",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/amazon-cloudfront/"
        },
        {
          "id": 1150,
          "title": "AWS Well-Architected Framework: The Six Design Pillars",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/aws-networking/"
        }
      ],
      "storagePrefix": "devops-cloud-aws-completed"
    },
    {
      "key": "devops-cloud-devops",
      "label": "DevOps & CI/CD",
      "items": [
        {
          "id": 1201,
          "title": "What is DevOps? Core principles (CALMS) and culture shift",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/introduction-to-devops/"
        },
        {
          "id": 1202,
          "title": "Version Control: Git Branching Strategies (GitFlow, GitHub Flow, Trunk-Based)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/git-branching-strategies/"
        },
        {
          "id": 1203,
          "title": "Git Internals: commits, trees, blobs, and reflogs explained",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-devops/"
        },
        {
          "id": 1204,
          "title": "Git Merge vs Git Rebase: Core differences and usage guidelines",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/difference-between-git-merge-and-git-rebase/"
        },
        {
          "id": 1205,
          "title": "CI/CD Pipeline Stages: Build, Test, Package, Deploy, Monitor",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/what-is-cicd-pipeline/"
        },
        {
          "id": 1206,
          "title": "Jenkins Architecture: Controller-Agent model and scaling builds",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/jenkins-architecture/"
        },
        {
          "id": 1207,
          "title": "Jenkins Pipelines: Declarative vs Scripted Jenkinsfile syntax",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/introduction-to-devops/"
        },
        {
          "id": 1208,
          "title": "Jenkins Plugins: Enhancing pipelines with custom integrations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-devops/"
        },
        {
          "id": 1209,
          "title": "GitHub Actions: Workflows, Jobs, Steps, Runners, and Syntax",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/github-actions-introduction/"
        },
        {
          "id": 1210,
          "title": "GitHub Actions: Reusable workflows and custom actions creation",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/github-actions-introduction/"
        },
        {
          "id": 1211,
          "title": "GitHub Actions: Secrets management and environments security",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/github-actions-introduction/"
        },
        {
          "id": 1212,
          "title": "GitOps: Core principles and declarative continuous delivery",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-devops/"
        },
        {
          "id": 1213,
          "title": "ArgoCD: Sync Policies, Application manifests, and Auto-healing",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/what-is-argocd/"
        },
        {
          "id": 1214,
          "title": "Infrastructure as Code (IaC): Declarative vs Imperative IaC",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/what-is-infrastructure-as-code-iac/"
        },
        {
          "id": 1215,
          "title": "Terraform Architecture: Providers, Resources, and State management",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-terraform/"
        },
        {
          "id": 1216,
          "title": "Terraform State: Local vs Remote state storage, locking, and backends",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/introduction-to-terraform/"
        },
        {
          "id": 1217,
          "title": "Terraform Variables, Outputs, and Modules for code reuse",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-terraform/"
        },
        {
          "id": 1218,
          "title": "Terraform Commands lifecycle: init, plan, apply, destroy",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-terraform/"
        },
        {
          "id": 1219,
          "title": "Configuration Management: Ansible Architecture (Agentless architecture)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/introduction-to-ansible/"
        },
        {
          "id": 1220,
          "title": "Ansible Playbooks: YAML tasks, Handlers, and Variables syntax",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-ansible/"
        },
        {
          "id": 1221,
          "title": "Ansible Inventory: Dynamic inventories in cloud environments",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-ansible/"
        },
        {
          "id": 1222,
          "title": "Continuous Deployment: Blue-Green Deployment strategy",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/what-is-blue-green-deployment/"
        },
        {
          "id": 1223,
          "title": "Continuous Deployment: Canary Deployments implementation",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-devops/"
        },
        {
          "id": 1224,
          "title": "Continuous Deployment: Rolling Updates vs Recreate deployments",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-devops/"
        },
        {
          "id": 1225,
          "title": "Securing CI/CD: Static Application Security Testing (SAST) integrations",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/introduction-to-devops/"
        },
        {
          "id": 1226,
          "title": "Securing CI/CD: Dynamic Application Security Testing (DAST) integrations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-devops/"
        },
        {
          "id": 1227,
          "title": "Securing IaC: Scanning Terraform code using Checkov / Tfsec",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-terraform/"
        },
        {
          "id": 1228,
          "title": "Artifact Management: JFrog Artifactory vs Nexus Repository",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/introduction-to-devops/"
        },
        {
          "id": 1229,
          "title": "Linux Administration Basics for DevOps: SSH keys, permissions, file systems",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-devops/"
        },
        {
          "id": 1230,
          "title": "Linux Networking: Netstat, Dig, IP route, Tcpdump commands",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-devops/"
        },
        {
          "id": 1231,
          "title": "Site Reliability Engineering (SRE) vs DevOps: Core alignment",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/site-reliability-engineering-sre/"
        },
        {
          "id": 1232,
          "title": "SRE Metrics: Service Level Indicators (SLI) and Service Level Objectives (SLO)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/site-reliability-engineering-sre/"
        },
        {
          "id": 1233,
          "title": "SRE Concepts: Service Level Agreements (SLA) & Error Budgets",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/site-reliability-engineering-sre/"
        },
        {
          "id": 1234,
          "title": "Monitoring vs Observability: Metrics, Logs, and Traces",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/devops-monitoring-tools/"
        },
        {
          "id": 1235,
          "title": "Prometheus Architecture: Pull model, TSDB, Exporters, and Alertmanager",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/introduction-to-prometheus/"
        },
        {
          "id": 1236,
          "title": "PromQL: Writing basic queries, rate(), increase(), sum() functions",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/devops-monitoring-tools/"
        },
        {
          "id": 1237,
          "title": "Grafana: Dashboard creation, data source integration, and variables",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/introduction-to-grafana/"
        },
        {
          "id": 1238,
          "title": "Centralized Logging: ELK Stack (Elasticsearch, Logstash, Kibana) workflow",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/elk-stack/"
        },
        {
          "id": 1239,
          "title": "Log Forwarding: Filebeat vs Fluentd agents comparison",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/devops-monitoring-tools/"
        },
        {
          "id": 1240,
          "title": "Distributed Tracing: Jaeger & OpenTelemetry standard integration",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/devops-monitoring-tools/"
        },
        {
          "id": 1241,
          "title": "Alerting Best Practices: Reducing alert fatigue in operations",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/devops-monitoring-tools/"
        },
        {
          "id": 1242,
          "title": "Incident Response: Post-mortems, root cause analysis, and runbooks",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/devops-monitoring-tools/"
        },
        {
          "id": 1243,
          "title": "Chaos Engineering: Principles and tools (Chaos Mesh, Gremlin)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/devops-monitoring-tools/"
        },
        {
          "id": 1244,
          "title": "Load Testing: Generating traffic using JMeter, Locust, or K6",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/devops-monitoring-tools/"
        },
        {
          "id": 1245,
          "title": "High Availability: Disaster Recovery (DR) strategies (Backup, Pilot Light, Active-Active)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/devops-monitoring-tools/"
        },
        {
          "id": 1246,
          "title": "SRE Runbooks and automation of operational tasks",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/site-reliability-engineering-sre/"
        },
        {
          "id": 1247,
          "title": "Configuring alerts in Prometheus Alertmanager with Slack/PagerDuty",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/introduction-to-prometheus/"
        },
        {
          "id": 1248,
          "title": "Monitoring Kubernetes: Prometheus Operator & Kube-State-Metrics",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/introduction-to-prometheus/"
        },
        {
          "id": 1249,
          "title": "SRE Incident Management Lifecycle phases",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/site-reliability-engineering-sre/"
        },
        {
          "id": 1250,
          "title": "DevOps Metrics: DORA metrics (Deployment Frequency, Lead Time, MTTR, CFR)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dora-metrics-in-devops/"
        }
      ],
      "storagePrefix": "devops-cloud-devops-completed"
    }
  ],
  "aptitude": [
    {
      "key": "aptitude",
      "label": "Aptitude & Reasoning",
      "items": [
        {
          "id": 501,
          "title": "Number Systems: Integers, Decimals, Fractions, and Place Values",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/number-system-in-quantitative-aptitude/"
        },
        {
          "id": 502,
          "title": "Find HCF and LCM of Integers and Fractions",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/hcf-and-lcm/"
        },
        {
          "id": 503,
          "title": "Simplification, Approximation, and Order of Operations (BODMAS)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/simplification-in-quantitative-aptitude/"
        },
        {
          "id": 504,
          "title": "Square Roots, Cube Roots, and Surds & Indices properties",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/square-root-and-cube-root/"
        },
        {
          "id": 505,
          "title": "Averages: Arithmetic Mean, Weighted Average, and Consecutive Numbers",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/average-quantitative-aptitude/"
        },
        {
          "id": 506,
          "title": "Problems on Numbers: Formulating algebraic equations from text descriptions",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/problems-on-numbers/"
        },
        {
          "id": 507,
          "title": "Problems on Ages: Ratio and age relations over time",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/problems-on-ages/"
        },
        {
          "id": 508,
          "title": "Percentages: Basic fractional conversions and successive percentage changes",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/percentage-quantitative-aptitude/"
        },
        {
          "id": 509,
          "title": "Profit and Loss: Cost Price, Selling Price, and profit/loss margins",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/profit-and-loss/"
        },
        {
          "id": 510,
          "title": "Marked Price, Discount rate, and successive discount calculations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/discounts-quantitative-aptitude/"
        },
        {
          "id": 511,
          "title": "Ratio and Proportion: Mean, third, and fourth proportional rules",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/ratio-and-proportion/"
        },
        {
          "id": 512,
          "title": "Partnership: Ratio of investments, duration, and profit sharing allocation",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/partnerships-in-quantitative-aptitude/"
        },
        {
          "id": 513,
          "title": "Chain Rule: Direct and indirect proportions, work efficiency parameters",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/chain-rule/"
        },
        {
          "id": 514,
          "title": "Time and Work: Work rates, individual & joint tasks, and wages distribution",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/time-and-work/"
        },
        {
          "id": 515,
          "title": "Pipes and Cisterns: Inlet and outlet flow rates and leakage issues",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/pipes-and-cisterns/"
        },
        {
          "id": 516,
          "title": "Time, Speed and Distance: Standard conversion rules and average speed formula",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/time-speed-and-distance/"
        },
        {
          "id": 517,
          "title": "Problems on Trains: Relative speed, crossing platforms, and poles",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/problems-on-trains/"
        },
        {
          "id": 518,
          "title": "Boats and Streams: Upstream speed, downstream speed, and still water speed",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/boats-and-streams/"
        },
        {
          "id": 519,
          "title": "Alligation and Mixtures: Weighted average rule for mixtures of two commodities",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/mixture-and-alligation/"
        },
        {
          "id": 520,
          "title": "Simple Interest: Formula, rate, time, and principal calculations",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/simple-interest/"
        },
        {
          "id": 521,
          "title": "Compound Interest: Annual, half-yearly, and quarterly compounding formulas",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/compound-interest/"
        },
        {
          "id": 522,
          "title": "Clocks: Angle between hands, clock gains and losses, reflection times",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/clocks-in-quantitative-aptitude/"
        },
        {
          "id": 523,
          "title": "Calendar: Odd days concept, finding day of the week, leap year rules",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/calendar-in-quantitative-aptitude/"
        },
        {
          "id": 524,
          "title": "Permutations and Combinations: Fundamental principles of counting, arrangements",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/permutations-and-combinations/"
        },
        {
          "id": 525,
          "title": "Probability Basics: Coins, single/double dice throws, playing cards distributions",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/probability/"
        },
        {
          "id": 526,
          "title": "Logarithms: Laws of logarithms, base conversions, and applications",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/logarithms/"
        },
        {
          "id": 527,
          "title": "Heights and Distances: Angles of elevation and depression, trigonometric rules",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/heights-and-distances/"
        },
        {
          "id": 528,
          "title": "Mensuration 2D: Areas and perimeters of triangles, rectangles, squares, circles",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/area-and-perimeter-of-2d-shapes/"
        },
        {
          "id": 529,
          "title": "Mensuration 3D: Volume and surface area of cubes, cylinders, cones, spheres",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/volume-and-surface-area-of-3d-shapes/"
        },
        {
          "id": 530,
          "title": "Data Interpretation: Reading and analyzing Tabular data charts",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/data-interpretation/"
        },
        {
          "id": 531,
          "title": "Data Interpretation: Interpreting Bar Charts and Comparative Bar Graphs",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/bar-graph/"
        },
        {
          "id": 532,
          "title": "Data Interpretation: Reading Pie Charts and sector degree conversions",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/pie-chart/"
        },
        {
          "id": 533,
          "title": "Data Interpretation: Line Graphs analysis and trend tracking",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/line-graph/"
        },
        {
          "id": 534,
          "title": "Logical Reasoning: Number Series completion and missing term puzzles",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/number-series/"
        },
        {
          "id": 535,
          "title": "Logical Reasoning: Alphabet Series and alphanumeric series tracking",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/letter-series/"
        },
        {
          "id": 536,
          "title": "Coding-Decoding: Letter shifting, direct substitution, and pattern identification",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/coding-decoding/"
        },
        {
          "id": 537,
          "title": "Blood Relations: Drawing family trees, deciphering coded relations",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/blood-relation/"
        },
        {
          "id": 538,
          "title": "Seating Arrangement: Linear seating facing North/South, circular seating",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/seating-arrangement-logical-reasoning/"
        },
        {
          "id": 539,
          "title": "Direction Sense: Compass directions, angle rotations, and Pythagoras distances",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/direction-sense/"
        },
        {
          "id": 540,
          "title": "Syllogism: Venn diagram rules, statements, and logical conclusions",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/syllogism-logical-reasoning/"
        },
        {
          "id": 541,
          "title": "Critical Reasoning: Statement and Assumptions / Implicit statements",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/statement-and-assumptions/"
        },
        {
          "id": 542,
          "title": "Critical Reasoning: Statement and Arguments / Strong vs Weak arguments",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/statement-and-arguments/"
        },
        {
          "id": 543,
          "title": "Analytical Reasoning: Grid-based scheduling and distribution puzzles",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/analytical-puzzles/"
        },
        {
          "id": 544,
          "title": "Input-Output Tracing: Step-by-step rearrangement of words and numbers",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/input-output-reasoning/"
        },
        {
          "id": 545,
          "title": "Data Sufficiency: Evaluating if statements are enough to answer the question",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/data-sufficiency/"
        },
        {
          "id": 546,
          "title": "Arithmetic Reasoning: Word problems testing arithmetic operations",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/arithmetic-reasoning/"
        },
        {
          "id": 547,
          "title": "Analogy: Establishing word, number, and pattern relationships",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/analogies/"
        },
        {
          "id": 548,
          "title": "Classification: Identifying the odd one out in lists and figures",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/classification/"
        },
        {
          "id": 549,
          "title": "Non-Verbal Reasoning: Mirror images, water images, and paper folding",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/mirror-and-water-images/"
        },
        {
          "id": 550,
          "title": "Non-Verbal Reasoning: Pattern completion and embedded figures identification",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/embedded-images-non-verbal-reasoning/"
        }
      ],
      "storagePrefix": "aptitude-completed"
    }
  ],
  "databases": [
    {
      "key": "databases-sql",
      "label": "SQL Relational",
      "items": [
        {
          "id": 601,
          "title": "Introduction to Databases and DBMS Architecture",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms-architecture/"
        },
        {
          "id": 602,
          "title": "Relational Data Model and Schemas definition",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/relational-model-in-dbms/"
        },
        {
          "id": 603,
          "title": "Entity-Relationship (ER) Modeling & Crow's Foot Notation",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/introduction-of-er-model/"
        },
        {
          "id": 604,
          "title": "Integrity Constraints: Entity, Referential, and Domain Integrity",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/dbms-integrity-constraints/"
        },
        {
          "id": 605,
          "title": "SQL Basics: DDL (Data Definition Language) vs DML (Data Manipulation Language)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sql-ddl-dml-tcl-dcl/"
        },
        {
          "id": 606,
          "title": "SQL Data Selection, Filtering (WHERE) and Sorting (ORDER BY)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sql-where-clause/"
        },
        {
          "id": 607,
          "title": "SQL Joins: Inner, Left, Right, Full Outer, Cross, and Self Joins",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/sql-join-set-1-inner-left-right-and-full-joins/"
        },
        {
          "id": 608,
          "title": "SQL Aggregation functions and GROUP BY with HAVING clause",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sql-group-by/"
        },
        {
          "id": 609,
          "title": "Subqueries: Nested, Correlated, and EXISTS/NOT EXISTS operators",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/sql-subquery/"
        },
        {
          "id": 610,
          "title": "Common Table Expressions (CTEs) & Window Functions (ROW_NUMBER, RANK, DENSE_RANK)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/sql-window-functions-in-sql/"
        },
        {
          "id": 611,
          "title": "SQL Transaction Control Language (TCL): Commit, Rollback, and Savepoints",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sql-tcl-commands/"
        },
        {
          "id": 612,
          "title": "Database Normalization: 1NF, 2NF, 3NF and Boyce-Codd Normal Form (BCNF)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-of-database-normalization/"
        },
        {
          "id": 613,
          "title": "Advanced Normalization: 4NF, 5NF and Multivalued Dependencies",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dbms-fourth-normal-form-4nf/"
        },
        {
          "id": 614,
          "title": "Denormalization Strategies and Read-Write Performance Trade-offs",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/denormalization-in-databases/"
        },
        {
          "id": 615,
          "title": "Indexes: B-Tree and B+ Tree Indexing Structures",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/difference-between-b-tree-and-b-tree/"
        },
        {
          "id": 616,
          "title": "Advanced Indexes: Hash, GiST, GIN, and Bitmap Indexes",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/bitmap-indexing-in-dbms/"
        },
        {
          "id": 617,
          "title": "Query Execution Plans, Cost-based Optimizers, and EXPLAIN command usage",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/query-optimization-in-dbms/"
        },
        {
          "id": 618,
          "title": "ACID Properties and Transaction Life Cycle states",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/acid-properties-in-dbms/"
        },
        {
          "id": 619,
          "title": "Concurrency Control: Shared (S) locks, Exclusive (X) locks, and Intent locks",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/lock-based-concurrency-control-protocol-in-dbms/"
        },
        {
          "id": 620,
          "title": "Two-Phase Locking (2PL), Strict 2PL, and Rigorous 2PL protocols",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/two-phase-locking-protocol/"
        },
        {
          "id": 621,
          "title": "Transaction Isolation Levels: Read Uncommitted, Read Committed, Repeatable Read, Serializable",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/transaction-isolation-levels-dbms/"
        },
        {
          "id": 622,
          "title": "Concurrency Anomalies: Dirty Reads, Non-repeatable Reads, Phantom Reads, and Write Skew",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/concurrency-problems-in-dbms-transactions/"
        },
        {
          "id": 623,
          "title": "Multi-Version Concurrency Control (MVCC) implementation in PostgreSQL/MySQL",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/multi-version-concurrency-control-mvcc/"
        },
        {
          "id": 624,
          "title": "Deadlocks: Detection, Prevention (Wait-Die / Wound-Wait), and Resolution",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/deadlock-in-dbms/"
        },
        {
          "id": 625,
          "title": "Write-Ahead Logging (WAL) and ARIES Database Recovery algorithm",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/aries-recovery-algorithm-in-dbms/"
        },
        {
          "id": 626,
          "title": "Database View vs Materialized View update strategies",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/difference-between-views-and-materialized-views/"
        },
        {
          "id": 627,
          "title": "Stored Procedures, User-Defined Functions, and Triggers",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/stored-procedures-and-triggers-in-sql/"
        },
        {
          "id": 629,
          "title": "Database Connection Pooling and Driver performance tuning",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/what-is-database-connection-pooling/"
        },
        {
          "id": 630,
          "title": "Database Replication topologies: Master-Replica and Multi-Master systems",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/data-replication-in-dbms/"
        },
        {
          "id": 632,
          "title": "Database Sharding, Hash Partitioning, and Range Partitioning designs",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/database-sharding-a-system-design-concept/"
        },
        {
          "id": 646,
          "title": "Object-Relational Mapping (ORM) vs Query Builders vs Raw SQL performance",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/orm-object-relational-mapping/"
        },
        {
          "id": 647,
          "title": "Database Migrations and Schema evolution best practices",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/database-migration/"
        },
        {
          "id": 650,
          "title": "Distributed Transactions: Two-Phase Commit (2PC) vs Saga pattern",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/two-phase-commit-protocol/"
        },
        {
          "id": 651,
          "title": "Database Backups: Logical vs Physical backups and Point-in-Time Recovery (PITR)",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/types-of-database-backups/"
        },
        {
          "id": 652,
          "title": "Database Clustered vs Non-Clustered Indexes performance differences",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/difference-between-clustered-and-non-clustered-index/"
        },
        {
          "id": 653,
          "title": "Relational Algebra: Selection, Projection, Join, Division, and Set operations",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-of-relational-algebra-in-dbms/"
        },
        {
          "id": 654,
          "title": "SQL CTEs (Common Table Expressions) vs Subqueries query optimization",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/cte-vs-subquery/"
        },
        {
          "id": 655,
          "title": "SQL Truncate vs Delete vs Drop commands under transaction logs",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/difference-between-drop-truncate-and-delete-in-sql/"
        },
        {
          "id": 656,
          "title": "Database Cursor Types (Static, Dynamic, Keyset-driven) and performance impact",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/sql-cursors/"
        },
        {
          "id": 657,
          "title": "Relational Tuple Calculus vs Domain Calculus concepts",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/tuple-relational-calculus/"
        },
        {
          "id": 658,
          "title": "SQL Window Functions: Lead, Lag, First_Value, and Last_Value usage",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/sql-lead-and-lag-functions/"
        },
        {
          "id": 659,
          "title": "Database Partition Pruning and query execution performance",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/database-partitioning/"
        },
        {
          "id": 660,
          "title": "Database Isolation Anomalies: Write Skew and Lost Updates in depth",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/write-skew-and-lost-updates-in-dbms/"
        },
        {
          "id": 661,
          "title": "Database Locking: Optimistic vs Pessimistic Locking concurrency trade-offs",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/optimistic-and-pessimistic-locking-in-dbms/"
        },
        {
          "id": 662,
          "title": "Database Storage: Row-oriented vs Column-oriented storage engines",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/row-oriented-vs-column-oriented-databases/"
        },
        {
          "id": 663,
          "title": "SQL Injection (SQLi) prevention, prepared statements, and query sanitization",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/sql-injection-prevention/"
        },
        {
          "id": 664,
          "title": "Database Connection Pools sizing rules (HikariCP / pgBouncer)",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/connection-pooling-in-java/"
        },
        {
          "id": 665,
          "title": "Database Failover topologies: Active-Passive vs Active-Active structures",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/database-failover-mechanisms/"
        },
        {
          "id": 666,
          "title": "Database WAL (Write-Ahead Logging) checkpoints and data flushing",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/write-ahead-logging-wal-in-dbms/"
        },
        {
          "id": 667,
          "title": "Database Statistics, Histograms, and Query Optimizer cardinality estimation",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/cardinality-estimation-in-dbms/"
        }
      ],
      "storagePrefix": "databases-sql-completed"
    },
    {
      "key": "databases-nosql",
      "label": "NoSQL",
      "items": [
        {
          "id": 628,
          "title": "Full-Text Search Indexing, Tokenizers, and Document vectors",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/what-is-full-text-search/"
        },
        {
          "id": 631,
          "title": "Consensus in Distributed Databases: Paxos and Raft protocols",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/consensus-algorithms-paxos-and-raft/"
        },
        {
          "id": 633,
          "title": "CAP Theorem and Distributed Database trade-offs",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/the-cap-theorem-in-dbms/"
        },
        {
          "id": 634,
          "title": "PACELC Theorem: Latency vs Consistency trade-offs under partition and normal states",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/pacelc-theorem-in-distributed-systems/"
        },
        {
          "id": 635,
          "title": "Introduction to NoSQL categories: Key-Value, Document, Wide-Column, Graph",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/introduction-to-nosql/"
        },
        {
          "id": 636,
          "title": "Document Databases: MongoDB CRUD, Indexes, and Aggregation framework",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/mongodb-introduction/"
        },
        {
          "id": 637,
          "title": "Key-Value Stores: Redis data structures, memory eviction, and replication",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/redis-introduction/"
        },
        {
          "id": 638,
          "title": "Wide-Column Stores: Cassandra storage model, LSM-Trees, and CQL",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/apache-cassandra-introduction/"
        },
        {
          "id": 639,
          "title": "Graph Databases: Neo4j Cypher queries, nodes, and relationships model",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/introduction-to-neo4j-and-graph-databases/"
        },
        {
          "id": 640,
          "title": "Consistent Hashing and Distributed Hash Tables (DHT)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/consistent-hashing/"
        },
        {
          "id": 641,
          "title": "Dynamo Paper Architecture: Gossip Protocol, Sloppy Quorums, and Hinted Handoff",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/dynamo-a-distributed-key-value-storage-system/"
        },
        {
          "id": 642,
          "title": "Eventual Consistency, Conflict-free Replicated Data Types (CRDTs), and Vector Clocks",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/eventual-consistency-in-distributed-systems/"
        },
        {
          "id": 643,
          "title": "Time-Series Databases: InfluxDB and Prometheus storage layout",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/time-series-database/"
        },
        {
          "id": 644,
          "title": "Vector Databases: Milvus, Pinecone, pgvector and HNSW search indexing",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/vector-database/"
        },
        {
          "id": 645,
          "title": "Search Engines: Elasticsearch Inverted Index and Shard allocation",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/elasticsearch-introduction/"
        },
        {
          "id": 648,
          "title": "Database Caching Patterns: Cache-Aside, Write-Through, Write-Behind",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/caching-system-design-concept/"
        },
        {
          "id": 668,
          "title": "BASE Properties (Basically Available, Soft State, Eventual Consistency) in NoSQL",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/acid-vs-base-comparison-in-dbms/"
        },
        {
          "id": 669,
          "title": "Document Stores vs Key-Value Stores vs Graph Databases design trade-offs",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/difference-between-document-database-and-key-value-database/"
        },
        {
          "id": 670,
          "title": "DynamoDB Partition Keys, Sort Keys, and Local/Global Secondary Indexes",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/amazon-dynamodb-indexes/"
        },
        {
          "id": 671,
          "title": "Cassandra Write Path: Memtable, Commit Log, and SSTable flush mechanics",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/apache-cassandra-write-path/"
        },
        {
          "id": 672,
          "title": "Cassandra Read Path: Bloom Filters, Row Cache, Partition Summary, and SSTables",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/apache-cassandra-read-path/"
        },
        {
          "id": 673,
          "title": "LSM-Trees (Log-Structured Merge-Trees) vs B-Trees write amplification comparison",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/log-structured-merge-tree-lsm-tree/"
        },
        {
          "id": 674,
          "title": "ScyllaDB and Cassandra peer-to-peer replication ring topology",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/data-replication-in-cassandra/"
        },
        {
          "id": 675,
          "title": "Gossip Protocol and Node failure detection in Cassandra/DynamoDB",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/gossip-protocol/"
        },
        {
          "id": 676,
          "title": "Redis Persistence Models: RDB snapshots vs AOF append-only log files",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/redis-persistence-rdb-and-aof/"
        },
        {
          "id": 677,
          "title": "Redis Clustering, Sentinel high availability, and hash slots hashing",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/redis-cluster-and-sentinel/"
        },
        {
          "id": 678,
          "title": "Vector Databases Similarity metrics: Cosine, Dot Product, and L2 Distance",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/similarity-metrics-in-vector-databases/"
        },
        {
          "id": 679,
          "title": "Hierarchical Navigable Small World (HNSW) graphs index in Vector DBs",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/hierarchical-navigable-small-world-hnsw/"
        },
        {
          "id": 680,
          "title": "Inverted Indexes in Document Search: TF-IDF vs BM25 scoring algorithms",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/tf-idf-model-for-information-retrieval/"
        },
        {
          "id": 681,
          "title": "Eventual Consistency models: Read-Your-Writes and Monotonic Read consistency",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/eventual-consistency/"
        },
        {
          "id": 682,
          "title": "Conflict resolution in NoSQL: Last-Write-Wins (LWW) vs Vector Clocks",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/conflict-resolution-in-distributed-systems/"
        },
        {
          "id": 683,
          "title": "Time-to-Live (TTL) expiration strategies in Key-Value and Document DBs",
          "difficulty": "EASY",
          "link": "https://www.geeksforgeeks.org/time-to-live-ttl-in-nosql/"
        },
        {
          "id": 684,
          "title": "Graph Databases Cypher/Gremlin traversal optimization and index lookups",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/neo4j-cypher-query-optimization/"
        },
        {
          "id": 685,
          "title": "Neo4j Double-degree freedom, relationships, and property graphs",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/neo4j-graph-relationships/"
        },
        {
          "id": 686,
          "title": "Time-Series Databases: TSM (Time Structured Merge) files",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/time-series-databases-tsdb/"
        },
        {
          "id": 687,
          "title": "Prometheus Pull-based collection model vs Pushgateway setups",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/prometheus-monitoring-tool/"
        },
        {
          "id": 688,
          "title": "Elasticsearch Shard Allocation, replicas, and index split strategies",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/elasticsearch-shards-and-replicas/"
        },
        {
          "id": 689,
          "title": "Saga Pattern Orchestration vs Choreography in distributed transactions",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/saga-pattern-in-microservices/"
        },
        {
          "id": 690,
          "title": "Outbox Pattern for reliable database state events microservices messaging",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/transactional-outbox-pattern/"
        },
        {
          "id": 691,
          "title": "CAP Theorem Proof and Network Partition definition",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/cap-theorem-proof/"
        },
        {
          "id": 692,
          "title": "Single-Leader vs Multi-Leader replication conflict resolution strategies",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/replication-conflict-resolution/"
        },
        {
          "id": 693,
          "title": "Leaderless replication write/read quorums (W + R > N)",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/leaderless-replication/"
        },
        {
          "id": 694,
          "title": "Replication Lag anomalies: Read-after-write and Monotonic reads",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/replication-lag/"
        },
        {
          "id": 695,
          "title": "CQRS (Command Query Responsibility Segregation) pattern with NoSQL reads",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/cqrs-design-pattern/"
        },
        {
          "id": 696,
          "title": "Distributed Lock managers: Redlock algorithm using Redis",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/redis-redlock/"
        },
        {
          "id": 697,
          "title": "Vector Embeddings pipelines, text chunking, and metadata filtering",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/vector-embeddings/"
        },
        {
          "id": 698,
          "title": "MongoDB Sharded Cluster: Config Servers, Query Routers (mongos), Shards",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/sharding-in-mongodb/"
        },
        {
          "id": 699,
          "title": "DynamoDB Streams and change-data-capture (CDC) event streaming",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/dynamodb-streams/"
        },
        {
          "id": 700,
          "title": "Cassandra Lightweight Transactions (LWT) and Paxos consensus protocol",
          "difficulty": "HARD",
          "link": "https://www.geeksforgeeks.org/cassandra-lightweight-transactions/"
        },
        {
          "id": 701,
          "title": "Redis Pub/Sub vs Redis Streams log-based message queues",
          "difficulty": "MEDIUM",
          "link": "https://www.geeksforgeeks.org/redis-streams/"
        }
      ],
      "storagePrefix": "databases-nosql-completed"
    },
    {
      "key": "completed-databases-leetcode",
      "label": "LeetCode SQL",
      "items": [
        {
          "id": 175,
          "title": "Combine Two Tables",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/combine-two-tables/"
        },
        {
          "id": 176,
          "title": "Second Highest Salary",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/second-highest-salary/"
        },
        {
          "id": 177,
          "title": "Nth Highest Salary",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/nth-highest-salary/"
        },
        {
          "id": 178,
          "title": "Rank Scores",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/rank-scores/"
        },
        {
          "id": 180,
          "title": "Consecutive Numbers",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/consecutive-numbers/"
        },
        {
          "id": 181,
          "title": "Employees Earning More Than Their Managers",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/employees-earning-more-than-their-managers/"
        },
        {
          "id": 182,
          "title": "Duplicate Emails",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/duplicate-emails/"
        },
        {
          "id": 183,
          "title": "Customers Who Never Order",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/customers-who-never-order/"
        },
        {
          "id": 184,
          "title": "Department Highest Salary",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/department-highest-salary/"
        },
        {
          "id": 185,
          "title": "Department Top Three Salaries",
          "difficulty": "HARD",
          "link": "https://leetcode.com/problems/department-top-three-salaries/"
        },
        {
          "id": 196,
          "title": "Delete Duplicate Emails",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/delete-duplicate-emails/"
        },
        {
          "id": 197,
          "title": "Rising Temperature",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/rising-temperature/"
        },
        {
          "id": 262,
          "title": "Trips and Users",
          "difficulty": "HARD",
          "link": "https://leetcode.com/problems/trips-and-users/"
        },
        {
          "id": 511,
          "title": "Game Play Analysis I",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/game-play-analysis-i/"
        },
        {
          "id": 512,
          "title": "Game Play Analysis II",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/game-play-analysis-ii/"
        },
        {
          "id": 550,
          "title": "Game Play Analysis IV",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/game-play-analysis-iv/"
        },
        {
          "id": 570,
          "title": "Managers with at Least 5 Direct Reports",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/managers-with-at-least-5-direct-reports/"
        },
        {
          "id": 577,
          "title": "Employee Bonus",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/employee-bonus/"
        },
        {
          "id": 584,
          "title": "Find Customer Referee",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/find-customer-referee/"
        },
        {
          "id": 585,
          "title": "Investments in 2016",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/investments-in-2016/"
        },
        {
          "id": 586,
          "title": "Customer Placing the Largest Number of Orders",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/customer-placing-the-largest-number-of-orders/"
        },
        {
          "id": 595,
          "title": "Big Countries",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/big-countries/"
        },
        {
          "id": 596,
          "title": "Classes More Than 5 Students",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/classes-more-than-5-students/"
        },
        {
          "id": 601,
          "title": "Human Traffic of Stadium",
          "difficulty": "HARD",
          "link": "https://leetcode.com/problems/human-traffic-of-stadium/"
        },
        {
          "id": 602,
          "title": "Friend Requests II: Who Has the Most Friends",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/friend-requests-ii-who-has-the-most-friends/"
        },
        {
          "id": 607,
          "title": "Sales Person",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/sales-person/"
        },
        {
          "id": 608,
          "title": "Tree Node",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/tree-node/"
        },
        {
          "id": 610,
          "title": "Triangle Judgement",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/triangle-judgement/"
        },
        {
          "id": 619,
          "title": "Biggest Single Number",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/biggest-single-number/"
        },
        {
          "id": 620,
          "title": "Not Boring Movies",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/not-boring-movies/"
        },
        {
          "id": 626,
          "title": "Exchange Seats",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/exchange-seats/"
        },
        {
          "id": 627,
          "title": "Swap Salary",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/swap-salary/"
        },
        {
          "id": 1045,
          "title": "Customers Who Bought All Products",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/customers-who-bought-all-products/"
        },
        {
          "id": 1050,
          "title": "Actors and Directors Who Cooperated At Least Three Times",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/actors-and-directors-who-cooperated-at-least-three-times/"
        },
        {
          "id": 1068,
          "title": "Product Sales Analysis I",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/product-sales-analysis-i/"
        },
        {
          "id": 1070,
          "title": "Product Sales Analysis III",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/product-sales-analysis-iii/"
        },
        {
          "id": 1075,
          "title": "Project Employees I",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/project-employees-i/"
        },
        {
          "id": 1084,
          "title": "Sales Analysis III",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/sales-analysis-iii/"
        },
        {
          "id": 1141,
          "title": "User Activity for the Past 30 Days I",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/user-activity-for-the-past-30-days-i/"
        },
        {
          "id": 1148,
          "title": "Article Views I",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/article-views-i/"
        },
        {
          "id": 1158,
          "title": "Market Analysis I",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/market-analysis-i/"
        },
        {
          "id": 1164,
          "title": "Product Price at a Given Date",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/product-price-at-a-given-date/"
        },
        {
          "id": 1173,
          "title": "Immediate Food Delivery I",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/immediate-food-delivery-i/"
        },
        {
          "id": 1174,
          "title": "Immediate Food Delivery II",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/immediate-food-delivery-ii/"
        },
        {
          "id": 1193,
          "title": "Monthly Transactions I",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/monthly-transactions-i/"
        },
        {
          "id": 1204,
          "title": "Last Person to Fit in the Bus",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/last-person-to-fit-in-the-bus/"
        },
        {
          "id": 1211,
          "title": "Queries Quality and Percentage",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/queries-quality-and-percentage/"
        },
        {
          "id": 1251,
          "title": "Average Selling Price",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/average-selling-price/"
        },
        {
          "id": 1280,
          "title": "Students and Examinations",
          "difficulty": "EASY",
          "link": "https://leetcode.com/problems/students-and-examinations/"
        },
        {
          "id": 1321,
          "title": "Restaurant Growth",
          "difficulty": "MEDIUM",
          "link": "https://leetcode.com/problems/restaurant-growth/"
        }
      ],
      "storagePrefix": "completed-databases-leetcode"
    }
  ]
};
