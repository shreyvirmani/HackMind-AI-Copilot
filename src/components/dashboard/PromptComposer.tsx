"use client";

import {
  Sparkles,
  Paperclip,
  ArrowUp,
  BrainCircuit,
  Search,
  Code2,
  FileText,
} from "lucide-react";

import { useState } from "react";


const agents = [
  {
    name: "Idea Agent",
    icon: BrainCircuit,
    color: "text-purple-400",
  },
  {
    name: "Research Agent",
    icon: Search,
    color: "text-cyan-400",
  },
  {
    name: "Builder Agent",
    icon: Code2,
    color: "text-blue-400",
  },
  {
    name: "Docs Agent",
    icon: FileText,
    color: "text-green-400",
  },
];


export default function PromptComposer() {

  const [prompt,setPrompt]=useState("");

  const [selected,setSelected]=useState("Idea Agent");


  return (

    <section
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-6
        backdrop-blur-xl
      "
    >


      {/* Header */}
      <div
        className="
          mb-5
          flex
          items-center
          gap-3
        "
      >

        <div
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-gradient-to-br
            from-cyan-400
            to-blue-600
          "
        >

          <Sparkles
            size={20}
            className="text-white"
          />

        </div>


        <div>

          <h2
            className="
              font-semibold
              text-white
            "
          >
            Ask HackMind
          </h2>


          <p
            className="
              text-sm
              text-zinc-500
            "
          >
            Your AI project development partner
          </p>


        </div>

      </div>




      {/* Agent Selector */}

      <div
        className="
          mb-5
          flex
          flex-wrap
          gap-2
        "
      >

        {agents.map((agent)=>{

          const Icon=agent.icon;

          const active =
            selected===agent.name;


          return (

            <button
              key={agent.name}
              onClick={()=>setSelected(agent.name)}
              className={`
                flex
                items-center
                gap-2
                rounded-xl
                border
                px-3
                py-2
                text-sm
                transition

                ${
                  active
                  ?
                  "border-blue-500/40 bg-blue-500/10 text-white"
                  :
                  "border-white/10 bg-white/[0.02] text-zinc-400 hover:text-white"
                }

              `}
            >

              <Icon
                size={16}
                className={agent.color}
              />


              {agent.name}


            </button>

          );

        })}


      </div>




      {/* Input */}

      <div
        className="
          relative
          rounded-2xl
          border
          border-white/10
          bg-black/30
          p-4
        "
      >

        <textarea

          value={prompt}

          onChange={(e)=>setPrompt(e.target.value)}

          placeholder={`Ask ${selected} to help build your project...`}

          rows={4}

          className="
            w-full
            resize-none
            bg-transparent
            text-white
            outline-none
            placeholder:text-zinc-600
          "

        />



        <div
          className="
            mt-3
            flex
            items-center
            justify-between
          "
        >

          <button
            className="
              rounded-xl
              p-2
              text-zinc-400
              transition
              hover:bg-white/10
              hover:text-white
            "
          >

            <Paperclip size={19}/>

          </button>



          <button
            className="
              flex
              items-center
              gap-2
              rounded-xl
              bg-gradient-to-r
              from-blue-500
              to-purple-600
              px-5
              py-2.5
              font-medium
              text-white
              transition
              hover:scale-105
            "
          >

            Generate

            <ArrowUp size={17}/>

          </button>


        </div>


      </div>


    </section>

  );
}