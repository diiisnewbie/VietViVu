import { useParams } from "react-router-dom";
import { Stepper, Step, StepLabel } from "@mui/material";
import { useState } from "react";
import { useAuthStore } from "../../stores/useAuthStore";
import { jwtDecode } from "jwt-decode";

import BookingForm from "./BookingForm";
import PaymentStep from "./PaymentStep";
import InvoiceStep from "./InvoiceStep";

interface JwtPayload {
  sub?: string;
  scope?: string;
  exp?: number;
}

export default function BookingStepper() {
  const { tourId } = useParams<{ tourId: string }>();
  const { authenticated, token } = useAuthStore();

  const [activeStep, setActiveStep] = useState<number>(0);
  const [bookingData, setBookingData] = useState<any>(null);
  const [invoiceData, setInvoiceData] = useState<any>(null);

  const userId =
    authenticated && token
      ? (jwtDecode(token) as JwtPayload).sub ?? null
      : null;

  const handleNext = () => setActiveStep((s) => s + 1);
  const handleBack = () => setActiveStep((s) => s - 1);

  return (
    <div className="flex flex-col items-center justify-center  bg-gradient-to-br from-indigo-50 to-blue-50 py-10">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-3xl border border-white/40 backdrop-blur-xl">
        <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
          Đặt Tour
        </h2>

        {/* Stepper */}
        <Stepper
          activeStep={activeStep}
          alternativeLabel
          sx={{
            "& .MuiStepLabel-label": { fontSize: "1rem", fontWeight: 600 },
            "& .MuiStepIcon-root.Mui-active": { color: "#4f46e5" },
            "& .MuiStepIcon-root.Mui-completed": { color: "#16a34a" },
          }}
        >
          {["Thông tin đặt tour", "Thanh toán", "Hóa đơn"].map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Nội dung Step */}
        <div className="mt-10">
          {activeStep === 0 && (
            <BookingForm
              tourId={tourId!}
              userId={userId}
              authenticated={authenticated}
              onBooked={(data) => {
                setBookingData(data);
                handleNext();
              }}
            />
          )}

          {activeStep === 1 && bookingData && (
            <PaymentStep
              booking={bookingData}
              onPaid={(invoice: any) => {
                setInvoiceData(invoice);
                handleNext();
              }}
              onBack={handleBack}
            />
          )}

          {activeStep === 2 && invoiceData && (
            <InvoiceStep invoice={invoiceData} />
          )}
        </div>
      </div>
    </div>
  );
}
