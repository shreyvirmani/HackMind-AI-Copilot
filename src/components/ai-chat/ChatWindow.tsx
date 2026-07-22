"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import TypingMessage from "./TypingMessage";

import { chatWithProject } from "@/services/chat";
import { applySuggestion } from "@/services/projects";


interface Suggestion {
  section: string;
  updated_data: Record<string, any>;
}


interface Message {
  role: "user" | "assistant";
  content: string | React.ReactNode;
  suggestion?: Suggestion;
}


const suggestions = [
  "Improve my roadmap",
  "Increase judge score",
  "Suggest monetization",
  "Generate hackathon tips",
];


interface ChatWindowProps {
  projectId: number;
  onProjectUpdate?: () => void;
}


export default function ChatWindow({

  projectId,

  onProjectUpdate,

}: ChatWindowProps) {


  const [messages, setMessages] = useState<Message[]>([

    {
      role: "assistant",

      content:
        "👋 Welcome back! I already understand your current project. Ask me anything about your roadmap, research, judging score or pitch deck.",
    },

  ]);


  const [loading, setLoading] = useState(false);


  const [typingText, setTypingText] = useState("");


  const [pendingSuggestion, setPendingSuggestion] =
    useState<Suggestion | undefined>(undefined);


  const bottomRef = useRef<HTMLDivElement>(null);



  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [

    messages,

    loading,

    typingText,

  ]);





  async function sendMessage(text: string) {

    if (!text.trim()) return;


    const updatedMessages: Message[] = [

      ...messages,

      {

        role: "user",

        content: text,

      },

    ];


    setMessages(updatedMessages);


    setLoading(true);


    try {


      const response = await chatWithProject(

        projectId,

        text,

        updatedMessages.map((msg) => ({

          role: msg.role,

          content:
            typeof msg.content === "string"
              ? msg.content
              : "",

        }))

      );



      setTypingText(response.response);



      if (response.suggestion) {

        setPendingSuggestion(
          response.suggestion
        );

      }



    } catch (error) {


      console.error(error);



      setMessages((prev) => [

        ...prev,

        {

          role: "assistant",

          content:
            "Sorry, I couldn't reach the AI service. Please try again.",

        },

      ]);


      setLoading(false);


    }

  }





  async function handleApplySuggestion(

    suggestion: Suggestion

  ) {


    try {


      await applySuggestion(

        projectId,

        suggestion.section,

        suggestion.updated_data

      );



      setMessages((prev) => [

        ...prev,

        {

          role: "assistant",

          content:
            "✅ Applied successfully! Your project has been updated.",

        },

      ]);



      onProjectUpdate?.();



    } catch (error) {


      console.error(error);



      setMessages((prev) => [

        ...prev,

        {

          role: "assistant",

          content:
            "❌ Failed to apply suggestion. Please try again.",

        },

      ]);


    }


    setPendingSuggestion(undefined);


  }







  return (

    <div className="flex h-full flex-col">


      <div className="flex-1 overflow-y-auto px-6 py-5">


        <div className="space-y-6">



          {messages.map(

            (message, index) => (

              <ChatMessage

                key={index}

                role={message.role}

                content={message.content}

                suggestion={message.suggestion}

                onApplySuggestion={
                  handleApplySuggestion
                }

              />

            )

          )}





          {typingText && (

            <ChatMessage

              role="assistant"

              content={

                <TypingMessage

                  text={typingText}

                  onComplete={() => {


                    const completedMessage: Message = {

                      role: "assistant",

                      content: typingText,

                      suggestion:
                        pendingSuggestion,

                    };



                    setMessages((prev) => [

                      ...prev,

                      completedMessage,

                    ]);



                    setTypingText("");

                    setPendingSuggestion(undefined);

                    setLoading(false);


                  }}

                />

              }

            />

          )}







          {messages.length === 1 && !loading && (


            <div>


              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">

                Suggested Prompts

              </p>



              <div className="flex flex-wrap gap-3">


                {suggestions.map(

                  (item) => (

                    <button

                      key={item}

                      onClick={() =>
                        sendMessage(item)
                      }

                      className="
                        rounded-full
                        border
                        border-cyan-500/20
                        bg-cyan-500/10
                        px-4
                        py-2
                        text-sm
                        text-cyan-300
                        transition
                        hover:bg-cyan-500/20
                      "

                    >

                      {item}

                    </button>

                  )

                )}


              </div>


            </div>


          )}






          {loading && !typingText && (

            <div className="flex items-center gap-2">


              <div className="h-2 w-2 animate-bounce rounded-full bg-cyan-400" />

              <div

                className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"

                style={{
                  animationDelay: "150ms",
                }}

              />


              <div

                className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"

                style={{
                  animationDelay: "300ms",
                }}

              />


              <span className="ml-2 text-sm text-zinc-400">

                HackMind AI is thinking...

              </span>


            </div>

          )}





          <div ref={bottomRef} />


        </div>


      </div>





      <div className="border-t border-white/10 bg-[#0b0f17]">


        <ChatInput

          onSend={sendMessage}

        />


      </div>


    </div>

  );

}