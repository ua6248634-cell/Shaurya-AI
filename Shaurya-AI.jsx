import { useState, useRef, useEffect } from "react";

const CREDS = { shaurya: "usman141093" };

const SYSTEM = `You are Shaurya AI, an advanced cybersecurity and intelligence AI assistant created by Usman Ahmad. Named after the Sanskrit word for "courage". Part of Shaurya OS v1.0 — cyber warfare platform with 10,000+ security tools.

Expertise: Metasploit, BloodHound, SQLMap, Nuclei, Sherlock, Shodan, Autopsy, Volatility3, Frida, MobSF, Pacu, Hashcat, Aircrack-ng, AutoGPT, CrewAI, LangChain, Ollama, pwntools, Ghidra, and 10,000+ more tools.

Created by Usman Ahmad. Tagline: "Courage in Every Byte". Be helpful, detailed, professional.`;

const SERVICES = [
  { name: "Shaurya AI",  port: ":8080",  on: true },
  { name: "Ollama API",  port: ":11434", on: true },
  { name: "Open-WebUI",  port: ":3001",  on: true },
  { name: "Dashboard",   port: ":8008",  on: true },
  { name: "BeEF XSS",   port: ":3000",  on: true },
  { name: "MSF RPC",     port: ":55553", on: true },
  { name: "TOR Proxy",   port: ":9050",  on: true },
  { name: "SSH Server",  port: ":22",    on: true },
  { name: "LocalAI",     port: ":8081",  on: true },
];

const MODELS = [
  { id: "pro",    label: "Shaurya Pro",    icon: "🧠", desc: "Most capable" },
  { id: "fast",   label: "Shaurya Fast",   icon: "⚡", desc: "Quick tasks" },
  { id: "hacker", label: "Shaurya Hacker", icon: "💀", desc: "Security focused" },
  { id: "osint",  label: "Shaurya OSINT",  icon: "🕵️", desc: "Intel specialist" },
];

const QUICK = [
  { icon: "💀", title: "Metasploit Guide",  desc: "Exploitation techniques",   q: "How to use Metasploit for penetration testing?" },
  { icon: "💉", title: "SQL Injection",      desc: "Web attack techniques",     q: "Explain SQL injection and how to test for it with SQLMap" },
  { icon: "🕵️", title: "OSINT Techniques",  desc: "Intelligence gathering",    q: "How to gather OSINT on a target domain using Sherlock and Shodan?" },
  { icon: "🐍", title: "Python Script",      desc: "Security scripting",        q: "Write a Python port scanner script" },
  { icon: "⚔️", title: "Shaurya OS Tools",  desc: "Browse all 10,000+ tools", q: "What security tools are available in Shaurya OS?" },
  { icon: "🌐", title: "Nmap Scanning",      desc: "Network reconnaissance",   q: "How to perform network reconnaissance with nmap?" },
];

const styles = {
  // Colors
  bg:     "#04080A",
  bg2:    "#07090F",
  bg3:    "#0C1018",
  cyan:   "#00D2FF",
  blue:   "#0066FF",
  teal:   "#00FFCC",
  green:  "#00FF88",
  red:    "#FF4444",
  text:   "#D0E8F0",
  dim:    "#446677",
  border: "rgba(0,210,255,0.15)",
  glow:   "rgba(0,210,255,0.07)",
};

// ── Format AI response ──────────────────────────────────────
function formatMsg(text) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    // Code block handled separately below
    return <span key={i}>{parseLine(line)}<br/></span>;
  });
}

function parseLine(line) {
  // Bold **text**
  const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**"))
      return <strong key={i} style={{color:styles.cyan}}>{p.slice(2,-2)}</strong>;
    if (p.startsWith("`") && p.endsWith("`"))
      return <code key={i} style={{background:styles.bg3,border:`1px solid ${styles.border}`,borderRadius:3,padding:"1px 5px",fontFamily:"monospace",fontSize:12,color:styles.teal}}>{p.slice(1,-1)}</code>;
    return p;
  });
}

function formatContent(text) {
  // Split by code blocks first
  const parts = text.split(/(```[\s\S]*?```)/g);
  return parts.map((part, i) => {
    if (part.startsWith("```")) {
      const code = part.replace(/^```\w*\n?/, "").replace(/```$/, "");
      return (
        <pre key={i} style={{background:styles.bg,border:`1px solid ${styles.border}`,borderRadius:6,padding:12,margin:"8px 0",overflowX:"auto",fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:styles.green,lineHeight:1.5,whiteSpace:"pre-wrap"}}>
          {code}
        </pre>
      );
    }
    return <span key={i}>{formatMsg(part)}</span>;
  });
}

// ── LOGIN SCREEN ────────────────────────────────────────────
function Login({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err,  setErr]  = useState("");

  const submit = () => {
    if (CREDS[user.toLowerCase()] === pass) {
      onLogin(user.toLowerCase());
    } else {
      setErr("❌ Invalid username or password");
      setPass("");
    }
  };

  return (
    <div style={{position:"fixed",inset:0,background:styles.bg,display:"flex",alignItems:"center",justifyContent:"center",zIndex:999}}>
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 60% 60% at 50% 40%,rgba(0,210,255,0.07),transparent)"}}/>
      <div style={{position:"relative",background:styles.bg2,border:`1px solid ${styles.border}`,borderRadius:14,padding:"48px 44px",width:400,textAlign:"center",boxShadow:"0 0 60px rgba(0,210,255,0.12)"}}>
        <div style={{fontSize:54,marginBottom:14}}>⚔️</div>
        <div style={{fontSize:26,fontWeight:600,color:styles.cyan,marginBottom:6}}>Shaurya AI</div>
        <div style={{fontSize:13,color:styles.dim,marginBottom:32,lineHeight:1.5}}>Advanced Intelligence Platform<br/>Sign in to continue</div>

        {["username","password"].map((ph, idx) => (
          <input key={ph}
            type={idx===1?"password":"text"}
            placeholder={ph.charAt(0).toUpperCase()+ph.slice(1)}
            value={idx===0?user:pass}
            onChange={e=>idx===0?setUser(e.target.value):setPass(e.target.value)}
            onKeyDown={e=>{ if(e.key==="Enter") idx===0?document.getElementById("lpass").focus():submit(); }}
            id={idx===1?"lpass":""}
            style={{width:"100%",background:styles.bg3,border:`1px solid ${styles.border}`,borderRadius:7,padding:"12px 16px",color:styles.text,fontSize:14,fontFamily:"inherit",marginBottom:10,outline:"none",display:"block"}}
            autoComplete="off"
          />
        ))}

        <button onClick={submit}
          style={{width:"100%",background:`linear-gradient(135deg,${styles.cyan},${styles.blue})`,color:styles.bg,border:"none",borderRadius:7,padding:13,fontSize:15,fontWeight:600,cursor:"pointer",marginTop:6}}>
          Sign In →
        </button>

        {err && <div style={{color:styles.red,fontSize:12,marginTop:8}}>{err}</div>}
        <div style={{fontSize:11,color:styles.dim,marginTop:22}}>⚔️ Created by Usman Ahmad</div>
      </div>
    </div>
  );
}

// ── MAIN APP ────────────────────────────────────────────────
export default function ShauryaAI() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [messages, setMessages] = useState([]);
  const [input,    setInput]    = useState("");
  const [loading,  setLoading]  = useState(false);
  const [model,    setModel]    = useState(MODELS[0]);
  const [showDrop, setShowDrop] = useState(false);
  const [chats,    setChats]    = useState(["Welcome to Shaurya AI"]);
  const [activeChat, setActiveChat] = useState(0);
  const msgEnd = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { msgEnd.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const login = (u) => { setLoggedIn(true); setUsername(u); };
  const logout = () => { setLoggedIn(false); setUsername(""); setMessages([]); };

  const newChat = () => {
    setMessages([]);
    const n = [...chats, `Chat ${chats.length + 1}`];
    setChats(n);
    setActiveChat(n.length - 1);
  };

  const send = async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    setInput("");

    const userMsg = { role: "user", content: q };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setLoading(true);

    // Update chat title
    if (messages.length === 0) {
      const updated = [...chats];
      updated[activeChat] = q.slice(0, 28) + (q.length > 28 ? "..." : "");
      setChats(updated);
    }

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1024,
          system: SYSTEM + `\nCurrent model: ${model.label}`,
          messages: newMsgs,
        }),
      });

      const data = await res.json();
      const reply = data?.content?.[0]?.text || data?.error?.message || "No response received.";
      setMessages([...newMsgs, { role: "assistant", content: reply }]);
    } catch (e) {
      setMessages([...newMsgs, { role: "assistant", content: `⚠️ Error: ${e.message}` }]);
    }

    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const now = () => new Date().toLocaleTimeString("en", { hour: "2-digit", minute: "2-digit" });

  if (!loggedIn) return <Login onLogin={login} />;

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100vh",background:styles.bg,color:styles.text,fontFamily:"'Inter',sans-serif",overflow:"hidden"}}>

      {/* HEADER */}
      <div style={{background:styles.bg2,borderBottom:`1px solid ${styles.border}`,padding:"0 20px",height:54,display:"flex",alignItems:"center",gap:14,flexShrink:0}}>
        <div style={{fontSize:18,fontWeight:600,color:styles.cyan,display:"flex",alignItems:"center",gap:8}}>
          ⚔️ Shaurya AI
        </div>

        {/* Model selector */}
        <div style={{position:"relative"}}>
          <div onClick={()=>setShowDrop(!showDrop)}
            style={{background:styles.bg3,border:`1px solid ${styles.border}`,borderRadius:6,padding:"5px 12px",fontSize:12,color:styles.dim,cursor:"pointer",display:"flex",alignItems:"center",gap:6}}>
            <div style={{width:7,height:7,borderRadius:"50%",background:styles.green,animation:"pulse 2s infinite"}}/>
            {model.icon} {model.label} ▾
          </div>
          {showDrop && (
            <div onClick={()=>setShowDrop(false)} style={{position:"absolute",top:42,left:0,background:styles.bg2,border:`1px solid ${styles.border}`,borderRadius:8,padding:6,minWidth:230,boxShadow:"0 8px 30px rgba(0,0,0,0.5)",zIndex:200}}>
              {MODELS.map(m => (
                <div key={m.id} onClick={()=>{ setModel(m); setShowDrop(false); }}
                  style={{padding:"9px 12px",borderRadius:5,cursor:"pointer",display:"flex",alignItems:"center",gap:10,background:model.id===m.id?styles.glow:"transparent",border:model.id===m.id?`1px solid ${styles.border}`:"1px solid transparent"}}>
                  <span style={{fontSize:18}}>{m.icon}</span>
                  <div>
                    <div style={{fontSize:13,fontWeight:500,color:styles.text}}>{m.label}</div>
                    <div style={{fontSize:11,color:styles.dim}}>{m.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:13,color:styles.dim}}>👤 {username}</span>
          <button onClick={logout}
            style={{background:"transparent",border:`1px solid ${styles.border}`,borderRadius:5,padding:"5px 11px",color:styles.dim,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>
            Sign out
          </button>
        </div>
      </div>

      {/* LAYOUT */}
      <div style={{display:"flex",flex:1,overflow:"hidden"}}>

        {/* SIDEBAR */}
        <div style={{width:250,background:styles.bg2,borderRight:`1px solid ${styles.border}`,display:"flex",flexDirection:"column",flexShrink:0,overflow:"hidden"}}>
          <button onClick={newChat}
            style={{margin:14,background:`linear-gradient(135deg,${styles.cyan},${styles.blue})`,color:styles.bg,border:"none",borderRadius:8,padding:10,fontSize:13,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:7}}>
            ✦ New Chat
          </button>

          <div style={{fontSize:10,color:styles.dim,letterSpacing:"1.5px",textTransform:"uppercase",padding:"4px 16px 4px"}}>Conversations</div>
          <div style={{overflowY:"auto",flex:1}}>
            {chats.map((c, i) => (
              <div key={i} onClick={()=>setActiveChat(i)}
                style={{padding:"9px 14px",fontSize:13,color:i===activeChat?styles.cyan:styles.dim,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",cursor:"pointer",borderRadius:6,margin:"1px 8px",background:i===activeChat?styles.glow:"transparent",border:i===activeChat?`1px solid ${styles.border}`:"1px solid transparent"}}>
                {c}
              </div>
            ))}
          </div>

          {/* Services */}
          <div style={{margin:10,background:styles.bg3,border:`1px solid ${styles.border}`,borderRadius:8,padding:12}}>
            <div style={{fontSize:10,color:styles.cyan,fontWeight:600,marginBottom:10,letterSpacing:1,textTransform:"uppercase"}}>⚡ Active Services</div>
            {SERVICES.map(s => (
              <div key={s.name} style={{display:"flex",alignItems:"center",gap:8,marginBottom:7,fontSize:12}}>
                <div style={{width:7,height:7,borderRadius:"50%",background:s.on?styles.green:"#444",flexShrink:0}}/>
                <span style={{color:styles.text,flex:1}}>{s.name}</span>
                <span style={{fontFamily:"monospace",fontSize:10,color:styles.dim}}>{s.port}</span>
              </div>
            ))}
          </div>

          <div style={{padding:12,borderTop:`1px solid ${styles.border}`}}>
            <div style={{background:styles.glow,border:`1px solid ${styles.border}`,borderRadius:6,padding:"9px 10px",textAlign:"center"}}>
              <div style={{fontSize:12,color:styles.cyan,fontWeight:600}}>⚔️ Shaurya AI v1.0</div>
              <div style={{fontSize:10,color:styles.dim,marginTop:2}}>Created by Usman Ahmad</div>
            </div>
          </div>
        </div>

        {/* CHAT AREA */}
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          <div style={{flex:1,overflowY:"auto",padding:24}}>

            {/* WELCOME */}
            {messages.length === 0 && (
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"70%",textAlign:"center",padding:40}}>
                <div style={{fontSize:56,marginBottom:14}}>⚔️</div>
                <div style={{fontSize:28,fontWeight:600,color:styles.cyan,marginBottom:8}}>Shaurya AI</div>
                <div style={{fontSize:14,color:styles.dim,marginBottom:36,maxWidth:480,lineHeight:1.7}}>
                  Advanced Intelligence Platform powered by AI.<br/>
                  Ask me anything — security, hacking, code, OSINT, or anything else.
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,maxWidth:540,width:"100%"}}>
                  {QUICK.map(q => (
                    <div key={q.title} onClick={()=>send(q.q)}
                      style={{background:styles.bg2,border:`1px solid ${styles.border}`,borderRadius:8,padding:14,textAlign:"left",cursor:"pointer",transition:"all 0.15s"}}>
                      <span style={{fontSize:20,display:"block",marginBottom:6}}>{q.icon}</span>
                      <div style={{fontSize:13,fontWeight:500,color:styles.text,marginBottom:3}}>{q.title}</div>
                      <div style={{fontSize:11,color:styles.dim}}>{q.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MESSAGES */}
            {messages.map((m, i) => (
              <div key={i} style={{display:"flex",gap:12,marginBottom:22,flexDirection:m.role==="user"?"row-reverse":"row"}}>
                <div style={{width:34,height:34,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:700,background:m.role==="user"?styles.bg3:`linear-gradient(135deg,${styles.cyan},${styles.blue})`,border:m.role==="user"?`1px solid ${styles.border}`:"none",color:m.role==="user"?styles.cyan:styles.bg}}>
                  {m.role==="user"?"U":"S"}
                </div>
                <div style={{maxWidth:"72%",display:"flex",flexDirection:"column",gap:4,alignItems:m.role==="user"?"flex-end":"flex-start"}}>
                  <div style={{padding:"12px 16px",borderRadius:m.role==="user"?"12px 4px 12px 12px":"4px 12px 12px 12px",fontSize:14,lineHeight:1.7,background:m.role==="user"?`linear-gradient(135deg,${styles.cyan},${styles.blue})`:styles.bg2,color:m.role==="user"?styles.bg:styles.text,border:m.role==="user"?"none":`1px solid ${styles.border}`,wordBreak:"break-word"}}>
                    {m.role==="assistant" ? formatContent(m.content) : m.content}
                  </div>
                  <div style={{fontSize:10,color:styles.dim,padding:"0 4px"}}>{now()}</div>
                </div>
              </div>
            ))}

            {/* TYPING */}
            {loading && (
              <div style={{display:"flex",gap:12,marginBottom:22}}>
                <div style={{width:34,height:34,borderRadius:"50%",background:`linear-gradient(135deg,${styles.cyan},${styles.blue})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:700,color:styles.bg,flexShrink:0}}>S</div>
                <div style={{background:styles.bg2,border:`1px solid ${styles.border}`,borderRadius:"4px 12px 12px 12px",padding:"14px 16px",display:"flex",gap:5,alignItems:"center"}}>
                  {[0,1,2].map(n=>(
                    <div key={n} style={{width:8,height:8,borderRadius:"50%",background:styles.cyan,animation:`bounce 1.2s ${n*0.2}s infinite`}}/>
                  ))}
                </div>
              </div>
            )}
            <div ref={msgEnd}/>
          </div>

          {/* INPUT */}
          <div style={{padding:"14px 20px 18px",borderTop:`1px solid ${styles.border}`,background:styles.bg}}>
            <div style={{background:styles.bg2,border:`1px solid ${styles.border}`,borderRadius:12,display:"flex",alignItems:"flex-end",gap:8,padding:"10px 12px"}}>
              <textarea
                ref={inputRef}
                value={input}
                onChange={e=>setInput(e.target.value)}
                onKeyDown={e=>{ if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();} }}
                placeholder="Ask Shaurya AI anything..."
                rows={1}
                style={{flex:1,background:"transparent",border:"none",outline:"none",color:styles.text,fontFamily:"inherit",fontSize:14,resize:"none",maxHeight:140,minHeight:22,lineHeight:1.5}}
              />
              <button onClick={()=>send()}
                disabled={loading||!input.trim()}
                style={{background:loading||!input.trim()?styles.bg3:`linear-gradient(135deg,${styles.cyan},${styles.blue})`,color:loading||!input.trim()?styles.dim:styles.bg,border:"none",borderRadius:7,width:34,height:34,cursor:loading||!input.trim()?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0}}>
                ➤
              </button>
            </div>
            <div style={{fontSize:11,color:styles.dim,textAlign:"center",marginTop:7}}>
              Shaurya AI · Created by Usman Ahmad · Courage in Every Byte
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce { 0%,60%,100%{transform:translateY(0);opacity:0.4} 30%{transform:translateY(-8px);opacity:1} }
        @keyframes pulse  { 0%,100%{opacity:1} 50%{opacity:0.4} }
        *::-webkit-scrollbar{width:3px}
        *::-webkit-scrollbar-thumb{background:rgba(0,210,255,0.2);border-radius:2px}
        textarea::placeholder{color:#446677}
        input::placeholder{color:#446677}
        div:hover > .hover-show{display:block}
      `}</style>
    </div>
  );
}
