import { authFetch } from "@/lib/authFetch";


const API_URL =
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:8000";



export async function downloadReport(
    projectId:number
){

    const response = await authFetch(
        `${API_URL}/projects/${projectId}/report`,
        {
            method:"GET",
        }
    );


    if(!response.ok){

        throw new Error(
            "Failed to generate report"
        );

    }


    const blob =
        await response.blob();


    const url =
        window.URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href=url;


    link.download =
        "HackMind-AI-Report.pdf";


    document.body.appendChild(link);


    link.click();


    link.remove();


    window.URL.revokeObjectURL(url);

}