import { authFetch } from "@/lib/authFetch";


export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}


export interface Suggestion {
  section: string;
  updated_data: Record<string, any>;
}


export interface ChatResponse {
  response: string;
  suggestion?: Suggestion;
}


export async function chatWithProject(
  projectId: number,
  message: string,
  history: ChatMessage[]
): Promise<ChatResponse> {


  const response = await authFetch("/chat", {

    method: "POST",

    body: JSON.stringify({

      project_id: projectId,

      message,

      history,

    }),

  });



  if (!response.ok) {

    throw new Error(
      "Failed to chat with AI"
    );

  }



  const data = await response.json();



  console.log(
    "RAW CHAT RESPONSE:",
    data
  );



  // If backend returns JSON as string inside response
  if (
    typeof data.response === "string" &&
    data.response.trim().startsWith("{")
  ) {

    try {

      const parsed = JSON.parse(
        data.response
      );


      return {

        response:
          parsed.response ??
          data.response,


        suggestion:
          parsed.suggestion,

      };


    } catch {

      return data;

    }

  }



  return data;

}