// server.js (Phase 3 with multi-language + fixed Java execution)
import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from "cors";
import OpenAI from "openai";
import { exec } from "child_process";
import fs from "fs";
import path from "path";
import { questions } from "./questions.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ✅ Create safe temp dirs
const JAVA_DIR = path.join(process.cwd(), "temp_java");
const C_DIR = path.join(process.cwd(), "temp_c");
const CPP_DIR = path.join(process.cwd(), "temp_cpp");
const PY_DIR = path.join(process.cwd(), "temp_py");
const JS_DIR = path.join(process.cwd(), "temp_js");

[ JAVA_DIR, C_DIR, CPP_DIR, PY_DIR, JS_DIR ].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
});

// 🔹 Helper: Run code in multiple languages
function runCode(code, language, callback) {
  let filename, command;

  switch (language.toLowerCase()) {
    case "java": {
      filename = path.join(JAVA_DIR, "TempSolution.java");
      fs.writeFileSync(filename, code);
      command = `javac "${filename}" -d "${JAVA_DIR}" && java -cp "${JAVA_DIR}" TempSolution`;
      break;
    }

    case "python": {
      filename = path.join(PY_DIR, "temp.py");
      fs.writeFileSync(filename, code);
      command = `python "${filename}"`;
      break;
    }

    case "c": {
      filename = path.join(C_DIR, "temp.c");
      fs.writeFileSync(filename, code);
      command = `gcc "${filename}" -o "${C_DIR}/temp.exe" && "${C_DIR}/temp.exe"`;
      break;
    }

    case "cpp":
    case "c++": {
      filename = path.join(CPP_DIR, "temp.cpp");
      fs.writeFileSync(filename, code);
      command = `g++ "${filename}" -o "${CPP_DIR}/temp.exe" && "${CPP_DIR}/temp.exe"`;
      break;
    }

    case "javascript":
    case "node": {
      filename = path.join(JS_DIR, "temp.js");
      fs.writeFileSync(filename, code);
      command = `node "${filename}"`;
      break;
    }

    default:
      return callback(`❌ Language '${language}' not supported`);
  }

  exec(command, { timeout: 5000 }, (err, stdout, stderr) => {
    if (err) {
      callback(`❌ Error:\n${stderr || err.message}`);
    } else {
      callback(stdout.trim() || "✅ No output");
    }
  });
}

// 🔹 Route 1: Get all questions
app.get("/questions", (req, res) => {
  res.json({ questions });
});

// 🔹 Route 2: Generate multiple solutions
app.post("/generate", async (req, res) => {
  try {
    const { question } = req.body;
    const prompt = `
You are an AI code generator.
For the following programming problem, generate 3–4 different logic implementations 
in Java with comments. Each solution should be unique (looping, recursion, streams, etc.).
Problem: ${question}
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1200,
    });

    res.json({ solutions: response.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error generating solutions");
  }
});

// 🔹 Route 3: Auto-generate for all questions
app.get("/generate-all", async (req, res) => {
  try {
    let results = [];

    for (let q of questions) {
      const prompt = `Generate 2 different Java solutions for this problem:\n${q}`;
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1000,
      });

      results.push({
        question: q,
        solutions: response.choices[0].message.content,
      });
    }

    res.json({ generated: results });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error generating for all questions");
  }
});

// 🔹 Route 4: Run user-submitted code
app.post("/run", (req, res) => {
  const { code, language } = req.body;

  if (!code || code.trim() === "") {
    return res.json({ output: "❌ No code provided" });
  }

  if (!language) {
    return res.json({ output: "❌ No language specified" });
  }

  runCode(code, language, (output) => {
    res.json({ output });
  });
});

app.listen(5000, () => {
  console.log("🚀 Backend Phase 3 running on http://localhost:5000");
});
