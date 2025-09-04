import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import logo from '@/assets/logo.png';
import loginHero from "@/assets/login-bg.png";
import { toast } from "sonner"

const BASE_API = import.meta.env.VITE_BASE_API;

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${BASE_API}/Account/Login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        throw new Error("فشل تسجيل الدخول، برجاء التأكد من البيانات");
      }

      const data = await res.json();

      if (data.role === "Admin") {
        toast.error("لا يمكن الدخول بحساب ادمن");
        return;
      }
      login(data);

      toast.success("تم تسجيل الدخول بنجاح")
      navigate("/dashboard");

    } catch (err: any) {
      setError(err.message || "حدث خطأ أثناء تسجيل الدخول");
      toast.error(err.message || "حدث خطأ أثناء تسجيل الدخول");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const formVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  const socialVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.3 + i * 0.2, duration: 0.5 } }),
  };

  return (
    <div className="min-h-screen bg-background-dark flex flex-col lg:flex-row relative">

      {/* Right Side - Image */}
      <motion.div
        className="hidden lg:flex flex-1 items-center justify-center p-8 bg-cover bg-center "
        style={{ backgroundImage: `url(${loginHero})` }}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1, transition: { duration: 1 } }}
      />


      {/* Left Side - Form */}
      <motion.div
        className="flex-1 flex items-center justify-center px-6 py-12 "
        initial="hidden"
        animate="visible"
        variants={formVariants}
      >
        <div className="w-full max-w-md space-y-8 ">
          {/* Logo */}
          <Link to="/" className=" flex justify-center">
            <img src={logo} alt="ITR Education" className="rounded-full mb-8 lg:absolute left-10 top-10" />
          </Link>
          <div className="text-center">
            <h1 className="text-3xl font-arabic-bold text-white mb-2 border-b-4 border-primary inline-block pb-6">
              تسجيل الدخول
            </h1>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-white font-arabic-medium mb-2">الايميل</label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="سجل ايميلك"
                  className="input-field w-full pr-12 bg-white/20 placeholder:text-white"
                  required
                />
                <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-white font-arabic-medium mb-2">كلمة المرور</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="أدخل كلمة المرور"
                  className="input-field w-full pr-12 pl-12 bg-white/20 placeholder:text-white"
                  required
                />
                <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-gray-400 hover:text-primary-light transition-colors font-arabic-medium underline pb-2"
              >
                هل نسيت الرقم السري؟
              </Link>
            </div>

            {/* Login Button */}
            <motion.button
              type="submit"
              className="w-full lg:text-2xl font-bold bg-white text-background-darker hover:bg-gray-100 font-arabic-semibold py-2 px-6 rounded-lg transition-all duration-300 hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              تسجيل الدخول
            </motion.button>

            {/* Or Divider */}
            <div className="flex items-center my-4">
              <div className="flex-1 h-px bg-gray-400"></div>
              <span className="px-12 text-white lg:text-xl">أو</span>
              <div className="flex-1 h-px bg-gray-400"></div>
            </div>

            {/* Social Login */}
            <div className="space-y-3">
              <h3 className="text-center lg:text-2xl p-4">تسجيل الدخول بواسطة</h3>
              {['Google', 'Facebook'].map((social, index) => (
                <motion.button
                  key={social}
                  type="button"
                  className="w-full bg-white text-background-darker hover:bg-gray-100 font-arabic-medium py-3 px-6 rounded-lg flex items-center justify-center space-x-3 rtl:space-x-reverse"
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={socialVariants}
                >
                  <span className="lg:text-2xl font-bold">{social}</span>
                  {social === "Facebook" ?
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    :
                    <svg className="w-5 h-5" viewBox="0 0 24 24"> <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /> <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /> <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /> <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /> </svg>
                  }
                </motion.button>
              ))}
            </div>

            {/* Register Link */}
            <div className="text-center">
              <span className="text-gray-500 lg:text-xl">هل انت لست مشترك؟&nbsp;&nbsp;</span>
              <Link
                to="/register"
                className="lg:text-xl underline hover:text-primary-light transition-colors font-arabic-medium"
              >
                اشتراك
              </Link>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
