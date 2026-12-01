import React from 'react';
import {
  CheckCircle2,
  Ticket,
  Building2,
  Calendar,
  QrCode,
  Download,
  Share2,
  Sparkles,
  X,
  PenSquare,
} from 'lucide-react';

interface BookingSuccessModalProps {
  order: {
    pkgTitle: string;
    destination: string;
    selectedSeat: string;
    selectedRoom: string;
    totalPrice: number;
    userName: string;
    userPhone: string;
    userEmail: string;
    travelDate: string;
    guestCount: number;
    bookingCode: string;
    bookedAt: string;
  } | null;
  onClose: () => void;
  onOpenReview: () => void;
}

export const BookingSuccessModal: React.FC<BookingSuccessModalProps> = ({
  order,
  onClose,
  onOpenReview,
}) => {
  if (!order) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[88vh] bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Badge - Always visible */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 px-5 py-4 text-white text-center relative shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3.5 right-3.5 p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto mb-1.5">
            <CheckCircle2 className="w-5 h-5 text-white stroke-[2.5]" />
          </div>
          <h3 className="text-base sm:text-lg font-extrabold tracking-tight">
            시너지 패키지 예약이 확정되었습니다!
          </h3>
          <p className="text-[11px] text-emerald-100 mt-0.5">
            티켓 모바일 바우처와 호텔 체크인 번호가 SMS로 발송되었습니다.
          </p>
        </div>

        {/* Scrollable Compact Voucher Body */}
        <div className="p-4 sm:p-5 space-y-3 overflow-y-auto flex-1">
          {/* Booking Code Banner */}
          <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
            <div>
              <span className="text-[11px] text-slate-600 font-bold block">예약 관리 번호</span>
              <span className="font-mono font-black text-slate-900 text-sm tracking-wider">
                {order.bookingCode}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-slate-600 font-bold block">예약 일시</span>
              <span className="font-medium text-slate-700">{order.bookedAt}</span>
            </div>
          </div>

          {/* Details */}
          <div className="border border-slate-200 rounded-2xl p-3.5 space-y-2 text-xs">
            <div className="font-bold text-slate-900 text-xs sm:text-sm line-clamp-1">
              {order.pkgTitle}
            </div>

            <div className="space-y-1.5 pt-1.5 border-t border-slate-100 text-slate-600 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-rose-600 font-bold shrink-0">
                  <Ticket className="w-3.5 h-3.5" />
                  티켓 좌석
                </span>
                <span className="font-semibold text-slate-900 truncate">{order.selectedSeat}</span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-indigo-600 font-bold shrink-0">
                  <Building2 className="w-3.5 h-3.5" />
                  호텔 객실
                </span>
                <span className="font-semibold text-slate-900 truncate">{order.selectedRoom}</span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-slate-600 font-bold shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                  일정 및 인원
                </span>
                <span className="font-semibold text-slate-900">
                  {order.travelDate} ({order.guestCount}인 투숙)
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="font-bold text-slate-700 text-xs">총 결제 금액</span>
              <span className="text-base font-black text-slate-900 tabular-nums">
                {order.totalPrice.toLocaleString()}원
              </span>
            </div>
          </div>

          {/* QR Code Simulation */}
          <div className="bg-slate-50 rounded-2xl p-3 flex items-center gap-3 border border-slate-200">
            <div className="w-12 h-12 bg-white rounded-xl border border-slate-300 flex items-center justify-center p-1.5 shrink-0 shadow-xs">
              <QrCode className="w-full h-full text-slate-900" />
            </div>
            <div className="text-xs text-slate-600">
              <div className="font-bold text-slate-900 text-[11px] mb-0.5">현장 모바일 패스 (QR)</div>
              <p className="text-[11px] leading-snug">
                공연장 티켓 창구 및 호텔 프런트에서 QR 또는 예약 번호를 제시해 주세요.
              </p>
            </div>
          </div>

          {/* Quick Review Prompt CTA */}
          <div className="p-3 bg-gradient-to-r from-purple-50 to-rose-50 rounded-2xl border border-purple-100 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-purple-900 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                <span>여행 기대평 & 후기 남기기</span>
              </div>
              <p className="text-[11px] text-slate-600 mt-0.5">
                지금 후기를 남기시면 3,000P를 즉시 적립해 드려요!
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenReview}
              className="px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
            >
              <PenSquare className="w-3.5 h-3.5" />
              <span>후기 작성</span>
            </button>
          </div>
        </div>

        {/* Bottom Actions - Always visible */}
        <div className="px-4 sm:px-5 py-3 border-t border-slate-100 bg-white grid grid-cols-2 gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              alert('바우처 PDF 저장이 완료되었습니다!');
            }}
            className="py-2.5 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 font-bold text-xs text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>바우처 저장 (PDF)</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <span>확인 완료</span>
          </button>
        </div>
      </div>
    </div>
  );
};
