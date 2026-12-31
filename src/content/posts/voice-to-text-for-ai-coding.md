---
title: "Voice-to-text for AI coding"
description: "Compare dictation tools on Windows and Mac, then use a four-part prompt to describe a coding task."
pubDate: 2026-12-31
tags: ["harness-engineering", "voice-to-text"]
draft: false
---

Dictation sends text to the field where your cursor is. Use it to explain a coding task aloud in an agent chat, or to draft a ticket or review comment.

## Choose a tool

| Tool | Setup and when to use it |
| --- | --- |
| Windows voice typing | Focus a text field and press **Windows + H**. Works for one-off dictation and needs internet access. [Microsoft guide](https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc) |
| Windows 11 Voice Access | Open **Settings → Accessibility → Speech**. Set it to start at sign-in if you dictate throughout the day. It handles text and PC commands and works offline after the language download. Use the microphone control to pause listening. [Microsoft guide](https://support.microsoft.com/en-gb/accessibility/windows/voice-access/set-up-voice-access) |
| Mac Dictation | Open **System Settings → Keyboard → Dictation**. Use the configured shortcut or the microphone key where available. [Apple guide](https://support.apple.com/en-gb/guide/mac-help/mh40584/mac) |
| OpenWhispr on Mac | Install the separate app and set its hotkey. Choose cloud transcription or download a model for local transcription. Text you send to an online agent is still sent to that service. [OpenWhispr setup](https://docs.openwhispr.com/quickstart) |

## Dictate a coding request

State the context, observed behavior, expected behavior, and first action. Then check the transcript for identifiers, commands, and words like “don't.” Paste exact error text where accuracy matters.

Example request

> Submitting the form with an empty email shows a generic error. I expected a message beside the field. Find where validation happens and explain how to reproduce the problem. Wait for approval before editing.
