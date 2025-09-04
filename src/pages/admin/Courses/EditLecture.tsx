import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, XCircle, Folder } from "lucide-react";
import { toast } from "sonner";
import { useNavigate, useLocation, useParams } from "react-router-dom";

const BASE_API = import.meta.env.VITE_BASE_API;

type DriveFolder = { id: string; name: string };

const QUALITIES = ["240", "360", "480", "720", "1080"];

const EditLecture = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { lectureId } = useParams();

    const { lecture: initialLecture } = location.state || {};

    const [folders, setFolders] = useState<DriveFolder[]>([]);
    const [loadingFolders, setLoadingFolders] = useState(false);

    const [lecture, setLecture] = useState<{
        lectureTitle: string;
        lectureDescription: string;
        status: "active" | "inactive";
        price: string;
        driveFolderId: string;
        driveFolderName: string;
        qualities: string[];
    }>({
        lectureTitle: initialLecture?.name || "",
        lectureDescription: initialLecture?.description || "",
        status: initialLecture?.state === "Active" ? "active" : "inactive",
        price: initialLecture?.price?.toString() || "",
        driveFolderId: initialLecture?.folderId || "",
        driveFolderName: initialLecture?.folderName || "",
        qualities:
            initialLecture?.qualities?.map((q: string) => q.replace("P", "")) || [],
    });

    useEffect(() => {
        const fetchFolders = async () => {
            try {
                setLoadingFolders(true);
                const res = await fetch(`${BASE_API}/vod/folders`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                    },
                });
                const data = await res.json();
                if (data?.data) {
                    setFolders(data.data);

                
                    if (initialLecture?.folderId) {
                        const folderExists = data.data.find((f: DriveFolder) => f.id === initialLecture.folderId);
                        if (folderExists) {
                            applySelectedFolder(initialLecture.folderId);
                        }
                    }
                }
            } catch (err) {
                toast.error("حدث خطأ أثناء تحميل المجلدات");
            } finally {
                setLoadingFolders(false);
            }
        };
        fetchFolders();
    }, [initialLecture?.folderId]);


    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;
        setLecture((prev) => ({ ...prev, [name]: value }));
    };

    const toggleQuality = (q: string) => {
        setLecture((prev) => {
            const exists = prev.qualities.includes(q);
            return {
                ...prev,
                qualities: exists
                    ? prev.qualities.filter((x) => x !== q)
                    : [...prev.qualities, q],
            };
        });
    };

    const applySelectedFolder = (folderId: string) => {
        const folder = folders.find((f) => f.id === folderId);
        setLecture((prev) => ({
            ...prev,
            driveFolderId: folder?.id || "",
            driveFolderName: folder?.name || "",
        }));
    };

    const validate = () => {
        if (!lecture.lectureTitle.trim()) return "من فضلك أدخل عنوان المحاضرة";
        if (!lecture.price || Number(lecture.price) < 0)
            return "من فضلك أدخل سعرًا صالحًا";
        if (!lecture.driveFolderId.trim()) return "اختَر مجلد Google Drive";
        if (!lecture.qualities.length) return "اختر جودة واحدة على الأقل";
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const error = validate();
        if (error) {
            toast.error(error);
            return;
        }

        try {
            const payload = {
                Id: initialLecture?.id, // مهم جدًا
                Name: lecture.lectureTitle,
                Price: Number(lecture.price),
                Description: lecture.lectureDescription,
                State: lecture.status === "active" ? "Active" : "InActive",
                FolderId: lecture.driveFolderId,
                FolderName: lecture.driveFolderName,
                CourseId: initialLecture?.courseId,
                Qualities: lecture.qualities.map((q) => `${q}P`),
            };

            const res = await fetch(`${BASE_API}/Lecture`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                },
                body: JSON.stringify(payload),
            });

            if (!res.ok) throw new Error("فشل في تعديل المحاضرة");

            toast.success("تم تعديل المحاضرة بنجاح!");
            navigate("/courses");
        } catch (err) {
            toast.error("حدث خطأ أثناء الحفظ");
        }
    };

    return (
        <div className="container-custom section-padding mt-16 lg:mt-0">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl max-w-5xl mx-auto p-8"
            >
                <h1 className="text-3xl font-arabic-bold text-primary mb-10 text-center">
                    تعديل المحاضرة
                </h1>

                <form onSubmit={handleSubmit} className="space-y-10">
                    {/* البيانات الأساسية */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="card-dark p-6 rounded-xl shadow-md">
                            <h2 className="font-arabic-bold text-lg mb-4 border-b pb-2">
                                البيانات الأساسية
                            </h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block mb-2 font-arabic-medium">
                                        اسم المحاضرة
                                    </label>
                                    <input
                                        type="text"
                                        name="lectureTitle"
                                        value={lecture.lectureTitle}
                                        onChange={handleChange}
                                        className="input-field w-full"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 font-arabic-medium">
                                        سعر المحاضرة
                                    </label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={lecture.price}
                                        onChange={handleChange}
                                        className="input-field w-full"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Google Drive */}
                        <div className="card-dark p-6 rounded-xl shadow-md">
                            <h2 className="font-arabic-bold text-lg mb-4 border-b pb-2">
                                Google Drive
                            </h2>
                            <select
                                value={lecture.driveFolderId}
                                onChange={(e) => applySelectedFolder(e.target.value)}
                                className="input-field w-full"
                            >
                                <option value="">-- اختر من القائمة --</option>
                                {loadingFolders ? (
                                    <option>جاري التحميل...</option>
                                ) : (
                                    folders.map((f) => (
                                        <option key={f.id} value={f.id}>
                                            {f.name}
                                        </option>
                                    ))
                                )}
                            </select>
                        </div>
                    </div>

                    {/* الوصف */}
                    <div className="card-dark p-6 rounded-xl shadow-md">
                        <h2 className="font-arabic-bold text-lg mb-4 border-b pb-2">
                            وصف المحاضرة
                        </h2>
                        <textarea
                            name="lectureDescription"
                            value={lecture.lectureDescription}
                            onChange={handleChange}
                            className="input-field w-full h-32 resize-none"
                        />
                    </div>

                    {/* الجودة والحالة */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="card-dark p-6 rounded-xl shadow-md">
                            <h2 className="font-arabic-bold text-lg mb-4 border-b pb-2">
                                جودة الفيديو
                            </h2>
                            <div className="flex flex-wrap gap-4">
                                {QUALITIES.map((q) => (
                                    <label
                                        key={q}
                                        className="inline-flex items-center gap-2 cursor-pointer bg-white/5 px-3 py-2 rounded-lg"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={lecture.qualities.includes(q)}
                                            onChange={() => toggleQuality(q)}
                                            className="accent-primary"
                                        />
                                        <span>{q}p</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="card-dark p-6 rounded-xl shadow-md">
                            <h2 className="font-arabic-bold text-lg mb-4 border-b pb-2">
                                الحالة
                            </h2>
                            <div className="flex gap-6">
                                <label className="inline-flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="status"
                                        value="active"
                                        checked={lecture.status === "active"}
                                        onChange={handleChange}
                                        className="accent-green-600 w-5 h-5"
                                    />
                                    <span className="text-xl font-bold text-green-600">مفعل</span>
                                </label>
                                <label className="inline-flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="status"
                                        value="inactive"
                                        checked={lecture.status === "inactive"}
                                        onChange={handleChange}
                                        className="accent-red-600 w-5 h-5"
                                    />
                                    <span className="text-xl font-bold text-red-600">
                                        غير مفعل
                                    </span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* الأزرار */}
                    <div className="flex justify-center gap-6 pt-4">
                        <button type="submit" className="btn-primary flex items-center gap-2">
                            <Save className="w-5 h-5" /> تحديث المحاضرة
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate("/lectures")}
                            className="btn-outline flex items-center gap-2"
                        >
                            <XCircle className="w-5 h-5" /> إلغاء
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default EditLecture;
