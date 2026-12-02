function callModel2(prompt: string, callback: (response: string) => void) {
  console.log("📤 Sending prompt...");
  setTimeout(() => callback("✅ Model responded!"), 1000);
  console.log("⏳ Waiting for response...");
}

// Object shape — use interface
interface LLMRequest {
  prompt: string;
  temperature: number;
  model: string;
  maxRetries?:number;
}

// Union — must use type
type ModelStatus = "IDLE" | "GENERATING" | "DONE" | "FAILED";

function buildConfig(req: LLMRequest) {
req.maxRetries ??= 10;
const retries = req.maxRetries * 2; // ← intentional bug
}

function wrapPayload<T>(data:T): {payload:T, sentAt: string} {
    return { payload: data, sentAt: new Date().toISOString() }; 
}

interface user {
    name: string,
    age: number
}

const userRes = wrapPayload<user>({name:"Alice",age:32})


type PartialRequest  = Partial<LLMRequest>;          // All fields optional (for PATCH)
type PublicRequest   = Omit<LLMRequest, "model">;    // Strip internal model name
type MinimalRequest  = Pick<LLMRequest, "prompt">;   // Only prompt needed for summary

var newRequest: PartialRequest = {
    prompt: "Hello",
    temperature: 32,
    model: "Ollama",
    maxRetries:2,
} 

var newRequest2: PublicRequest = {
    prompt: "Hello",
    temperature: 32,
    maxRetries:2,
} 

var newRequest3: MinimalRequest = {
    prompt: "Hello",
} 

// A full test run simulation:
const req: LLMRequest = { prompt: "Test me", temperature: 0.5, model: "gemini" };
const wrapped = wrapPayload<Omit<LLMRequest, "model">>(req); // ← combine generics + Omit!
callModel2(req.prompt, (res) => console.log(res, wrapped.sentAt));
