"use client";

import { useEffect, useState } from "react";
import { CreditCard, Download, CheckCircle } from "lucide-react";

import { getPayments } from "@/services/payments";
import { useAuth } from "@/providers/AuthProvider";


interface Payment {
  id: string;
  plan: string;
  amount: number;
  currency: string;
  payment_status: string;
  payment_id: string;
  created_at: string;
}



export default function PaymentHistory() {


  const { user } = useAuth();


  const [payments, setPayments] =
    useState<Payment[]>([]);


  const [loading, setLoading] =
    useState(true);





  useEffect(() => {


    async function loadPayments() {


      if (!user?.id) {

        setLoading(false);
        return;

      }



      try {


        const data =
          await getPayments(
            user.id
          );


        setPayments(
          data as Payment[]
        );


      } catch (error) {


        console.error(
          "Failed to load payments:",
          error
        );


      } finally {


        setLoading(false);


      }


    }



    loadPayments();



  }, [user]);









  return (

    <div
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
          mb-6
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
            bg-blue-500/10
          "
        >

          <CreditCard
            size={20}
            className="text-blue-400"
          />

        </div>


        <div>

          <h2
            className="
              text-lg
              font-semibold
              text-white
            "
          >
            Payment History
          </h2>


          <p
            className="
              text-sm
              text-zinc-500
            "
          >
            Your previous transactions
          </p>


        </div>


      </div>








      {/* Loading */}

      {
        loading && (

          <p
            className="
              text-sm
              text-zinc-400
            "
          >
            Loading payments...
          </p>

        )
      }








      {/* Empty */}

      {
        !loading &&
        payments.length === 0 && (

          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-black/20
              p-6
              text-center
            "
          >

            <p
              className="
                text-sm
                text-zinc-400
              "
            >
              No payment history available.
            </p>


          </div>

        )
      }









      {/* Payments */}

      <div
        className="
          space-y-3
        "
      >

        {
          payments.map(
            (payment) => (

              <div
                key={payment.id}
                className="
                  flex
                  items-center
                  justify-between
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/20
                  p-4
                  transition
                  hover:bg-white/[0.05]
                "
              >



                <div
                  className="
                    flex
                    items-center
                    gap-4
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
                      bg-emerald-500/10
                    "
                  >

                    <CheckCircle
                      size={20}
                      className="text-emerald-400"
                    />

                  </div>





                  <div>


                    <p
                      className="
                        font-medium
                        text-white
                      "
                    >
                      {payment.plan} Plan
                    </p>




                    <p
                      className="
                        text-sm
                        text-zinc-500
                      "
                    >

                      {
                        new Date(
                          payment.created_at
                        ).toLocaleDateString(
                          "en-IN",
                          {
                            day:"2-digit",
                            month:"short",
                            year:"numeric",
                          }
                        )
                      }

                    </p>


                  </div>


                </div>









                <div
                  className="
                    flex
                    items-center
                    gap-4
                  "
                >



                  <div
                    className="
                      text-right
                    "
                  >

                    <p
                      className="
                        font-semibold
                        text-white
                      "
                    >

                      ₹{payment.amount}

                    </p>



                    <p
                      className="
                        text-xs
                        text-emerald-400
                      "
                    >

                      {payment.payment_status}

                    </p>


                  </div>





                  <button

                    className="
                      rounded-xl
                      border
                      border-white/10
                      p-2
                      text-zinc-400
                      transition
                      hover:bg-white/10
                      hover:text-white
                    "

                    title="Download invoice"

                  >

                    <Download size={17}/>

                  </button>


                </div>



              </div>

            )
          )
        }


      </div>



    </div>

  );

}