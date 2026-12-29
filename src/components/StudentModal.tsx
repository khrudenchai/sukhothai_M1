import { useState } from 'react';
import { UserRound, X } from 'lucide-react';
import type { StudentProfile } from '../types';

interface StudentModalProps {
  initialProfile: StudentProfile;
  open: boolean;
  onClose: () => void;
  onSave: (profile: StudentProfile) => void;
  required?: boolean;
}

export function StudentModal({
  initialProfile,
  open,
  onClose,
  onSave,
  required = false,
}: StudentModalProps) {
  const [fullName, setFullName] = useState(initialProfile.fullName);
  const [className, setClassName] = useState(initialProfile.className || 'ม.1/1');
  const [studentNumber, setStudentNumber] = useState(initialProfile.studentNumber);

  if (!open) return null;

  const canSave = fullName.trim().length > 0 && className.trim().length > 0 && studentNumber.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    onSave({
      fullName: fullName.trim(),
      className: className.trim(),
      studentNumber: studentNumber.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-sm px-4 safe-modal-padding"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-modal-title"
    >
      <div className="w-full max-w-md rounded-[28px] bg-white p-6 md:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.16)] animate-apple-reveal">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#EEF5FA] text-[#0071E3] flex items-center justify-center shrink-0">
              <UserRound className="w-5 h-5" />
            </div>
            <div>
              <h2 id="student-modal-title" className="font-display text-lg font-bold text-[#1D1D1F]">
                ข้อมูลผู้เรียน
              </h2>
              <p className="text-xs text-[#6E6E73]">แสดงบนการ์ดสรุปคะแนนส่งทาง D-Classroom</p>
            </div>
          </div>
          {!required && (
            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่าง"
              className="w-8 h-8 rounded-full bg-[#F5F5F7] text-[#515154] flex items-center justify-center hover:bg-[#E8E8ED] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="student-name" className="text-xs font-medium text-[#515154]">
              ชื่อ - นามสกุล
            </label>
            <input
              id="student-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="เช่น ด.ช.ธนกร ใจดี"
              required
              className="w-full h-12 rounded-2xl border border-black/[0.12] bg-[#FBFBFD] px-4 text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="student-class" className="text-xs font-medium text-[#515154]">
                ชั้นเรียน
              </label>
              <input
                id="student-class"
                type="text"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="เช่น ม.1/1"
                required
                className="w-full h-12 rounded-2xl border border-black/[0.12] bg-[#FBFBFD] px-4 text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="student-number" className="text-xs font-medium text-[#515154]">
                เลขที่
              </label>
              <input
                id="student-number"
                type="text"
                inputMode="numeric"
                value={studentNumber}
                onChange={(e) => setStudentNumber(e.target.value)}
                placeholder="เช่น 12"
                required
                className="w-full h-12 rounded-2xl border border-black/[0.12] bg-[#FBFBFD] px-4 text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-white focus:outline-none tabular-nums"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!canSave}
            className="w-full h-12 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] disabled:opacity-40 transition-all cursor-pointer active:scale-95 mt-2"
          >
            บันทึกข้อมูลและเข้าสู่บทเรียน
          </button>
        </form>
      </div>
    </div>
  );
}
