import ileadOfferDoc from './ilead-offer.json'
import paymentNoticeDoc from './payment-notice.json'
import assessmentInviteDoc from './assessment-invite.json'
import assessmentGuideDoc from './assessment-guide.json'
import classOpeningDoc from './class-opening.json'
import midtermReportDoc from './midterm-report.json'
import attendanceReminderDoc from './attendance-reminder.json'
import courseCompletionDoc from './course-completion.json'
import deferralResponseDoc from './deferral-response.json'

export const TEMPLATES = [
  {
    id: 'payment-notice',
    name: 'Thông báo học phí & Chuyển khoản (HSK1)',
    badge: 'Mẫu chuyển khoản',
    desc: 'Banner, thông tin lớp học, học phí, mã QR và STK ngân hàng ACB',
    doc: paymentNoticeDoc,
  },
  {
    id: 'ilead-offer',
    name: 'Ưu đãi tuyển sinh & Đăng ký (iLEAD)',
    badge: 'Mẫu tuyển sinh',
    desc: 'Giới thiệu khóa học, bảng ưu đãi 3 cột và danh sách quà tặng',
    doc: ileadOfferDoc,
  },
  {
    id: 'assessment-invite',
    name: 'Mời tham gia Đánh giá năng lực Tiếng Anh',
    badge: 'Mẫu mời ĐGNL',
    desc: 'Cấu trúc bài đánh giá 45 phút, quyền lợi, cách đăng ký và hotline',
    doc: assessmentInviteDoc,
  },
  {
    id: 'assessment-guide',
    name: 'Hướng dẫn tham gia Đánh giá năng lực (iLEAD)',
    badge: 'Mẫu hướng dẫn',
    desc: 'Link làm bài LRW, lịch Speaking qua Zoom và tra cứu kết quả',
    doc: assessmentGuideDoc,
  },
  {
    id: 'class-opening',
    name: 'Thông báo khai giảng (HSK2+HSKK)',
    badge: 'Mẫu khai giảng',
    desc: 'Thông tin lớp, tài liệu, giáo trình, nhóm Zalo và lưu ý buổi đầu (thiết kế Canva)',
    doc: classOpeningDoc,
  },
  {
    id: 'midterm-report',
    name: 'Gửi báo cáo học tập giữa khóa (HSK)',
    badge: 'Mẫu báo cáo',
    desc: 'Link báo cáo giữa khóa và các nội dung báo cáo',
    doc: midtermReportDoc,
  },
  {
    id: 'attendance-reminder',
    name: 'Nhắc nhở tham gia lớp học',
    badge: 'Mẫu nhắc nhở',
    desc: 'Nhắc học viên vắng mặt duy trì tham gia lớp học',
    doc: attendanceReminderDoc,
  },
  {
    id: 'course-completion',
    name: 'Chúc mừng hoàn thành khóa học',
    badge: 'Mẫu chúc mừng',
    desc: 'Thư cảm ơn, báo cáo cuối khóa và chứng nhận hoàn thành',
    doc: courseCompletionDoc,
  },
  {
    id: 'deferral-response',
    name: 'Phản hồi đề xuất bảo lưu khóa học',
    badge: 'Mẫu bảo lưu',
    desc: 'Tiếp nhận đề xuất, hướng dẫn gửi đơn bảo lưu',
    doc: deferralResponseDoc,
  },
]

export {
  ileadOfferDoc,
  paymentNoticeDoc,
  assessmentInviteDoc,
  assessmentGuideDoc,
  classOpeningDoc,
  midtermReportDoc,
  attendanceReminderDoc,
  courseCompletionDoc,
  deferralResponseDoc,
}
