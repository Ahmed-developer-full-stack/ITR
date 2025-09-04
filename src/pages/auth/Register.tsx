import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import logo from '@/assets/logo.png';
import loginHero from "@/assets/login-bg.png";

const BASE_API = import.meta.env.VITE_BASE_API; // 👈 من ملف env

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("كلمات المرور غير متطابقة");
      return;
    }


    setLoading(true);

    try {
      const res = await fetch(`${BASE_API}/Account/Register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userName: formData.name,
          phoneNumber: formData.phoneNumber,
          email: formData.email,
          password: formData.password,
          role: "User"
        })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        throw new Error(errData?.message || "فشل الاشتراك، برجاء المحاولة لاحقاً");
      }

      toast.success("تم الاشتراك بنجاح 🎉");
      navigate("/login");

    } catch (err: any) {
      toast.error(err.message || "حدث خطأ أثناء الاشتراك");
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
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.3 + i * 0.2, duration: 0.5 },
    }),
  };

  return (
    <div className="min-h-screen bg-background-dark flex flex-col lg:flex-row">
      {/* Right Side - Image */}
      <div
        className="hidden lg:flex flex-1 items-center justify-center p-8 bg-cover bg-center"
        style={{ backgroundImage: `url(${loginHero})` }}
      />

      {/* Left Side - Form */}
      <motion.div
        className="flex-1 flex items-center justify-center px-6 py-12"
        initial="hidden"
        animate="visible"
        variants={formVariants}
      >
        <div className="w-full max-w-md space-y-8">
          <Link to="/">
            <img
              src={logo}
              alt="ITR Education"
              className="mx-auto mb-8 lg:absolute left-10 top-10"
            />
          </Link>

          <div className="text-center relative">
            <h1 className="text-3xl font-arabic-bold text-white mb-2 border-b-4 border-primary inline-block pb-4">
              اشتراك
            </h1>
          </div>

          {/* Register Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label className="block text-white font-arabic-medium mb-2">
                الاسم الكامل
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="أدخل اسمك الكامل"
                  className="input-field w-full pr-12 pl-12 bg-white/20 placeholder:text-white"
                  required
                />
                <User className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
            </div>

            {/* Phone Field */}
            <div>
              <label className="block text-white font-arabic-medium mb-2">
                رقم الهاتف
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="أدخل رقم هاتفك"
                  className="input-field w-full pr-12 pl-12 bg-white/20 placeholder:text-white"
                  required
                />
                <Phone className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-white font-arabic-medium mb-2">
                الايميل
              </label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="سجل ايميلك"
                  className="input-field w-full pr-12 pl-12 bg-white/20 placeholder:text-white"
                  required
                />
                <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-white font-arabic-medium mb-2">
                الرقم السري
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="أدخل كلمة مرور قوية"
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

            {/* Confirm Password Field */}
            <div>
              <label className="block text-white font-arabic-medium mb-2">
                تأكيد الرقم السري
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="أعد إدخال كلمة المرور"
                  className="input-field w-full pr-12 pl-12 bg-white/20 placeholder:text-white"
                  required
                />
                <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Register Button */}
            <motion.button
              type="submit"
              disabled={loading}
              className="lg:text-2xl font-bold w-full bg-white text-background-darker hover:bg-gray-100 font-arabic-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 disabled:opacity-50"
              whileHover={{ scale: loading ? 1 : 1.05 }}
              whileTap={{ scale: loading ? 1 : 0.95 }}
            >
              {loading ? "جاري الاشتراك..." : "اشتراك"}
            </motion.button>

            {/* Divider */}
            <div className="flex items-center my-4">
              <div className="flex-1 h-px bg-gray-400"></div>
              <span className="px-12 text-white lg:text-xl">أو</span>
              <div className="flex-1 h-px bg-gray-400"></div>
            </div>

            {/* Social Register */}
            <div className="space-y-3">
              <h3 className="text-center lg:text-2xl p-4">اشتراك بواسطة</h3>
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
                  <span className="lg:text-xl font-bold">{social}</span>
                </motion.button>
              ))}
            </div>

            {/* Login Link */}
            <div className="text-center mt-4">
              <span className="text-gray-500 lg:text-xl"> هل لديك حساب بالفعل؟ </span>
              <Link
                to="/login"
                className="lg:text-xl underline hover:text-primary-light transition-colors font-arabic-medium"
              >
                تسجيل دخول
              </Link>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
