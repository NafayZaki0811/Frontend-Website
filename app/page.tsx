"use client";
import { useEffect, useState } from "react";
import {useRouter} from "next/navigation";
import FINANCIAL_CONFIG from "../src/mainConfig"; 
import { TENURE_RULES, FINANCING_AMOUNT_RULES, SECONDARY_CONFIG } from "../src/secondaryConfig";
/// adjust path if needed
const inputClass =
  "w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5b2d8b] bg-white";

interface FormState {
  housingScheme: string;

  // Easy Home
  segment: string;
  category: string;
  tranches: string;
   ReplacementFor:string

  // Ashiana
  tier: string;
  contribution: string;

  // Roshan
  bankingType: string;
  roshanSegment: string;
  pricingScheme:string;
  repricingFrequency:string;

  // Common
  propertyPrice: string;
  financingAmount: string;
  tenure: number;
  paymentPlan: string;
  rate:string;
}

interface ResultState {
  units: number;
  unitSalePrice: number;
  monthlyRentPerUnit: number;
  totalStartingRent: number;
  startingMonthPayment: number;
}

export default function Home() {
  const { Kibor,PKRV_FIVE_YEARS} = FINANCIAL_CONFIG;
  const{ 
      TAKAFUL_RATE,EASY_HOME_SALARIED_RATE,EASY_HOME_BUSINESS_RATE,
     RAG_NON_LIEN_VARIABLE_RATE,RAG_LIEN_VARIABLE_RATE,
     RAG_NON_LIEN_RE_PRICING_VARIABLE_RATE,RAG_LIEN_RE_PRICING_VARIABLE_RATE ,
     RAG_FIXED_RATE_YEARS,RAG_LIEN_INITIAL_FIXED_RATE, RAG_NON_LIEN_INITIAL_FIXED_RATE,RAG_NON_LIEN_RE_PRICING_FIXED_RATE_PKRV,
     RAG_NON_LIEN_RE_PRICING_FIXED_RATE_KIBOR,RAG_LIEN_RE_PRICING_FIXED_RATE_PKRV,RAG_LIEN_RE_PRICING_FIXED_RATE_KIBOR,
     MGMA_FIXED_RATE_YEARS,
     MGMA_TIER_1_RATE_INITIAL, MGMA_TIER_1_RATE_VARIABLE,MGMA_TIER_2_RATE_INITIAL,
     MGMA_TIER_2_RATE_VARIABLE
   } = SECONDARY_CONFIG;
  const [form, setForm] = useState<FormState>({
    housingScheme: "",
    segment: "",
    category: "",
    tranches: "1",
    tier: "",
    contribution: "",
    bankingType: "",
    roshanSegment: "",
    propertyPrice: "",
    financingAmount: "",
    tenure:1,
    paymentPlan: "",
    rate:"",
    pricingScheme:"",
    ReplacementFor:"",
    repricingFrequency:""
  });

  const [annualRate,setAnnualRate] = useState<number>(0);
  const [result, setResult] = useState<ResultState | null>(null);
  const router = useRouter();
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});


  const isEasyHome = form.housingScheme === "Meezan Easy Home Plan";
  const isAshiana = form.housingScheme === "Mera Ghar Mera Ashiana";
  const isRoshan = form.housingScheme === "Meezan Roshan Apna Ghar";

  /* ---------- Ashiana Contribution (10%) ---------- */
  useEffect(() => {
    if (isAshiana && form.propertyPrice) {
      const contribution = (Number(form.propertyPrice) * 0.1).toFixed(0);
      setForm((p) => ({ ...p, contribution }));
    }
    // if(isAshiana && form.tier === "Tier 1"){
    //   let range = 2000000
    //   if(Number(form.financingAmount)>range){
    //     alert("Financing Amount should be less than or equal to 2000000")
    //   }
    // }
    // else if(isAshiana && form.tier === "Tier 2"){
    //   let range = 2000000
    //   if(Number(form.financingAmount)<=range){
    //     alert("Financing Amount should be greater than 2000000")
    //   }
    // }


  }, [form.propertyPrice, isAshiana]);


//write in config
//   const TENURE_RULES: Record<string, { min: number; max: number }> = {
//   Buyer: { min: 3, max: 25 },
//   "Builder (Construction)": { min: 4, max: 25 },
//   "Builder (Land Purchase & Construction)": { min: 4, max: 25 },
//   Renovation: { min: 2, max: 15 },
//   Replacement: { min: 3, max: 25 },
// };

// const getTenureOptions = () => {
//   if (!form.category) return [];

//   const rule = TENURE_RULES[form.category];
//   if(form.housingScheme === "Mera Ghar Mera Ashiana"){
//     rule.min = 1;
//     rule.max = 20
//   }

//   if (!rule) return [];

//   const options = [];
//   for (let i = rule.min; i <= rule.max; i++) {
//     options.push(i);
//   }
//   return options;
// };

const getTenureOptions = () => {
  if (!form.category) return [];

  const baseRule = TENURE_RULES[form.category];
  if (!baseRule) return [];

  let min = baseRule.min;
  let max = baseRule.max;

  if (form.housingScheme === "Mera Ghar Mera Ashiana") {
    min = 1;
    max = 20;
  }

  const options = [];
  for (let i = min; i <= max; i++) {
    options.push(i);
  }

  return options;
};


//write in config
const FinancingAmount_RULES: Record<string, { min: number; max: number }> = {
  Buyer: { min: 1000000, max: 100000000 },
  "Builder (Construction)": { min: 1000000, max: 100000000 },
  "Builder (Land Purchase & Construction)": { min: 1000000, max: 100000000 },
  Renovation: { min: 300000, max: 20000000 },
  Replacement: { min: 500000, max: 100000000 },
};


const formatAmount = (value: number) => {
  if (value >= 1_000_00) {
    return `${value / 1_000_000} million`;
  }
  return value.toLocaleString();
};







  

  /* ---------- Tranches Options for Easy Home ---------- */
  const getTrancheOptions = () => {
    switch (form.category) {
      case "Buyer":
        return ["1"];
      case "Builder (Construction)":
        return ["1", "2", "3", "4"];
      case "Builder (Land Purchase & Construction)":
        return ["2", "3", "4"];
      case "Renovation":
        return ["1", "2"];
      default:
        return ["1"];
    }
  };


const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
) => {
  const { name, value } = e.currentTarget;

  setForm((prev) => ({
    ...prev,
    [name as keyof FormState]: value,
  }));

  setErrors((prev) => ({
    ...prev,
    [name as keyof FormState]: "",
  }));
};


const validateForm = () => {
  const newErrors: Partial<Record<keyof FormState, string>> = {};

  const requiredFields = document.querySelectorAll<
    HTMLInputElement | HTMLSelectElement
  >("[data-required]");

  requiredFields.forEach((el) => {
    const name = el.name as keyof FormState;
    const value = el.value;

    if (!value) {
      newErrors[name] = "This field is required";
    }
  });
  if (form.category && form.financingAmount) {
    const rule = FinancingAmount_RULES[form.category];
    const financingValue = Number(form.financingAmount);

    console.log(financingValue);

    console.log((0.90*Number(form.propertyPrice)))

    if(form.housingScheme === "Mera Ghar Mera Ashiana"){

      if (financingValue > (0.90*(Number(form.propertyPrice)))){
        newErrors.financingAmount = `Financing Amount must be less than and equal to 90% of property price`
      }
      
      if(form.tier === "Tier 1"){
        rule.min = 1;
        rule.max = 2000000
        if(financingValue>rule.max || financingValue<rule.min){
        newErrors.financingAmount = "Financing Amount must be upto 2 million";
        }
      
      }
      if(form.tier === "Tier 2"){
        rule.min = 2000001
        rule.max = 3500000
        if(financingValue>rule.max || financingValue<rule.min){
        newErrors.financingAmount = "Financing Amount must be in between 2 million and 3.5 million";
        }
      }
      
    }

    else{
      if(financingValue > rule.max || financingValue < rule.min){
        newErrors.financingAmount = `Financing Amount must be between ${formatAmount(
        rule.min)} and ${formatAmount(rule.max)}`;
      }
      else if(form.segment === "Salaried" && (financingValue > (0.75*Number(form.propertyPrice)))){
        newErrors.financingAmount  = `Financing Amount must be less than 75% of property price` 
      }
      else if(form.segment === "Business Man" && (financingValue > (0.70*(Number(form.propertyPrice))))){
        newErrors.financingAmount  = `Financing Amount must be less than 70% of property price` 
      }
      else if(form.category === "Renovation" && (financingValue > (0.30*Number(form.propertyPrice)))){
        newErrors.financingAmount  = `Financing Amount must be less than 30% of property price` 
      }

    }
  }
    



  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};



const calculate = () => {

  if(!validateForm()) return;
  const financing = Number(form.financingAmount);
  const tenureYears = Number(form.tenure);
  const tranches = Number(form.tranches);

  if (!financing || !tenureYears) return;
  

  /* ---------- BASE UNITS ---------- */
  let units = tenureYears * 12;
  if (form.housingScheme === "Meezan Easy Home Plan") {
    if (form.paymentPlan === "SMI" && form.category === "Replacement" && form.ReplacementFor === "Conventional") {
      units = tenureYears * 12 * 1.5 - 18;
    } else if (form.paymentPlan === "SMI") {
      units = tenureYears * 12 * 1.5;
    } 
    //else if (form.paymentPlan === "UMI" && form.category === "Replacement") {
    //   units = (tenureYears * 12) - 12;
    // } 
  }

  /* ---------- TRANCHE RULES ---------- */

  // Builder (Construction)
  if (form.category === "Builder (Construction)") {
    if (tranches === 1) units -= 12;
    if (tranches === 2) units -= 15;
    if (tranches === 3) units -= 18;
    if (tranches === 4) units -= 21;
  }

  // Builder (Land Purchase & Construction)
  if (form.category === "Builder (Land Purchase & Construction)") {
    
    if (tranches === 2) units -= 15;
    if (tranches === 3) units -= 18;
    if (tranches === 4) units -= 21;
  }

  // Renovation
  if (form.category === "Renovation") {
    if (tranches === 1) units -= 12;
    if (tranches === 2) units -= 15;
  }
  if(form.paymentPlan!= "SMI" && form.category === "Replacement" && form.ReplacementFor === "Conventional"){
    //console.log("how are you")
    if(tranches ===1) units -= 12;
  }
  
  if (units <= 0) {
    alert("Invalid tenure / tranche combination");
    return;
  }

  /* ---------- RATE LOGIC ---------- */
  const KIBOR = Kibor;
  const takaful = TAKAFUL_RATE
  let takafulContribution = (Number(form.financingAmount)*takaful)/12
  let annualRate = 0
  const PKRVFiveYears = PKRV_FIVE_YEARS
    // form.segment === "Business Man" ? KIBOR + 0.04 : KIBOR + 0.03;
  
  if(form.housingScheme === "Meezan Easy Home Plan"){
    annualRate = form.segment === "Business Man" ? KIBOR + EASY_HOME_BUSINESS_RATE : KIBOR + EASY_HOME_SALARIED_RATE;}
  else if(form.housingScheme === "Meezan Roshan Apna Ghar"){
    if(form.pricingScheme === "Variable Rate"){
         if(form.bankingType === "Lien")
      annualRate = KIBOR + RAG_LIEN_VARIABLE_RATE ;
        else if(form.bankingType === "Non Lien")
          annualRate = KIBOR + RAG_NON_LIEN_VARIABLE_RATE;
    }
    else if(form.pricingScheme === "Fixed Rate (5 year PKRV)"){
      if(form.bankingType === "Lien")
      annualRate = PKRVFiveYears + RAG_LIEN_INITIAL_FIXED_RATE;
      else if(form.bankingType === "Non Lien")
          annualRate = PKRVFiveYears +  RAG_NON_LIEN_INITIAL_FIXED_RATE;
    }
 
  }
  else if(form.housingScheme === "Mera Ghar Mera Ashiana"){
    if(form.tier === "Tier 1"){    
      annualRate = MGMA_TIER_1_RATE_INITIAL;
    }
    else if(form.tier === "Tier 2"){
      annualRate = MGMA_TIER_2_RATE_INITIAL;
    }
  }

  if(form.housingScheme != "Mera Ghar Mera Ashiana" && annualRate<0.08 && annualRate>=0.30){
    alert("Rate is out of range");
    return;
  }  

  /* ---------- STANDARD CALC ---------- */
  let unitSalePrice = financing / units;

  console.log(annualRate)

  
  const normalStartingRent = (financing * annualRate) / 12;

  let totalStartingRent = normalStartingRent;
  let startingMonthPayment = unitSalePrice + normalStartingRent;

  /* ---------- SPECIAL BUSINESS RULE ---------- */
  const isBusinessCategory =
    form.category === "Builder (Construction)" ||
    form.category === "Builder (Land Purchase & Construction)";
    
  const renovationCategory = form.category === "Renovation";
  //const replacemenCategory = form.category === "Replacement";
  if (isBusinessCategory || renovationCategory ) {
    
    // startingMonthPayment = (financing * annualRate) / 12;
    if(tranches === 1) 
    {
      
      totalStartingRent = (financing * annualRate) / 12;
    }
    else if(form.category ==="Builder (Land Purchase & Construction)" || tranches === 2) totalStartingRent = ((financing * annualRate) / 12)/2;

    else if(form.category !== "Builder (Land Purchase & Construction)" && tranches === 3) totalStartingRent = ((financing * annualRate) / 12)/3;
    else if(form.category !== "Builder (Land Purchase & Construction)" && tranches === 4) totalStartingRent = ((financing * annualRate) / 12)/4;


    //totalStartingRent = (financing * annualRate) / 12;
    startingMonthPayment = totalStartingRent;
  }
  // if(replacemenCategory){
  //   units = 
  // }

  const monthlyRentPerUnit = normalStartingRent / units;
  setAnnualRate(annualRate);
  if(form.paymentPlan === "EMI"){
     startingMonthPayment = (Math.round(financing*((annualRate/12)/(1-(1+(annualRate/12))**(-units)))))+takafulContribution;
     unitSalePrice = 1
  }

  setResult({
    units,
    unitSalePrice,
    monthlyRentPerUnit,
    totalStartingRent,
    startingMonthPayment,
  });
};




//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#1b0f2e] to-[#2d1457] flex items-center justify-center p-6">
//       <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-8">
//         <h1 className="text-3xl font-bold text-center mb-6 text-[#2d1457]">
//           Housing Finance Calculator
//         </h1>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//           {/* Housing Scheme */}
//           <select
//             name="housingScheme"
//             className={inputClass}
//             value={form.housingScheme}
//             onChange={handleChange}
//           >
//             <option value="">Select Housing Scheme</option>
//             <option>Meezan Easy Home Plan</option>
//             <option>Mera Ghar Mera Ashiana</option>
//             <option>Meezan Roshan Apna Ghar</option>
//           </select>

//           {/* ================= EASY HOME ================= */}
//           {isEasyHome && (
//             <>
//               <select name="segment" className={inputClass} onChange={handleChange}>
//                 <option value="">Segment</option>
//                 <option>Salaried</option>
//                 <option>SEP</option>
//                 <option>Business Man</option>
//                 <option>NRP</option>
//               </select>

//               <select name="category" className={inputClass} onChange={handleChange}>
//                 <option value="">Category</option>
//                 <option>Buyer</option>
//                 <option>Builder (Construction)</option>
//                 <option>Builder (Land Purchase & Construction)</option>
//                 <option>Renovation</option>
//                 <option>Replacement</option>
//               </select>
              
//               {/* <select name="rate" className={inputClass} onChange={handleChange}>
//                 <option>Fixed Rate</option>
//                 <option>Variable Rate</option>
//               </select> */}

//               <input
//                 type="number"
//                 name="propertyPrice"
//                 placeholder="Property Price"
//                 className={inputClass}
//                 onChange={handleChange}
//               />

//               <input
//                 type="number"
//                 name="financingAmount"
//                 placeholder="Financing Amount"
//                 className={inputClass}
//                 onChange={handleChange}
//               />

//               <input
//                 type="number"
//                 name="tenure"
//                 placeholder="Tenure (Years)"
//                 className={inputClass}
//                 onChange={handleChange}
//               />

//               <select name="paymentPlan" className={inputClass} onChange={handleChange}>
//                 {["Buyer", "Replacement"].includes(form.category)
//                   ? ["UMI","SMI","EMI"].map((plan) => (
//                       <option key={plan} value={plan}>
//                         {plan}
//                       </option>
//                     ))
//                   : ["UMI","SMI","EMI"].map((plan) => (
//                       <option key={plan} value={plan}>
//                         {plan}
//                       </option>
//                     ))}
//               </select>

//               <select name="tranches" className={inputClass} onChange={handleChange}>
//                 {getTrancheOptions().map((t) => (
//                   <option key={t} value={t}>
//                     {t} Tranch{t !== "1" ? "s" : ""}
//                   </option>
//                 ))}
//               </select>
//             </>
//           )}

//           {/* ================= ASHIANA ================= */}
//           {isAshiana && (
//             <>
//               <select name="tier" className={inputClass} onChange={handleChange}>
//                 <option value="">Select Tier</option>
//                 <option>Tier 1</option>
//                 <option>Tier 2</option>
//               </select>
//               <select name="category" className={inputClass} onChange={handleChange}>
//                 <option value="">Category</option>
//                 <option>Buyer</option>
//                 <option>Builder (Construction)</option>
//                 <option>Builder (Land Purchase & Construction)</option>
//                 <option>Renovation</option>
//                 <option>Replacement</option>
//               </select>

//               <input
//                 type="number"
//                 name="propertyPrice"
//                 placeholder="Property Price"
//                 className={inputClass}
//                 onChange={handleChange}
//               />

//               <input
//                 type="number"
//                 name="contribution"
//                 placeholder="Contribution (10%)"
//                 className={inputClass + " bg-gray-100"}
//                 value={form.contribution}
//                 readOnly
//               />

//               <input
//                 type="number"
//                 name="financingAmount"
//                 placeholder="Financing Amount"
//                 className={inputClass}
//                 onChange={handleChange}
//               />

//               <select name="paymentPlan" className={inputClass} onChange={handleChange}>
//                 <option value="">Payment Plan</option>
//                 <option value="UMI">UMI</option>
//                 <option value="SMI">SMI</option>
//                 <option value="EMI">EMI</option>
//               </select>

//               <input
//                 type="number"
//                 name="tenure"
//                 placeholder="Tenure (Months)"
//                 className={inputClass}
//                 onChange={handleChange}
//               />
//             </>
//           )}

//           {/* ================= ROSHAN ================= */}
//           {isRoshan && (
//             <>
//               <select name="bankingType" className={inputClass} onChange={handleChange}>
//                 <option value="">Type of Banking Finance</option>
//                 <option>Lien</option>
//                 <option>Non Lien</option>
//               </select>

//               <select name="roshanSegment" className={inputClass} onChange={handleChange}>
//                 <option value="">Segment</option>
//                 <option>Salaried Individual</option>
//                 <option>Non Salaried Individual</option>
//               </select>
//               <select name="category" className={inputClass} onChange={handleChange}>
//                 <option value="">Category</option>
//                 <option>Buyer</option>
//                 <option>Builder (Construction)</option>
//                 <option>Builder (Land Purchase & Construction)</option>
//                 <option>Renovation</option>
//                 <option>Replacement</option>
//               </select>
//                 {/* <select name="rate" className={inputClass} onChange={handleChange}>
//                 <option>Fixed Rate</option>
//                 <option>Variable Rate</option>
//               </select> */}

//               <input
//                 type="number"
//                 name="tenure"
//                 placeholder="Tenure (Months)"
//                 className={inputClass}
//                 onChange={handleChange}
//               />

//               <select name="paymentPlan" className={inputClass} onChange={handleChange} required>
//                 <option value="">Payment Plan</option>
//                 <option value="UMI">UMI</option>
//                 <option value="SMI">SMI</option>
//                 <option value="EMI">EMI</option>
//               </select>

//               <input
//                 type="number"
//                 name="propertyPrice"
//                 placeholder="Property Price"
//                 className={inputClass}
//                 onChange={handleChange}
//               />

//               <input
//                 type="number"
//                 name="financingAmount"
//                 placeholder="Financing Amount"
//                 className={inputClass}
//                 onChange={handleChange}
//               />
//             </>
//           )}
//         </div>

//         <button
//           onClick={calculate}
//           className="w-full mt-6 bg-[#5b2d8b] hover:bg-[#47206e] text-white font-semibold py-3 rounded-xl"
//         >
//           Calculate
//         </button>
  //       {result && (
  // <button
  //   onClick={() => {
  //     localStorage.setItem(
  //       "paymentSummary",
  //       JSON.stringify({
  //         form,
  //         result,
  //         annualRate:annualRate
  //           // form.segment === "Business Man"
  //           //   ? 0.1081 + 0.04
  //           //   : 0.1081 + 0.03,
  //       })
  //     );
  //     router.push("/summary");
  //   }}
  //   className="w-full mt-3 bg-gray-700 hover:bg-gray-800 text-white font-semibold py-3 rounded-xl"
  // >
  //   View More Details
  // </button>
// )}



//         {result && (
//           <div className="mt-6 bg-[#f4f1fa] p-6 rounded-xl space-y-3">
//             <h2 className="text-xl font-bold text-[#2d1457] text-center mb-3">
//               Calculation Details
//             </h2>

//             <div className="flex justify-between border-t pt-3 mt-3">
//               <span>No of Units</span>
//               <span className="font-semibold">{result.units}</span>
//             </div>

//             <div className="flex justify-between border-t pt-3 mt-3">
//               <span>Unit Sale Price</span>
//               <span className="font-semibold">Rs. {Math.round(result.unitSalePrice)}</span>
//             </div>

//             <div className="flex justify-between border-t pt-3 mt-3">
//               <span>Monthly Rent Per Unit</span>
//               <span className="font-semibold">Rs. {Math.round(result.monthlyRentPerUnit)}</span>
//             </div>

//             <div className="flex justify-between border-t pt-3 mt-3">
//               <span>Total Starting Rent</span>
//               <span className="font-semibold">Rs. {Math.round(result.totalStartingRent)}</span>
//             </div>

//             <div className="flex justify-between border-t pt-3 mt-3">
//               <span>Starting Month Payment</span>
//               <span className="font-semibold">Rs. {Math.round(result.startingMonthPayment)}</span>
//             </div>
//           </div>
//         )}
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
//       className="mb-6 w-40 object-contain"
//     />

//     {/* Main Card */}
//     <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-8 border">

//       <h1 className="text-3xl font-bold text-center mb-6 text-[rgb(112,30,125)]">
//         Housing Finance Calculator
//       </h1>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

//         {/* Housing Scheme */}
//         <select
//           name="housingScheme"
//           className={inputClass}
//           value={form.housingScheme}
//           onChange={handleChange}
//         >
//           <option value="">Select Housing Scheme</option>
//           <option>Meezan Easy Home Plan</option>
//           <option>Mera Ghar Mera Ashiana</option>
//           <option>Meezan Roshan Apna Ghar</option>
//         </select>

//         {/* ================= EASY HOME ================= */}
//         {isEasyHome && (
//           <>
//            <div className="flex flex-col">
//               <select
//                 name="segment"
//                 data-required
//                 onChange={handleChange}
//                 className={inputClass}
//               >
//                 <option value="">Segment</option>
//                 <option value="Salaried">Salaried</option>
//                 <option value="SEP">SEP</option>
//                 <option value="Business Man">Business Man</option>
//                 <option value="NRP">NRP</option>
//               </select>

//               {errors.segment && (
//                 <p className="text-red-500 text-sm mt-1">
//                   {errors.segment}
//                 </p>
//               )}
//             </div>

//             <div className="flex flex-col">
//               <select name="category" data-required className={inputClass} onChange={handleChange}>
//                 <option value="">Category</option>
//                 <option>Buyer</option>
//                 <option>Builder (Construction)</option>
//                 <option>Builder (Land Purchase & Construction)</option>
//                 <option>Renovation</option>
//                 <option>Replacement</option>
//               </select>
//                 {errors.category && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.category}
//                   </p>
//                 )}
//             </div>

//             {form.category === "Replacement" && (
//               <div className="flex flex-col">
//               <select name="ReplacementFor" data-required className={inputClass} onChange={handleChange}>
//                 <option value="">Replacement For</option>
//                 <option>Conventional</option>
//                 <option>Islamic</option>
//               </select>
//                 {errors.category && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.category}
//                   </p>
//                 )}
//             </div>
//             )}
//               <div className="flex flex-col">
//               <input
//                 type="number"
//                 data-required
//                 name="propertyPrice"
//                 placeholder="Property Price"
//                 className={inputClass}
//                 onChange={handleChange}
//               />
//                {errors.propertyPrice && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.propertyPrice}
//                   </p>
//                 )}
//             </div>

//             <div className="flex flex-col">
//               <input
//                 type="number"
//                 data-required
//                 name="financingAmount"
//               placeholder="Financing Amount"
//               className={inputClass}
//               onChange={handleChange}
//             />
//             {errors.financingAmount && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.financingAmount}
//                   </p>
//                 )}
//             </div>

//             <div className="flex flex-col mt-3">
//   <select
//     name="tenure"
//     data-required
//     className={inputClass}
//     onChange={handleChange}
//     value={form.tenure}
//     disabled={!form.category}
//   >
//     <option value="">Tenure (Years)</option>

//     {getTenureOptions().map((year) => (
//       <option key={year} value={year}>
//         {year}
//       </option>
//     ))}
//   </select>

//   {errors.tenure && (
//     <p className="text-red-500 text-sm mt-1">
//       {errors.tenure}
//     </p>
//   )}
// </div>


//              <div className="flex flex-col">
//            <select
//   name="paymentPlan"
//   data-required
//   className={inputClass}
//   onChange={handleChange}
// >
//   <option value="">Select Payment Plan</option>
//   <option value="UMI">UMI</option>
//   <option value="SMI">SMI</option>
//   <option value="EMI">EMI</option>
// </select>

//              {errors.paymentPlan && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.paymentPlan}
//                   </p>
//                 )}
//             </div>


//                 <div className="flex flex-col">
//             <select name="tranches" data-required className={inputClass} onChange={handleChange}>
//               {getTrancheOptions().map((t) => (
//                 <option key={t} value={t}>
//                   {t} Tranch{t !== "1" ? "s" : ""}
//                 </option>
//               ))}
//             </select>
//             {errors.tranches && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.tranches}
//                   </p>
//                 )}
//             </div>
//           </>
//         )}

//         {/* ================= ASHIANA ================= */}
//         {isAshiana && (
//           <>
//              <div className="flex flex-col">
//             <select name="tier" data-required className={inputClass} onChange={handleChange}>
//               <option value="">Select Tier</option>
//               <option>Tier 1</option>
//               <option>Tier 2</option>
//             </select>
//             {errors.tier && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.tier}
//                   </p>
//                 )}
//             </div>

//             {/* <select name="category" className={inputClass} onChange={handleChange}>
//               <option value="">Category</option>
//               <option>Buyer</option>
//               <option>Builder (Construction)</option>
//               <option>Builder (Land Purchase & Construction)</option>
//               {/* <option>Renovation</option>
//               <option>Replacement</option> */}

//             <div className="flex flex-col">
//               <select name="category" data-required className={inputClass} onChange={handleChange}>
//                 <option value="">Category</option>
//                 <option>Buyer</option>
//                 <option>Builder (Construction)</option>
//                 <option>Builder (Land Purchase & Construction)</option>
               
//               </select>
//                 {errors.category && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.category}
//                   </p>
//                 )}
//             </div>
//            <div className="flex flex-col">
//               <input
//                 type="number"
//                 data-required
//               name="propertyPrice"
//               placeholder="Property Price"
//               className={inputClass}
//               onChange={handleChange}
//             />
//             {errors.propertyPrice && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.propertyPrice}
//                   </p>
//                 )}
//             </div>

//            {/* <div className="flex flex-col">
//               <input
//                 type="number"
//                 data-required
//               name="contribution"
//               placeholder="Contribution (10%)"
//               className={inputClass + " bg-gray-100"}
//               value={form.contribution}
//               readOnly
//             />
//             {errors.contribution && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.contribution}
//                   </p>
//                 )}
//             </div> */}

//            <div className="flex flex-col">
//               <input
//                 type="number"
//                 data-required
//               name="financingAmount"
//               placeholder="Financing Amount"
//               className={inputClass}
//               onChange={handleChange}
//             />
//             {errors.financingAmount && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.financingAmount}
//                   </p>
//                 )}
//             </div>

//              <div className="flex flex-col">

//             {/* <select name="paymentPlan" data-required className={inputClass} onChange={handleChange}>
//               <option>Select payment Plan</option>
//               <option>UMI</option>
//               <option>SMI</option>
//               <option>EMI</option>
//             </select> */}
//             <select
//   name="paymentPlan"
//   data-required
//   className={inputClass}
//   onChange={handleChange}
// >
//   <option value="">Select Payment Plan</option>
//   <option value="UMI">UMI</option>
//   <option value="SMI">SMI</option>
//   <option value="EMI">EMI</option>
// </select>

//             {errors.paymentPlan && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.paymentPlan}
//                   </p>
//                 )}
//             </div>

//            <div className="flex flex-col mt-3">
//   <select
//     name="tenure"
//     data-required
//     className={inputClass}
//     onChange={handleChange}
//     value={form.tenure}
//     disabled={!form.category}
//   >
//     <option value="">Tenure (Years)</option>

//     {getTenureOptions().map((year) => (
//       <option key={year} value={year}>
//         {year}
//       </option>
//     ))}
//   </select>

//   {errors.tenure && (
//     <p className="text-red-500 text-sm mt-1">
//       {errors.tenure}
//     </p>
//   )}
// </div>


//                 <div className="flex flex-col">
//             <select name="tranches" data-required className={inputClass} onChange={handleChange}>
//               {getTrancheOptions().map((t) => (
//                 <option key={t} value={t}>
//                   {t} Tranch{t !== "1" ? "s" : ""}
//                 </option>
//               ))}
//             </select>
//             {errors.tranches && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.tranches}
//                   </p>
//                 )}
//             </div>
//           </>
//         )}

//         {/* ================= ROSHAN ================= */}
//         {isRoshan && (
//           <>
//               <div className="flex flex-col">
//             <select name="bankingType" data-required className={inputClass} onChange={handleChange}>
//               <option value="">Type of Banking Finance</option>
//               <option>Lien</option>
//               <option>Non Lien</option>
//             </select>
//             {errors.bankingType && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.bankingType}
//                   </p>
//                 )}
//             </div>

//               <div className="flex flex-col">

//             <select name="roshanSegment" data-required className={inputClass} onChange={handleChange}>
//               <option value="">Segment</option>
//               <option>RDA Salaried Individual</option>
//               <option>RDA Non Salaried Individual</option>
//             </select>
//             {errors.roshanSegment && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.roshanSegment}
//                   </p>
//                 )}
//             </div>

//               <div className="flex flex-col">
//                <select name="rateScheme" data-required className={inputClass} onChange={handleChange}>
//               <option value="">Rate Scheme</option>
//               <option>Fixed Rate</option>
//               <option>Variable Rate</option>
//             </select>
//              {errors.rateScheme && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.rateScheme}
//                   </p>
//                 )}
//             </div>


//             <div className="flex flex-col">
//               <select name="category" data-required className={inputClass} onChange={handleChange}>
//                 <option value="">Category</option>
//                 <option>Buyer</option>
//                 <option>Builder (Construction)</option>
//                 <option>Builder (Land Purchase & Construction)</option>
//                 <option>Renovation</option>
              
//               </select>
//                 {errors.category && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.category}
//                   </p>
//                 )}
//             </div>

//            <div className="flex flex-col mt-3">
//   <select
//     name="tenure"
//     data-required
//     className={inputClass}
//     onChange={handleChange}
//     value={form.tenure}
//     disabled={!form.category}
//   >
//     <option value="">Tenure (Years)</option>

//     {getTenureOptions().map((year) => (
//       <option key={year} value={year}>
//         {year}
//       </option>
//     ))}
//   </select>

//   {errors.tenure && (
//     <p className="text-red-500 text-sm mt-1">
//       {errors.tenure}
//     </p>
//   )}
// </div>
   
            
//   <div className="flex flex-col">
//             <select data-required name="paymentPlan" className={inputClass} onChange={handleChange}>
//               <option value="">Payment Plan</option>
//               <option value="UMI">UMI</option>
//               <option value="SMI">SMI</option>
//               <option value="EMI">EMI</option>
//             </select>
//               {errors.paymentPlan && (
//     <p className="text-red-500 text-sm mt-1">
//       {errors.paymentPlan}
//     </p>
//   )}
// </div>

//             <div className="flex flex-col">
//               <input
//                 type="number"
//                 data-required
//               name="propertyPrice"
//               placeholder="Property Price"
//               className={inputClass}
//               onChange={handleChange}
//             />
//             {errors.propertyPrice && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.propertyPrice}
//                   </p>
//                 )}
//             </div>
//               <div className="flex flex-col">
//             <input

//               type="number"
//               data-required
//               name="financingAmount"
//               placeholder="Financing Amount"
//               className={inputClass}
//               onChange={handleChange}
//             />
//             {errors.financingAmount && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.financingAmount}
//                   </p>
//                 )}
//             </div>
//             {/* <div className="flex flex-col">
//             <select name="tranches" data-required className={inputClass} onChange={handleChange}>
//               {getTrancheOptions().map((t) => (
//                 <option key={t} value={t}>
//                   {t} Tranch{t !== "1" ? "s" : ""}
//                 </option>
//               ))}
//             </select>
//             {errors.tranches && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.tranches}
//                   </p>
//                 )}
//             </div> */}
//           </>
//         )}
//       </div>

//       {/* Buttons */}
//       <button
//         onClick={calculate}
//         className="w-full mt-6 text-white font-semibold py-3 rounded-xl"
//         style={{ backgroundColor: "rgb(112,30,125)" }}
//       >
//         Calculate
//       </button>

//       {result && (
//         <button
//           onClick={() => {
//             localStorage.setItem(
//               "paymentSummary",
//               JSON.stringify({ form, result, annualRate })
//             );
//             router.push("/summary");
//           }}
//           className="w-full mt-3 bg-gray-700 hover:bg-gray-800 text-white font-semibold py-3 rounded-xl"
//         >
//           View More Details
//         </button>
//       )}

//      {result && (
//   <div className="mt-6 bg-[#f7f5fb] p-6 rounded-xl space-y-3">
//     <h2 className="text-xl font-bold text-[rgb(112,30,125)] text-center mb-3">
//       Calculation Details
//     </h2>

//     {[
//       ["No of Units", result.units],
//       ["Unit Sale Price", result.unitSalePrice],

//       // ❌ Hide these if payment plan is EMI
//       ...(form.paymentPlan !== "EMI"
//         ? [
//             ["Monthly Rent Per Unit", result.monthlyRentPerUnit],
//             ["Total Starting Rent", result.totalStartingRent],
//           ]
//         : []),

//       ["Starting Month Payment", result.startingMonthPayment],
//     ].map(([label, val]: any, i) => (
//       <div key={i} className="flex justify-between border-t pt-3">
//         <span>{label}</span>
//         <span className="font-semibold">
//           Rs. {Math.round(val).toLocaleString()}
//         </span>
//       </div>
//     ))}
//   </div>
// )}
//     </div>
//   </div>
// );
// }


return (
  <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
    {/* Logo */}
    <img
      src="/meezan-bank-logo.png"
      alt="Meezan Bank"
      className="mb-6 w-40 object-contain"
    />

    {/* Card */}
    <div className="bg-white w-full max-w-7xl rounded-2xl shadow-2xl p-8 border">
      <h1 className="text-3xl font-bold text-center mb-6 text-[rgb(112,30,125)]">
        Housing Finance Calculator
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Housing Scheme */}
        <div className="flex flex-col gap-1 md:col-span-2">
          <label className="text-sm font-medium text-gray-700">
            Housing Scheme
          </label>
          <select
            name="housingScheme"
            className={inputClass}
            value={form.housingScheme}
            onChange={handleChange}
          >
            <option value="">Select Housing Scheme</option>
            <option>Meezan Easy Home Plan</option>
            <option>Mera Ghar Mera Ashiana</option>
            <option>Meezan Roshan Apna Ghar</option>
          </select>
          <p className="text-red-500 text-xs min-h-[16px]" />
        </div>

        {/* ================= EASY HOME ================= */}
        {isEasyHome && (
          <>
            {/* Segment */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Segment</label>
              <select
                name="segment"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Segment</option>
                <option>Salaried</option>
                <option>SEP</option>
                <option>Business Man</option>
                <option>NRP</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.segment}
              </p>
            </div>

            {/* Category */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Category</label>
              <select
                name="category"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                <option>Buyer</option>
                <option>Builder (Construction)</option>
                <option>Builder (Land Purchase & Construction)</option>
                <option>Renovation</option>
                <option>Replacement</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.category}
              </p>
            </div>

            {/* Replacement For - conditional */}
            {form.category === "Replacement" && (
              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Replacement For</label>
                <select
                  name="ReplacementFor"
                  data-required
                  className={inputClass}
                  onChange={handleChange}
                >
                  <option value="">Select Replacement Type</option>
                  <option>Conventional</option>
                  <option>Islamic</option>
                </select>
                <p className="text-red-500 text-xs min-h-[16px]">
                  {errors.ReplacementFor}
                </p>
              </div>
            )}

            {/* Property Price */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Property Price
              </label>
              <input
                type="number"
                name="propertyPrice"
                data-required
                className={inputClass}
                onChange={handleChange}
              />
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.propertyPrice}
              </p>
            </div>

            {/* Financing Amount */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Financing Amount
              </label>
              <input
                type="number"
                name="financingAmount"
                data-required
                className={inputClass}
                onChange={handleChange}
              />
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.financingAmount}
              </p>
            </div>

            {/* Tenure */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Tenure (Years)
              </label>
              <select
                name="tenure"
                data-required
                className={inputClass}
                value={form.tenure}
                onChange={handleChange}
                disabled={!form.category}
              >
                <option value="">Select Tenure</option>
                {getTenureOptions().map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.tenure}
              </p>
            </div>

            {/* Payment Plan */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Payment Plan
              </label>
              <select
                name="paymentPlan"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Payment Plan</option>
                <option value="UMI">UMI</option>
                <option value="SMI">SMI</option>
                <option value="EMI">EMI</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.paymentPlan}
              </p>
            </div>

            {/* Tranches */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Tranches
              </label>
              <select
  name="tranches"
  data-required
  className={inputClass}
  onChange={handleChange}
>
  <option value="">No of Tranches</option> {/* Placeholder */}
  {getTrancheOptions().map((t) => (
    <option key={t} value={t}>
      {t} Tranche{t !== "1" ? "s" : ""}
    </option>
  ))}
</select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.tranches}
              </p>
            </div>
          </>
        )}

        {/* ================= ASHIANA ================= */}
        {isAshiana && (
          <>
            {/* Tier */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Tier</label>
              <select
                name="tier"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Tier</option>
                <option>Tier 1</option>
                <option>Tier 2</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.tier}
              </p>
            </div>

            {/* Category */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Category</label>
              <select
                name="category"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                <option>Buyer</option>
                <option>Builder (Construction)</option>
                <option>Builder (Land Purchase & Construction)</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.category}
              </p>
            </div>

            {/* Property Price */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Property Price
              </label>
              <input
                type="number"
                name="propertyPrice"
                data-required
                className={inputClass}
                onChange={handleChange}
              />
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.propertyPrice}
              </p>
            </div>

            {/* Financing Amount */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Financing Amount
              </label>
              <input
                type="number"
                name="financingAmount"
                data-required
                className={inputClass}
                onChange={handleChange}
              />
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.financingAmount}
              </p>
            </div>

            {/* Payment Plan */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Payment Plan
              </label>
              <select
                name="paymentPlan"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Payment Plan</option>
                <option value="UMI">UMI</option>
                <option value="SMI">SMI</option>
                <option value="EMI">EMI</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.paymentPlan}
              </p>
            </div>

            {/* Tenure */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Tenure (Years)
              </label>
              <select
                name="tenure"
                data-required
                className={inputClass}
                value={form.tenure}
                onChange={handleChange}
                disabled={!form.category}
              >
                <option value="">Select Tenure</option>
                {getTenureOptions().map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.tenure}
              </p>
            </div>

            {/* Tranches */}


            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Tranches
              </label>
              <select
  name="tranches"
  data-required
  className={inputClass}
  onChange={handleChange}
>
  <option value="">No of Tranches</option> {/* Placeholder */}
  {getTrancheOptions().map((t) => (
    <option key={t} value={t}>
      {t} Tranche{t !== "1" ? "s" : ""}
    </option>
  ))}
</select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.tranches}
              </p>
            </div>

          </>
        )}

        {/* ================= ROSHAN ================= */}
        {isRoshan && (
          <>
            {/* Banking Type */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Type of Banking Finance
              </label>
              <select
                name="bankingType"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Banking Type</option>
                <option>Lien</option>
                <option>Non Lien</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.bankingType}
              </p>
            </div>

            {/* Roshan Segment */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Segment</label>
              <select
                name="roshanSegment"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Segment</option>
                <option>RDA Salaried Individual</option>
                <option>RDA Non Salaried Individual</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.roshanSegment}
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Category</label>
              <select
                name="category"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                <option>Buyer</option>
                <option>Builder (Construction)</option>
                <option>Builder (Land Purchase & Construction)</option>
                <option>Renovation</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.category}
              </p>
            </div>

            {/* Rate Scheme */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Pricing Scheme
              </label>
              <select
                name="pricingScheme"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Pricing Scheme</option>
                <option>Fixed Rate (5 year PKRV)</option>
                <option>Variable Rate</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.pricingScheme}
              </p>
            </div>

            {form.pricingScheme === "Fixed Rate (5 year PKRV)" &&

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Repricing Frequency
              </label>
              <select
                name="repricingFrequency"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Repricing Frequency</option>
                <option>1 Year (KIBOR)</option>
                <option>5 Year (PKRV)</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.repricingFrequency}
              </p>
            </div>
          }

            {/* Category */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Category</label>
              <select
                name="category"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                <option>Buyer</option>
                <option>Builder (Construction)</option>
                <option>Builder (Land Purchase & Construction)</option>
                <option>Renovation</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.category}
              </p>
            </div>

            {/* Tenure */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Tenure (Years)
              </label>
              <select
                name="tenure"
                data-required
                className={inputClass}
                value={form.tenure}
                onChange={handleChange}
                disabled={!form.category}
              >
                <option value="">Select Tenure</option>
                {getTenureOptions().map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.tenure}
              </p>
            </div>

            {/* Payment Plan */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Payment Plan
              </label>
              <select
                name="paymentPlan"
                data-required
                className={inputClass}
                onChange={handleChange}
              >
                <option value="">Select Payment Plan</option>
                <option value="UMI">UMI</option>
                <option value="SMI">SMI</option>
                <option value="EMI">EMI</option>
              </select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.paymentPlan}
              </p>
            </div>

            {/* Property Price */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Property Price
              </label>
              <input
                type="number"
                name="propertyPrice"
                data-required
                className={inputClass}
                onChange={handleChange}
              />
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.propertyPrice}
              </p>
            </div>

            {/* Financing Amount */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Financing Amount
              </label>
              <input
                type="number"
                name="financingAmount"
                data-required
                className={inputClass}
                onChange={handleChange}
              />
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.financingAmount}
              </p>
            </div>


             <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Tranches
              </label>
              <select
  name="tranches"
  data-required
  className={inputClass}
  onChange={handleChange}
>
  <option value="">No of Tranches</option> {/* Placeholder */}
  {getTrancheOptions().map((t) => (
    <option key={t} value={t}>
      {t} Tranche{t !== "1" ? "s" : ""}
    </option>
  ))}
</select>
              <p className="text-red-500 text-xs min-h-[16px]">
                {errors.tranches}
              </p>
            </div>

          </>
        )}
      </div>
      {/* Calculate Button */}
      <button
        onClick={calculate}
        className="w-full mt-6 text-white font-semibold py-3 rounded-xl"
        style={{ backgroundColor: "rgb(112,30,125)" }}
      >
        Calculate
      </button>

      {/* Result */}
      {result && (
        <div className="mt-6 bg-[#f7f5fb] p-6 rounded-xl space-y-3">
          <h2 className="text-xl font-bold text-[rgb(112,30,125)] text-center">
            Calculation Details
          </h2>

          {(() => {
            let rows: Array<[string, number]> = [];

            switch (form.housingScheme) {
              case "Meezan Easy Home Plan":
                rows = [
                  ["No of Units", result.units ?? 0],
                  ["Unit Sale Price", result.unitSalePrice ?? 0],
                  ...(form.paymentPlan !== "EMI"
                    ? [
                        ["Monthly Rent Per Unit", result.monthlyRentPerUnit ?? 0] as [string, number],
                        ["Total Starting Rent", result.totalStartingRent ?? 0] as [string, number],
                      ]
                    : []),
                  ["Starting Month Payment", result.startingMonthPayment ?? 0],
                ];
                break;

              case "Mera Ghar Mera Ashiana":
               rows = [
                  ["No of Units", result.units ?? 0],
                  ["Unit Sale Price", result.unitSalePrice ?? 0],
                  ...(form.paymentPlan !== "EMI"
                    ? [
                        ["Monthly Rent Per Unit", result.monthlyRentPerUnit ?? 0] as [string, number],
                        ["Total Starting Rent", result.totalStartingRent ?? 0] as [string, number],
                      ]
                    : []),
                  ["Starting Month Payment", result.startingMonthPayment ?? 0],
                ];
                break;

              case "Meezan Roshan Apna Ghar":
               rows = [
                  ["No of Units", result.units ?? 0],
                  ["Unit Sale Price", result.unitSalePrice ?? 0],
                  ...(form.paymentPlan !== "EMI"
                    ? [
                        ["Monthly Rent Per Unit", result.monthlyRentPerUnit ?? 0] as [string, number],
                        ["Total Starting Rent", result.totalStartingRent ?? 0] as [string, number],
                      ]
                    : []),
                  ["Starting Month Payment", result.startingMonthPayment ?? 0],
                ];
                break;
            }

            return rows.map(([label, val], i) => (
              <div key={i} className="flex justify-between border-t pt-3">
                <span>{label}</span>
                <span className="font-semibold">
                  {Math.round(val).toLocaleString()}
                </span>
              </div>
            ));



          })()}

           <button
      onClick={() => {
        localStorage.setItem(
          "paymentSummary",
          JSON.stringify({
            form,
            result,
            annualRate,
          })
        );
         window.open("/summary", "_blank");
        // router.push("/summary")
      }}
      className="w-full mt-4 bg-gray-700 hover:bg-gray-800 text-white font-semibold py-3 rounded-xl transition"
    >
      View More Details
    </button>
        </div>
      )}
    </div>
  </div>
);
}
