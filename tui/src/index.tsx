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
        <text fg="#8c9a95">SOFTWARE ENGINEER // SANTA FE, AR</text>
        <text marginTop={1} fg="#e4eee8">Working upstream. I contribute to Django and the Linux kernel.</text>
        <text marginTop={1} fg="#8c9a95">I build Turnate, an agent-first and WhatsApp-first POS for Argentine shops.</text>
      </box>
      <box marginTop={2} borderStyle="single" borderColor="#29343d" padding={1} flexDirection="column">
        <text fg="#f1c77b">open source</text>
        <text fg="#e4eee8">Linux · 4 mainline patches · HSR selftest v4 · changes requested</text>
        <text fg="#e4eee8">Django · 7 authored commits · 2 co-authored · 2 open PRs</text>
        <text fg="#e4eee8">django-ninja #1741 · weave-os/router #3189 and #3199</text>
        <text fg="#e4eee8">consistency-checker · 11 models · 4 labs · 540 answers</text>
        <text fg="#e4eee8">gomar and django-ninja-mcp-server · MCP for Claude Code and Codex</text>
        <text marginTop={1} fg="#f1c77b">selected threads</text>
        <text marginTop={1} fg="#9bf3b4">a01  Django, Linux, MCP · Turnate is agent-first and WhatsApp-first</text>
        <text fg="#9bf3b4">a02  ethical food ventures in Santa Fe</text>
        <text fg="#e4eee8">     Insect protein, free-range eggs and resilient local production.</text>
        <text fg="#bbb0ff">a03  Calisthenics and spirituality as practical ways to pay attention.</text>
      </box>
      <text marginTop={2} fg="#8c9a95">github.com/mbaragiola · press q or esc to exit</text>
    </box>
  )
}

const renderer = await createCliRenderer({ exitOnCtrlC: true })
createRoot(renderer).render(<App />)
