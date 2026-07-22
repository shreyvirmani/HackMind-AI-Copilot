"use client";

import { useState } from "react";
import {
  Bot,
  User,
  Copy,
  Check,
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github-dark.css";


interface Suggestion {
  section: string;
  updated_data: Record<string, any>;
}


interface ChatMessageProps {
  role: "user" | "assistant";
  content: string | React.ReactNode;

  suggestion?: Suggestion;

  onApplySuggestion?: (
    suggestion: Suggestion
  ) => void;
}



export default function ChatMessage({
  role,
  content,
  suggestion,
  onApplySuggestion,
}: ChatMessageProps) {


  const isUser = role === "user";

  const [copied, setCopied] = useState(false);



  async function copyMessage() {

    if (typeof content !== "string") return;


    try {

      await navigator.clipboard.writeText(content);

      setCopied(true);


      setTimeout(() => {
        setCopied(false);
      }, 1800);


    } catch (err) {

      console.error(err);

    }
  }



  const renderContent = () => {


    if (typeof content !== "string") {

      return content;

    }



    return (

      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}

        components={{

          h1: ({ children }) => (
            <h1 className="mb-4 text-3xl font-bold text-white">
              {children}
            </h1>
          ),


          h2: ({ children }) => (
            <h2 className="mb-3 mt-6 text-2xl font-semibold text-white">
              {children}
            </h2>
          ),


          h3: ({ children }) => (
            <h3 className="mb-3 mt-5 text-xl font-semibold text-cyan-300">
              {children}
            </h3>
          ),


          p: ({ children }) => (
            <p className="mb-4 leading-8">
              {children}
            </p>
          ),


          ul: ({ children }) => (
            <ul className="mb-4 ml-6 list-disc space-y-2">
              {children}
            </ul>
          ),


          ol: ({ children }) => (
            <ol className="mb-4 ml-6 list-decimal space-y-2">
              {children}
            </ol>
          ),


          li: ({ children }) => (
            <li>
              {children}
            </li>
          ),


          blockquote: ({ children }) => (
            <blockquote className="my-4 border-l-4 border-cyan-500 pl-4 italic text-zinc-400">
              {children}
            </blockquote>
          ),


          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              className="text-cyan-400 underline"
            >
              {children}
            </a>
          ),



          code(props) {

            const {
              inline,
              className,
              children,
              ...rest
            } = props as any;



            if (inline) {

              return (

                <code
                  className="
                    rounded-lg
                    bg-black/40
                    px-2
                    py-1
                    font-mono
                    text-cyan-300
                  "
                  {...rest}
                >
                  {children}
                </code>

              );

            }



            return (

              <div className="my-5 overflow-hidden rounded-2xl border border-white/10">

                <pre className="overflow-x-auto bg-[#0d1117] p-5">

                  <code
                    className={className}
                    {...rest}
                  >
                    {children}
                  </code>

                </pre>

              </div>

            );
          },



          table: ({ children }) => (

            <div className="my-5 overflow-x-auto">

              <table className="min-w-full border border-white/10">

                {children}

              </table>

            </div>

          ),


          thead: ({ children }) => (

            <thead className="bg-white/10">

              {children}

            </thead>

          ),


          th: ({ children }) => (

            <th className="border border-white/10 px-4 py-3 text-left font-semibold">

              {children}

            </th>

          ),


          td: ({ children }) => (

            <td className="border border-white/10 px-4 py-3">

              {children}

            </td>

          ),

        }}

      >

        {content}

      </ReactMarkdown>

    );

  };



  return (

    <div
      className={`flex w-full gap-4 ${
        isUser
          ? "justify-end"
          : "justify-start"
      }`}
    >



      {!isUser && (

        <div
          className="
            flex
            h-11
            w-11
            shrink-0
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            from-cyan-500
            to-blue-600
            shadow-lg
          "
        >

          <Bot
            size={21}
            className="text-white"
          />

        </div>

      )}




      <div className="group max-w-[82%]">


        <div
          className={`mb-2 text-xs font-semibold tracking-wide ${
            isUser
              ? "text-right text-cyan-300"
              : "text-zinc-500"
          }`}
        >

          {isUser
            ? "You"
            : "HackMind AI Copilot"}

        </div>




        <div
          className={`
            relative
            overflow-hidden
            rounded-3xl
            px-5
            py-4
            text-[15px]
            leading-8

            ${
              isUser
                ? `
                  rounded-br-lg
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600
                  text-white
                  shadow-lg
                `
                : `
                  rounded-bl-lg
                  border
                  border-white/10
                  bg-[#111827]
                  text-zinc-200
                  shadow-lg
                `
            }
          `}
        >


          {renderContent()}



          {suggestion && onApplySuggestion && (

            <div className="mt-5 space-y-4">

              <div className="
                rounded-xl
                border
                border-cyan-500/20
                bg-black/20
                p-4
              ">

                <p className="
                  mb-3
                  text-sm
                  font-semibold
                  text-cyan-300
                ">
                  Suggested Changes
                </p>


                <pre className="
                  max-h-72
                  overflow-auto
                  rounded-lg
                  bg-black/30
                  p-3
                  text-xs
                  text-zinc-300
                ">
                  {JSON.stringify(
                    suggestion.updated_data,
                    null,
                    2
                  )}
                </pre>


              </div>


              <button
                onClick={() =>
                  onApplySuggestion(
                    suggestion
                  )
                }

                className="
                  rounded-xl
                  border
                  border-cyan-400/30
                  bg-cyan-500/10
                  px-4
                  py-2
                  text-sm
                  font-semibold
                  text-cyan-300
                  transition
                  hover:bg-cyan-500/20
                "
              >

                ✨ Apply AI Suggestion

              </button>


            </div>

          )}




          {!isUser &&
            typeof content === "string" && (

            <button
              onClick={copyMessage}

              className="
                absolute
                right-3
                top-3
                rounded-lg
                p-2
                text-zinc-500
                opacity-0
                transition-all
                hover:bg-white/10
                hover:text-white
                group-hover:opacity-100
              "
            >

              {copied ? (

                <Check
                  size={16}
                  className="text-green-400"
                />

              ) : (

                <Copy
                  size={16}
                />

              )}

            </button>

          )}


        </div>

      </div>





      {isUser && (

        <div
          className="
            flex
            h-11
            w-11
            shrink-0
            items-center
            justify-center
            rounded-2xl
            border
            border-white/10
            bg-[#1f2937]
          "
        >

          <User
            size={20}
            className="text-white"
          />

        </div>

      )}


    </div>

  );

}