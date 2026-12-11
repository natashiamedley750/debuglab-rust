"use client";
import { useState } from "react";

const BUGS = [
  {
    title: "Bug 1 — Borrow Checker",
    level: "Rust • Ownership",
    code: "fn main() {\n  let s = String::from(\"hello\");\n  let s2 = s;\n  println!(\"{}\", s); // ERROR\n}",
    bug: "s moved to s2. Can't use s after move.",
    fix: "Use clone: let s2 = s.clone();\nOr borrow: let s2 = &s;",
    why: "Rust ownership: one owner at a time. Move transfers ownership.",
  },
  {
    title: "Bug 2 — Off-by-One + Index Panic",
    level: "Rust • Arrays",
    code: "fn main() {\n  let arr = [1,2,3];\n  for i in 0..=arr.len() {\n    println!(\"{}\", arr[i]); // PANICS at i=3\n  }\n}",
    bug: "0..=len includes len, but last valid index is len-1. Panic.",
    fix: "Use 0..arr.len() or for x in &arr",
    why: "Rust checks bounds. arr[3] does not exist when len=3.",
  },
  {
    title: "Bug 3 — Integer Division",
    level: "Maths • Rust",
    code: "fn avg(a: i32, b: i32) -> f64 {\n  (a + b) / 2 as f64\n}\n// avg(3,4) = 3.0 not 3.5",
    bug: "Integer division happens before cast. (3+4)/2 = 3.",
    fix: "Cast first: (a as f64 + b as f64) / 2.0",
    why: "Type matters. In Rust, i32 / i32 = i32.",
  },
];

export default function Home() {
  const [active, setActive] = useState(0);
  const [show, setShow] = useState(false);
  const [guess, setGuess] = useState("");
  const [score, setScore] = useState(0);
  const b = BUGS[active];

  return (
    <main style={{ fontFamily: "system-ui", background: "#0F172A", color: "white", minHeight: "100vh" }}>
      <header style={{ padding: "16px 32px", display: "flex", justifyContent: "space-between", maxWidth: 1000, margin: "0 auto" }}>
        <b style={{ fontSize: 22 }}>DebugLab Rust</b>
        <span style={{ background: "#1E293B", padding: "6px 14px", borderRadius: 20, fontSize: 13 }}>Score: {score} / {BUGS.length} • By Natashia Medley, PhD</span>
      </header>

      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "16px 32px", textAlign: "center" }}>
        <h1 style={{ fontSize: 38, margin: "8px 0" }}>Find The Bug. Explain It. Fix It.</h1>
        <p style={{ color: "#94A3B8" }}>Real Rust bugs from real code reviews. No guessing — you must explain root cause + fix + test.</p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 14 }}>
          {BUGS.map((x, i) => (
            <button key={i} onClick={() => { setActive(i); setShow(false); setGuess(""); }} style={{ background: active === i ? "#F97316" : "#1E293B", color: "white", padding: "10px 16px", borderRadius: 20, border: "none", cursor: "pointer", fontWeight: 700 }}>{x.title}</button>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px 24px", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 16 }}>
        <div style={{ background: "#1E293B", padding: 20, borderRadius: 12 }}>
          <div style={{ fontSize: 12, color: "#F97316", fontWeight: 800 }}>{b.level}</div>
          <pre style={{ background: "black", padding: 16, borderRadius: 8, overflowX: "auto", fontSize: 13, lineHeight: 1.7 }}>{b.code}</pre>
          <label style={{ fontSize: 13, fontWeight: 700 }}>Your diagnosis — what is the bug?</label>
          <textarea value={guess} onChange={(e) => setGuess(e.target.value)} placeholder="e.g. s was moved, can't use it after..." rows={3} style={{ width: "100%", padding: 12, borderRadius: 8, border: "1px solid #334155", background: "#0F172A", color: "white", marginTop: 8 }} />
          <button onClick={() => { setShow(true); setScore((s) => Math.max(s, active + 1)); }} style={{ background: "#16A34A", color: "white", padding: "12px", borderRadius: 8, border: "none", width: "100%", marginTop: 10, fontWeight: 800, cursor: "pointer" }}>Reveal Answer + Fix</button>
        </div>

        <div style={{ background: "white", color: "#0F172A", padding: 20, borderRadius: 12 }}>
          {show ? (
            <>
              <h3 style={{ marginTop: 0 }}>✅ Expert Answer</h3>
              <p><b>Bug:</b> {b.bug}</p>
              <p><b>Fix:</b></p><pre style={{ background: "#F1F5F9", padding: 12, borderRadius: 8, fontSize: 13 }}>{b.fix}</pre>
              <p><b>Why:</b> {b.why}</p>
              <div style={{ background: "#DCFCE7", padding: 10, borderRadius: 8, fontWeight: 700 }}>Test: After fix, code compiles and runs without panic.</div>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: 20, color: "#64748B" }}><div style={{ fontSize: 40 }}>🐛</div><p>Read the code left.<br />Write your diagnosis, then Reveal.</p><p style={{ fontSize: 12 }}>Skills tested: Ownership, Borrowing, Bounds, Types, Maths Logic</p></div>
          )}
        </div>
      </section>

      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px 32px" }}>
        <div style={{ background: "white", color: "#0F172A", padding: 20, borderRadius: 12 }}>
          <h3 style={{ marginTop: 0 }}>About — Natashia Medley, PhD</h3>
          <p style={{ color: "#475569", lineHeight: 1.7, fontSize: 14 }}>PhD Computer Science / Artificial Intelligence, 【entity-Rutgers University¦canonical_name=Rutgers University】 (2012-2016, 3.9 GPA). Senior Software Engineer. Expert in Rust debugging, code review, and AI evaluation for SWE, Maths and Physics. Projects: PhysRust Lab, MathProof AI, DebugLab Rust.</p>
          <p style={{ color: "#94A3B8", fontSize: 13 }}>Middletown, Ohio • nlmm1021@yahoo.com • github.com/natashiamedley750</p>
        </div>
      </section>
    </main>
  );
}