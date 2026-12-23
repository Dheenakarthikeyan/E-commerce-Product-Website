import React from "react";

import {
  Truck,
  ClipboardCheck,
  CreditCard,
} from "lucide-react";

const CheckoutStepper = ({
  currentStep,
}) => {
  const steps = [
    {
      id: 1,
      title: "Shipping",
      icon: Truck,
    },
    {
      id: 2,
      title: "Confirm Order",
      icon: ClipboardCheck,
    },
    {
      id: 3,
      title: "Payment",
      icon: CreditCard,
    },
  ];

  return (
    <div className="flex items-center justify-center mb-12 overflow-x-auto">
      {steps.map(
        (step, index) => {
          const Icon = step.icon;

          const completed =
            step.id <= currentStep;

          return (
            <React.Fragment
              key={step.id}
            >
              <div className="flex flex-col items-center min-w-[100px]">
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center ${
                    completed
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  <Icon size={25} />
                </div>

                <span
                  className={`mt-3 text-sm font-semibold text-center ${
                    completed
                      ? "text-blue-600"
                      : "text-gray-400"
                  }`}
                >
                  {step.title}
                </span>
              </div>

              {index <
                steps.length - 1 && (
                <div
                  className={`w-16 md:w-32 h-1 mx-2 md:mx-4 ${
                    step.id <
                    currentStep
                      ? "bg-blue-600"
                      : "bg-gray-200"
                  }`}
                />
              )}
            </React.Fragment>
          );
        }
      )}
    </div>
  );
};

export default CheckoutStepper;