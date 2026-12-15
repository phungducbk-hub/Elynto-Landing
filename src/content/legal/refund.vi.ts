// Verbatim copy of refund.vi.md from the CEO's LEGAL-PAGES content folder (15/12/2026). Do not edit the words here:
// replace the whole text when the source file changes. Placeholders ({{...}}) are filled from ./values.ts.
export const refund_vi = `---
title: Chính sách hoàn tiền
slug: /chinh-sach-hoan-tien
updated: {{EFFECTIVE_DATE}}
---

# Chính sách hoàn tiền

**Cập nhật lần cuối:** {{EFFECTIVE_DATE}}

Chúng tôi mong bạn hài lòng với Elynto. Chính sách này giải thích cách hoàn tiền và là một phần của [Điều khoản sử dụng](/dieu-khoan).

## 1. Đơn hàng bằng VND (khách hàng tại Việt Nam, chuyển khoản qua payOS)

- **Trong vòng {{VN_REFUND_DAYS}} ngày kể từ lần thanh toán đầu tiên** của một gói trả phí mới, chủ workspace có thể yêu cầu hoàn toàn bộ khoản thanh toán đó, không cần nêu lý do.
- **Thanh toán nhầm luôn được hoàn đủ:** thanh toán trùng, sai số tiền, hoặc đã thanh toán mà đơn hàng không được kích hoạt.
- Gia hạn, seat thêm và gói credit AI có thể hủy bất cứ lúc nào; sau thời hạn hoàn tiền nêu trên, gói hoặc credit vẫn dùng được đến khi hết hạn và không hoàn tiền cho phần thời gian chưa dùng.
- **Cách yêu cầu hoàn tiền:** gửi email đến support@elynto.io từ địa chỉ email của chủ workspace, kèm tên workspace và biên nhận thanh toán. Chúng tôi phản hồi trong 3 ngày làm việc và chuyển khoản hoàn tiền vào tài khoản chủ workspace cung cấp trong 7 ngày làm việc kể từ khi chấp thuận.

## 2. Đơn hàng bằng USD (khách hàng ngoài Việt Nam)

Đơn hàng bằng USD do **Paddle.com, đơn vị bán lại và bên bán hàng chính thức (Merchant of Record)** của chúng tôi xử lý.

- **Bảo đảm hoàn tiền trong 30 ngày:** bạn có thể yêu cầu hoàn toàn bộ tiền trong **30 ngày** kể từ bất kỳ khoản thanh toán nào (đăng ký mới, gia hạn, thêm seat hoặc gói credit AI), với bất kỳ lý do nào.
- **Cách yêu cầu hoàn tiền:** truy cập **[paddle.net](https://paddle.net)**, tìm đơn hàng bằng email đã dùng khi thanh toán và gửi yêu cầu hoàn tiền. Bạn cũng có thể viết cho support@elynto.io, chúng tôi sẽ hỗ trợ.
- Paddle hoàn tiền về phương thức thanh toán ban đầu. Thời gian tiền về tùy ngân hàng hoặc đơn vị phát hành thẻ.
- Sau khi hoàn tiền một khoản thanh toán gói, gói của kỳ đó kết thúc và workspace trở về chế độ chỉ xem; dữ liệu vẫn xem và xuất được.

## 3. Xóa workspace

Xóa workspace sẽ dừng các lần gia hạn sau. Việc xóa tự nó không phát sinh hoàn tiền, nhưng cũng không làm mất quyền nêu ở mục 1 và 2: nếu còn trong thời hạn hoàn tiền, bạn vẫn yêu cầu hoàn tiền được như hướng dẫn trên.

## 4. Liên hệ

Câu hỏi về thanh toán hoặc hoàn tiền: support@elynto.io · {{PHONE}}
`;
