import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, Shield, ArrowRight } from "lucide-react";

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  projectName: string;
}

const PricingModal = ({ isOpen, onClose, onSuccess, projectName }: PricingModalProps) => {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setStep("otp");
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }

    // Auto-submit on complete
    if (index === 3 && value) {
      setTimeout(() => {
        onSuccess();
        setStep("phone");
        setPhone("");
        setOtp(["", "", "", ""]);
      }, 800);
    }
  };

  const handleClose = () => {
    onClose();
    setStep("phone");
    setPhone("");
    setOtp(["", "", "", ""]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 backdrop-blur-sm p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="bg-card rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="navy-gradient px-6 py-8 text-center relative">
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-1 text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="w-14 h-14 gold-gradient rounded-xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-7 h-7 text-foreground" />
              </div>
              <h3 className="text-xl font-display font-bold text-primary-foreground">
                Unlock Pricing Details
              </h3>
              <p className="text-primary-foreground/70 text-sm mt-2">
                {projectName}
              </p>
            </div>

            {/* Body */}
            <div className="p-6">
              {step === "phone" ? (
                <form onSubmit={handlePhoneSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Enter your mobile number
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-3 bg-secondary rounded-lg text-sm font-medium text-secondary-foreground">
                        +91
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        placeholder="9876543210"
                        className="flex-1 px-4 py-3 bg-secondary rounded-lg text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        autoFocus
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={phone.length < 10}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-navy-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Get OTP
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-muted-foreground text-center">
                    We'll send a verification code to your number
                  </p>
                </form>
              ) : (
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Enter OTP sent to +91 {phone}
                    </label>
                    <div className="flex items-center justify-center gap-3">
                      {otp.map((digit, i) => (
                        <input
                          key={i}
                          id={`otp-${i}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(i, e.target.value)}
                          className="w-14 h-14 text-center text-xl font-bold bg-secondary rounded-xl text-foreground outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                          autoFocus={i === 0}
                        />
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => setStep("phone")}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors mx-auto block"
                  >
                    ← Change number
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PricingModal;
