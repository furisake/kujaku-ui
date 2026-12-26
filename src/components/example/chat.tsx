import { dashboardMessages } from "@/i18n/dashboard-messages"
import { useDemoTranslations } from "@/i18n/utils"
import { useEffect, useRef, useState } from "react"
import type { SubmitEvent } from "react"

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Message,
  MessageContent,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"

export function Chat() {
  const chatTranslations = useDemoTranslations(dashboardMessages)
  const [draft, setDraft] = useState("")
  const [messages, setMessages] = useState<string[]>([])
  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const log = logRef.current
    if (log && messages.length) {
      log.scrollTop = log.scrollHeight
    }
  }, [messages])

  function sendMessage(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = draft.trim()
    if (!message) return

    setMessages((previous) => [...previous, message])
    setDraft("")
    inputRef.current?.focus()
  }

  return (
    <>
      <MessageGroup
        ref={logRef}
        role="log"
        aria-label={chatTranslations.conversation}
        tabIndex={0}
        className="max-h-52 overflow-y-auto rounded-lg bg-muted p-3 focus-visible:-outline-offset-2"
      >
        <Message>
          <MessageContent>
            <MessageHeader>
              {chatTranslations.alexanderGrahamBell}
            </MessageHeader>
            <Bubble variant="outline">
              <BubbleContent>
                {chatTranslations.prototypeReadyMessage}
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        {messages.map((message, index) => (
          <Message key={index} align="end">
            <MessageContent>
              <MessageHeader>{chatTranslations.you}</MessageHeader>
              <Bubble>
                <BubbleContent>{message}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        ))}
      </MessageGroup>
      <form onSubmit={sendMessage}>
        <InputGroup className="h-auto min-h-11">
          <InputGroupInput
            ref={inputRef}
            aria-label={chatTranslations.message}
            placeholder={chatTranslations.messagePlaceholder}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              type="submit"
              size="sm"
              variant="default"
              disabled={!draft.trim()}
            >
              {chatTranslations.send}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </>
  )
}
