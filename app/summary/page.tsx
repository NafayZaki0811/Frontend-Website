
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import FINANCIAL_CONFIG from "../../src/mainConfig";// adjust path if needed
import { TENURE_RULES, FINANCING_AMOUNT_RULES, SECONDARY_CONFIG } from "../../src/secondaryConfig";
// import html2pdf from "html2pdf.js";

/* ================= TYPES ================= */

interface SummaryData {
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
    pricingScheme:string
    ReplacementFor:string
    repricingFrequency:string;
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

interface BuyerScheduleRow {
  month: number;
  rent: number | null;
  unitPrice: number | null;
  takaful: number | null;
  monthlyPayment: number | null;
  balanceValue: number;
  balanceUnits: number|string;
}

interface BuilderScheduleRow {
  month: number;
  tranche?: number;
  trancheAmount?: number;
  rent: number | null;
  unitPrice: number | null;
  takaful: number | null;
  monthlyPayment: number | null;
  balanceValue: number;
  balanceUnits: number|string;
}
interface EMI{
    month:number;
    rent:number|null;
    principal:number|null;
    unitPrice:number|null;
    takaful:number|null;
    monthlyPayment:number|null;
    balanceValue:number;
    balanceUnits:string;
}

const handlePrintPDF = async () => {
  const element = document.getElementById("pdf-content");
  if (!element) return;

  // Clone to avoid breaking UI
  const clone = element.cloneNode(true) as HTMLElement;

  // Force RGB-safe colors
  clone.querySelectorAll("*").forEach((el) => {
    const e = el as HTMLElement;
    e.style.color = "#000";
    e.style.backgroundColor = "transparent";
    e.style.borderColor = "#000";
  });

  document.body.appendChild(clone);

  const html2pdf = (await import("html2pdf.js")).default;

  await html2pdf()
    .from(clone)
    .set({
      margin: 10,
      filename: "Payment-Summary.pdf",
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    })
    .save();

  document.body.removeChild(clone);
};

export default function SummaryPage() {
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
  const router = useRouter();
  const [data, setData] = useState<SummaryData | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("paymentSummary");
    if (!stored) {
      router.push("/");
      return;
    }
    setData(JSON.parse(stored));
  }, [router]);

  if (!data) return null;

  const { form, result, annualRate } = data;

  const propertyPrice = Number(form.propertyPrice);
  const financing = Number(form.financingAmount);
  const tenureYears = Number(form.tenure);
  const customerShare = propertyPrice - financing;

  const takafulRate = TAKAFUL_RATE;
  type ScheduleRow = BuyerScheduleRow | EMI;
  type ScheduleRow1 = BuilderScheduleRow | EMI;
  /* ================= BUYER SCHEDULE ================= */


//For Buyer And Replacement(Islamic)
function generateBuyerSchedule(): ScheduleRow[]{
    let rows: ScheduleRow[] = [];
    const plan  = form.paymentPlan;

    const totalUnits = result.units;
    let balanceValue = financing;
    let balanceUnits = totalUnits;
    let monthlyPayment;
    let rent = 0;
    let takaful = 0;
    let unitPrice = 0;
    let principal;

     if(form.paymentPlan === "EMI"){
        rows.push({
        month:0,
        rent:null,
        principal:Number(null),
        unitPrice:null,
        takaful:null,
        monthlyPayment: null,
        balanceValue,
        balanceUnits:balanceUnits

        });
    }

    else{
        unitPrice = financing / totalUnits;

    rent = (financing * annualRate) / 12;
    takaful = (financing * takafulRate) / 12;
      rows.push({
      month: 0,
      rent: null,
      unitPrice: null,
      takaful: null,
      monthlyPayment: null,
      balanceValue,
      balanceUnits: balanceUnits,
    });

    }
    
  
    for (let m = 1; m <= (tenureYears*12); m++) {
       if(form.paymentPlan === "EMI"){



     
        //let row: ScheduleRow[]=[]
        
        rent = (balanceValue*annualRate)/12;
        unitPrice = 1;
        takaful = (balanceValue * takafulRate) / 12;
        monthlyPayment = (Math.round(financing*((annualRate/12)/(1-(1+(annualRate/12))**(-totalUnits)))))+takaful;
        const principal = monthlyPayment - rent-takaful;
        balanceValue = balanceValue-principal;
          if((m>(12*MGMA_FIXED_RATE_YEARS)) && form.housingScheme === "Mera Ghar Mera Ashiana" && form.tier === "Tier 1"){
            console.log("hiheowe")
            console.log(m)
            const KIBOR = Kibor
            rent = (balanceValue * (KIBOR+MGMA_TIER_1_RATE_VARIABLE)) / 12;
          }
           if((m>(12*MGMA_FIXED_RATE_YEARS)) && form.housingScheme === "Mera Ghar Mera Ashiana" && form.tier === "Tier 2"){
            console.log("hiheowe")
            console.log(m)
            const KIBOR = Kibor
            rent = (balanceValue * (KIBOR+MGMA_TIER_2_RATE_VARIABLE)) / 12;
          }
          if((m>(tenureYears*RAG_FIXED_RATE_YEARS)) && form.pricingScheme === "Fixed Rate (5 year PKRV)" && form.bankingType === "Non Lien"){
            if(form.repricingFrequency === "1 Year (KIBOR)"){
              rent = (balanceValue * (Kibor + RAG_NON_LIEN_RE_PRICING_FIXED_RATE_KIBOR))/12
            }
            else if(form.repricingFrequency === "5 Year (PKRV)"){
              rent = (balanceValue * (PKRV_FIVE_YEARS + RAG_NON_LIEN_RE_PRICING_FIXED_RATE_PKRV))/12
            }
          }
          if((m>(tenureYears*RAG_FIXED_RATE_YEARS)) && form.pricingScheme === "Fixed Rate (5 year PKRV)" && form.bankingType === "Lien"){
            if(form.repricingFrequency === "1 Year (KIBOR)"){
              rent = (balanceValue * (Kibor + RAG_LIEN_RE_PRICING_FIXED_RATE_KIBOR))/12
            }
            else if(form.repricingFrequency === "5 Year (PKRV)"){
              rent = (balanceValue * (PKRV_FIVE_YEARS + RAG_LIEN_RE_PRICING_FIXED_RATE_PKRV))/12
            }
          }

        rows.push({
        month:m,
            rent,
        principal,
    unitPrice,
    takaful,
    monthlyPayment,
    balanceValue,
    balanceUnits:balanceUnits
    


        });
    }
    else{
        
      if(plan === "SMI" && m>=((tenureYears*12)/2+1)){ 
            if(m==((tenureYears*12)/2)+1){
                unitPrice*=2;
            }
            balanceUnits--;
      }
      if (m > 1) {
        rent = (balanceValue * annualRate) / 12;
        takaful = (balanceValue * takafulRate) / 12;
      }
      console.log("")
        if((m>(12*MGMA_FIXED_RATE_YEARS)) && form.housingScheme === "Mera Ghar Mera Ashiana" && form.tier === "Tier 1"){
            console.log("hiheowe")
            console.log(m)
            const KIBOR = Kibor
            rent = (balanceValue * (KIBOR+MGMA_TIER_1_RATE_VARIABLE)) / 12;
          }
           if((m>(12*MGMA_FIXED_RATE_YEARS)) && form.housingScheme === "Mera Ghar Mera Ashiana" && form.tier === "Tier 2"){
            console.log("hiheowe")
            console.log(m)
            const KIBOR = Kibor
            rent = (balanceValue * (KIBOR+MGMA_TIER_2_RATE_VARIABLE)) / 12;
          }
          if((m>(tenureYears*RAG_FIXED_RATE_YEARS)) && form.pricingScheme === "Fixed Rate (5 year PKRV)" && form.bankingType === "Non Lien"){
            if(form.repricingFrequency === "1 Year (KIBOR)"){
              rent = (balanceValue * (Kibor + RAG_NON_LIEN_RE_PRICING_FIXED_RATE_KIBOR))/12
            }
            else if(form.repricingFrequency === "5 Year (PKRV)"){
              rent = (balanceValue * (PKRV_FIVE_YEARS + RAG_NON_LIEN_RE_PRICING_FIXED_RATE_PKRV))/12
            }
          }

          if((m>(tenureYears*RAG_FIXED_RATE_YEARS)) && form.pricingScheme === "Fixed Rate (5 year PKRV)" && form.bankingType === "Lien"){
            if(form.repricingFrequency === "1 Year (KIBOR)"){
              rent = (balanceValue * (Kibor + RAG_LIEN_RE_PRICING_FIXED_RATE_KIBOR))/12
            }
            else if(form.repricingFrequency === "5 Year (PKRV)"){
              rent = (balanceValue * (PKRV_FIVE_YEARS + RAG_LIEN_RE_PRICING_FIXED_RATE_PKRV))/12
            }
          }
          




      const monthlyPayment = rent + unitPrice + takaful;

      balanceValue -= unitPrice;
      balanceUnits -= 1;

      

      rows.push({
        month: m,
        rent,
        unitPrice,
        takaful,
        monthlyPayment,
        balanceValue: Math.max(balanceValue, 0),
        balanceUnits: Math.max(balanceUnits, 0),
      });
    }
}

    return rows;
}

//For Builder (Construction), Renovation, Replacement(Conventional)
function generateBuilderConstructionSchedule(
  financing: number,
  annualRate: number,
  takafulRate: number,
  totalUnits: number,
  trancheCount: number,
  tenureYears: number
): ScheduleRow1[] {

  const rows: ScheduleRow1[] = [];

  const trancheAmount = financing / trancheCount;

  let balanceValue = 0;
  let balanceUnits = totalUnits;
  const plan = form.paymentPlan

  /* ================= TRANCHE MONTH MAP ================= */
  const trancheMonthMap = new Map<number, number>();

  for (let t = 0; t < trancheCount; t++) {
    let month = 0;
    if (t === 0) month = 0;
    else if (t === 1) month = 4;
    else month = 4 + (t - 1) * 3;
    trancheMonthMap.set(month, t + 1);
  }

  let unitPrice = balanceValue/balanceUnits
  const emiPayment =
  Math.round(
    financing *
      ((annualRate / 12) /
        (1 - Math.pow(1 + annualRate / 12, -totalUnits)))
  );

  /* ================= MONTHLY LOOP ================= */
  for (let m = 0; m <= tenureYears * 12; m++) {
    let value = 0;
    let rent: number | null = null;
    let takaful: number | null = null;
    //let unitPrice: number | 0;
    let monthlyPayment: number | null = null;
    let tranche: number | undefined;
    let trancheAmountRow: number | undefined;

    

    if(trancheCount == 1){
        value = 12;
    }
    else if(trancheCount == 2){
        value = 15
    }
    else if(trancheCount == 3){
        value = 18
    }
    else if( trancheCount == 4){
        value = 21
    }

    /* ---- Tranche Injection ---- */
    if (trancheMonthMap.has(m)) {
      tranche = trancheMonthMap.get(m);
      trancheAmountRow = trancheAmount;
      balanceValue += trancheAmount;
    }
     if(plan === "SMI" && m>=((tenureYears*12)/2+1) &&Number(form.category !="Replacement")){
            
            
            if(m==((tenureYears*12)/2)+1){
                unitPrice*=2;
            }
            balanceUnits--;
        }

       if(plan === "SMI" && m>((((tenureYears*12)-12)/2)+12) &&Number(form.category ==="Replacement")){
            console.log("SMI Enter")
            console.log(((((tenureYears*12)-12)/2)+13));
            
            if(m==((((tenureYears*12)-12)/2)+12)+1){
                unitPrice*=2;
            }
            balanceUnits--;
        }
        let principal;
         
      
        

        // if(plan === "SMI" && m>=((tenureYears*12)/2+1) &&Number(form.c)){
            
            
        //     if(m==((tenureYears*12)/2)+1){
        //         unitPrice*=2;
        //     }
        //     balanceUnits--;
        // }  

      if (m > 1) {
        rent = (balanceValue * annualRate) / 12;
        takaful = (balanceValue * takafulRate) / 12;
      }

    /* ---- Rent only (first 12 months) ---- */
    if (m > 0 && m <= value) {
      rent = (balanceValue * annualRate) / 12;
      takaful = (balanceValue * takafulRate) / 12;
      monthlyPayment = rent + takaful;
    }

    /* ---- Rent + Unit Purchase (after 12 months) ---- */
    if (m > value && balanceUnits > 0 ) {
      
      console.log(m)
      rent = (balanceValue * annualRate) / 12;
      takaful = (balanceValue * takafulRate) / 12;
      if(plan === "EMI"){
        monthlyPayment = monthlyPayment = (Math.round(financing*((annualRate/12)/(1-(1+(annualRate/12))**(-totalUnits)))))+takaful;
        principal = monthlyPayment - rent-takaful;
        balanceValue = balanceValue-principal;
        unitPrice = 1;

         if((m>(12*MGMA_FIXED_RATE_YEARS)) && form.housingScheme === "Mera Ghar Mera Ashiana" && form.tier === "Tier 1"){
            console.log("hiheowe")
            console.log(m)
            const KIBOR = Kibor
            rent = (balanceValue * (KIBOR+MGMA_TIER_1_RATE_VARIABLE)) / 12;
          }
           if((m>(12*MGMA_FIXED_RATE_YEARS)) && form.housingScheme === "Mera Ghar Mera Ashiana" && form.tier === "Tier 2"){
            console.log("hiheowe")
            console.log(m)
            const KIBOR = Kibor
            rent = (balanceValue * (KIBOR+MGMA_TIER_2_RATE_VARIABLE)) / 12;
          }
          if((m>(tenureYears*RAG_FIXED_RATE_YEARS)) && form.pricingScheme === "Fixed Rate (5 year PKRV)" && form.bankingType === "Non Lien"){
            if(form.repricingFrequency === "1 Year (KIBOR)"){
              rent = (balanceValue * (Kibor + RAG_NON_LIEN_RE_PRICING_FIXED_RATE_KIBOR))/12
            }
            else if(form.repricingFrequency === "5 Year (PKRV)"){
              rent = (balanceValue * (PKRV_FIVE_YEARS + RAG_NON_LIEN_RE_PRICING_FIXED_RATE_PKRV))/12
            }
          }
          if((m>(tenureYears*RAG_FIXED_RATE_YEARS)) && form.pricingScheme === "Fixed Rate (5 year PKRV)" && form.bankingType === "Lien"){
            if(form.repricingFrequency === "1 Year (KIBOR)"){
              rent = (balanceValue * (Kibor + RAG_LIEN_RE_PRICING_FIXED_RATE_KIBOR))/12
            }
            else if(form.repricingFrequency === "5 Year (PKRV)"){
              rent = (balanceValue * (PKRV_FIVE_YEARS + RAG_LIEN_RE_PRICING_FIXED_RATE_PKRV))/12
            }
          }

      }
      


      if((m<(((((tenureYears*12)-12)/2)+12)+1) && Number(form.category === "Replacement"))|| plan === "UMI" ) {
        console.log("Entering")
        unitPrice = balanceValue / balanceUnits;
      }
      else if((m<(((tenureYears*12)/2)+1)) && ((Number(form.category === "Builder (Construction)")) || (Number(form.category === "Renovation")))){
        console.log(m);
        unitPrice = balanceValue / balanceUnits;
      }

      if(plan!="EMI"){

        
      monthlyPayment = rent + takaful + unitPrice;
      balanceValue -= unitPrice;
      balanceUnits -= 1;
      }
      // if(m>120 && form.housingScheme === "Mera Ghar Mera Ashiana"){
      //   const KIBOR = Kibor
      //    rent = (balanceValue * (KIBOR+0.03)) / 12;
      // }

       if((m>(12*MGMA_FIXED_RATE_YEARS)) && form.housingScheme === "Mera Ghar Mera Ashiana" && form.tier === "Tier 1"){
            console.log("hiheowe")
            console.log(m)
            const KIBOR = Kibor
            rent = (balanceValue * (KIBOR+MGMA_TIER_1_RATE_VARIABLE)) / 12;
          }
           if((m>(12*MGMA_FIXED_RATE_YEARS)) && form.housingScheme === "Mera Ghar Mera Ashiana" && form.tier === "Tier 2"){
            console.log("hiheowe")
            console.log(m)
            const KIBOR = Kibor
            rent = (balanceValue * (KIBOR+MGMA_TIER_2_RATE_VARIABLE)) / 12;
          }
          if((m>(tenureYears*RAG_FIXED_RATE_YEARS)) && form.pricingScheme === "Fixed Rate (5 year PKRV)" && form.bankingType === "Non Lien"){
            if(form.repricingFrequency === "1 Year (KIBOR)"){
              rent = (balanceValue * (Kibor + RAG_NON_LIEN_RE_PRICING_FIXED_RATE_KIBOR))/12
            }
            else if(form.repricingFrequency === "5 Year (PKRV)"){
              rent = (balanceValue * (PKRV_FIVE_YEARS + RAG_NON_LIEN_RE_PRICING_FIXED_RATE_PKRV))/12
            }
          }
          if((m>(tenureYears*RAG_FIXED_RATE_YEARS)) && form.pricingScheme === "Fixed Rate (5 year PKRV)" && form.bankingType === "Lien"){
            if(form.repricingFrequency === "1 Year (KIBOR)"){
              rent = (balanceValue * (Kibor + RAG_LIEN_RE_PRICING_FIXED_RATE_KIBOR))/12
            }
            else if(form.repricingFrequency === "5 Year (PKRV)"){
              rent = (balanceValue * (PKRV_FIVE_YEARS + RAG_LIEN_RE_PRICING_FIXED_RATE_PKRV))/12
            }
          }
    }

    if(plan === "EMI"){
       rows.push({
      month: m,
      tranche,
      trancheAmount: trancheAmountRow,
      rent,
      principal,
      unitPrice,
      takaful,
      monthlyPayment,
      balanceValue: Math.max(balanceValue, 0),
      balanceUnits:Math.max(balanceUnits, 0),
    });

    }
    else{
       rows.push({
      month: m,
      tranche,
      trancheAmount: trancheAmountRow,
      rent,
      unitPrice,
      takaful,
      monthlyPayment,
      balanceValue: Math.max(balanceValue, 0),
      balanceUnits: Math.max(balanceUnits, 0),
    });
    }

   
  }

  return rows;
}

//For Builder (Land Purchase & Construction)
function generateBuilderPurchaseSchedule(
  financing: number,
  annualRate: number,
  takafulRate: number,
  totalUnits: number,
  trancheCount: number,
  tenureYears: number
): ScheduleRow1[] {

  const rows: ScheduleRow1[] = [];

  const trancheAmount = financing / 2;
  

  let balanceValue = trancheAmount;
  let balanceUnits = totalUnits;
  // let unitPrice = balanceValue/balanceUnits

  /* ================= TRANCHE MONTH MAP ================= */
  const trancheMonthMap = new Map<number, number>();

  for (let t = 0; t < trancheCount; t++) {
    let month = 0;
    if (t === 0) month = 0;
    else if (t === 1) month = 4;
    else month = 4 + (t - 1) * 3;

    trancheMonthMap.set(month, t + 1);
  }

   let unitPrice = 0
    const KIBOR = Kibor

  /* ================= MONTHLY LOOP ================= */
  for (let m = 0; m <= tenureYears * 12; m++) {

    let value = 0;

    let rent: number | null = null;
    let takaful: number | null = null;
    //let unitPrice=
    let monthlyPayment: number | null = null;

    let tranche: number | undefined;
    let trancheAmountRow: number | undefined;

    //trancheAmountRow = trancheAmount;

    if(trancheCount == 1){
        value = 12;
    }
    else if(trancheCount == 2){
        value = 15
    }
    else if(trancheCount == 3){
        value = 18
    }
    else if( trancheCount == 4){
        value = 21
    }

    /* ---- Tranche Injection ---- */
    if (trancheMonthMap.has(m)) {
      tranche = trancheMonthMap.get(m);
      trancheAmountRow = trancheAmount;
    //   if(trancheCount == 2){
    //     trancheAmountRow = financing/2
    //   }
      //balanceValue = trancheAmount;
    }
     if(form.paymentPlan === "SMI" && (m>=(((tenureYears*12)/2)+1) )){
            console.log(form.paymentPlan)
            console.log("Hello");
            console.log(m);
            
            if(m==((tenureYears*12)/2)+1){
                unitPrice*=2;
            }
            balanceUnits--;
        }
      
    
    if((m==4 ||  m == 7 || m == 10) && trancheMonthMap.has(m)){
        trancheAmountRow=trancheAmount/(trancheCount-1)
        balanceValue +=trancheAmountRow;
    }



    /* ---- Rent only (first 12 months) ---- */
    if (m > 0 && m <= value) {
      console.log("19th month");
      console.log(m);
      rent = (balanceValue * annualRate) / 12;
      takaful = (balanceValue * takafulRate) / 12;
      monthlyPayment = rent + takaful;
    }

    let principal
     

    /* ---- Rent + Unit Purchase (after 12 months) ---- */
    if (m > value && balanceUnits > 0) {
      console.log("After 19th month");
      console.log(m);
      //console.log("m = ",m);
      rent = (balanceValue * annualRate) / 12;
      takaful = (balanceValue * takafulRate) / 12;


      if(form.paymentPlan === "EMI"){
        monthlyPayment = (Math.round(financing*((annualRate/12)/(1-(1+(annualRate/12))**(-totalUnits)))))+takaful;
        principal = monthlyPayment - rent-takaful;
        balanceValue = balanceValue-principal;
        unitPrice=1

      }

      if(((m<(((tenureYears*12)/2)+1)) && form.paymentPlan === "SMI") || (form.paymentPlan === "UMI")){
        console.log(m);
        unitPrice = balanceValue / balanceUnits;
      }
      //unitPrice = balanceValue/balanceUnits

      if(form.paymentPlan!="EMI"){

      

      //unitPrice = balanceValue / balanceUnits;
      monthlyPayment = rent + takaful + unitPrice;

      balanceValue -= unitPrice;
      balanceUnits -= 1;
      }
        // if(m>120 && form.housingScheme === "Mera Ghar Mera Ashiana"){
       
        //  rent = (balanceValue * (KIBOR+0.03)) / 12;
        // }
        // if(m>60 && form.rateScheme === "Fixed Rate"){
        //   if(form.bankingType === "Non Lien"){
        //      rent = (balanceValue * (KIBOR+0.015)) / 12;
        //   }
        //   else if(form.bankingType === "Lien"){
        //     rent = (balanceValue * (KIBOR)) / 12;
        //   }
        // }

        if((m>(12*MGMA_FIXED_RATE_YEARS)) && form.housingScheme === "Mera Ghar Mera Ashiana" && form.tier === "Tier 1"){
            console.log("hiheowe")
            console.log(m)
            const KIBOR = Kibor
            rent = (balanceValue * (KIBOR+MGMA_TIER_1_RATE_VARIABLE)) / 12;
          }
           if((m>(12*MGMA_FIXED_RATE_YEARS)) && form.housingScheme === "Mera Ghar Mera Ashiana" && form.tier === "Tier 2"){
            console.log("hiheowe")
            console.log(m)
            const KIBOR = Kibor
            rent = (balanceValue * (KIBOR+MGMA_TIER_2_RATE_VARIABLE)) / 12;
          }
          if((m>(tenureYears*RAG_FIXED_RATE_YEARS)) && form.pricingScheme === "Fixed Rate (5 year PKRV)" && form.bankingType === "Non Lien"){
            if(form.repricingFrequency === "1 Year (KIBOR)"){
              rent = (balanceValue * (Kibor + RAG_NON_LIEN_RE_PRICING_FIXED_RATE_KIBOR))/12
            }
            else if(form.repricingFrequency === "5 Year (PKRV)"){
              rent = (balanceValue * (PKRV_FIVE_YEARS + RAG_NON_LIEN_RE_PRICING_FIXED_RATE_PKRV))/12
            }
          }
          if((m>(tenureYears*RAG_FIXED_RATE_YEARS)) && form.pricingScheme === "Fixed Rate (5 year PKRV)" && form.bankingType === "Lien"){
            if(form.repricingFrequency === "1 Year (KIBOR)"){
              rent = (balanceValue * (Kibor + RAG_LIEN_RE_PRICING_FIXED_RATE_KIBOR))/12
            }
            else if(form.repricingFrequency === "5 Year (PKRV)"){
              rent = (balanceValue * (PKRV_FIVE_YEARS + RAG_LIEN_RE_PRICING_FIXED_RATE_PKRV))/12
            }
          }

    }
    if(form.paymentPlan !="EMI"){

    
    rows.push({
      month: m,
      tranche,
      trancheAmount: trancheAmountRow,
      rent,
      unitPrice,
      takaful,
      monthlyPayment,
      balanceValue: Math.max(balanceValue, 0),
      balanceUnits: Math.max(balanceUnits, 0),
    });
    }
    else{
       rows.push({
      month: m,
      tranche,
      trancheAmount: trancheAmountRow,
      rent,
      principal,
      unitPrice,
      takaful,
      monthlyPayment,
      balanceValue: Math.max(balanceValue, 0),
      balanceUnits: Math.max(balanceUnits, 0),
    });
    }
  }

  return rows;
}



  /* ================= SELECT SCHEDULE ================= */

  const schedule =
    form.category === "Buyer"
      ? generateBuyerSchedule()
      : form.category === "Builder (Construction)"
      ? generateBuilderConstructionSchedule(
          financing,
          annualRate,
          takafulRate,
          result.units,
          Number(form.tranches),
          tenureYears
         
        )
        : form.category === "Builder (Land Purchase & Construction)"
        ? generateBuilderPurchaseSchedule(
          financing,
          annualRate,
          takafulRate,
          result.units,
          Number(form.tranches),
          tenureYears
         
        )
        : form.category === "Renovation"
        ? generateBuilderConstructionSchedule(
          financing,
          annualRate,
          takafulRate,
          result.units,
          Number(form.tranches),
          tenureYears
         
        )
        : (form.category === "Replacement" && form.ReplacementFor === "Conventional")
        ?generateBuilderConstructionSchedule(
          financing,
          annualRate,
          takafulRate,
          result.units,
          Number(form.tranches),
          tenureYears
         
        )
         : (form.category === "Replacement" && form.ReplacementFor === "Islamic")
        ?generateBuyerSchedule(
          
         
        )
      : [];


  /* ================= TOTALS ================= */

  const totals = schedule.reduce(
    (acc, row: any) => {
      if (row.month === 0) return acc;
      acc.rent += row.rent ?? 0;
      acc.unitPrice += row.unitPrice ?? 0;
      acc.takaful += row.takaful ?? 0;
      acc.monthlyPayment += row.monthlyPayment ?? 0;
      return acc;
    },
    { rent: 0, unitPrice: 0, takaful: 0, monthlyPayment: 0 }
  );
  const isBuilder =   form.category === "Builder (Construction)" ||
  form.category === "Builder (Land Purchase & Construction)" ||
  form.category === "Renovation";
  /* ================= UI ================= */

return (
  <div className="min-h-screen bg-white p-6 flex flex-col items-center">

    {/* Image above card */}
    {form.housingScheme === "Meezan Roshan Apna Ghar" && (
    <img
      src="/RAG_Housing_-removebg-preview.png"
      alt="Header"
      className="mb-8 w-70 object-contain"
    />)}
     {/* {form.housingScheme === "Mera Ghar Mera Ashiana" && (
    <img
      src="/MGMA.png"
      alt="Header"
      className="mb-8 w-100 object-contain"
    />)} */}
     {form.housingScheme === "Meezan Easy Home Plan" && (
    <img
      src="/Easy Home.png"
      alt="Header"
      className="mb-8 w-70 object-contain"
    />)}
    

    {/* Main Card */}
    <div className="bg-white max-w-7xl w-full rounded-3xl shadow-2xl p-10 border">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-3xl font-extrabold text-[rgb(112,30,125)]">
            {form.housingScheme}
          </h1>
          <p className="text-gray-600 text-lg mt-2">
            {form.paymentPlan} Payment Plan Summary
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => {
              const dataToSave = { form, result, annualRate };
              localStorage.setItem("eligibilityData", JSON.stringify(dataToSave));
              router.push("/check-eligibility");
            }}
            className="px-5 py-2.5 rounded-lg border font-semibold transition"
            style={{
              borderColor: "rgb(112,30,125)",
              color: "rgb(112,30,125)",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(112,30,125)";
              e.currentTarget.style.color = "white";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "rgb(112,30,125)";
            }}
          >
            Check Eligibility
          </button>

          <button
            onClick={handlePrintPDF}
            className="px-5 py-2.5 rounded-lg text-white font-semibold transition"
            style={{ backgroundColor: "rgb(112,30,125)" }}
          >
            Print
          </button>
        </div>
      </div>

      {/* SUMMARY */}
      <div id="pdf-content">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <SummaryCard title="Financing Overview">
            <SummaryRow label="Property Price" value={propertyPrice} />
            <SummaryRow label="Customer Share" value={customerShare} />
            <SummaryRow label="Bank Share" value={financing} />
            <SummaryRow
              label="Profit Rate"
              value={`${(annualRate * 100).toFixed(2)} %`}
            />
            <SummaryRow label="Tenure (Years)" value={`${tenureYears}`} />

            {form.housingScheme === "Meezan Roshan Apna Ghar" ? (
              <SummaryRow label="Segment" value={form.roshanSegment} />
            ) : form.housingScheme === "Mera Ghar Mera Ashiana" ? (
              <SummaryRow label="Category" value={form.category} />
            ) : (
              <SummaryRow label="Segment" value={form.segment} />
            )}

            <SummaryRow label="Takaful Contribution" value="0.298%" />
          </SummaryCard>

          <SummaryCard title="Payment Breakdown">
            <SummaryRow label="Total Units" value={result.units} />
            <SummaryRow label="Unit Sale Price" value={result.unitSalePrice} />
            {form.paymentPlan!=="EMI" && (
              <>
               <SummaryRow label="Monthly Rent Per Unit" value={result.monthlyRentPerUnit} />
              <SummaryRow label="Total Starting Rent" value={result.totalStartingRent} />
              </>
            )}
            {/* <SummaryRow label="Monthly Rent Per Unit" value={result.monthlyRentPerUnit} />
            <SummaryRow label="Total Starting Rent" value={result.totalStartingRent} /> */}
            <SummaryRow label="Starting Month Payment" value={result.startingMonthPayment} />

            {form.housingScheme === "Meezan Roshan Apna Ghar" ? (
              <SummaryRow
                label="Type"
                value={`${form.bankingType} (${form.paymentPlan})`}
              />
            ) : form.housingScheme === "Mera Ghar Mera Ashiana" ? (
              <SummaryRow
                label="Tier"
                value={`${form.tier} (${form.paymentPlan})`}
              />
            ) : (
              <SummaryRow
                label="Category"
                value={`${form.category} (${form.paymentPlan})`}
              />
            )}
          </SummaryCard>
        </div>

        {/* TABLE */}
        <div className="mt-16 overflow-x-auto w-full">
          <table className="min-w-full text-center text-base md:text-lg">
            <thead style={{ backgroundColor: "rgb(112,30,125)" }} className="text-white">
              <tr>
                <th className="px-4 py-3">Month</th>
                {(form.category === "Builder (Construction)" ||
                  form.category === "Builder (Land Purchase & Construction)" ||
                  form.category === "Renovation") && (
                  <>
                    <th className="px-4 py-3">Tranche</th>
                    <th className="px-4 py-3">Tranche Amount</th>
                  </>
                )}
                <th className="px-4 py-3">Rent</th>
                {form.paymentPlan === "EMI" && <th className="px-4 py-3">Principal</th>}
                <th className="px-4 py-3">Unit Price</th>
                <th className="px-4 py-3">Takaful</th>
                <th className="px-4 py-3">Monthly Payment</th>
                <th className="px-4 py-3">Balance Value</th>
                {form.paymentPlan!=="EMI" &&
                <th className="px-4 py-3">Balance Units</th>}
                
              </tr>
            </thead>

            <tbody>
              {schedule.map((row: any, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="px-4 py-2">{row.month}</td>
                  {(form.category === "Builder (Construction)" ||
                    form.category === "Builder (Land Purchase & Construction)" ||
                    form.category === "Renovation") && (
                    <>
                      <td className="px-4 py-2">{row.tranche ?? " "}</td>
                      <td className="px-4 py-2">{row.trancheAmount?.toLocaleString() ?? " "}</td>
                    </>
                  )}
                  <td className="px-4 py-2">{row.rent ? Math.round(row.rent).toLocaleString() : " "}</td>
                  {form.paymentPlan === "EMI" && (
                    <td className="px-4 py-2">{row.principal ? Math.round(row.principal).toLocaleString() : " "}</td>
                  )}
                  <td className="px-4 py-2">{row.unitPrice ? Math.round(row.unitPrice).toLocaleString() : " "}</td>
                  <td className="px-4 py-2">{row.takaful ? Math.round(row.takaful).toLocaleString() : " "}</td>
                  <td className="px-4 py-2 font-semibold">{row.monthlyPayment ? Math.round(row.monthlyPayment).toLocaleString() : " "}</td>
                  <td className="px-4 py-2">{Math.round(row.balanceValue).toLocaleString()}</td>
                 {form.paymentPlan !== "EMI" && (
  <td className="px-4 py-2">{row.balanceUnits}</td>
)}
                </tr>
              ))}

              <tr style={{ backgroundColor: "rgb(112,30,125)" }} className="text-white font-bold text-lg">
                <td className="px-4 py-3">Total</td>
                {isBuilder && <td></td>}
                {isBuilder && <td></td>}
                <td className="px-4 py-3">{Math.round(totals.rent).toLocaleString()}</td>
                <td className="px-4 py-3">{Math.round(totals.unitPrice).toLocaleString()}</td>
                <td className="px-4 py-3">{Math.round(totals.takaful).toLocaleString()}</td>
                <td className="px-4 py-3">{Math.round(totals.monthlyPayment).toLocaleString()}</td>
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3"></td>
              </tr>
            </tbody>
          </table>
        </div>
         </div>

        <button
          onClick={() => router.push("./")}
          className="mt-12 w-full text-white py-3 rounded-xl font-semibold"
          style={{ backgroundColor: "rgb(112,30,125)" }}
        >
          Back to Calculator
        </button>
     
    </div>
  </div>
);}

/* ================= UI COMPONENTS ================= */

function SummaryCard({ title, children }: any) {
  return (
    <div className="bg-[#f7f5fb] rounded-2xl p-6 shadow-md">
      <h2 className="text-xl font-bold text-[#2d1457] mb-4 border-b pb-2">
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function SummaryRow({ label, value }: any) {
  return (
    <div className="flex justify-between items-center bg-white px-4 py-3 rounded-xl">
      <span className="text-sm">{label}</span>
      <span className="font-semibold">
        {typeof value === "number"
          ? `Rs. ${Math.round(value).toLocaleString()}`
          : value}
      </span>
    </div>
  );
}








































// function generateBuilderConstructionSchedule(
//   financing: number,
//   annualRate: number,
//   takafulRate: number,
//   totalUnits: number,
//   trancheCount: number,
//   tenureYears: number
// ): ScheduleRow1[] {

//   const rows: ScheduleRow1[] = [];

//   const trancheAmount = financing / trancheCount;

//   let balanceValue = 0;
//   let balanceUnits = totalUnits;
//   const plan = form.paymentPlan

//   /* ================= TRANCHE MONTH MAP ================= */
//   const trancheMonthMap = new Map<number, number>();

//   for (let t = 0; t < trancheCount; t++) {
//     let month = 0;
//     if (t === 0) month = 0;
//     else if (t === 1) month = 4;
//     else month = 4 + (t - 1) * 3;
//     trancheMonthMap.set(month, t + 1);
//   }
 


//   let unitPrice = balanceValue/balanceUnits
//   const emiPayment =
//   Math.round(
//     financing *
//       ((annualRate / 12) /
//         (1 - Math.pow(1 + annualRate / 12, -totalUnits)))
//   );

  
  
  
//   /* ================= MONTHLY LOOP ================= */
//   for (let m = 0; m <= tenureYears * 12; m++) {
//      let value = 0;

//     let rent: number | null = null;
//     let takaful: number | null = null;
//     //let unitPrice: number | 0;
//     let monthlyPayment: number | null = null;

//     let tranche: number | undefined;
//     let trancheAmountRow: number | undefined;

//     rent = (balanceValue * annualRate) / 12;
//   takaful = (balanceValue * takafulRate) / 12;

//   const principal = Math.max(emiPayment - rent, 0);
//   balanceValue = Math.max(balanceValue - principal, 0);


    
    

    
    


//     if(trancheCount == 1){
//         value = 12;
//     }
//     else if(trancheCount == 2){
//         value = 15
//     }
//     else if(trancheCount == 3){
//         value = 18
//     }
//     else if( trancheCount == 4){
//         value = 21
//     }

//     /* ---- Tranche Injection ---- */
//     if (trancheMonthMap.has(m)) {
//       tranche = trancheMonthMap.get(m);
//       trancheAmountRow = trancheAmount;
//       balanceValue += trancheAmount;
//     }
//     if (form.paymentPlan === "EMI") {

//   /* ---- Month 0: Only tranche + balance ---- */
//   if (m === 0) {
//     rows.push({
//       month: m,
//       tranche,
//       trancheAmount: trancheAmountRow,
//       rent: 0,
//       principal: undefined,
//       unitPrice: null,
//       takaful: null,
//       monthlyPayment: null,
//       balanceValue: Math.max(balanceValue, 0),
//       balanceUnits: 0,
//     })
//     continue;
//   }

//   /* ---- Normal EMI Months ---- */
//   // rent = (balanceValue * annualRate) / 12;
//   // takaful = (balanceValue * takafulRate) / 12;

//   // const principal = Math.max(emiPayment - rent, 0);
//   // balanceValue = Math.max(balanceValue - principal, 0);

//   const unitPrice = 1; // 🔒 Always 1 for EMI
//   const monthlyPayment = emiPayment + takaful;

//   rows.push({
//     month: m,
//     tranche,
//     trancheAmount: trancheAmountRow,
//     rent,
//     principal,
//     unitPrice,
//     takaful,
//     monthlyPayment,
//     balanceValue,
//     balanceUnits: "",
//   });

//   continue; // 🔥 prevents SMI/UMI logic
// }



    
//   //   else{

//   //   rows.push({
//   //     month: m,
//   //     rent,
//   //     principal,
//   //     unitPrice: 1,
//   //     takaful,
//   //     monthlyPayment: emiPayment,
//   //     balanceValue: Math.max(balanceValue, 0),
//   //     balanceUnits: "",
//   //   });
//   // }
  

    
//   // }
//      if(plan === "SMI" && m>=((tenureYears*12)/2+1) &&Number(form.category !="Replacement")){
            
            
//             if(m==((tenureYears*12)/2)+1){
//                 unitPrice*=2;
//             }
//             balanceUnits--;
//         }

//        if(plan === "SMI" && m>((((tenureYears*12)-12)/2)+12) &&Number(form.category ==="Replacement")){
//             console.log("SMI Enter")
//             console.log(((((tenureYears*12)-12)/2)+13));
            
//             if(m==((((tenureYears*12)-12)/2)+12)+1){
//                 unitPrice*=2;
//             }
//             balanceUnits--;
//         }
         
      
        

//         // if(plan === "SMI" && m>=((tenureYears*12)/2+1) &&Number(form.c)){
            
            
//         //     if(m==((tenureYears*12)/2)+1){
//         //         unitPrice*=2;
//         //     }
//         //     balanceUnits--;
//         // }  
       
//        if(m == 0){

//        } 

//       if (m > 1) {
//         rent = (balanceValue * annualRate) / 12;
//         takaful = (balanceValue * takafulRate) / 12;
//       }

//     /* ---- Rent only (first 12 months) ---- */
//     if (m > 0 && m <= value) {
//       rent = (balanceValue * annualRate) / 12;
//       takaful = (balanceValue * takafulRate) / 12;
//       monthlyPayment = rent + takaful;
//     }

//     /* ---- Rent + Unit Purchase (after 12 months) ---- */
//     if (m > value && balanceUnits > 0 ) {
      
//       console.log(m)
//       rent = (balanceValue * annualRate) / 12;
//       takaful = (balanceValue * takafulRate) / 12;


//       if((m<(((((tenureYears*12)-12)/2)+12)+1) && Number(form.category === "Replacement"))|| plan === "UMI" ) {
//         console.log("Entering")
//         unitPrice = balanceValue / balanceUnits;
//       }
//       else if((m<(((tenureYears*12)/2)+1)) && ((Number(form.category === "Builder (Construction)")) || (Number(form.category === "Renovation")))){
//         console.log(m);
//         unitPrice = balanceValue / balanceUnits;
//       }

        
//       monthlyPayment = rent + takaful + unitPrice;

//       balanceValue -= unitPrice;
//       balanceUnits -= 1;
//     }

//     // rows.push({
//     //   month: m,
//     //   tranche,
//     //   trancheAmount: trancheAmountRow,
//     //   rent,
//     //   unitPrice,
//     //   takaful,
//     //   monthlyPayment,
//     //   balanceValue: Math.max(balanceValue, 0),
//     //   balanceUnits: Math.max(balanceUnits, 0),
//     // });
//   }

//   return rows;
// }