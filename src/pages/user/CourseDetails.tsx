import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Play, BookOpen, CircleDollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const BASE_API = import.meta.env.VITE_BASE_API;
const BASE_API_IMAGES = import.meta.env.VITE_BASE_IMAGES;

const CourseDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { course: courseData } = location.state || {};


  if (!courseData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
        <p className="text-xl font-bold text-gray-700 mb-4">
          لا توجد بيانات للكورس
        </p>
        <Button onClick={() => navigate(-1)} className="bg-primary text-white">
          الرجوع
        </Button>
      </div>
    );
  }

  const handlePurchase = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("لا يوجد صلاحيات للدخول (token مفقود)");
        return;
      }

      const response = await fetch(`${BASE_API}/UserCourse`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ courseId: courseData.id }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(errorData.message || "حدث خطأ أثناء الاشتراك في الكورس");
        return;
      }


      if (courseData.type === 'Paid') {
        // الكورس مدفوع
        const message = encodeURIComponent(
          `السلام عليكم ورحمة الله وبركاته، لو سمحت عايز اشترك في كورس ${courseData.name}`
        );
        const whatsappUrl = `https://wa.me/201114049961?text=${message}`;
        window.open(whatsappUrl, "_blank");
      } else {
        // الكورس مجاني
        toast.success("تم الاشتراك في الكورس المجاني بنجاح");
      }

      navigate("/my-courses");

    } catch (error) {
      console.error(error);
      toast.error("خطأ في الاتصال بالسيرفر");
    }
  };




  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-12">

      <div className='absolute top-24 right-10 text-black  text-xl lg:text-3xl'>
        <h1> تفاصيل الكورس &gt; <span className='text-primary font-bold'>{courseData.name}</span> </h1>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row-reverse w-full max-w-5xl p-4 lg:p-24"
      >
        {/* الصورة */}
        <div className="lg:w-1/2 h-56 sm:h-72 lg:h-auto">
          <img
            src={`${BASE_API_IMAGES}/images/${courseData.imageUrl}`}
            alt={courseData.name}
            className="w-full h-full object-cover lg:rounded-lg"
          />
        </div>

        {/* التفاصيل */}
        <div className="w-full lg:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              {courseData.name}
            </h1>

            <p className="text-gray-700 mb-6 leading-relaxed text-sm sm:text-base">
              {courseData.description || "لا يوجد وصف متاح لهذا الكورس."}
            </p>

            {/* تفاصيل تحت الوصف */}
            <div className="flex flex-wrap items-center gap-6 mb-6">
              <div className="flex items-center gap-2 text-gray-800">
                <BookOpen className="h-5 w-5 text-primary" />
                <span>{courseData.lecturesCount || 0} محاضرة</span>
              </div>
              {courseData.type === 'Paid' && (
                <div className="flex items-center gap-2 text-gray-800 font-semibold">
                  <CircleDollarSign className="h-5 w-5 text-green-600" />
                  <span>{courseData.price} $</span>
                </div>
              )}
            </div>
          </div>

          {/* زر الشراء */}
          <Button
            onClick={handlePurchase}
            className="w-full bg-primary text-white hover:bg-primary/90 h-11 sm:h-12 text-base sm:text-lg mt-4"
          >
            <Play className="h-5 w-5 ml-2" />
            شراء الكورس الآن
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default CourseDetails;
