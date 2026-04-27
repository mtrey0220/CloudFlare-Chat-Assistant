// Define the environment variables for TypeScript
export interface Env {
	AI: {
	  run: (model: string, options: any) => Promise<any>;
	};
  }
  export default {
	async fetch(request: Request, env: Env): Promise<Response> {
	  const url = new URL(request.url);
  
	  // 1. Serve the Chat UI 
	  if (request.method === "GET" && url.pathname === "/") {
		return new Response(HTML, { 
		  headers: { "Content-Type": "text/html" } 
		});
	  }
  
	  // 2. Handle AI chat messages 
	  if (request.method === "POST" && url.pathname === "/chat") {
		const { message, history } = await request.json() as any;
  
		// Build conversation with memory 
		const messages = [
		  { role: "system", content: "You are a helpful assistant powered by Cloudflare." },
		  ...(history || []),
		  { role: "user", content: message },
		];
  
		// Call Llama 3.3 via Workers AI
		const response: any = await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
		  messages,
		});
  
		return new Response(JSON.stringify({ reply: response.response }), {
		  headers: { "Content-Type": "application/json" }
		});
	  }
  
	  return new Response("Not found", { status: 404 });
	},
  };
  
  const HTML = `<!DOCTYPE html>
  <html lang="en">
  <head>
	<meta charset="UTF-8" />
	<title>CF AI Chat Assistant</title>
	<style>
	  body { font-family: -apple-system, system-ui, sans-serif; max-width: 600px; margin: 40px auto; padding: 0 16px; background: #121212; }
	  #chat { border: 1px solid #ddd; border-radius: 12px; height: 450px; overflow-y: auto; padding: 16px; margin-bottom: 12px; background: white; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
	  .user { text-align: right; color: #0050b3; margin: 12px 0; font-weight: 500; }
	  .bot { text-align: left; color: #333; margin: 12px 0; background: #f0f0f0; padding: 8px 12px; border-radius: 8px; display: inline-block; }
	  #input-row { display: flex; gap: 8px; }
	  input { flex: 1; padding: 12px; border: 1px solid #ccc; border-radius: 8px; outline: none; }
	  button { padding: 10px 24px; background: #f38020; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; }
	  button:hover { background: #d36d10; }
	</style>
  </head>
  <body>
	<h2 style="color: #f38020;">☁️ Cloudflare AI Chat</h2>
	<div id="chat"></div>
	<div id="input-row">
	  <input id="msg" placeholder="Ask Llama 3.3 something..." />
	  <button onclick="send()">Send</button>
	</div>
	<script>
	  let history = [];
	  async function send() {
		const input = document.getElementById("msg");
		const chat = document.getElementById("chat");
		const message = input.value.trim();
		if (!message) return;
		input.value = "";
		chat.innerHTML += '<div class="user">You: ' + message + '</div>';
		
		const res = await fetch("/chat", {
		  method: "POST",
		  headers: { "Content-Type": "application/json" },
		  body: JSON.stringify({ message, history }),
		});
		const data = await res.json();
		
		history.push({ role: "user", content: message });
		history.push({ role: "assistant", content: data.reply });
		
		chat.innerHTML += '<div class="bot">AI: ' + data.reply + '</div>';
		chat.scrollTop = chat.scrollHeight;
	  }
	  document.getElementById("msg").addEventListener("keydown", e => e.key === "Enter" && send());
	</script>
  </body>
  </html>`;
