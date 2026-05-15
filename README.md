### Cloudflare AI Chat Assistant
A high performance, AI chat application built for the Cloudflare Software Engineering Internship. This project demonstrates a full-stack implementation using Cloudflare Workers, Meta's Llama 3.3, and a custom built responsive UI made by me.

### Live Demo
https://cf-chatbot.mtrey0220.workers.dev

### Architecture & Components
This project is designed as a single-unit Edge Worker, separating logic into three core components:

1. The UI Component (Frontend)
The Worker serves a custom interface. It uses JavaScript to manage the chat stream and handle API communication without the need for heavy frameworks.

2. The LLM Component (Intelligence)
Powered by @cf/meta/llama-3.3-70b-instruct-fp8-fast. This model provides reasonible reasoning while maintaining the low-latency required for a responsive chat experience.

3. The State Component (Memory)
To simulate a "conversation," the application maintains a history array on the client side. This history is sent with every new request, allowing the Worker to inject context into the LLM prompt.

### Tech Stack
Language: TypeScript

Runtime: Cloudflare Workers (V8 Isolate)

AI Model: Llama 3.3 70B

Dev Tools: Wrangler CLI

### Author
---
Trey Mitchell
B.S. Mathematics | Minor in Computer Science
