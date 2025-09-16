
//.....Without Type declaration for vite........../
// import { useState } from "react";

// export default function Home() {
//   const [price, setPrice] = useState("");
//   const [charge, setCharge] = useState("");
//   const [result, setResult] = useState(null);

//   const handleCalculate = () => {
//     const basePrice = parseFloat(price) || 0;
//     const chargePercent = parseFloat(charge) || 0;
//     const chargeAmount = (basePrice * chargePercent) / 100;

//     const installments = [
//       { label: "1st Installment", percentage: 10 },
//       { label: "2nd Installment", percentage: 20 },
//       { label: "3rd Installment", percentage: 30 },
//       { label: "4th Installment", percentage: 40 },
//     ];

//     const installmentAmounts = installments.map((inst) => ({
//       ...inst,
//       amount: (chargeAmount * inst.percentage) / 100,
//     }));

//     setResult({
//       basePrice,
//       chargePercent,
//       chargeAmount,
//       installments: installmentAmounts,
//     });
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
//         padding: "20px",
//       }}
//     >
//       <div
//         style={{
//           width: "450px",
//           background: "#fff",
//           padding: "2rem",
//           borderRadius: "12px",
//           boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
//         }}
//       >
//         <h1
//           style={{
//             textAlign: "center",
//             marginBottom: "1.5rem",
//             fontSize: "1.6rem",
//             color: "#333",
//           }}
//         >
//           Installment Calculator
//         </h1>

//         {/* Input Section */}
//         <div style={{ marginBottom: "1.5rem" }}>
//           <label style={{ display: "block", marginBottom: "0.5rem" }}>
//             Price
//           </label>
//           <input
//             type="number"
//             value={price}
//             onChange={(e) => setPrice(e.target.value)}
//             style={{
//               width: "100%",
//               padding: "10px",
//               marginBottom: "1rem",
//               borderRadius: "6px",
//               border: "1px solid #ccc",
//               fontSize: "1rem",
//             }}
//           />
//           <label style={{ display: "block", marginBottom: "0.5rem" }}>
//             Charge (%)
//           </label>
//           <input
//             type="number"
//             value={charge}
//             onChange={(e) => setCharge(e.target.value)}
//             style={{
//               width: "100%",
//               padding: "10px",
//               marginBottom: "1rem",
//               borderRadius: "6px",
//               border: "1px solid #ccc",
//               fontSize: "1rem",
//             }}
//           />
//           <button
//             onClick={handleCalculate}
//             style={{
//               width: "100%",
//               padding: "12px",
//               background: "#4a90e2",
//               color: "white",
//               fontSize: "1rem",
//               fontWeight: "bold",
//               border: "none",
//               borderRadius: "6px",
//               cursor: "pointer",
//               transition: "0.3s",
//             }}
//           >
//             Calculate
//           </button>
//         </div>

//         {/* Result Section */}
//         {result && (
//           <div>
//             <h2
//               style={{
//                 textAlign: "center",
//                 marginBottom: "1rem",
//                 color: "#444",
//               }}
//             >
//               Result
//             </h2>
//             <p>
//               <strong>Base Price:</strong> ₹{" "}
//               {result.basePrice.toLocaleString("en-IN")}
//             </p>
//             <p>
//               <strong>Charge ({result.chargePercent}%):</strong> ₹{" "}
//               {result.chargeAmount.toLocaleString("en-IN")}
//             </p>

//             <div style={{ overflowX: "auto" }}>
//               <table
//                 style={{
//                   width: "100%",
//                   borderCollapse: "collapse",
//                   marginTop: "1rem",
//                 }}
//               >
//                 <thead>
//                   <tr style={{ background: "#f2f2f2" }}>
//                     <th
//                       style={{
//                         padding: "10px",
//                         border: "1px solid #ddd",
//                         textAlign: "left",
//                       }}
//                     >
//                       Installment
//                     </th>
//                     <th
//                       style={{
//                         padding: "10px",
//                         border: "1px solid #ddd",
//                         textAlign: "center",
//                       }}
//                     >
//                       Percentage
//                     </th>
//                     <th
//                       style={{
//                         padding: "10px",
//                         border: "1px solid #ddd",
//                         textAlign: "right",
//                       }}
//                     >
//                       Amount (₹)
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {result.installments.map((inst, i) => (
//                     <tr key={i}>
//                       <td
//                         style={{
//                           padding: "10px",
//                           border: "1px solid #ddd",
//                         }}
//                       >
//                         {inst.label}
//                       </td>
//                       <td
//                         style={{
//                           padding: "10px",
//                           border: "1px solid #ddd",
//                           textAlign: "center",
//                         }}
//                       >
//                         {inst.percentage}%
//                       </td>
//                       <td
//                         style={{
//                           padding: "10px",
//                           border: "1px solid #ddd",
//                           textAlign: "right",
//                         }}
//                       >
//                         ₹ {inst.amount.toLocaleString("en-IN")}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//                 <tfoot>
//                   <tr style={{ background: "#f9f9f9" }}>
//                     <td
//                       colSpan="2"
//                       style={{
//                         padding: "10px",
//                         border: "1px solid #ddd",
//                         textAlign: "right",
//                         fontWeight: "bold",
//                       }}
//                     >
//                       Total
//                     </td>
//                     <td
//                       style={{
//                         padding: "10px",
//                         border: "1px solid #ddd",
//                         textAlign: "right",
//                         fontWeight: "bold",
//                       }}
//                     >
//                       ₹ {result.chargeAmount.toLocaleString("en-IN")}
//                     </td>
//                   </tr>
//                 </tfoot>
//               </table>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
//...................Type declared.............................//

import { useState } from "react";

interface Installment {
  label: string;
  percentage: number;
  amount: number;
}

interface Result {
  basePrice: number;
  chargePercent: number;
  chargeAmount: number;
  installments: Installment[];
}

export default function Home() {
  const [price, setPrice] = useState<string>(""); // input values stored as string
  const [charge, setCharge] = useState<string>("");
  const [result, setResult] = useState<Result | null>(null); // result can be null

  const handleCalculate = (): void => {
    const basePrice: number = parseFloat(price) || 0;
    const chargePercent: number = parseFloat(charge) || 0;
    const chargeAmount: number = (basePrice * chargePercent) / 100;

    // Fixed installment percentages
    const installments: Omit<Installment, "amount">[] = [
      { label: "1st Installment", percentage: 10 },
      { label: "2nd Installment", percentage: 20 },
      { label: "3rd Installment", percentage: 30 },
      { label: "After Delivery", percentage: 40 },
    ];

    // Add calculated amount for each installment
    const installmentAmounts: Installment[] = installments.map((inst) => ({
      ...inst,
      amount: (chargeAmount * inst.percentage) / 100,
    }));

    setResult({
      basePrice,
      chargePercent,
      chargeAmount,
      installments: installmentAmounts,
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "450px",
          background: "#fff",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
            fontSize: "1.6rem",
            color: "#333",
          }}
        >
          Installment Calculator
        </h1>

        {/* Input Section */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ display: "block", marginBottom: "0.5rem" }}>
            Price
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "1rem",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />
          <label style={{ display: "block", marginBottom: "0.5rem" }}>
            Charge (%)
          </label>
          <input
            type="number"
            value={charge}
            onChange={(e) => setCharge(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "1rem",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />
          <button
            onClick={handleCalculate}
            style={{
              width: "100%",
              padding: "12px",
              background: "#4a90e2",
              color: "white",
              fontSize: "1rem",
              fontWeight: "bold",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              transition: "0.3s",
            }}
          >
            Calculate
          </button>
        </div>

        {/* Result Section */}
        {result && (
          <div>
            <h2
              style={{
                textAlign: "center",
                marginBottom: "1rem",
                color: "#444",
              }}
            >
              Result
            </h2>
            <p>
              <strong>Base Price:</strong> ₹{" "}
              {result.basePrice.toLocaleString("en-IN")}
            </p>
            <p>
              <strong>Charge ({result.chargePercent}%):</strong> ₹{" "}
              {result.chargeAmount.toLocaleString("en-IN")}
            </p>

            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  marginTop: "1rem",
                }}
              >
                <thead>
                  <tr style={{ background: "#f2f2f2" }}>
                    <th
                      style={{
                        padding: "10px",
                        border: "1px solid #ddd",
                        textAlign: "left",
                      }}
                    >
                      Installment
                    </th>
                    <th
                      style={{
                        padding: "10px",
                        border: "1px solid #ddd",
                        textAlign: "center",
                      }}
                    >
                      Percentage
                    </th>
                    <th
                      style={{
                        padding: "10px",
                        border: "1px solid #ddd",
                        textAlign: "right",
                      }}
                    >
                      Amount (₹)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {result.installments.map((inst, i) => (
                    <tr key={i}>
                      <td
                        style={{
                          padding: "10px",
                          border: "1px solid #ddd",
                        }}
                      >
                        {inst.label}
                      </td>
                      <td
                        style={{
                          padding: "10px",
                          border: "1px solid #ddd",
                          textAlign: "center",
                        }}
                      >
                        {inst.percentage}%
                      </td>
                      <td
                        style={{
                          padding: "10px",
                          border: "1px solid #ddd",
                          textAlign: "right",
                        }}
                      >
                        ₹ {inst.amount.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr style={{ background: "#f9f9f9" }}>
                    <td
                      colSpan={2}
                      style={{
                        padding: "10px",
                        border: "1px solid #ddd",
                        textAlign: "right",
                        fontWeight: "bold",
                      }}
                    >
                      Total
                    </td>
                    <td
                      style={{
                        padding: "10px",
                        border: "1px solid #ddd",
                        textAlign: "right",
                        fontWeight: "bold",
                      }}
                    >
                      ₹ {result.chargeAmount.toLocaleString("en-IN")}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
