import { useState, useRef, useEffect } from "react";
import { Mail, ArrowRight, Shield, Heart, Activity, ArrowLeft, KeyRound } from "lucide-react";
import { useUser } from "@/context/UserContext";
import logo from "@/assets/health-sphere-logo.png";

const OTP_LENGTH = 6;
const MOCK_OTP = "123456";

const LoginScreen = () => {
  const { login } = useUser();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState<"email" | "otp">("email");
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [otpError, setOtpError] = useState("");
  const [resendTimer, setResendTimer] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (step === "otp" && resendTimer > 0) {
      const t = setTimeout(() => setResendTimer((v) => v - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [step, resendTimer]);

  const handleEmailSubmit = () => {
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    setStep("otp");
    setResendTimer(30);
    setTimeout(() => inputRefs.current[0]?.focus(), 100);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setOtpError("");
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
    if (newOtp.every((d) => d !== "") && newOtp.join("") === MOCK_OTP) {
      login(email);
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "Enter") {
      verifyOtp();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pasted) return;
    const newOtp = [...otp];
    for (let i = 0; i < pasted.length; i++) {
      newOtp[i] = pasted[i];
    }
    setOtp(newOtp);
    setOtpError("");
    const nextEmpty = newOtp.findIndex((d) => d === "");
    inputRefs.current[nextEmpty === -1 ? OTP_LENGTH - 1 : nextEmpty]?.focus();
    if (newOtp.every((d) => d !== "") && newOtp.join("") === MOCK_OTP) {
      login(email);
    }
  };

  const verifyOtp = () => {
    const code = otp.join("");
    if (code.length < OTP_LENGTH) {
      setOtpError("Please enter the complete code");
      return;
    }
    if (code === MOCK_OTP) {
      login(email);
    } else {
      setOtpError("Invalid code. Try 123456");
      setOtp(Array(OTP_LENGTH).fill(""));
      inputRefs.current[0]?.focus();
    }
  };

  const handleResend = () => {
    setResendTimer(30);
    setOtp(Array(OTP_LENGTH).fill(""));
    setOtpError("");
    inputRefs.current[0]?.focus();
  };

  const cardStyle = {
    background: "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.65) 100%)",
    backdropFilter: "blur(20px) saturate(1.5)",
    WebkitBackdropFilter: "blur(20px) saturate(1.5)",
    border: "1px solid rgba(255,255,255,0.6)",
    boxShadow: "0 20px 60px hsl(160 84% 39% / 0.08), 0 4px 20px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.8)",
  };

  return (
    <div className="min-h-screen bg-[hsl(150_30%_97%)] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, hsl(160 84% 39% / 0.3), transparent 70%)",
            top: "-10%",
            right: "-10%",
            animation: "float-bg 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, hsl(160 84% 50% / 0.25), transparent 70%)",
            bottom: "-5%",
            left: "-10%",
            animation: "float-bg 10s ease-in-out infinite reverse",
          }}
        />
        <div
          className="absolute w-[200px] h-[200px] rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, hsl(160 84% 45% / 0.3), transparent 70%)",
            top: "40%",
            left: "60%",
            animation: "float-bg 6s ease-in-out infinite 2s",
          }}
        />
        <Heart className="absolute top-[20%] left-[15%] w-6 h-6 text-primary/15" style={{ animation: "float-icon 5s ease-in-out infinite" }} />
        <Activity className="absolute top-[60%] right-[12%] w-8 h-8 text-primary/10" style={{ animation: "float-icon 7s ease-in-out infinite 1s" }} />
        <Heart className="absolute bottom-[25%] left-[70%] w-5 h-5 text-primary/10" style={{ animation: "float-icon 6s ease-in-out infinite 2s" }} />
      </div>

      <style>{`
        @keyframes float-bg {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -30px) scale(1.05); }
        }
        @keyframes float-icon {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.15; }
          50% { transform: translateY(-15px) rotate(10deg); opacity: 0.25; }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="w-full max-w-sm space-y-8 animate-float-up relative z-10">
        {/* Logo */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="relative">
              <img src={logo} alt="Health Sphere" width={88} height={88} className="drop-shadow-lg" />
              <div className="absolute inset-0 rounded-full" style={{ boxShadow: "0 0 40px hsl(160 84% 39% / 0.2)" }} />
            </div>
          </div>
          <div>
            <h1 className="font-display text-4xl font-bold text-[hsl(220_20%_15%)] tracking-tight">
              Health Sphere
            </h1>
            <p className="text-[hsl(220_10%_45%)] text-sm font-body mt-2 tracking-wide">
              Your life-saving emergency companion
            </p>
          </div>
        </div>

        {/* Email Step */}
        {step === "email" && (
          <div className="rounded-3xl p-7 space-y-5" style={cardStyle}>
            <div className="text-center mb-2">
              <h2 className="font-display text-xl font-bold text-[hsl(220_20%_15%)]">Welcome back</h2>
              <p className="text-[hsl(220_10%_50%)] text-xs font-body mt-1">Sign in to access your emergency dashboard</p>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-body font-semibold tracking-wider uppercase text-[hsl(220_10%_40%)]">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(220_10%_55%)]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  onKeyDown={(e) => e.key === "Enter" && handleEmailSubmit()}
                  placeholder="you@example.com"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[hsl(220_20%_96%)] text-[hsl(220_20%_15%)] font-body text-sm placeholder:text-[hsl(220_10%_60%)] focus:outline-none focus:ring-2 focus:ring-[hsl(160_84%_39%/0.4)] focus:bg-white transition-all"
                />
              </div>
              {error && <p className="text-xs text-[hsl(0_80%_55%)] font-body">{error}</p>}
            </div>

            <button
              onClick={handleEmailSubmit}
              className="w-full py-4 rounded-2xl font-display font-bold tracking-wider text-sm text-white flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
              style={{
                background: "linear-gradient(135deg, hsl(160 84% 39%), hsl(160 70% 32%))",
                boxShadow: "0 8px 24px hsl(160 84% 39% / 0.3), 0 2px 8px hsl(160 84% 39% / 0.2)",
              }}
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* OTP Step */}
        {step === "otp" && (
          <div className="rounded-3xl p-7 space-y-5" style={{ ...cardStyle, animation: "slideIn 0.4s ease-out" }}>
            <button
              onClick={() => { setStep("email"); setOtp(Array(OTP_LENGTH).fill("")); setOtpError(""); }}
              className="flex items-center gap-1 text-xs font-body text-[hsl(220_10%_50%)] hover:text-[hsl(220_20%_15%)] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>

            <div className="text-center space-y-2">
              <div className="mx-auto w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, hsl(160 84% 39% / 0.15), hsl(160 84% 39% / 0.05))" }}>
                <KeyRound className="w-6 h-6 text-primary" />
              </div>
              <h2 className="font-display text-xl font-bold text-[hsl(220_20%_15%)]">Verify your email</h2>
              <p className="text-[hsl(220_10%_50%)] text-xs font-body">
                We sent a 6-digit code to<br />
                <span className="font-semibold text-[hsl(220_20%_15%)]">{email}</span>
              </p>
            </div>

            <div className="flex justify-center gap-2.5" onPaste={handleOtpPaste}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  className="w-11 h-13 rounded-xl bg-[hsl(220_20%_96%)] text-center text-lg font-display font-bold text-[hsl(220_20%_15%)] focus:outline-none focus:ring-2 focus:ring-[hsl(160_84%_39%/0.5)] focus:bg-white transition-all"
                />
              ))}
            </div>
            {otpError && <p className="text-xs text-[hsl(0_80%_55%)] font-body text-center">{otpError}</p>}

            <button
              onClick={verifyOtp}
              className="w-full py-4 rounded-2xl font-display font-bold tracking-wider text-sm text-white flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
              style={{
                background: "linear-gradient(135deg, hsl(160 84% 39%), hsl(160 70% 32%))",
                boxShadow: "0 8px 24px hsl(160 84% 39% / 0.3), 0 2px 8px hsl(160 84% 39% / 0.2)",
              }}
            >
              Verify & Continue
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-center text-xs font-body text-[hsl(220_10%_50%)]">
              Didn't get the code?{" "}
              {resendTimer > 0 ? (
                <span className="text-[hsl(220_10%_60%)]">Resend in {resendTimer}s</span>
              ) : (
                <button onClick={handleResend} className="font-semibold text-primary hover:underline">
                  Resend
                </button>
              )}
            </p>

            <p className="text-[10px] text-center font-body text-[hsl(220_10%_60%)]">
              Use code <span className="font-mono font-bold text-primary">123456</span> for demo
            </p>
          </div>
        )}

        {/* Trust Badge */}
        <div className="flex items-center justify-center gap-2 text-[hsl(220_10%_55%)]">
          <Shield className="w-4 h-4" />
          <span className="text-xs font-body tracking-wide">Secure & Encrypted</span>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
