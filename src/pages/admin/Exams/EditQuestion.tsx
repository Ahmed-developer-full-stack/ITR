import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, XCircle } from "lucide-react";
import { toast } from "sonner";

import { useNavigate, useParams, useLocation } from "react-router-dom";

const EditQuestion = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const location = useLocation();


    const questionData = location.state;
    console.log(questionData);

    const [question, setQuestion] = useState({
        type: "text",
        content: "",
        options: ["", "", "", ""],
        correct: 0,
    });

    useEffect(() => {
        if (questionData) {
            setQuestion({
                type: questionData.type || "text",
                content: questionData.content || "",
                options: questionData.options || ["", "", "", ""],
                correct: questionData.correct ?? 0,
            });
        } else {
            toast.error("لم يتم العثور على بيانات السؤال 🚫");
        }
    }, [questionData, navigate]);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setQuestion((prev) => ({ ...prev, [name]: value }));
    };

    const handleOptionChange = (index: number, value: string) => {
        const newOptions = [...question.options];
        newOptions[index] = value;
        setQuestion((prev) => ({ ...prev, options: newOptions }));
    };

    const validate = () => {
        if (!question.content.trim()) return "أدخل نص السؤال أو ارفع صورة";
        if (question.options.some((opt) => !opt.trim()))
            return "من فضلك أدخل جميع الاختيارات";
        return null;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const error = validate();
        if (error) {
            toast.error(error);
            return;
        }
        toast.success("تم تعديل السؤال بنجاح 🎉");
    };

    return (
        <div className="container-custom section-padding mt-16 lg:mt-0">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl max-w-4xl mx-auto p-8"
            >
                <h1 className="text-3xl font-arabic-bold text-primary mb-10 text-center">
                    تعديل السؤال
                </h1>

                <form onSubmit={handleSubmit} className="space-y-10">
                    {/* نوع السؤال */}
                    <div className="card-dark p-6 rounded-xl shadow-md">
                        <h2 className="font-arabic-bold text-lg mb-4 border-b pb-2">نوع السؤال</h2>
                        <div className="flex gap-6">
                            <label className="inline-flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="type"
                                    value="text"
                                    checked={question.type === "text"}
                                    onChange={handleChange}
                                    className="accent-blue-600 w-5 h-5"
                                />
                                <span>نص</span>
                            </label>
                            <label className="inline-flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="type"
                                    value="image"
                                    checked={question.type === "image"}
                                    onChange={handleChange}
                                    className="accent-blue-600 w-5 h-5"
                                />
                                <span>صورة</span>
                            </label>
                        </div>
                    </div>

                    {/* محتوى السؤال */}
                    <div className="card-dark p-6 rounded-xl shadow-md">
                        <h2 className="font-arabic-bold text-lg mb-4 border-b pb-2">محتوى السؤال</h2>
                        {question.type === "text" ? (
                            <input
                                type="text"
                                name="content"
                                value={question.content}
                                onChange={handleChange}
                                className="input-field w-full"
                                placeholder="اكتب نص السؤال هنا"
                            />
                        ) : (
                            <input
                                type="file"
                                name="content"
                                accept="image/*"
                                onChange={(e) =>
                                    setQuestion((prev) => ({
                                        ...prev,
                                        content: e.target.files?.[0]?.name || "",
                                    }))
                                }
                                className="input-field w-full"
                            />
                        )}
                    </div>

                    {/* الاختيارات */}
                    <div className="card-dark p-6 rounded-xl shadow-md">
                        <h2 className="font-arabic-bold text-lg mb-4 border-b pb-2">الاختيارات</h2>
                        <div className="space-y-4">
                            {["أ", "ب", "ج", "د"].map((label, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <input
                                        type="radio"
                                        name="correct"
                                        checked={question.correct === i}
                                        onChange={() => setQuestion((prev) => ({ ...prev, correct: i }))}
                                        className="accent-green-600 w-5 h-5"
                                    />
                                    <input
                                        type="text"
                                        value={question.options[i]}
                                        onChange={(e) => handleOptionChange(i, e.target.value)}
                                        className="input-field w-full"
                                        placeholder={`الإجابة ${label}`}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* الأزرار */}
                    <div className="flex justify-center flex-col lg:flex-row gap-6 pt-4">
                        <button
                            type="submit"
                            className="btn-primary flex items-center gap-2 text-lg px-6 py-3 rounded-xl"
                        >
                            <Save className="w-5 h-5" /> حفظ التعديلات
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate("/exam-questions")}
                            className="btn-outline flex items-center gap-2 text-lg px-6 py-3 rounded-xl"
                        >
                            <XCircle className="w-5 h-5" /> إلغاء
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default EditQuestion;
