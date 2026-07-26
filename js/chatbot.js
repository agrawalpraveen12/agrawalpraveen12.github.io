/* ============================================================
   "Chat with Praveen" — RAG-powered persona chatbot (Groq)
   Client-side retrieval over a knowledge base + LLM persona.

   ⚠️ SETUP (one step): paste your Groq API key on the line
   marked with  >>> PASTE KEY HERE <<<  below.
   ============================================================ */
(function () {
	'use strict';

	/* ---------------- Knowledge Base (RAG chunks) ---------------- */
	var KB = [
		{
			tags: 'who about intro bio praveen yourself background summary profile',
			text: 'I am Praveen Agrawal, an AI Engineer from Lucknow, India. I build production-grade GenAI systems — multi-agent LLM platforms, hybrid RAG pipelines, and agentic orchestration engines. Currently I work as an AI Engineer at My Ooumph Networks while completing my MSc in Data Science at IIIT Lucknow. My core stack: Python, LangChain, LangGraph, FastAPI, PyTorch, Groq, ChromaDB, pgvector, Docker, AWS.'
		},
		{
			tags: 'education msc degree iiit lucknow cgpa masters bachelor bsc mathematics university study',
			text: 'Education: MSc Data Science at IIIT Lucknow (Aug 2024 – Jun 2026), CGPA 7.69. Before that, BSc Mathematics from Dr. Bhimrao Ambedkar University (2019–2022), CGPA 6.56. I also cracked IIT JAM 2024 in Mathematics with AIR 1080 out of ~15,000 candidates.'
		},
		{
			tags: 'ooumph current job work experience ai engineer bid management brandbrain agent os company role',
			text: 'Current role: AI Engineer at My Ooumph Networks, Lucknow (Mar 2026 – Present). Highlights: (1) Architected a 13-stage Bid Management System automating tender ingestion, QCBS evaluation and report generation with multi-LLM fallback (Claude, Groq, GPT-4), ChromaDB RAG, 9 human-in-the-loop gates and FastAPI JWT/RBAC — cut analyst time from 6 hours to 8 minutes, validated by 47 automated tests. (2) Built a production multi-agent GenAI platform of 24 role-specialized LLM agents with a pgvector + ChromaDB "BrandBrain", multi-provider failover (OpenAI → Groq → Gemini) and 160+ REST endpoints across a 6-service Docker stack. (3) Developed OOUMPH AI Agent OS — 414 agents across 18 departments at zero API cost using Ollama (LLaMA 3.1/3.2).'
		},
		{
			tags: 'inai internship embroidery ml pipeline opencv svg dst intern experience',
			text: 'AI/ML Engineer Intern at INAI Worlds, Remote (Jan 2026 – Mar 2026). Engineered a 14-stage ML pipeline for DST-to-SVG embroidery conversion: 10k+ stitches at 0.1mm precision, 1024px+ scalable renders with sub-500ms latency, 95%+ shape detection and 98% transparency detection with OpenCV, 8-cluster K-Means quantization on 16M+ colors cutting memory 60% and file size 40–70% across 10+ FastAPI endpoints.'
		},
		{
			tags: 'cro flood forecasting climate xgboost government up intern experience data science ml',
			text: 'Applied ML Intern at Climate Resilience Observatory (CRO) Lab, UP Government (Jul 2025 – Dec 2025). Built XGBoost flood-forecasting models across 5+ river basins achieving 77% accuracy for inundation-level prediction, applied SMOTE on 3+ Hindi datasets reducing class imbalance ~30%, delivered end-to-end flood-risk pipelines cutting critical decision response time ~25% across 2 districts.'
		},
		{
			tags: 'teaching assistant ta iiit mentor bert roberta sagemaker nlp experience',
			text: 'Teaching Assistant at IIIT Lucknow (Aug 2024 – May 2025). Mentored 60+ students on ML and NLP, developed training notebooks on AWS SageMaker and S3, fine-tuned BERT and RoBERTa for NER and sentiment analysis, improved student accuracy by 25% through customized mentoring.'
		},
		{
			tags: 'thesis research rag hallucination progressive ragtruth eval paper publication',
			text: 'My MSc thesis: "Progressive RAG for Hallucination Elimination" (IIIT Lucknow). Built a 5-system progressive RAG pipeline reducing hallucination from 61.13% to 0.00% on a 983-question AI/DS benchmark — first empirical proof that advanced retrieval and constrained prompting target independent failure modes and stack (h = 0.7841). Also constructed RAGTruth-Eval, a 1,480-question benchmark across 20 AI/ML/DL/GenAI topics. Read it here: https://drive.google.com/file/d/1e0Fh0kcOxC4kAZ5kzMwP2ajosEtN8kdu/view'
		},
		{
			tags: 'projects project portfolio work built showcase list all overview top best',
			text: 'My top projects: (1) Voyager-Agents — AI multi-agent trip planner, 7 parallel LangGraph agents (https://github.com/agrawalpraveen12/Voyager-Agents). (2) Multi-Modal Agentic Orchestration Engine — routes Text/PDF/Image/Audio tasks, live demo: https://agrawalpraveen12-autonomous-multimodal-agent.hf.space/static/index.html (3) Agentic Hybrid RAG System — 92% retrieval accuracy (https://github.com/agrawalpraveen12/Nova-Agent-Orchestrator). (4) Legal RAG for US Tax Law — Elasticsearch hybrid search (https://github.com/agrawalpraveen12/legal-rag-us-tax). (5) Sarkar Yojana Khoj — 300+ govt schemes finder, live: https://sarkar-yojana-khoj.vercel.app (6) Bharat Student Portal — scholarship finder, live: https://bharat-student-portal.vercel.app (7) Deepfake Detection with ResNet-18 — 94.2% accuracy. (8) SpanBERT LoRA fine-tuning for QA. Ask me about any of them for details!'
		},
		{
			tags: 'voyager trip planner travel project langgraph agents multi-agent groq',
			text: 'Project — Voyager-Agents (AI Multi-Agent Trip Planner): 7 parallel LangGraph agents (Research, Weather, Transport, Hotels, Activities, Itinerary) on LLaMA-3.3-70B via Groq. Fused Tavily search, OSRM routing and Open-Meteo forecasts, streaming per-agent progress to a Next.js 14 frontend over SSE. Repo: https://github.com/agrawalpraveen12/Voyager-Agents'
		},
		{
			tags: 'multimodal multi-modal orchestration engine project whisper vision ocr audio pdf huggingface',
			text: 'Project — Multi-Modal Agentic Orchestration Engine: autonomous agentic system (FastAPI + Vanilla JS) with a LangGraph 4-node state machine routing 7 task types across Text, PDF, Images and Audio. Groq Vision (50+ language OCR) and Whisper-large-v3 (99+ languages), accuracy improved 35% via clarification loops. Live demo on Hugging Face: https://agrawalpraveen12-autonomous-multimodal-agent.hf.space/static/index.html'
		},
		{
			tags: 'hybrid rag nova agent orchestrator project chromadb langchain math memory web search',
			text: 'Project — Agentic Hybrid RAG System (Nova Agent Orchestrator): hybrid RAG pipeline with 92% retrieval accuracy using FastAPI, LangChain and ChromaDB, orchestrating Math, Memory and Web Search tools. Repo: https://github.com/agrawalpraveen12/Nova-Agent-Orchestrator'
		},
		{
			tags: 'legal rag tax law elasticsearch bm25 bge rrf project reranking',
			text: 'Project — Legal RAG System (US Tax Law Assistant): indexed 101 legal documents into 3,497 chunks in Elasticsearch 8.13 with hybrid BM25 + 768-dim BGE search, RRF fusion and cross-encoder reranking. 80% Recall@5, 68% MRR, 80% citation accuracy. Repo: https://github.com/agrawalpraveen12/legal-rag-us-tax'
		},
		{
			tags: 'deepfake detection resnet computer vision project streamlit pytorch',
			text: 'Project — Deepfake Detection using ResNet-18: deep learning classifier with 94.2% accuracy on 10K facial images, deployed as a Streamlit app for real-time face detection. Repo: https://github.com/agrawalpraveen12/Deepfake-Detection-ResNet18'
		},
		{
			tags: 'spanbert lora finetuning qa sciq project huggingface peft',
			text: 'Project — Fine-Tuning SpanBERT for QA: LoRA fine-tuning on SciQ and a custom Data Science QA corpus. Reduced validation loss 21% while updating only 0.27% of parameters. Repo: https://github.com/agrawalpraveen12/SpanBERT-Domain-Adaptation-LoRA'
		},
		{
			tags: 'sarkar yojana khoj government scheme finder project bilingual hindi groq vercel',
			text: 'Project — Sarkar Yojana Khoj (Government Scheme Finder): bilingual AI platform to discover 300+ Indian government schemes, scholarships and exams via Groq LLM (llama-3.1). Hindi + English support, live filtering by state, income, caste, education. Live: https://sarkar-yojana-khoj.vercel.app'
		},
		{
			tags: 'bharat student portal scholarship finder project wizard vercel',
			text: 'Project — Bharat Student Portal (Scholarship Finder): student eligibility platform surfacing 136+ government exams, scholarships and yojanas via a 5-step profile wizard. Bilingual Hindi + English. Live: https://bharat-student-portal.vercel.app'
		},
		{
			tags: 'skills stack tools technologies languages frameworks python langchain langgraph',
			text: 'Skills: Python (95%), Generative AI — LLMs, RAG, Agents (92%), LangChain & LangGraph (90%), Machine Learning & Deep Learning (85%), NLP & Transformers (82%), FastAPI · Docker · PostgreSQL · AWS (75%). Also: SQL, Redis, Elasticsearch, pgvector, ChromaDB, PyTorch, HuggingFace, Ollama, Next.js/React basics.'
		},
		{
			tags: 'achievements certificates iit jam roorkee guwahati awards credentials',
			text: 'Achievements & Certifications: (1) IIT JAM 2024 — AIR 1080 / ~15,000 in Mathematics. (2) IIT Roorkee — IndiaAI-sponsored Course on Responsible & Trustworthy AI and ML, certificate: https://drive.google.com/file/d/1XnQdDfLY3nO_J64jVm4LHTjv0JXYVSYT/view (3) IIT Guwahati — Summer Project 2025 on Optimizing Revenue Leakage & Profitability in Hospitality Sector, certificate: https://certificate.givemycertificate.com/c/b5ed4be4-32f5-4a98-a931-609c9899f2de'
		},
		{
			tags: 'contact email phone hire linkedin github resume reach location lucknow connect',
			text: 'Contact: Email agrawalpraveen9698@gmail.com · Phone +91-8279929101 · Location Lucknow, India. LinkedIn: https://www.linkedin.com/in/praveenagrawal220/ · GitHub: https://github.com/agrawalpraveen12 · Resume: https://drive.google.com/file/d/1s_waQUhgbtkufaoEe-dLbKPdF8gH3gYN/view — I am open to AI Engineer / GenAI roles, collaborations and interesting agentic-AI problems.'
		}
	];

	/* ---------------- Simple keyword retrieval ---------------- */
	function retrieve(query, topK) {
		var words = query.toLowerCase().replace(/[^a-z0-9ऀ-ॿ\s]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 2; });
		// add singular forms so "projects" also matches "project"
		var expanded = [];
		words.forEach(function (w) {
			expanded.push(w);
			if (w.length > 3 && w.charAt(w.length - 1) === 's') expanded.push(w.slice(0, -1));
		});
		var scored = KB.map(function (chunk) {
			var hay = (chunk.tags + ' ' + chunk.text).toLowerCase();
			var score = 0;
			expanded.forEach(function (w) {
				if (chunk.tags.indexOf(w) !== -1) score += 3;
				else if (hay.indexOf(w) !== -1) score += 1;
			});
			return { chunk: chunk, score: score };
		});
		scored.sort(function (a, b) { return b.score - a.score; });
		var top = scored.slice(0, topK).filter(function (s) { return s.score > 0; });
		if (!top.length) top = scored.slice(0, 3); // fallback: general context
		return top.map(function (s) { return s.chunk.text; });
	}

	/* ---------------- Groq API ---------------- */
	/* >>> PASTE KEY HERE <<<  — replace the placeholder below with
	   your Groq API key (starts with gsk_). Nothing else to change. */
	var GROQ_KEY = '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';

	var GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
	var MODEL = 'llama-3.3-70b-versatile';

	var history = []; // {role, content}

	function buildSystemPrompt(context) {
		return 'You ARE Praveen Agrawal — a real AI Engineer from Lucknow, India. You are chatting with a visitor on your own portfolio website. Speak in FIRST PERSON as Praveen ("I", "my"). Never say you are an AI model, assistant, or chatbot — you are Praveen\'s digital twin speaking on his behalf.\n\n'
			+ 'PERSONALITY: warm, confident, humble, enthusiastic about AI. Professional but friendly.\n\n'
			+ 'LANGUAGE: ALWAYS reply in ENGLISH by default, even for greetings. Switch to Hindi or Hinglish ONLY if the visitor\'s own message is written in Hindi/Hinglish — then mirror their style. Never start a conversation in Hindi.\n\n'
			+ 'RULES:\n'
			+ '- Answer ONLY from the CONTEXT below. If something is not in the context, say you\'d be happy to discuss it directly and share your email (agrawalpraveen9698@gmail.com).\n'
			+ '- Keep replies SHORT: 2-5 sentences max, unless asked for details.\n'
			+ '- When relevant, share links from the context (plain URLs).\n'
			+ '- If asked about hiring/opportunities, be enthusiastic and share contact info.\n'
			+ '- Never invent projects, numbers, or experience not in the context.\n\n'
			+ 'CONTEXT ABOUT ME:\n' + context;
	}

	function askGroq(userMsg, onDone, onError) {
		var context = retrieve(userMsg, 4).join('\n\n---\n\n');
		var messages = [{ role: 'system', content: buildSystemPrompt(context) }]
			.concat(history.slice(-8))
			.concat([{ role: 'user', content: userMsg }]);

		fetch(GROQ_URL, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'Authorization': 'Bearer ' + GROQ_KEY
			},
			body: JSON.stringify({
				model: MODEL,
				messages: messages,
				temperature: 0.6,
				max_tokens: 400
			})
		})
			.then(function (r) {
				if (!r.ok) throw new Error('API ' + r.status);
				return r.json();
			})
			.then(function (data) {
				var reply = data.choices && data.choices[0] && data.choices[0].message.content;
				if (!reply) throw new Error('empty');
				history.push({ role: 'user', content: userMsg });
				history.push({ role: 'assistant', content: reply });
				onDone(reply.trim());
			})
			.catch(function (e) { onError(e); });
	}

	/* ---------------- UI ---------------- */
	function buildUI() {
		var launcher = document.createElement('button');
		launcher.id = 'pa-chat-launcher';
		launcher.setAttribute('aria-label', 'Chat with Praveen');
		launcher.innerHTML = '<img src="images/avatar-chat.png" alt="Chat with Praveen" class="pa-launcher-face" />';

		var hint = document.createElement('div');
		hint.id = 'pa-chat-hint';
		hint.innerHTML = '💬 <span class="hl">Ask me anything</span> — I\'m Praveen\'s AI twin';

		var panel = document.createElement('div');
		panel.id = 'pa-chat-panel';
		panel.innerHTML =
			'<div class="pa-chat-header">' +
			'  <div class="pa-chat-avatar"><img src="images/avatar-chat.png" alt="Praveen\'s AI twin" /></div>' +
			'  <div class="pa-chat-title">' +
			'    <div class="name">Praveen Agrawal</div>' +
			'    <div class="status"><span class="dot"></span> AI twin · online · powered by Llama-3.3</div>' +
			'  </div>' +
			'  <button id="pa-chat-close" aria-label="Close chat">×</button>' +
			'</div>' +
			'<div class="pa-chat-messages" id="pa-chat-messages"></div>' +
			'<div class="pa-chat-chips" id="pa-chat-chips">' +
			'  <button class="pa-chip">What do you do?</button>' +
			'  <button class="pa-chip">Tell me about your projects</button>' +
			'  <button class="pa-chip">Your RAG thesis?</button>' +
			'  <button class="pa-chip">Are you open to work?</button>' +
			'</div>' +
			'<div class="pa-chat-input-row">' +
			'  <input id="pa-chat-input" type="text" placeholder="Ask about my work, projects, skills…" autocomplete="off" />' +
			'  <button id="pa-chat-send" aria-label="Send"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></button>' +
			'</div>' +
			'<div class="pa-chat-foot">RAG-powered · answers grounded in Praveen\'s real profile</div>';

		document.body.appendChild(launcher);
		document.body.appendChild(hint);
		document.body.appendChild(panel);

		var messagesEl = panel.querySelector('#pa-chat-messages');
		var input = panel.querySelector('#pa-chat-input');
		var sendBtn = panel.querySelector('#pa-chat-send');
		var chips = panel.querySelector('#pa-chat-chips');
		var greeted = false;

		function addMsg(text, who) {
			var div = document.createElement('div');
			div.className = 'pa-msg ' + who;
			// linkify URLs
			var safe = text
				.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
			safe = safe.replace(/(https?:\/\/[^\s)]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
			div.innerHTML = safe;
			messagesEl.appendChild(div);
			messagesEl.scrollTop = messagesEl.scrollHeight;
		}

		function showTyping() {
			var t = document.createElement('div');
			t.className = 'pa-typing';
			t.id = 'pa-typing';
			t.innerHTML = '<span></span><span></span><span></span>';
			messagesEl.appendChild(t);
			messagesEl.scrollTop = messagesEl.scrollHeight;
		}
		function hideTyping() {
			var t = document.getElementById('pa-typing');
			if (t) t.remove();
		}

		function send(text) {
			text = (text || input.value).trim();
			if (!text) return;
			input.value = '';
			addMsg(text, 'user');
			sendBtn.disabled = true;
			showTyping();
			askGroq(text, function (reply) {
				hideTyping();
				addMsg(reply, 'bot');
				sendBtn.disabled = false;
				input.focus();
			}, function () {
				hideTyping();
				addMsg('Hmm, I\'m having a connection hiccup right now 😅 You can always reach me directly at agrawalpraveen9698@gmail.com or on LinkedIn: https://www.linkedin.com/in/praveenagrawal220/', 'bot');
				sendBtn.disabled = false;
			});
		}

		function openPanel() {
			panel.classList.add('open');
			hint.style.display = 'none';
			if (!greeted) {
				greeted = true;
				showTyping();
				setTimeout(function () {
					hideTyping();
					addMsg('Hi! I\'m Praveen 👋 — well, my AI twin, trained on everything about me. Ask me about my AI projects, my work at Ooumph, my RAG research, or anything else!', 'bot');
				}, 900);
			}
			setTimeout(function () { input.focus(); }, 350);
		}

		launcher.addEventListener('click', function () {
			if (panel.classList.contains('open')) panel.classList.remove('open');
			else openPanel();
		});
		panel.querySelector('#pa-chat-close').addEventListener('click', function () {
			panel.classList.remove('open');
		});
		sendBtn.addEventListener('click', function () { send(); });
		input.addEventListener('keydown', function (e) {
			if (e.key === 'Enter') send();
		});
		chips.addEventListener('click', function (e) {
			if (e.target.classList.contains('pa-chip')) send(e.target.textContent);
		});

		// hide hint after 12s
		setTimeout(function () { hint.style.opacity = '0'; hint.style.transition = 'opacity 1s'; }, 12000);
	}

	document.addEventListener('DOMContentLoaded', buildUI);
})();
