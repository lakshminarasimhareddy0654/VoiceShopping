import { useEffect, useRef, useState } from 'react'

export default function useSpeech({ onResult } = {}) {
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [language, setLanguage] = useState('en-US')
  const recognitionRef = useRef(null)

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      alert("Your browser doesn't support speech recognition")
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = language
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript
      setTranscript(text)
      if (onResult) onResult(text)
    }

    recognition.onerror = (e) => {
      console.error("Speech error:", e)
    }

    recognitionRef.current = recognition
  }, [language])

  const start = () => {
    if (!recognitionRef.current) return
    recognitionRef.current.lang = language
    recognitionRef.current.start()
    setListening(true)
  }

  const stop = () => {
    if (!recognitionRef.current) return
    recognitionRef.current.stop()
    setListening(false)
  }

  return {
    listening,
    transcript,
    start,
    stop,
    language,
    setLanguage,
  }
}
