// Verbatim copy of privacy.vi.md from the CEO's LEGAL-PAGES content folder (14/12/2026; the §8 `ely_intent`
// bullet added 16/12/2026). Do not edit the words here:
// replace the whole text when the source file changes. Placeholders ({{...}}) are filled from ./values.ts.
export const privacy_vi = `---
title: Chính sách bảo mật
slug: /chinh-sach-bao-mat
updated: {{EFFECTIVE_DATE}}
---

# Chính sách bảo mật

**Cập nhật lần cuối:** {{EFFECTIVE_DATE}}

Chính sách này giải thích Elynto thu thập dữ liệu cá nhân nào, để làm gì, chia sẻ với ai, lưu bao lâu và bạn có những quyền gì. Chính sách áp dụng cho elynto.io và ứng dụng Elynto ("Dịch vụ").

## 1. Chúng tôi là ai

Bên kiểm soát dữ liệu là **{{LEGAL_NAME}}**, cá nhân kinh doanh dưới thương hiệu **Elynto**, {{ADDRESS}}.
Liên hệ về quyền riêng tư: **support@elynto.io** (tiêu đề "Bảo mật") · {{PHONE}}.

Trong một workspace, **chủ workspace** quyết định đội nhóm đưa nội dung gì vào Dịch vụ. Với nội dung đó, chúng tôi xử lý dữ liệu thay mặt và theo chỉ dẫn của chủ workspace.

Chúng tôi tuân thủ Luật Bảo vệ dữ liệu cá nhân (Luật số 91/2025/QH15) và nghị định hướng dẫn; với người dùng ở nơi khác, chúng tôi tuân thủ luật bảo vệ dữ liệu áp dụng cho họ.

## 2. Dữ liệu chúng tôi thu thập, mục đích và cơ sở xử lý

| Dữ liệu | Ví dụ | Mục đích | Cơ sở |
| --- | --- | --- | --- |
| Tài khoản | họ tên, email, ảnh đại diện, lịch sử đăng nhập | tạo tài khoản và bảo vệ tài khoản | thực hiện hợp đồng |
| Nội dung workspace | công việc, dự án, bình luận, tin nhắn, ghi chú cuộc họp, tệp bạn tải lên | cung cấp Dịch vụ | thực hiện hợp đồng |
| Cuộc gọi và cuộc họp | âm thanh và hình ảnh trực tiếp, danh sách người tham gia, thời điểm và thời lượng | vận hành cuộc gọi và tính phút họp | thực hiện hợp đồng |
| Yêu cầu AI | nội dung văn bản hoặc giọng nói bạn gửi cho tính năng AI và kết quả | trả lời yêu cầu của bạn | thực hiện hợp đồng |
| Thanh toán | gói, số seat, hóa đơn, trạng thái thanh toán; với đơn USD, dữ liệu Paddle cần | thu tiền, gửi biên nhận, lưu hồ sơ kế toán | thực hiện hợp đồng, nghĩa vụ pháp lý |
| Dữ liệu sử dụng và kỹ thuật | trang đã dùng, tính năng đã dùng, loại thiết bị và trình duyệt, nhật ký lỗi, địa chỉ IP trong nhật ký bảo mật | giữ Dịch vụ hoạt động ổn định, an toàn và cải thiện Dịch vụ | lợi ích chính đáng |
| Nguồn tiếp thị | thẻ chiến dịch (\`utm_*\`) của liên kết bạn bấm vào và tên miền của website giới thiệu | biết kênh nào mang lại khách hàng mới | lợi ích chính đáng |
| Hỗ trợ | tin nhắn bạn gửi cho chúng tôi | hỗ trợ bạn | thực hiện hợp đồng, lợi ích chính đáng |

Chúng tôi không bán dữ liệu cá nhân. **Chúng tôi không dùng nội dung của bạn để huấn luyện mô hình AI.** Chúng tôi không chủ động thu thập dữ liệu cá nhân nhạy cảm; vui lòng không đưa loại dữ liệu này vào Dịch vụ nếu không cần thiết.

## 3. Chúng tôi chia sẻ dữ liệu với ai

Chúng tôi chỉ chia sẻ dữ liệu với các nhà cung cấp dịch vụ giúp vận hành Dịch vụ, theo hợp đồng yêu cầu họ bảo vệ dữ liệu, và chỉ trong phạm vi cần thiết:

| Nhà cung cấp | Vai trò | Nơi xử lý dữ liệu |
| --- | --- | --- |
| Vercel | lưu trữ website và ứng dụng | Singapore và Hoa Kỳ |
| Supabase | cơ sở dữ liệu | Singapore |
| Clerk | đăng nhập và bảo mật tài khoản | Hoa Kỳ |
| Cloudflare (R2) | lưu trữ tệp | Châu Á - Thái Bình Dương |
| LiveKit | truyền âm thanh và hình ảnh trực tiếp cho cuộc gọi, cuộc họp | Châu Á - Thái Bình Dương |
| DeepSeek | tính năng AI văn bản (lệnh, tóm tắt, lập kế hoạch) | Trung Quốc |
| OpenAI | chuyển giọng nói thành văn bản cho lệnh bằng giọng nói | Hoa Kỳ |
| Microsoft (Office Web Viewer) | hiển thị bản xem trước tệp Word, Excel, PowerPoint bạn mở; Microsoft tải tệp qua một liên kết ngắn hạn và có thể lưu bản tạm | toàn cầu |
| Resend | gửi email dịch vụ | Nhật Bản |
| Zoho Mail | hộp thư hỗ trợ của chúng tôi | {{ZOHO_REGION}} |
| payOS | thanh toán VND bằng chuyển khoản | Việt Nam |
| Paddle | đơn vị bán lại và bên bán hàng chính thức cho đơn hàng USD | Vương quốc Anh và các quốc gia khác |

Chúng tôi cũng có thể chia sẻ dữ liệu với cố vấn chuyên môn, và với cơ quan nhà nước khi pháp luật yêu cầu.

## 4. Chuyển dữ liệu ra nước ngoài

Một số nhà cung cấp trên xử lý dữ liệu ngoài Việt Nam. Khi chuyển dữ liệu ra nước ngoài, chúng tôi thực hiện theo điều kiện của pháp luật Việt Nam và chỉ với nhà cung cấp áp dụng biện pháp bảo mật phù hợp. Khi pháp luật yêu cầu, chúng tôi lập và lưu hồ sơ đánh giá tác động chuyển dữ liệu ra nước ngoài.

## 5. Thời gian lưu trữ

- **Tài khoản của bạn:** lưu khi tài khoản còn hoạt động, và xóa khi bạn yêu cầu, trừ một số hồ sơ phải lưu theo pháp luật.
- **Workspace chưa từng trả phí (hết dùng thử):** tệp bị xóa sau **90 ngày** kể từ khi workspace chuyển sang chỉ xem; toàn bộ workspace bị xóa sau **12 tháng** kể từ khi chuyển sang chỉ xem.
- **Workspace đã từng trả phí:** tệp bị xóa sau **12 tháng** kể từ khi workspace chuyển sang chỉ xem; toàn bộ workspace bị xóa sau **24 tháng** kể từ khi chuyển sang chỉ xem.
- Chúng tôi gửi email báo trước cho chủ workspace trước mỗi lần xóa nêu trên.
- **Workspace do chủ workspace tự xóa** có thể khôi phục trong **30 ngày**; sau đó nội dung bị xóa vĩnh viễn.
- **Hồ sơ thanh toán và kế toán** được lưu theo thời hạn pháp luật kế toán, thuế Việt Nam yêu cầu, không kèm nội dung workspace. Trong các hồ sơ này, tên thành viên được gỡ bỏ khi workspace bị xóa, trừ thông tin người mua bắt buộc trên hóa đơn hoặc biên nhận.
- Nhật ký bảo mật và nhật ký lỗi được lưu trong thời gian ngắn, thường không quá 12 tháng.

## 6. Quyền của bạn

Theo quy định pháp luật, bạn có quyền:
- được biết dữ liệu của mình được xử lý thế nào và nhận bản sao dữ liệu (chủ workspace có thể xuất dữ liệu workspace dạng JSON và CSV bất cứ lúc nào);
- chỉnh sửa dữ liệu chưa chính xác;
- yêu cầu xóa dữ liệu;
- rút lại sự đồng ý khi việc xử lý dựa trên sự đồng ý, phản đối hoặc yêu cầu hạn chế xử lý;
- khiếu nại đến cơ quan có thẩm quyền.

Để thực hiện quyền, hãy viết cho support@elynto.io. Chúng tôi có thể cần xác minh danh tính của bạn và sẽ phản hồi trong thời hạn pháp luật quy định. Nếu dữ liệu của bạn nằm trong workspace do người khác quản lý, chúng tôi có thể chuyển yêu cầu đến chủ workspace đó.

## 7. Bảo mật

Chúng tôi bảo vệ dữ liệu bằng mã hóa khi truyền (HTTPS), lưu trữ mã hóa tại nhà cung cấp, kho tệp riêng tư với liên kết ngắn hạn, phân quyền truy cập, tách biệt dữ liệu giữa các workspace và ghi nhật ký bảo mật. Không hệ thống nào an toàn tuyệt đối; nếu có sự cố ảnh hưởng đến dữ liệu của bạn, chúng tôi sẽ thông báo cho bạn và cơ quan chức năng theo quy định.

## 8. Cookie

Chúng tôi chỉ dùng các cookie cần thiết:
- **Cookie đăng nhập** (của Clerk) để giữ bạn ở trạng thái đăng nhập. Cookie này cần thiết cho Dịch vụ.
- **Cookie chiến dịch của chính Elynto** (\`ely_attr\`, 30 ngày) ghi nhớ thẻ chiến dịch của liên kết bạn bấm vào. Cookie không chứa tên, email hay mã nhận dạng lượt bấm.
- **Cookie lựa chọn gói của chính Elynto** (\`ely_intent\`, tối đa 24 giờ) ghi gói, kỳ hạn và loại tiền bạn chọn trên trang Bảng giá, để mở đúng lựa chọn đó khi bạn tạo workspace. Cookie không chứa tên, email hay thông tin thanh toán và bị xóa ngay sau khi dùng.
- {{LANDING_COOKIES}}

Bạn có thể xóa cookie trong trình duyệt bất cứ lúc nào; khi đó Dịch vụ sẽ yêu cầu bạn đăng nhập lại.

## 9. Trẻ em

Dịch vụ dành cho người từ đủ 18 tuổi. Chúng tôi không cố ý thu thập dữ liệu của trẻ em.

## 10. Thay đổi chính sách

Chúng tôi có thể cập nhật chính sách này. Với thay đổi quan trọng, chúng tôi báo cho bạn qua email hoặc trong ứng dụng trước khi có hiệu lực. Ngày ở đầu trang cho biết phiên bản mới nhất.

## 11. Liên hệ

{{LEGAL_NAME}} (Elynto) · {{ADDRESS}} · support@elynto.io · {{PHONE}}
`;
