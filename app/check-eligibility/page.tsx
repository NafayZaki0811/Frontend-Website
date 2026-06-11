// "use client";
// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// interface CheckEligibileData {
//   form: {
//     housingScheme: string;
//     category: string;
//     segment: string;
//     tenure: string;
//     propertyPrice: string;
//     financingAmount: string;
//     paymentPlan: string;
//     tranches: number;
//     roshanSegment:string;
//     bankingType:string;
//     tier:string;
//   };
//   result: {
//     units: number;
//     unitSalePrice: number;
//     monthlyRentPerUnit: number;
//     totalStartingRent: number;
//     startingMonthPayment: number;
//   };
//   annualRate: number;
// }
// interface FormState {
//   NetIncome: number;
// }
// interface EligibilityResult {
//     DBR:number;
//     RequestedFinancing:number;
//     MonthlyPayment:number
//   maxDBR: number;
//   maxFinancialAmount: number;
//   monthlyPayment: number;
// }
// const inputClass =
//   "w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5b2d8b]";
// // export default function Eligibility() {
// //     const router = useRouter();
// //       const [data, setData] = useState<CheckEligibileData | null>(null);
// //        const [form, setForm] = useState<FormState>({ NetIncome: 0 });
// //        const [results, setResults] = useState<Record<string, EligibilityResult>>(
// //     {}
// //   );
// //       useEffect(() => {
// //         const stored = localStorage.getItem("eligibilityData");
// //         if (!stored) {
// //           router.push("/");
// //           return;
// //         }
// //         setData(JSON.parse(stored));
// //       }, [router]);
// //       if (!data) return null;
// //       const { housingform, result, annualRate } = data;
// //   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     setForm({ ...form, [e.target.name]: Number(e.target.value) });
// //   };
// //   useEffect(() => {
// //     if (form.NetIncome <= 0) {
// //       setResults({});
// //       return;
// //     }
// // const calcFinancialAmount = (plan: string): number => {
// //   if (plan === "UMI"){
// //     let DBR = result.totalStartingRent
// //     return DBR
// //   } 
// // //   if (plan === "SMI"){ return netIncome * 2.5;}
// // //   if (plan === "EMI") {return netIncome * 2;}
// //   return 0;
// // };
// // const calcEligibility = (netIncome: number): Record<string, EligibilityResult> => {
// //   return {
// //     UMI: {
// //       maxDBR: 50,
// //       maxFinancialAmount: calcFinancialAmount("UMI"),
// //       monthlyPayment: netIncome * 0.4,
// //     },
// //     SMI: {
// //       maxDBR: 45,
// //       maxFinancialAmount: calcFinancialAmount("SMI"),
// //       monthlyPayment: netIncome * 0.35,
// //     },
// //     EMI: {
// //       maxDBR: 40,
// //       maxFinancialAmount: calcFinancialAmount("EMI"),
// //       monthlyPayment: netIncome * 0.3,
// //     },
// //   };
// // };
// //     setResults(calcEligibility(form.NetIncome));
// //   }, [form.NetIncome]);
// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-[#1b0f2e] to-[#2d1457] flex flex-col items-center justify-center p-6">
// //       <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-8">
// //         <h1 className="text-3xl font-bold text-center mb-6 text-[#2d1457]">
// //           Eligibility Criteria
// //         </h1>
// //         {/* Net Income Input */}
// //         <div className="mb-8">
// //           <label className="block text-gray-700 mb-2">Net Income</label>
// //           <input
// //             type="number"
// //             name="NetIncome"
// //             placeholder="Enter Net Income"
// //             className={inputClass}
// //             value={form.NetIncome}
// //             onChange={handleChange}
// //           />
// //         </div>
// //         {/* Eligibility Results */}
// //         {Object.keys(results).length > 0 && (
// //           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //             {Object.entries(results).map(([plan, data]) => (
// //               <div
// //                 key={plan}
// //                 className="bg-[#f7f5fb] rounded-2xl p-6 shadow-md flex flex-col gap-2"
// //               >
// //                 <h2 className="text-xl font-bold text-[#2d1457] mb-4">{plan}</h2>
// //                 <div className="flex justify-between">
// //                   <span>Max DBR:</span>
// //                   <span>{data.maxDBR}%</span>
// //                 </div>
// //                 <div className="flex justify-between">
// //                   <span>Max Financial Amount:</span>
// //                   <span>Rs. {Math.round(data.maxFinancialAmount).toLocaleString()}</span>
// //                 </div>
// //                 <div className="flex justify-between">
// //                   <span>Monthly Payment:</span>
// //                   <span>Rs. {Math.round(data.monthlyPayment).toLocaleString()}</span>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }
// export default function Eligibility() {
//   const router = useRouter();
//   const [data, setData] = useState<CheckEligibileData | null>(null);
//   const [Form, setForm] = useState<FormState>({ NetIncome: 0 });
//   const [results, setResults] = useState<Record<string, EligibilityResult>>({});
//   // ✅ Hook 1
// //   useEffect(() => {
// //     const stored = localStorage.getItem("eligibilityData");
// //     if (!stored) {
// //       router.push("/");
// //       return;
// //     }
// //     setData(JSON.parse(stored));
// //   }, [router]);
// useEffect(() => {
//   const stored = localStorage.getItem("eligibilityData");
//   if (!stored) {
//     router.push("/");
//     return;
//   }
//   const parsed = JSON.parse(stored);
//   console.log("ELIGIBILITY DATA FROM STORAGE:", parsed);

//   setData(parsed);
// }, [router]);
//   // ✅ Hook 2 (ALWAYS runs)
//   useEffect(() => {
//   if (!data || Form.NetIncome <= 0) {
//     setResults({});
//     return;
//   }
//   const netIncome = Form.NetIncome;
//   const financingAmount = Number(data.form.financingAmount);
//   const takafulRate = 0.00298;
//   let takafulContribution = financingAmount * (takafulRate / 12);
//   let StartingmonthlyPayment = 0;
//   //let 
//  const calcDBR = (plan: string, income: number): number => {
//   if (!income || income <= 0) return 0;
//   const financing = Number(data.form.financingAmount);
//   const units = data.result.units;
//   const takafulContribution = financing * (takafulRate / 12);
//   const rent = (financing * data.annualRate) / 12;
//   let monthlyPay = 0;
//   // ================= UMI =================
//   if (plan === "UMI") {
//     if (data.form.paymentPlan === "UMI") {
//       monthlyPay = (data.result.startingMonthPayment) + takafulContribution;
//     } else if (data.form.paymentPlan === "SMI") {
//       const smiUnits = units / 1.5;
//       monthlyPay = (financing / smiUnits) + (takafulContribution + rent);
//     }
//     else if(data.form.paymentPlan === "EMI"){
//         monthlyPay = (Math.round(financing*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))));
//     }
//   }
//   // ================= SMI =================
//   else if (plan === "SMI") {
//     if (data.form.paymentPlan === "SMI") {
//       monthlyPay = data.result.startingMonthPayment + takafulContribution;
//     } else if (data.form.paymentPlan === "UMI") {
//       const umiUnits = units * 1.5;
//       monthlyPay = financing / umiUnits + takafulContribution + rent;
//     }
//   }
//   // ================= EMI =================
//   else if (plan === "EMI") {
//     if(data.form.paymentPlan === "EMI"){
//         monthlyPay = (Math.round(financing*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))));
//     }
//     else if (data.form.paymentPlan === "UMI") {
//       monthlyPay = (Math.round(financing*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))))
//     } else if (data.form.paymentPlan === "SMI") {
//       const smiUnits = units / 1.5;
//       monthlyPay = (financing / smiUnits) + (takafulContribution + rent);
//     }
//   }
//   // ✅ ALWAYS return a number
//   return Number((monthlyPay / income).toFixed(2));
// };
//   let finance =  Number(data.form.financingAmount);
//         let financing = 0;
//         let monthlyPay = 0;
//         let units = data.result.units;
//   const calcFinancialAmount = (plan: string, income: number) => {
//     if (plan === "UMI"){
//         if(data.form.paymentPlan === "SMI"){
//             units = data.result.units/1.5
//         }
//         while(monthlyPay<78750){
//             if (data.form.category === "Builder (Construction)") {
//                 if (data.form.tranches === 1) units -= 12;
//                 if (data.form.tranches === 2) units -= 15;
//                 if (data.form.tranches === 3) units -= 18;
//                 if (data.form.tranches === 4) units -= 21;
//             }
//   // Builder (Land Purchase & Construction)
//             if (data.form.category === "Builder (Land Purchase & Construction)") {
//                 if (data.form.tranches === 2) units -= 15;
//                 if (data.form.tranches === 3) units -= 18;
//                 if (data.form.tranches === 4) units -= 21;
//             }
//   // Renovation
//             if (data.form.category === "Renovation") {
//                 if (data.form.tranches === 1) units -= 12;
//                 if (data.form.tranches === 2) units -= 15;
//             }
//             if(data.form.paymentPlan!= "SMI" && data.form.category === "Replacement"){
//                 if(data.form.tranches ===1) units -= 12;
//             }       
//             financing =finance
//             StartingmonthlyPayment = (financing*data.annualRate)/12;
//             takafulContribution = financing * (takafulRate / 12);
//             monthlyPay = (financing/units)+takafulContribution+StartingmonthlyPayment
//             console.log(monthlyPay)
//             finance+=100
//         }
//         return financing
//     }
//     else if (plan === "SMI") {  
//       finance =  Number(data.form.financingAmount);
//         financing = 0;
//         monthlyPay = 0;
//         units = data.result.units;
//         if(data.form.paymentPlan === "UMI" || data.form.paymentPlan === "EMI"){
//             units = data.result.units*1.5;
//         }
//         while(monthlyPay<78750){
//             if (data.form.category === "Builder (Construction)") {
//                 if (data.form.tranches === 1) units -= 12;
//                 if (data.form.tranches === 2) units -= 15;
//                 if (data.form.tranches === 3) units -= 18;
//                 if (data.form.tranches === 4) units -= 21;
//             }
//   // Builder (Land Purchase & Construction)
//             if (data.form.category === "Builder (Land Purchase & Construction)") {
               
//                 if (data.form.tranches === 2) units -= 15;
//                 if (data.form.tranches === 3) units -= 18;
//                 if (data.form.tranches === 4) units -= 21;
//             }

//   // Renovation
//             if (data.form.category === "Renovation") {
//                 if (data.form.tranches === 1) units -= 12;
//                 if (data.form.tranches === 2) units -= 15;
//             }
//             if(data.form.paymentPlan!= "SMI" && data.form.category === "Replacement"){
//                 if(data.form.tranches ===1) units -= 12;
//             }
//             financing =finance
//             StartingmonthlyPayment = (financing*data.annualRate)/12;
//             takafulContribution = financing * (takafulRate / 12);
//             monthlyPay = (financing/units)+takafulContribution+StartingmonthlyPayment
//             console.log(monthlyPay)
//             finance+=100
//         }
//         return financing
        
//     }
//     else if(plan === "EMI"){
//          while(monthlyPay<78750){

//         financing =finance;
//          monthlyPay = (Math.round(financing*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))))
//          finance+=100;
//          }
//     } 
//     return financing


    
//     // if (plan === "EMI") return income * 40;
//     return 0;
//   };
// //   const calcMonthlyPayment =(plan :string) =>{

// //     if(plan === "UMI"){
// //         if(data.form.paymentPlan==="UMI"){
// //             return data.result.startingMonthPayment + takafulContribution
// //         }
// //         else if (data.form.paymentPlan === "SMI"){
// //             let SMI_unit = units/1.5;
// //             financing =Number(data.form.paymentPlan);
// //             StartingmonthlyPayment = (financing*data.annualRate)/12;
// //             takafulContribution = financing * (takafulRate / 12);
// //             monthlyPay = (financing/SMI_unit)+takafulContribution+StartingmonthlyPayment
// //             return monthlyPay

// //         }  
// //     }
// //     else if(plan === "SMI"){
// //         if(data.form.paymentPlan === "SMI"){
// //             return data.result.startingMonthPayment + takafulContribution
// //         }
// //           else if (data.form.paymentPlan === "UMI"){
// //             let UMI_unit = units*1.5;
// //             financing =Number(data.form.paymentPlan);
// //             StartingmonthlyPayment = (financing*data.annualRate)/12;
// //             takafulContribution = financing * (takafulRate / 12);
// //             monthlyPay = Number((financing/UMI_unit)+takafulContribution+StartingmonthlyPayment)
// //             return monthlyPay

// //         } 

// //     }
// //   } 
// const calcMonthlyPayment = (plan: string) => {
//   const financing = Number(data.form.financingAmount);
//   const units = data.result.units;
//   const takafulContribution = financing * (takafulRate / 12);
//   const rent = (financing * data.annualRate) / 12;

//   if (plan === "UMI") {
//     if (data.form.paymentPlan === "UMI") {
//       return data.result.startingMonthPayment + takafulContribution;
//     }

//     if (data.form.paymentPlan === "SMI") {
//       const SMI_units = units / 1.5;
//       return financing / SMI_units + takafulContribution + rent;
//     }
//   }

//   else if (plan === "SMI") {
//     if (data.form.paymentPlan === "SMI") {
//       return data.result.startingMonthPayment + takafulContribution;
//     }

//     if (data.form.paymentPlan === "UMI") {
//       const UMI_units = units * 1.5;
//       return financing / UMI_units + takafulContribution + rent;
//     }
//   }
//   else if (plan === "EMI") {
   
//       monthlyPay = (Math.round(financing*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))))
//       return monthlyPay
    

    
//   }

//   return 0;
// };



//   setResults({
//     UMI: {
//       DBR: Number(calcDBR("UMI",netIncome)),
//       RequestedFinancing: financingAmount,
//       MonthlyPayment: Number(calcMonthlyPayment("UMI")),
//       maxDBR: 0.45,
//       maxFinancialAmount: calcFinancialAmount("UMI", netIncome),
//       monthlyPayment: netIncome * 0.45,
//     },
//     SMI: {
//       DBR: Number(calcDBR("SMI",netIncome)),
//       RequestedFinancing: financingAmount,
//       MonthlyPayment: Number(calcMonthlyPayment("SMI")),
//       maxDBR: 0.45,
//       maxFinancialAmount: calcFinancialAmount("SMI", netIncome),
//       monthlyPayment: netIncome * 0.45,
//     },
//     EMI: {
//        DBR: Number(calcDBR("EMI",netIncome)),
//       RequestedFinancing: financingAmount,
//       MonthlyPayment: Number(calcMonthlyPayment("EMI")),
//       maxDBR: 0.45,
//       maxFinancialAmount: calcFinancialAmount("EMI", netIncome),
//       monthlyPayment: netIncome * 0.45,
//     },
//   });
// }, [Form.NetIncome, data]);


//   // ✅ Safe to return AFTER hooks
//   if (!data) return null;

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setForm({ ...Form, [e.target.name]: Number(e.target.value) });
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#1b0f2e] to-[#2d1457] flex flex-col items-center justify-center p-6">
//       <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-8">
//         <h1 className="text-3xl font-bold text-center mb-6 text-[#2d1457]">
//           Eligibility Criteria
//         </h1>

//         {/* Net Income Input */}
//         <div className="mb-8">
//           <label className="block text-gray-700 mb-2">Net Income</label>
//           <input
//             type="number"
//             name="NetIncome"
//             placeholder="Enter Net Income"
//             className={inputClass}
//             value={Form.NetIncome}
//             onChange={handleChange}
//           />
//         </div>

//         {/* Eligibility Results */}
//         {Object.keys(results).length > 0 && (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             {Object.entries(results).map(([plan, data]) => (
//               <div
//                 key={plan}
//                 className="bg-[#f7f5fb] rounded-2xl p-6 shadow-md flex flex-col gap-2"
//               >
//                 <h2 className="text-xl font-bold text-[#2d1457] mb-4">{plan}</h2>
//                 <div className="flex justify-between">
//                   <span>Current DBR:</span>
//                   <span>{data.DBR}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>Requested Financial Amount:</span>
//                   <span>Rs. {Math.round(data.RequestedFinancing).toLocaleString()}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>Monthly Payment:</span>
//                   <span>Rs. {Math.round(data.MonthlyPayment).toLocaleString()}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>Max DBR:</span>
//                   <span>{data.maxDBR}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>Max Financial Amount:</span>
//                   <span>Rs. {Math.round(data.maxFinancialAmount).toLocaleString()}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>Monthly Payment:</span>
//                   <span>Rs. {Math.round(data.monthlyPayment).toLocaleString()}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface CheckEligibileData {
  form: {
    housingScheme: string;
    category: string;
    segment: string;
    tenure: string;
    propertyPrice: string;
    financingAmount: string;
    paymentPlan: string;
    tranches: number;
    roshanSegment:string;
    bankingType:string;
    tier:string;
    pricingScheme:string;
    ReplacementFor:string
  };
  result: {
    units: number;
    unitSalePrice: number;
    monthlyRentPerUnit: number;
    totalStartingRent: number;
    startingMonthPayment: number;
  };
  annualRate: number;
}
interface FormState {
  NetIncome: number|"";
}
interface EligibilityResult {
    DBR:number;
    RequestedFinancing:number;
    MonthlyPayment:number
  maxDBR: number;
  maxFinancialAmount: number;
  monthlyPayment: number;

}
const inputClass =
  "w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5b2d8b]";

// export default function Eligibility() {

//     const router = useRouter();
//       const [data, setData] = useState<CheckEligibileData | null>(null);
//        const [form, setForm] = useState<FormState>({ NetIncome: 0 });
//        const [results, setResults] = useState<Record<string, EligibilityResult>>(
//     {}
//   );
    
//       useEffect(() => {
//         const stored = localStorage.getItem("eligibilityData");
//         if (!stored) {
//           router.push("/");
//           return;
//         }
//         setData(JSON.parse(stored));
//       }, [router]);
    
//       if (!data) return null;
    
//       const { housingform, result, annualRate } = data;
 
  

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setForm({ ...form, [e.target.name]: Number(e.target.value) });
//   };

//   useEffect(() => {
//     if (form.NetIncome <= 0) {
//       setResults({});
//       return;
//     }

// const calcFinancialAmount = (plan: string): number => {
//   if (plan === "UMI"){
//     let DBR = result.totalStartingRent
//     return DBR
//   } 
// //   if (plan === "SMI"){ return netIncome * 2.5;}
// //   if (plan === "EMI") {return netIncome * 2;}
//   return 0;
// };

// const calcEligibility = (netIncome: number): Record<string, EligibilityResult> => {
//   return {
//     UMI: {
//       maxDBR: 50,
//       maxFinancialAmount: calcFinancialAmount("UMI"),
//       monthlyPayment: netIncome * 0.4,
//     },
//     SMI: {
//       maxDBR: 45,
//       maxFinancialAmount: calcFinancialAmount("SMI"),
//       monthlyPayment: netIncome * 0.35,
//     },
//     EMI: {
//       maxDBR: 40,
//       maxFinancialAmount: calcFinancialAmount("EMI"),
//       monthlyPayment: netIncome * 0.3,
//     },
//   };
// };

//     setResults(calcEligibility(form.NetIncome));
//   }, [form.NetIncome]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#1b0f2e] to-[#2d1457] flex flex-col items-center justify-center p-6">
//       <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-8">
//         <h1 className="text-3xl font-bold text-center mb-6 text-[#2d1457]">
//           Eligibility Criteria
//         </h1>

//         {/* Net Income Input */}
//         <div className="mb-8">
//           <label className="block text-gray-700 mb-2">Net Income</label>
//           <input
//             type="number"
//             name="NetIncome"
//             placeholder="Enter Net Income"
//             className={inputClass}
//             value={form.NetIncome}
//             onChange={handleChange}
//           />
//         </div>

//         {/* Eligibility Results */}
//         {Object.keys(results).length > 0 && (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             {Object.entries(results).map(([plan, data]) => (
//               <div
//                 key={plan}
//                 className="bg-[#f7f5fb] rounded-2xl p-6 shadow-md flex flex-col gap-2"
//               >
//                 <h2 className="text-xl font-bold text-[#2d1457] mb-4">{plan}</h2>
//                 <div className="flex justify-between">
//                   <span>Max DBR:</span>
//                   <span>{data.maxDBR}%</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>Max Financial Amount:</span>
//                   <span>Rs. {Math.round(data.maxFinancialAmount).toLocaleString()}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>Monthly Payment:</span>
//                   <span>Rs. {Math.round(data.monthlyPayment).toLocaleString()}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

export default function Eligibility() {
    
  const router = useRouter();

  const [data, setData] = useState<CheckEligibileData | null>(null);
  //const [Form, setForm] = useState<FormState>({ NetIncome: 0 });
    const [Form, setForm] = useState<FormState>({ NetIncome: "" });
  const [results, setResults] = useState<Record<string, EligibilityResult>>({});
  const [checked, setChecked] = useState(false);
  const [showResults, setShowResults] = useState(false);
  

useEffect(() => {
  const stored = localStorage.getItem("eligibilityData");
  if (!stored) {
    
    window.open("/","_blank")
    return;
  }

  const parsed = JSON.parse(stored);
  console.log("ELIGIBILITY DATA FROM STORAGE:", parsed);

  setData(parsed);
}, [router]);
useEffect(() => {
  const handlePopState = () => {
    setShowResults(false);
    setChecked(false);
  };

  window.addEventListener("popstate", handlePopState);
  return () => window.removeEventListener("popstate", handlePopState);
}, []);


 
  useEffect(() => {
     if (!data || Form.NetIncome === "" || Form.NetIncome <= 0 || !checked) {
      setResults({});
      return;
    }

   const showTranches =
  data.form.housingScheme === "Builder (Construction)" ||
  data.form.housingScheme === "Builder (Land Purchase & Construction)" ||
  data.form.housingScheme === "Renovation" ||
  data.form.housingScheme === "Replacement";
  const netIncome = Form.NetIncome;
  const financingAmount = Number(data.form.financingAmount);

  const takafulRate = 0.00298;
  let takafulContribution = financingAmount * (takafulRate / 12);
  let StartingmonthlyPayment = 0;
  //let 

 const calcDBR = (plan: string, income: number): number => {
  if (!income || income <= 0) return 0;

  let financing = Number(data.form.financingAmount);
  const units = data.result.units;
  const takafulContribution = financing * (takafulRate / 12);
  const rent = (financing * data.annualRate) / 12;

  let monthlyPay = 0;

  // ================= UMI =================
  if (plan === "UMI") {
    let umiUnits = (Number(data.form.tenure)*12);
    if (data.form.paymentPlan === "UMI") {

         if(data.form.category==="Buyer"){
      monthlyPay = (financing / umiUnits) + (takafulContribution + rent)
         }
      
      
      else if(data.form.category!="Buyer"){
            if(Number(data.form.tranches) === 1){
            umiUnits-=12
        }
        else if(Number(data.form.tranches) === 2){
            umiUnits-=15
        }
        else if(Number(data.form.tranches) === 3){
            umiUnits-=18
        }
        else if(Number(data.form.tranches) === 4){
            umiUnits-=21
            // console.log("tenure",umiUnits)
        }
        monthlyPay = (financing / umiUnits) + (takafulContribution + rent)
      }

      

      
    } else if (data.form.paymentPlan === "SMI") {
        financing = Number(data.form.financingAmount);
      let smiUnits = (Number(data.form.tenure)*12);
      if(data.form.category!="Buyer"){
            if(Number(data.form.tranches)=== 1){
            smiUnits-=12
        }
        else if(Number(data.form.tranches) === 2){
            smiUnits-=15
        }
        else if(Number(data.form.tranches) === 3){
            smiUnits-=18
        }
        else if(Number(data.form.tranches) === 4){
            smiUnits-=21
            console.log("tenure",smiUnits)
        }
      }
      monthlyPay = (financing / smiUnits) + (takafulContribution + rent);
    }
    else if(data.form.paymentPlan === "EMI"){
        let umiUnits = (Number(data.form.tenure)*12);
        monthlyPay = (financing / umiUnits) + (takafulContribution + rent);
    }
  }

  // ================= SMI =================
  else if (plan === "SMI") {
    if (data.form.paymentPlan === "SMI") {
        if(data.form.category ==="Buyer")
            monthlyPay = data.result.startingMonthPayment + takafulContribution;
        else{
            financing = Number(data.form.financingAmount);
      let umiUnits = (Number(data.form.tenure)*12*1.5);
      if(data.form.category!="Buyer"){
            if(Number(data.form.tranches)=== 1){
            umiUnits-=12
        }
        else if(Number(data.form.tranches) === 2){
            umiUnits-=15
        }
        else if(Number(data.form.tranches) === 3){
            umiUnits-=18
        }
        else if(Number(data.form.tranches) === 4){
            umiUnits-=21
        }
      }
      monthlyPay = (financing / umiUnits) + (takafulContribution + rent);
        }
    } 
    else if (data.form.paymentPlan === "UMI") {
      financing = Number(data.form.financingAmount);
      let umiUnits = (Number(data.form.tenure)*12);
        // if(data.form.category!="Buyer") //New
         umiUnits = (Number(data.form.tenure)*12*1.5);
      if(data.form.category!="Buyer"){
            if(Number(data.form.tranches)=== 1){
            umiUnits-=12
        }
        else if(Number(data.form.tranches) === 2){
            umiUnits-=15
        }
        else if(Number(data.form.tranches) === 3){
            umiUnits-=18
        }
        else if(Number(data.form.tranches) === 4){
            umiUnits-=21
        }
      }
      monthlyPay = (financing / umiUnits) + (takafulContribution + rent);
    }
    else if (data.form.paymentPlan === "EMI"){
        financing = Number(data.form.financingAmount);
      let umiUnits = (Number(data.form.tenure)*12*1.5);
      if(data.form.category!="Buyer"){
            if(Number(data.form.tranches)=== 1){
            umiUnits-=12
        }
        else if(Number(data.form.tranches) === 2){
            umiUnits-=15
        }
        else if(Number(data.form.tranches) === 3){
            umiUnits-=18
        }
        else if(Number(data.form.tranches) === 4){
            umiUnits-=21
        }
      }
      monthlyPay = (financing / umiUnits) + (takafulContribution + rent);
    }
  }

  // ================= EMI =================
  else if (plan === "EMI") {

    console.log("I have entered")
    if(data.form.paymentPlan === "EMI"){
        monthlyPay = (Math.round(financing*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))))+takafulContribution;
    }
    else if (data.form.paymentPlan === "UMI") {
      monthlyPay = (Math.round(financing*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))))+takafulContribution
    } else if (data.form.paymentPlan === "SMI") {
      //const smiUnits = units / 1.5;
      //monthlyPay = (financing / smiUnits) + (takafulContribution + rent);
      monthlyPay = (Math.round(financing*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))))+takafulContribution
    }
   
  }

  // ✅ ALWAYS return a number
  return Number((monthlyPay / income).toFixed(2));
};

  
  let finance =  Number(data.form.financingAmount);
        let financing = 0;
        let monthlyPay = 0;
        let units = data.result.units;

  const calcFinancialAmount = (plan: string, income: number, maxMonthlyCap:number,monthing:number) => {
   finance =  Number(data.form.financingAmount);
     units = data.result.units 
    if (plan === "UMI"){
        if(data.form.paymentPlan === "SMI"){
            units = (Number(data.form.tenure)*12);
        }
                     units = (Number(data.form.tenure)*12);
                    

         if (data.form.category === "Builder (Construction)") {
                // units = (Number(data.form.tenure)*12);
                if (Number(data.form.tranches) === 1) units -= 12;
                if (Number(data.form.tranches) === 2) units -= 15;
                if (Number(data.form.tranches) === 3) units -= 18;
                if (Number(data.form.tranches) === 4) units -= 21;
            }

  // Builder (Land Purchase & Construction)
            if (data.form.category === "Builder (Land Purchase & Construction)") {
                
                if (data.form.tranches === 2) units -= 15;
                if (data.form.tranches === 3) units -= 18;
                if (data.form.tranches === 4) units -= 21;
            }

  // Renovation
            if (data.form.category === "Renovation") {
                if (data.form.tranches === 1) units -= 12;
                if (data.form.tranches === 2) units -= 15;
            }
            if(data.form.paymentPlan!= "SMI" && data.form.category === "Replacement" && data.form.ReplacementFor === "Conventional"){
                if(data.form.tranches ===1) units -= 12;
            }
         
        console.log("hghgj")
        console.log(finance);
        console.log(units)
        console.log(monthing)
        if(monthing<maxMonthlyCap){
            // if(data.form.category!="Buyer"){
            //     units = data.result.units
            // }
             while(monthing<maxMonthlyCap){

            
          
            financing =finance
            StartingmonthlyPayment = (financing*data.annualRate)/12;
            takafulContribution = financing * (takafulRate / 12);

            monthing = (financing/units)+takafulContribution+StartingmonthlyPayment
            //console.log(monthlyPay)
            finance+=100
            }
        }
        else if (monthing>maxMonthlyCap){
              finance =  Number(data.form.financingAmount);
                if(data.form.category!="Buyer"){
                units = Number(data.form.tenure)*12
            }
            console.log("units = ",units)
            // console.log(units);
            console.log("Enteringggggggggggggggg")
       
            while(monthing>maxMonthlyCap){

                
            
                financing =finance
                StartingmonthlyPayment = (financing*data.annualRate)/12;
                takafulContribution = financing * (takafulRate / 12);

                monthing = (financing/units)+takafulContribution+StartingmonthlyPayment
                //console.log(monthlyPay)
                finance-=100
            }
        }
        return financing

    

    }
    else if (plan === "SMI") {
        

        finance =  Number(data.form.financingAmount);
        financing = 0;
        monthlyPay = 0;
        units = data.result.units;
        if(data.form.paymentPlan === "UMI" || data.form.paymentPlan === "EMI"){

            units = (Number(data.form.tenure)*12*1.5);
            if (data.form.category === "Builder (Construction)") {
                if (Number(data.form.tranches) === 1) units -= 12;
                if (Number(data.form.tranches) === 2) units -= 15;
                if (Number(data.form.tranches) === 3) units -= 18;
                if (Number(data.form.tranches) === 4) units -= 21;
            }

  // Builder (Land Purchase & Construction)
            if (data.form.category === "Builder (Land Purchase & Construction)") {
                
                if (Number(data.form.tranches) === 2) units -= 15;
                if (Number(data.form.tranches) === 3) units -= 18;
                if (Number(data.form.tranches) === 4) units -= 21;
            }

  // Renovation
            if (data.form.category === "Renovation") {
                if (Number(data.form.tranches) === 1) units -= 12;
                if (Number(data.form.tranches) === 2) units -= 15;
            }
            if(data.form.category === "Replacement"){
                if(Number(data.form.tranches)===1) units -= 12;
            }
            console.log("uuuu",units)





            console.log("Monthly Cap:",maxMonthlyCap)
          finance =  Number(data.form.financingAmount);

            
         monthlyPay = (Math.round(finance*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))))+takafulContribution
         console.log("Month",monthlyPay)


            if(monthing<maxMonthlyCap){
                console.log("hellofhjfjgfjfdjhfjh")
                  finance =  Number(data.form.financingAmount);
                do{

            financing =finance;
            StartingmonthlyPayment = (financing*data.annualRate)/12;
                takafulContribution = financing * (takafulRate / 12);
                monthing = (financing/units)+takafulContribution+StartingmonthlyPayment
            // console.log(monthlyPay);
            finance+=100;
                } while (monthing<maxMonthlyCap)
            } 
            else{
                finance =  Number(data.form.financingAmount);
                while(monthing>maxMonthlyCap){

            financing =finance
                StartingmonthlyPayment = (financing*data.annualRate)/12;
                takafulContribution = financing * (takafulRate / 12);
                monthing = (financing/units)+takafulContribution+StartingmonthlyPayment
                // console.log(monthlyPay)
                finance-=1000
                }
            }
        }
        else{
         units = (Number(data.form.tenure)*12*1.5);
         if (data.form.category === "Builder (Construction)") {
                if (Number(data.form.tranches) === 1) units -= 12;
                if (Number(data.form.tranches) === 2) units -= 15;
                if (Number(data.form.tranches) === 3) units -= 18;
                if (Number(data.form.tranches) === 4) units -= 21;
            }

  // Builder (Land Purchase & Construction)
            if (data.form.category === "Builder (Land Purchase & Construction)") {
                
                if (Number(data.form.tranches) === 2) units -= 15;
                if (Number(data.form.tranches) === 3) units -= 18;
                if (Number(data.form.tranches) === 4) units -= 21;
            }

  // Renovation
            if (data.form.category === "Renovation") {
                if (Number(data.form.tranches) === 1) units -= 12;
                if (Number(data.form.tranches) === 2) units -= 15;
            }
            if(data.form.paymentPlan!= "SMI" && data.form.category === "Replacement"){
                if(Number(data.form.tranches)===1) units -= 12;
            }
            console.log("uuuu",units)

        if(monthing>maxMonthlyCap){
            while(monthing>maxMonthlyCap){
            financing =finance
            StartingmonthlyPayment = (financing*data.annualRate)/12;
            takafulContribution = financing * (takafulRate / 12);
            monthing = (financing/units)+takafulContribution+StartingmonthlyPayment
            // console.log(monthlyPay)
            finance-=100
            }
        }
         else if(monthing<maxMonthlyCap){
            console.log("hellowing")
            while(monthing<maxMonthlyCap){
            financing =finance
            StartingmonthlyPayment = (financing*data.annualRate)/12;
            takafulContribution = financing * (takafulRate / 12);
            monthing = (financing/units)+takafulContribution+StartingmonthlyPayment
            console.log(monthing)
            finance+=100
            }
        }    
        
       
        
    }
     
        return financing
}
    else if(plan === "EMI"){
        console.log("Monthly Cap:",maxMonthlyCap)
          finance =  Number(data.form.financingAmount);

         monthing = (Math.round(finance*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))))+takafulContribution
         console.log("Month",monthlyPay)
        if(monthing<maxMonthlyCap){
             while(monthing<maxMonthlyCap){

        financing =finance;
         monthing = (Math.round(financing*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))))+takafulContribution
        //  console.log(financing);
         finance+=100;
            }
        } 
        else{
            while(monthing>maxMonthlyCap){

        financing =finance;
         monthing = (Math.round(financing*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))))+takafulContribution
        //  console.log(financing);
         finance-=100;
            }
        }
    } 
        
    return financing


    
    // if (plan === "EMI") return income * 40;
    return 0;
  };

  let months = 0;
//   const calcMonthlyPayment =(plan :string) =>{

//     if(plan === "UMI"){
//         if(data.form.paymentPlan==="UMI"){
//             return data.result.startingMonthPayment + takafulContribution
//         }
//         else if (data.form.paymentPlan === "SMI"){
//             let SMI_unit = units/1.5;
//             financing =Number(data.form.paymentPlan);
//             StartingmonthlyPayment = (financing*data.annualRate)/12;
//             takafulContribution = financing * (takafulRate / 12);
//             monthlyPay = (financing/SMI_unit)+takafulContribution+StartingmonthlyPayment
//             return monthlyPay

//         }  
//     }
//     else if(plan === "SMI"){
//         if(data.form.paymentPlan === "SMI"){
//             return data.result.startingMonthPayment + takafulContribution
//         }
//           else if (data.form.paymentPlan === "UMI"){
//             let UMI_unit = units*1.5;
//             financing =Number(data.form.paymentPlan);
//             StartingmonthlyPayment = (financing*data.annualRate)/12;
//             takafulContribution = financing * (takafulRate / 12);
//             monthlyPay = Number((financing/UMI_unit)+takafulContribution+StartingmonthlyPayment)
//             return monthlyPay

//         } 

//     }
//   } 
const calcMonthlyPayment = (plan: string) => {
  let financing = Number(data.form.financingAmount);
  const units = data.result.units;
  let takafulContribution = financing * (takafulRate / 12);
  const rent = (financing * data.annualRate) / 12;

  if (plan === "UMI") {
    if (data.form.paymentPlan === "UMI") {
        
        if(data.form.category==="Buyer"){
            months = data.result.startingMonthPayment + takafulContribution;
            return data.result.startingMonthPayment + takafulContribution;}
        else{

            let SMI_units = (Number(data.form.tenure)*12);
        if (data.form.category === "Builder (Construction)") {
            //console.log("hhhhhhhh")
                 if (Number(data.form.tranches) === 1) SMI_units -= 12;
                if (Number(data.form.tranches) === 2) SMI_units -= 15;
                if (Number(data.form.tranches) === 3) SMI_units-= 18;
                if (Number(data.form.tranches) === 4) {
                     //console.log("hhhh")
                    SMI_units -= 21;}
            }
         if (data.form.category === "Builder (Land Purchase & Construction)") {
                
                if (Number(data.form.tranches) === 2) SMI_units -= 15;
                if (Number(data.form.tranches) === 3) SMI_units-= 18;
                if (Number(data.form.tranches) === 4) SMI_units -= 21;
            }

  // Renovation
            if (data.form.category === "Renovation") {
                if (Number(data.form.tranches) === 1) SMI_units -= 12;
                if (Number(data.form.tranches) === 2)SMI_units -= 15;
            }
            // if(data.form.paymentPlan!= "SMI" && data.form.category === "Replacement"){
            //     if(data.form.tranches ===1) SMI_units -= 12;
            // }
            
            
            StartingmonthlyPayment = (financing*data.annualRate)/12;
            takafulContribution = financing * (takafulRate / 12);
            monthlyPay = (financing/SMI_units)+takafulContribution+StartingmonthlyPayment
            months = monthlyPay
            return monthlyPay
        }
            //financing =finance
            


    }

    else if (data.form.paymentPlan === "SMI") {
        let SMI_units = (Number(data.form.tenure)*12);
        
        
        if (data.form.category === "Builder (Construction)") {
            //console.log("hhhhhhhh")
                 if (Number(data.form.tranches) === 1) SMI_units -= 12;
                if (Number(data.form.tranches) === 2) SMI_units -= 15;
                if (Number(data.form.tranches) === 3) SMI_units-= 18;
                if (Number(data.form.tranches) === 4) {
                     //console.log("hhhh")
                    SMI_units -= 21;}
            }
         if (data.form.category === "Builder (Land Purchase & Construction)") {
                
                if (Number(data.form.tranches) === 2) SMI_units -= 15;
                if (Number(data.form.tranches) === 3) SMI_units-= 18;
                if (Number(data.form.tranches) === 4) SMI_units -= 21;
            }

  // Renovation
            if (data.form.category === "Renovation") {
                if (Number(data.form.tranches) === 1) SMI_units -= 12;
                if (Number(data.form.tranches) === 2)SMI_units -= 15;
            }
            if(data.form.paymentPlan!= "SMI" && data.form.category === "Replacement"){
                if(data.form.tranches ===1) SMI_units -= 12;
            }
    //    console.log("hghgj")
    //     console.log(finance);
    //         console.log(SMI_units);
    months = (financing / SMI_units) + takafulContribution + rent;
      return (financing / SMI_units) + takafulContribution + rent;

    }
    else if (data.form.paymentPlan === "EMI"){
         if(data.form.category==="Buyer"){
            months = data.result.startingMonthPayment + takafulContribution;
            return data.result.startingMonthPayment + takafulContribution;}
        else{

            let SMI_units = (Number(data.form.tenure)*12);
        if (data.form.category === "Builder (Construction)") {
            //console.log("hhhhhhhh")
                 if (Number(data.form.tranches) === 1) SMI_units -= 12;
                if (Number(data.form.tranches) === 2) SMI_units -= 15;
                if (Number(data.form.tranches) === 3) SMI_units-= 18;
                if (Number(data.form.tranches) === 4) {
                     //console.log("hhhh")
                    SMI_units -= 21;}
            }
         if (data.form.category === "Builder (Land Purchase & Construction)") {
                
                if (Number(data.form.tranches) === 2) SMI_units -= 15;
                if (Number(data.form.tranches) === 3) SMI_units-= 18;
                if (Number(data.form.tranches) === 4) SMI_units -= 21;
            }

  // Renovation
            if (data.form.category === "Renovation") {
                if (Number(data.form.tranches) === 1) SMI_units -= 12;
                if (Number(data.form.tranches) === 2)SMI_units -= 15;
            }
            // if(data.form.paymentPlan!= "SMI" && data.form.category === "Replacement"){
            //     if(data.form.tranches ===1) SMI_units -= 12;
            // }
            
            
            StartingmonthlyPayment = (financing*data.annualRate)/12;
            takafulContribution = financing * (takafulRate / 12);
            monthlyPay = (financing/SMI_units)+takafulContribution+StartingmonthlyPayment
            months = monthlyPay
            return monthlyPay
    }
}

  }

  else if (plan === "SMI") {
   if (data.form.paymentPlan === "SMI") {
        let SMI_units = (Number(data.form.tenure)*12*1.5);
        if(data.form.category === "Buyer"){
            SMI_units = (Number(data.form.tenure)*12*1.5);
        }
            
         if (data.form.category === "Builder (Construction)") {
            //console.log("hhhhhhhh")
                 if (Number(data.form.tranches) === 1) SMI_units -= 12;
                if (Number(data.form.tranches) === 2) SMI_units -= 15;
                if (Number(data.form.tranches) === 3) SMI_units-= 18;
                if (Number(data.form.tranches) === 4) {
                     //console.log("hhhh")
                    SMI_units -= 21;}
            }
         if (data.form.category === "Builder (Land Purchase & Construction)") {
                
                if (Number(data.form.tranches) === 2) SMI_units -= 15;
                if (Number(data.form.tranches) === 3) SMI_units-= 18;
                if (Number(data.form.tranches) === 4) SMI_units -= 21;
            }

  // Renovation
            if (data.form.category === "Renovation") {
                if (Number(data.form.tranches)=== 1) SMI_units -= 12;
                if (Number(data.form.tranches) === 2)SMI_units -= 15;
            }
            if(data.form.paymentPlan!= "SMI" && data.form.category === "Replacement"){
                if(Number(data.form.tranches)===1) SMI_units -= 12;
            }
      console.log("hghhhhhh")
      console.log(SMI_units);
      months = (financing / SMI_units) + takafulContribution + rent;
      return (financing / SMI_units) + takafulContribution + rent;
    }

    else if (data.form.paymentPlan === "UMI") {
    //   let SMI_units =  (Number(data.form.tenure)*12);
    let SMI_units =  (Number(data.form.tenure)*12*1.5);//New
      if(data.form.category != "Buyer"){
        SMI_units =  (Number(data.form.tenure)*12*1.5);
      }
      if (data.form.category === "Builder (Construction)") {
            //console.log("hhhhhhhh")
                 if (Number(data.form.tranches) === 1) SMI_units -= 12;
                if (Number(data.form.tranches) === 2) SMI_units -= 15;
                if (Number(data.form.tranches) === 3) SMI_units-= 18;
                if (Number(data.form.tranches) === 4) {
                     //console.log("hhhh")
                    SMI_units -= 21;}
            }
         if (data.form.category === "Builder (Land Purchase & Construction)") {
                
                if (Number(data.form.tranches) === 2) SMI_units -= 15;
                if (Number(data.form.tranches) === 3) SMI_units-= 18;
                if (Number(data.form.tranches) === 4) SMI_units -= 21;
            }

  // Renovation
            if (data.form.category === "Renovation") {
                if (Number(data.form.tranches)=== 1) SMI_units -= 12;
                if (Number(data.form.tranches) === 2)SMI_units -= 15;
            }
            if( data.form.category === "Replacement"){
                if(Number(data.form.tranches)===1) SMI_units -= 12;
            }
            months = financing / SMI_units + takafulContribution + rent;
      return financing / SMI_units + takafulContribution + rent;
    }
    else if(data.form.paymentPlan === "EMI"){
        let SMI_units = (Number(data.form.tenure)*12*1.5);
         if (data.form.category === "Builder (Construction)") {
            //console.log("hhhhhhhh")
                 if (Number(data.form.tranches) === 1) SMI_units -= 12;
                if (Number(data.form.tranches) === 2) SMI_units -= 15;
                if (Number(data.form.tranches) === 3) SMI_units-= 18;
                if (Number(data.form.tranches) === 4) {
                     //console.log("hhhh")
                    SMI_units -= 21;}
            }
         if (data.form.category === "Builder (Land Purchase & Construction)") {
                
                if (Number(data.form.tranches) === 2) SMI_units -= 15;
                if (Number(data.form.tranches) === 3) SMI_units-= 18;
                if (Number(data.form.tranches) === 4) SMI_units -= 21;
            }

  // Renovation
            if (data.form.category === "Renovation") {
                if (Number(data.form.tranches)=== 1) SMI_units -= 12;
                if (Number(data.form.tranches) === 2)SMI_units -= 15;
            }
            if( data.form.category === "Replacement"){
                if(Number(data.form.tranches)===1) SMI_units -= 12;
            }
      console.log("hghhhhhh")
      console.log(SMI_units);
      months = (financing / SMI_units) + takafulContribution + rent;
      return (financing / SMI_units) + takafulContribution + rent;
    }
  }
  else if (plan === "EMI") {
   
      monthlyPay = (Math.round(financing*((data.annualRate/12)/(1-(1+(data.annualRate/12))**(-data.form.tenure*12)))))+takafulContribution
      months = monthlyPay
      return monthlyPay
    

    
  }

  return 0;
};

const maxMonthlyCap = netIncome * 0.45;


  setResults({
    UMI: {
      DBR: (Number(calcDBR("UMI",netIncome)))*100,
      RequestedFinancing: financingAmount,
      MonthlyPayment: Number(calcMonthlyPayment("UMI")),
      maxDBR: 45,
      maxFinancialAmount: calcFinancialAmount("UMI", netIncome,maxMonthlyCap,months),
      monthlyPayment: maxMonthlyCap,
    },
    SMI: {
       DBR: (Number(calcDBR("SMI",netIncome)))*100,
      RequestedFinancing: financingAmount,
      MonthlyPayment: Number(calcMonthlyPayment("SMI")),
      maxDBR: 45,
      
      monthlyPayment:maxMonthlyCap,
      maxFinancialAmount: calcFinancialAmount("SMI", netIncome,maxMonthlyCap,months),
    },
    EMI: {
       DBR: (Number(calcDBR("EMI",netIncome)))*100,
      RequestedFinancing: financingAmount,
      MonthlyPayment: Number(calcMonthlyPayment("EMI")),
      maxDBR: 45,
      maxFinancialAmount: calcFinancialAmount("EMI", netIncome,maxMonthlyCap,months),
      monthlyPayment: maxMonthlyCap
    },
  });
}, [checked, data]);

  // ✅ Safe to return AFTER hooks
  if (!data) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...Form, [e.target.name]: Number(e.target.value) });
  };
   const showTranches =
  data.form.category === "Builder (Construction)" ||
  data.form.category === "Builder (Land Purchase & Construction)" ||
  data.form.category === "Renovation" ||
  data.form.category === "Replacement";

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#1b0f2e] to-[#2d1457] flex flex-col items-center justify-center p-6">
//       <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-8">
//         <h1 className="text-3xl font-bold text-center mb-6 text-[#2d1457]">
//           Eligibility Criteria
//         </h1>

//         {/* Net Income Input */}
//         <div className="mb-8">
//           <label className="block text-gray-700 mb-2">Net Income</label>
//           <input
//             type="number"
//             name="NetIncome"
//             placeholder="Enter Net Income"
//             className={inputClass}
//             value={Form.NetIncome}
//             onChange={handleChange}
//           />
//           <button
//   onClick={() => {
//     if (Form.NetIncome > 0) {
//       setChecked(true);
//     }
//   }}
//   className="w-full bg-[#5b2d8b] text-white py-3 rounded-xl font-semibold hover:bg-[#4a2374] transition"
// >
//   Check Eligibility
// </button>

//         </div>

//         {/* Eligibility Results */}
//         {checked && Object.keys(results).length > 0 && (
//   <div className="overflow-x-auto mt-6">
//     <table className="w-full border border-gray-300 rounded-xl overflow-hidden">
//       <thead className="bg-[#5b2d8b] text-white">
//         <tr>
//           <th className="p-3 text-left">Plan</th>
//                 {showTranches && (
//             <th className="p-3">Tranches</th>
//             )}
//           <th className="p-3">Current DBR</th>
//           <th className="p-3">Monthly Payment</th>
//           <th className="p-3">Requested Financing</th>
//           <th className="p-3">Max DBR</th>
//             <th className="p-3">Max MonthlyPayment</th>
//           <th className="p-3">Max Financing</th>
//         </tr>
//       </thead>
//      <tbody>
//   {Object.entries(results).map(([plan, r]) => (
//     <tr key={plan} className="border-t text-center">
//       {/* Plan */}
//       <td className="p-3 font-semibold">{plan}</td>

//       {/* Tranches (conditional) */}
//       {showTranches && (
//         <td className="p-3">
//           {data.form.tranches} Tranche
//           {data.form.tranches > 1 ? "s" : ""}
//         </td>
//       )}

//       {/* Current DBR */}
//       <td className="p-3">{r.DBR}</td>

//       {/* Monthly Payment */}
//       <td className="p-3">
//         Rs. {Math.round(r.MonthlyPayment).toLocaleString()}
//       </td>

//       {/* Requested Financing */}
//       <td className="p-3">
//         Rs. {Math.round(r.RequestedFinancing).toLocaleString()}
//       </td>

//       {/* Max DBR */}
//       <td className="p-3">{r.maxDBR}</td>

//        <td className="p-3">
//         Rs. {Math.round(r.monthlyPayment).toLocaleString()}
//       </td>

//       {/* Max Financing */}
//       <td className="p-3">
//         Rs. {Math.round(r.maxFinancialAmount).toLocaleString()}
//       </td>
//     </tr>
//   ))}
// </tbody>

//     </table>
//   </div>
// )}

//       </div>
//     </div>
//   );
// }






// return (
//   <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">

//     {/* Image above card */}
//     <img
//       src="/meezan-bank-logo.png"
//       alt="Header"
//       className="mb-6 w-48 object-contain"
//     />

//     {/* Card */}
//     <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl p-8 border">

//       <h1 className="text-3xl font-bold text-center mb-6 text-[rgb(112,30,125)]">
//         Eligibility Criteria
//       </h1>

//       {/* Net Income Input */}
//       <div className="mb-8">
//         <label className="block text-gray-700 mb-2">Net Income</label>

//         <input
//           type="number"
//           name="NetIncome"
//           placeholder="Enter Net Income"
//           className={inputClass}
//           value={Form.NetIncome}
//           onChange={(e) =>
//           setForm({
//             ...Form,
//             NetIncome: Number(e.target.value), // ✅ FIX
//           })
//         }
//         />

//        {/* <button
//             onClick={() => {
//               if (Form.NetIncome !== "" && Form.NetIncome > 0) {
//                 setChecked(true);
//               }
//             }}
//             className="w-full text-white py-3 rounded-xl font-semibold transition mt-4"
//             style={{ backgroundColor: "rgb(112,30,125)" }}
//           >
//           Check Eligibility
//         </button> */}
//         <button
//   onClick={() => {
//     if (Form.NetIncome !== "" && Form.NetIncome > 0)  {
//       setChecked(true);
//       setShowResults(true);

//       // push browser history
//       window.history.pushState({ page: "results" }, "");
//     }
//   }}
//   className="w-full text-white py-3 rounded-xl font-semibold transition mt-4"
//   style={{ backgroundColor: "rgb(112,30,125)" }}
// >
//   Check Eligibility
// </button>

//       </div>

//       {/* Eligibility Results */}
//       {checked && Object.keys(results).length > 0 && (
//         <div className="overflow-x-auto mt-6">
//           <table className="w-full border border-gray-300 rounded-xl overflow-hidden">

//             <thead style={{ backgroundColor: "rgb(112,30,125)" }} className="text-white">
//               <tr>
//                 <th className="p-3 text-left">Plan</th>

//                 {showTranches && (
//                   <th className="p-3">Tranches</th>
//                 )}

//                 <th className="p-3">Current DBR</th>
//                 <th className="p-3">Monthly Payment</th>
//                 <th className="p-3">Requested Financing</th>
//                 <th className="p-3">Max DBR</th>
//                 <th className="p-3">Max Monthly Payment</th>
//                 <th className="p-3">Max Financing</th>
//               </tr>
//             </thead>

//             <tbody>
//               {Object.entries(results).map(([plan, r]) => (
//                 <tr key={plan} className="border-t text-center">
//                   <td className="p-3 font-semibold">{plan}</td>

//                   {showTranches && (
//                     <td className="p-3">
//                       {data.form.tranches} Tranche
//                       {data.form.tranches > 1 ? "s" : ""}
//                     </td>
//                   )}

//                   <td className="p-3">{Math.round(r.DBR).toLocaleString()}%</td>

//                   <td className="p-3">
//                     Rs. {Math.round(r.MonthlyPayment).toLocaleString()}
//                   </td>

//                   <td className="p-3">
//                     Rs. {Math.round(r.RequestedFinancing).toLocaleString()}
//                   </td>

//                   <td className="p-3">{r.maxDBR}%</td>

//                   <td className="p-3">
//                     Rs. {Math.round(r.monthlyPayment).toLocaleString()}
//                   </td>

//                   <td className="p-3">
//                     Rs. {Math.round(r.maxFinancialAmount).toLocaleString()}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>

//           </table>
//         </div>
//       )}

//     </div>
//   </div>
// );
// }


return (
  <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">

    {/* Image */}
    <img
      src="/meezan-bank-logo.png"
      alt="Header"
      className="mb-6 w-48 object-contain"
    />

    <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl p-8 border">

      {/* Heading always visible */}
      <h1 className="text-3xl font-bold text-center mb-6 text-[rgb(112,30,125)]">
        Eligibility Criteria
      </h1>

      {/* FORM */}
      {!showResults && (
        <div className="mb-8">
          <label className="block text-gray-700 mb-2">
            Net Income
          </label>

          <input
            type="number"
            name="NetIncome"
            placeholder="Enter Net Income"
            className={inputClass}
            value={Form.NetIncome}
            onChange={(e) =>
              setForm({
                ...Form,
                NetIncome: Number(e.target.value),
              })
            }
          />

          <button
            onClick={() => {
              if ((Form.NetIncome !== "" && Form.NetIncome > 0)  ) {
                setChecked(true);
                setShowResults(true);
                window.history.pushState({ page: "results" }, "");
              }
            }}
            className="w-full text-white py-3 rounded-xl font-semibold transition mt-4"
            style={{ backgroundColor: "rgb(112,30,125)" }}
          >
            Check Eligibility
          </button>
        </div>
      )}

      {/* TABLE */}
      {showResults && checked && Object.keys(results).length > 0 && (
        <>
          <div className="overflow-x-auto mt-6">
            <table className="w-full border border-gray-300 rounded-xl overflow-hidden">

              <thead
                style={{ backgroundColor: "rgb(112,30,125)" }}
                className="text-white"
              >
                <tr>
                  <th className="p-3 text-left">Plan</th>
                  {showTranches && <th className="p-3">Tranches</th>}
                  <th className="p-3">Current DBR</th>
                  <th className="p-3">Monthly Payment</th>
                  <th className="p-3">Requested Financing</th>
                  <th className="p-3">Max DBR</th>
                  <th className="p-3">Max Monthly Payment</th>
                  <th className="p-3">Max Financing</th>
                </tr>
              </thead>

              <tbody>
                {Object.entries(results).map(([plan, r]) => (
                  <tr key={plan} className="border-t text-center">
                    <td className="p-3 font-semibold">{plan}</td>

                    {showTranches && (
                      <td className="p-3">
                        {data.form.tranches} Tranche
                        {data.form.tranches > 1 ? "s" : ""}
                      </td>
                    )}

                    <td className="p-3">
                      {Math.round(r.DBR).toLocaleString()}%
                    </td>

                    <td className="p-3">
                      Rs. {Math.round(r.MonthlyPayment).toLocaleString()}
                    </td>

                    <td className="p-3">
                      Rs. {Math.round(r.RequestedFinancing).toLocaleString()}
                    </td>

                    <td className="p-3">{r.maxDBR}%</td>

                    <td className="p-3">
                      Rs. {Math.round(r.monthlyPayment).toLocaleString()}
                    </td>

                    <td className="p-3">
                      Rs. {Math.round(r.maxFinancialAmount).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* DISCLAIMER */}
          <p className="mt-4 text-sm text-red-600 font-semibold text-center text-lg">
            Disclaimer: The above eligibility criteria include null liabilities.
          </p>
        </>
      )}

    </div>
  </div>
);
}