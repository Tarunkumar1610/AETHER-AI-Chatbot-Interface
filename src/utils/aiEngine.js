/**
 * Simulated contextual AI response engine for AETHER AI.
 * Runs 100% locally in the browser with no API keys required.
 */

const VARIATION_OPENERS = [
  "Here's a structured take on that:",
  'Great question — let’s break this down clearly:',
  'Let’s tackle this step by step:',
  'Here’s a focused, practical answer:',
]

function pick(list, seed = 0) {
  return list[Math.abs(seed) % list.length]
}

function includesAny(text, keywords) {
  return keywords.some((kw) => text.includes(kw))
}

function buildCodeResponse(lower) {
  if (lower.includes('hook') || lower.includes('debounce') || lower.includes('react')) {
    return `Here is a clean, production-ready \`useDebounce\` custom hook for React:

\`\`\`jsx
import { useEffect, useState } from 'react';

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
\`\`\`

### Usage Example
\`\`\`jsx
const [query, setQuery] = useState('');
const debouncedQuery = useDebounce(query, 250);

useEffect(() => {
  if (!debouncedQuery) return;
  fetchResults(debouncedQuery);
}, [debouncedQuery]);
\`\`\`

### Why this works well
- **Prevents wasted requests** while the user is actively typing.
- **Clears pending timers** automatically on unmount or rapid updates.
- **Zero dependencies** and easy to reuse across search, filters, and form validation.`
  }

  return `Here is a clean example to get you started:

\`\`\`javascript
async function fetchWithRetry(url, options = {}, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
      return await response.json();
    } catch (error) {
      if (attempt === retries) throw error;
      await new Promise((r) => setTimeout(r, 300 * attempt));
    }
  }
}
\`\`\`

### Recommended next steps
1. **Validate inputs** before sending requests.
2. **Add an AbortController** if users can cancel in-flight calls.
3. **Surface clear error states** in the UI when retries are exhausted.

Tell me the language or framework you're using and I can tailor this directly to your stack.`
}

function buildLaunchResponse() {
  return `Here is a high-leverage **4-Week SaaS Launch Checklist**:

### Week 1 — Foundation & Positioning
- Finalize your **one-sentence value proposition** and target persona.
- Build a fast landing page with a live interactive demo or short GIF walkthrough.
- Set up analytics (events for signup, activation, and core action).

### Week 2 — Private Beta & Polish
- Invite **15–25 early adopters** for guided onboarding.
- Fix top friction points and add clear empty states and keyboard shortcuts.
- Collect 3–5 concrete testimonials or metrics.

### Week 3 — Launch Assets
- Write your launch post, founder story, and FAQ.
- Record a **60-second product demo video** showing the "aha" moment in the first 10 seconds.
- Schedule social threads and community announcements.

### Week 4 — Go-Live & Iteration
- Ship on Product Hunt, Hacker News, X, and relevant Discord/Slack communities.
- Respond to every comment within 15 minutes during launch day.
- Publish a changelog recap 72 hours later with quick wins shipped from feedback.`
}

function buildEmailResponse() {
  return `Here is a crisp executive update you can send right away:

**Subject:** Weekly Product Update — Key Wins, Risks & Next Week

Hi team,

Here is our quick snapshot for the week:

- **Wins:** Shipped the redesigned workspace sidebar, improved load speed by 32%, and completed QA across mobile viewports.
- **In Progress:** Finalizing persistent local storage migration and keyboard shortcut polish.
- **Blockers / Risks:** None critical — waiting on final copy approval for the onboarding modal by Thursday.
- **Next Milestones:** Release v1.2 to beta users on Monday and gather first-week retention feedback.

Please reply if anything needs escalation or reprioritization.

Best,  
[Your Name]`
}

function buildTransformerResponse() {
  return `Think of a **Transformer** as a team of super-fast editors reading a whole sentence *at the same time* instead of word by word.

### 1. Tokens & Embeddings
Your text is split into small pieces called **tokens**. Each token is converted into a vector of numbers that captures its meaning.

### 2. Self-Attention (The Secret Sauce)
Every word looks at every other word in the sentence to figure out context.  
For example, in *"The bank was steep near the river"*, **self-attention** connects *"bank"* strongly to *"river"* so the model knows it means a riverbank — not a financial institution.

### 3. Feed-Forward Layers
Once context is gathered, neural layers refine the representation across many stacked blocks.

### 4. Next-Token Prediction
At the end, the model assigns probabilities to possible next words and streams the best continuation token by token.`
}

function buildDesignResponse() {
  return `For a **premium, startup-grade interface**, focus on these four principles:

1. **Clear visual hierarchy:** Use subtle contrast between background layers (` + '`#0B0D14`' + ` vs ` + '`#121622`' + `) rather than heavy borders.
2. **Restrained color accents:** Keep 90% of the surface neutral, and reserve a crisp indigo-to-cyan gradient for primary actions and brand marks.
3. **Generous spacing & rhythm:** Comfortable line height (` + '`1.6`' + `–` + '`1.7`' + `), rounded corners, and uncluttered toolbars reduce cognitive fatigue.
4. **Responsive micro-interactions:** Fast hover transitions, smooth drawer slides, typing indicators, and instant copy feedback make the app feel alive.`
}

function buildGreetingResponse() {
  return `Hello! I'm **AETHER AI**, your intelligent workspace assistant.

I can help you:
- **Write & debug code** (React, JavaScript, Python, APIs)
- **Plan products & strategies** (roadmaps, launch checklists, specs)
- **Draft clear writing** (emails, summaries, documentation)
- **Explain complex ideas** simply and step by step

What would you like to explore today?`
}

function buildFallbackResponse(prompt, seed) {
  const opener = pick(VARIATION_OPENERS, seed)
  const shortPrompt = prompt.trim().slice(0, 120)

  return `${opener}

You asked about **"${shortPrompt}"**.

### Key Takeaways
- **Clarify the goal:** Define the exact outcome or constraint so the solution stays focused.
- **Break it into steps:** Tackle the highest-impact piece first, then iterate with quick feedback.
- **Keep it practical:** Favor simple, testable approaches over unnecessary complexity.

### Suggested Follow-ups
- Ask me to **"give a code example"** for a technical walkthrough.
- Ask for a **"step-by-step plan"** to turn this into an actionable checklist.
- Ask me to **"explain it simply"** if you want a beginner-friendly analogy.

*(Tip: AETHER AI is running in local simulated mode — zero API keys required!)*`
}

export function generateAIResponse(prompt, { regenerateSeed = 0 } = {}) {
  const cleaned = prompt.trim()
  const lower = cleaned.toLowerCase()

  if (includesAny(lower, ['hi', 'hello', 'hey', 'good morning', 'good evening']) && cleaned.length < 35) {
    return buildGreetingResponse()
  }

  if (includesAny(lower, ['transformer', 'self-attention', 'how do ai', 'llm', 'neural network'])) {
    return buildTransformerResponse()
  }

  if (includesAny(lower, ['launch', 'saas', 'go-to-market', 'marketing', 'startup plan'])) {
    return buildLaunchResponse()
  }

  if (includesAny(lower, ['email', 'executive update', 'weekly update', 'draft a'])) {
    return buildEmailResponse()
  }

  if (includesAny(lower, ['code', 'react', 'hook', 'debounce', 'javascript', 'python', 'function', 'api', 'bug'])) {
    return buildCodeResponse(lower)
  }

  if (includesAny(lower, ['design', 'ui', 'ux', 'tailwind', 'css', 'layout'])) {
    return buildDesignResponse()
  }

  if (includesAny(lower, ['thank', 'thanks', 'awesome', 'great job'])) {
    return `You're welcome! Let me know if you want to dig deeper, refine the wording, or start a new topic.`
  }

  return buildFallbackResponse(cleaned, regenerateSeed)
}
