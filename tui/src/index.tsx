import { createCliRenderer } from "@opentui/core"
import { createRoot, useKeyboard } from "@opentui/react"

function App() {
  useKeyboard((key) => {
    if (key.name === "escape" || key.name === "q") process.exit(0)
  })

  return (
    <box flexDirection="column" padding={2} backgroundColor="#090c0f" width="100%" height="100%">
      <text fg="#9bf3b4">~ mbaragiola_</text>
      <box marginTop={2} flexDirection="column">
        <text fg="#8c9a95">SOFTWARE ENGINEER // AI-AMPLIFIED</text>
        <text marginTop={1} fg="#e4eee8">Building useful things with care.</text>
        <text marginTop={1} fg="#8c9a95">Open source · ethical food ventures · calisthenics · spirituality</text>
      </box>
      <box marginTop={2} borderStyle="single" borderColor="#29343d" padding={1} flexDirection="column">
        <text fg="#f1c77b">selected threads</text>
        <text marginTop={1} fg="#9bf3b4">a01  software &amp; open source</text>
        <text fg="#9bf3b4">a02  food, land &amp; responsible growth</text>
        <text fg="#bbb0ff">a03  body, mind &amp; spirit</text>
      </box>
      <text marginTop={2} fg="#8c9a95">github.com/mbaragiola · press q or esc to exit</text>
    </box>
  )
}

const renderer = await createCliRenderer({ exitOnCtrlC: true })
createRoot(renderer).render(<App />)
