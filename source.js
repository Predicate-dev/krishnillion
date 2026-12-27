// Everything the page knows about prompts comes from here. The page never holds any answers.
const call = (path, body) => fetch(API + "/api/" + path, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : {}).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
const source = {
  days: today => call("days?today=" + today),            // dates playable so far, newest first
  day: date => call("day?date=" + date),                 // seven sealed tickets
  mix: today => call("mix?today=" + today),              // seven sealed tickets from earlier dates
  ask: ticket => call("ask", { ticket }),                // { q, pass }: shows the prompt and starts the server's clock
  check: (pass, text) => call("check", { pass, text }),  // { answer, reveal } | { suggest } | { near } | { late } | {}
  reveal: pass => call("reveal", { pass })               // only once time is up
};
