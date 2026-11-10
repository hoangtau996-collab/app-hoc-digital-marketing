import React from 'react';
import { ArrowRight, BadgeCheck, Download, Layers, ListChecks, ShieldCheck, Users } from 'lucide-react';
import { COURSE_MODULES } from '../data/courseData';
import { CERT_LAYOUT, getCertificateCourse } from '../utils/certificateExport';

/*
  GIỚI THIỆU KHOÁ HỌC + CHỨNG NHẬN trên trang chủ.

  Mọi con số đếm thẳng từ courseData — thêm bài hay câu hỏi là số tự đúng,
  không ai phải nhớ sửa chữ ở đây.

  Ba chặng chia đúng như bộ lọc "Nội dung đào tạo (1/3, 2/3, 3/3)" của trang
  tổng quan khoá (CourseOverview) để hai nơi nói cùng một cách chia.
*/
const STAGES = [
  { label: 'Chặng 1', title: 'Nền tảng & tổ chức', ids: ['module-01', 'module-02', 'module-03', 'module-04'] },
  { label: 'Chặng 2', title: 'Khách hàng & sáng tạo', ids: ['module-05', 'module-06', 'module-07', 'module-08'] },
  { label: 'Chặng 3', title: 'Kế hoạch, đo lường & thực chiến', ids: ['module-09', 'module-10', 'module-11'] },
];

const AUDIENCE = ['Trưởng phòng & quản lý Marketing', 'Chủ doanh nghiệp', 'Nhân sự Marketing muốn lên quản lý'];

const totalLessons = COURSE_MODULES.reduce((n, m) => n + (m.sections?.length || 0), 0);
const totalQuiz = COURSE_MODULES.reduce((n, m) => n + (m.quiz?.length || 0), 0);

/*
  BẰNG MẪU: phôi bằng thật (bản thu nhỏ public/cert-preview.jpg của
  cert-template.jpg) + chữ đặt đúng toạ độ CERT_LAYOUT mà file bằng xuất ra
  đang dùng — nên tấm mẫu trông y như bằng học viên nhận được.

  Cỡ chữ trong CERT_LAYOUT tính theo CHIỀU CAO bằng; phôi tỉ lệ 4:3 nên chiều
  cao = 0,75 bề ngang, quy ra đơn vị `cqw` (phần trăm bề ngang khung chứa) là
  `size × 75`. Khung đặt `container-type: inline-size` ở index.css.

  Tên mẫu đi kèm nhãn "Bản mẫu" để không ai nhầm đây là bằng thật của ai.
*/
const certText = (spec) => ({
  left: `${spec.left * 100}%`,
  width: `${(spec.right - spec.left) * 100}%`,
  top: `${spec.baseline * 100}%`,
  fontSize: `${spec.size * 75}cqw`,
  letterSpacing: `${spec.letterSpacing}em`,
  fontFamily: spec.family,
  fontWeight: spec.weight,
  color: spec.color,
});

function SampleCertificate() {
  const today = new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  return (
    <div className="home-cert" role="img" aria-label="Bản mẫu Chứng nhận hoàn thành khoá học của Học Viện P Marcom">
      <img src="/cert-preview.jpg" alt="" loading="lazy" decoding="async" />
      <span className="home-cert-text" style={certText(CERT_LAYOUT.name)}>NGUYỄN VĂN AN</span>
      <span className="home-cert-text" style={certText(CERT_LAYOUT.course)}>{getCertificateCourse('main').title}</span>
      <span className="home-cert-text" style={certText(CERT_LAYOUT.date)}>{today}</span>
      <span className="home-cert-sample">Bản mẫu</span>
    </div>
  );
}

export default function HomeCourseSection({ onOpenCourse, onStartLearning, startLabel }) {
  const stats = [
    { value: COURSE_MODULES.length, label: 'chuyên đề' },
    { value: totalLessons, label: 'bài học' },
    { value: totalQuiz, label: 'câu hỏi tình huống' },
    { value: 1, label: 'chứng nhận' },
  ];

  return (
    <section className="home-section">
      <div className="home-reveal max-w-2xl mx-auto text-center space-y-3 mb-8 sm:mb-10">
        <p className="home-eyebrow">Về khoá học</p>
        <h2 className="home-h2">Khóa Học Digital Marketing Thực Chiến</h2>
        <p className="home-muted text-sm sm:text-base">
          Lộ trình từ nền tảng chiến lược tới lập kế hoạch, đo lường và tư vấn dự án thật.
          Học online theo nhịp của bạn, mỗi chuyên đề kết thúc bằng trắc nghiệm tình huống.
        </p>
      </div>

      {/* Bốn con số */}
      <div className="home-reveal home-course-stats">
        {stats.map((s) => (
          <div key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Ba chặng */}
      <div className="grid md:grid-cols-3 gap-4 sm:gap-5 mt-5">
        {STAGES.map((stage, i) => {
          const mods = stage.ids.map((id) => COURSE_MODULES.find((m) => m.id === id)).filter(Boolean);
          return (
            <div key={stage.label} className="home-reveal home-card home-stage">
              <div className="flex items-center justify-between gap-2">
                <span className="home-stage-num">{i + 1}</span>
                <span className="home-label">{mods.length} chuyên đề</span>
              </div>
              <h3 className="home-h3">{stage.title}</h3>
              <div className="flex flex-wrap gap-1.5">
                {mods.map((m) => (
                  <span key={m.id} className="home-stage-chip">{m.badge}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Dành cho ai */}
      <div className="home-reveal home-audience">
        <span className="home-label inline-flex items-center gap-1.5"><Users className="w-4 h-4" /> Dành cho</span>
        {AUDIENCE.map((a) => (
          <span key={a} className="home-chip">{a}</span>
        ))}
      </div>

      {/* CHỨNG NHẬN */}
      <div className="home-reveal home-card home-cert-block">
        <div className="home-cert-copy">
          <p className="home-eyebrow inline-flex items-center gap-2"><BadgeCheck className="w-4 h-4" /> Chứng nhận hoàn thành</p>
          <h3 className="home-h2">Hoàn thành khoá học, nhận chứng nhận mang tên bạn</h3>
          <ul className="home-cert-points">
            <li><ListChecks className="w-5 h-5" /><span>Cấp khi đạt đủ <strong>{COURSE_MODULES.length}/{COURSE_MODULES.length} chuyên đề</strong></span></li>
            <li><ShieldCheck className="w-5 h-5" /><span>Ghi họ tên, ngày cấp và <strong>mã xác thực riêng</strong> của từng học viên</span></li>
            <li><Download className="w-5 h-5" /><span>Tải về dạng <strong>PNG, PDF</strong> hoặc in trực tiếp</span></li>
            <li><Layers className="w-5 h-5" /><span>Tiến độ lưu theo tài khoản, học tiếp trên <strong>điện thoại hay máy tính</strong></span></li>
          </ul>
          <div className="flex flex-wrap gap-3 pt-1">
            <button type="button" onClick={onStartLearning} className="home-btn home-btn-primary">
              {startLabel} <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" onClick={onOpenCourse} className="home-btn home-btn-ghost">
              Xem chi tiết lộ trình
            </button>
          </div>
        </div>
        <div className="home-cert-visual">
          <SampleCertificate />
        </div>
      </div>
    </section>
  );
}
