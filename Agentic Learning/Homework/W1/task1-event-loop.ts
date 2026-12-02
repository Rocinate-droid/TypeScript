function callModel(prompt: string, callback: (response: string) => void) {
  console.log("📤 Sending prompt...");
  setTimeout(() => callback("✅ Model responded!"), 1000);
  console.log("⏳ Waiting for response...");
}

callModel("Summarize this", (res) => console.log(res));
