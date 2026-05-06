import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, ArrowRight, ShieldCheck, Sparkles, Loader2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import OTPInput from '../components/auth/OTPInput';
import toast from 'react-hot-toast';
import './AuthPage.css';

const AuthPage = () => {
  const [authType, setAuthType] = useState('email'); // 'email' or 'phone'
  const [step, setStep] = useState('input'); // 'input' or 'verify'
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(0);
  
  const { signInWithEmail, signInWithPhone, verifyOtp } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (authType === 'email') {
        await signInWithEmail(email);
        toast.success('OTP sent to your email!');
      } else {
        await signInWithPhone(phone);
        toast.success('OTP sent to your phone!');
      }
      setStep('verify');
      setTimer(60);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (otp) => {
    setLoading(true);
    try {
      await verifyOtp(authType === 'email' ? email : phone, otp, authType);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Left Sidebar - Premium Branding */}
      <div className="auth-sidebar">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
              <ShieldCheck className="text-white w-7 h-7" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Smart Finance</h1>
          </div>
          
          <h2 className="text-5xl font-extrabold text-white mb-6 leading-tight">
            Manage your wealth <br />
            <span className="text-primary">with intelligence.</span>
          </h2>
          
          <p className="text-text-dim text-lg max-w-md mb-10">
            The next generation of personal finance. Secure, automated, and designed for your future.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Sparkles, text: 'AI Insights' },
              { icon: ShieldCheck, text: 'Bank Grade' },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="glass p-4 rounded-2xl flex items-center gap-3"
              >
                <item.icon className="text-primary w-5 h-5" />
                <span className="text-sm font-medium text-white">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
      </div>

      {/* Right Content - Auth Flow */}
      <div className="auth-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="auth-card"
          >
            {step === 'input' ? (
              <>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Welcome Back</h3>
                  <p className="text-text-dim">Choose your preferred login method</p>
                </div>

                <div className="flex p-1 bg-white/5 rounded-xl mb-8">
                  <button
                    onClick={() => setAuthType('email')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      authType === 'email' ? 'bg-primary text-white shadow-lg' : 'text-text-dim hover:text-white'
                    }`}
                  >
                    <Mail size={18} /> Email
                  </button>
                  <button
                    onClick={() => setAuthType('phone')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      authType === 'phone' ? 'bg-primary text-white shadow-lg' : 'text-text-dim hover:text-white'
                    }`}
                  >
                    <Phone size={18} /> Phone
                  </button>
                </div>

                <form onSubmit={handleSendOtp} className="space-y-6">
                  {authType === 'email' ? (
                    <div>
                      <label className="block text-sm font-medium text-text-dim mb-2 ml-1">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        className="glass-input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-text-dim mb-2 ml-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        className="glass-input"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  )}

                  <button type="submit" disabled={loading} className="auth-btn">
                    {loading ? <Loader2 className="animate-spin" /> : (
                      <>Continue <ArrowRight size={20} /></>
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center">
                <button
                  onClick={() => setStep('input')}
                  className="flex items-center gap-2 text-text-dim hover:text-white transition-colors mb-6 mx-auto text-sm"
                >
                  <ArrowLeft size={16} /> Change {authType}
                </button>

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Verify OTP</h3>
                  <p className="text-text-dim">
                    Sent to {authType === 'email' ? email : phone}
                  </p>
                </div>

                <OTPInput onComplete={handleVerifyOtp} />

                <div className="mt-8">
                  <p className="text-text-dim text-sm mb-4">Didn't receive the code?</p>
                  <button
                    disabled={timer > 0 || loading}
                    onClick={handleSendOtp}
                    className="text-primary font-semibold hover:underline disabled:opacity-50 disabled:no-underline"
                  >
                    {timer > 0 ? `Resend in ${timer}s` : 'Resend Code'}
                  </button>
                </div>
                
                {loading && (
                  <div className="mt-6 flex justify-center">
                    <Loader2 className="animate-spin text-primary w-8 h-8" />
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AuthPage;
