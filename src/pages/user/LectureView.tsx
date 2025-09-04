import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { ChevronLeft, ChevronRight, Download, FileText, Link } from "lucide-react";
import { motion } from "framer-motion";
import videojs from "video.js";
import "video.js/dist/video-js.css";
import "@videojs/themes/fantasy/index.css";

const BASE_API = import.meta.env.VITE_BASE_API;

const LectureView = () => {
  const { courseId, lectureId } = useParams();
  const [activeTab, setActiveTab] = useState("video");
  const [lecture, setLecture] = useState(null);
  const videoRef = useRef(null);
  const playerRef = useRef(null);

  // Fetch Lecture Data
  useEffect(() => {
    const fetchLecture = async () => {
      try {
        const res = await fetch(`${BASE_API}/Lecture/GetLecture?LectureId=${lectureId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (!res.ok) throw new Error("فشل تحميل بيانات المحاضرة");
        const data = await res.json();
        setLecture(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLecture();
  }, [lectureId]);

  // Init Video.js when lecture data is ready
  useEffect(() => {
    if (videoRef.current && lecture?.qualities?.master && !playerRef.current) {
      playerRef.current = videojs(videoRef.current, {
        controls: true,
        autoplay: false,
        preload: "auto",
        fluid: true,
        language: "ar",
        controlBar: {
          volumePanel: { inline: false },
        },
      });
    }
    return () => {
      if (playerRef.current) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  }, [lecture]);

  if (!lecture) {
    return <div className="text-white p-10">جارِ تحميل المحاضرة...</div>;
  }

  return (
    <div className="p-6 pt-24 md:p-10">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          {lecture.name}
        </h1>
      </motion.div>

      {/* Tabs */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.5 }}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="bg-primary-card border-b border-primary/20 w-full flex justify-center gap-4 rounded-lg p-6">
            <TabsTrigger value="attachments" className="data-[state=active]:bg-primary data-[state=active]:text-white text-white/70 md:px-16 py-2 rounded-lg transition-all md:text-xl">
              📂 المرفقات
            </TabsTrigger>
            <TabsTrigger value="video" className="data-[state=active]:bg-primary data-[state=active]:text-white text-white/70 md:px-16 py-2 rounded-lg transition-all md:text-xl">
              🎥 الفيديو
            </TabsTrigger>
          </TabsList>

          {/* Video Section */}
          <div
            className={`mt-6 flex flex-col items-center space-y-6 ${activeTab === "video" ? "block" : "hidden"
              }`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="bg-primary-card rounded-2xl shadow-xl overflow-hidden w-full max-w-4xl"
            >
              <div className="aspect-video">
                <video ref={videoRef} className="video-js vjs-big-play-centered">
                  <source
                    src={lecture.qualities?.master || lecture.qualities?.original}
                    type="application/x-mpegURL"
                  />
                  متصفحك لا يدعم تشغيل الفيديو
                </video>
              </div>
            </motion.div>

            {/* Navigation Buttons */}
            <div className="flex flex-col md:flex-row justify-between gap-4 w-full max-w-4xl mt-6">
              <Button variant="outline" className="flex-1 md:flex-none bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg hover:opacity-90">
                <ChevronRight className="h-4 w-4 ml-2" />
                المحاضرة السابقة
              </Button>
              <Button className="flex-1 md:flex-none bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg hover:opacity-90">
                المحاضرة التالية
                <ChevronLeft className="h-4 w-4 mr-2" />
              </Button>
            </div>
          </div>


          {/* Attachments */}
          <TabsContent value="attachments" className="mt-6 space-y-6">
            {/* مثال ثابت – ممكن نربط لاحقًا من الـ API */}
            <motion.div className="bg-primary-card rounded-xl p-6 border border-primary/20 hover:border-primary/40 transition-all shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                  <FileText className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">ملخص المحاضرة</h3>
                  <p className="text-white/60 text-sm">تحميل ملخص شامل للمحاضرة</p>
                </div>
              </div>
              <Button size="sm" className="bg-primary text-white hover:bg-primary/90">
                <Download className="h-4 w-4 ml-2" />
                تحميل
              </Button>
            </motion.div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
};

export default LectureView;
