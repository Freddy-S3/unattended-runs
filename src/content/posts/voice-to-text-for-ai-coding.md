---
title: "Start with voice-to-text"
description: "Use a microphone to explain a coding task to an AI agent, then check the text before you send it. Here are the simplest options on Windows and Mac."
pubDate: 2026-12-31
tags: ["harness-engineering", "voice-to-text"]
draft: false
---

If you're new to coding with AI, start by changing how you give it a task. Open the chat box, click where you'd normally type, and explain the problem out loud as if you were talking to a teammate.

Say what you expected, what happened instead, and what you want the agent to do first. Speaking makes it easier to get the details out while they're still in your head. You can make a rough first pass, then fix a file name or rearrange a sentence before you send it.

Dictation puts text where your cursor is. That's useful even when the agent has no voice mode of its own. The same tool can help you write a ticket, a review comment, or an email.

## Which voice-to-text tool should I use?

**Windows: try Windows + H first.** Click a text field and press **Windows + H**. Wait for it to start listening, then speak. Microsoft's built-in voice typing uses online speech recognition and needs an internet connection. [Microsoft: use voice typing](https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc)

**Windows 11: try Voice Access if you dictate throughout the day.** Go to **Settings → Accessibility → Speech** and turn on **Voice access**. You can have it start when you sign in. After the initial language download, it can work offline. It can enter text and also control the PC, including switching apps. Keeping it available means you can move from an AI prompt to a ticket or a note without restarting your setup. Use the microphone controls to pause listening when you're done. [Microsoft: set up Voice Access](https://support.microsoft.com/en-gb/accessibility/windows/voice-access/set-up-voice-access)

**Mac: start with built-in Dictation.** Turn it on under **System Settings → Keyboard → Dictation**. Click a text field and use your Dictation shortcut or the microphone key if your keyboard has one. [Apple: dictate on Mac](https://support.apple.com/en-gb/guide/mac-help/mh40584/mac)

**Mac: OpenWhispr is another option.** It's a separate app with a configurable hotkey. It supports both cloud transcription and local processing with a downloaded speech model. If you want transcription to stay on your device, choose the local mode during setup. Sending the resulting text to an online agent is a separate action. [OpenWhispr: setup and processing options](https://docs.openwhispr.com/quickstart)

## Give it one small task

Try saying this into your agent's chat box:

> I submitted the form with an empty email address. The page showed a generic error, but I expected a message beside the email field. First, explain where you would look and how you'd reproduce it. Wait for my go-ahead before editing files.

I've chosen a fictional bug so you can try the prompt without sharing work data. For your own example, reread the transcript before sending it. Speech recognition can get error strings, file names, and words like “don't” wrong. Paste exact code or error text where precision matters.

Try it once on a task you'd otherwise type. If it helps you explain the problem, keep the shortcut handy. The next decision is how much of the work you want the agent to take on.
