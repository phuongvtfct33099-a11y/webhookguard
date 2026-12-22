# Giao file thủ công sau khi nhận USDC (không cần VPS)

## Trước khi mở bán
- [ ] `config.js`: điền `MANUAL_PAYMENT.PUBLIC_ADDRESS` (địa chỉ công khai) + `CONTACT` thật, hoặc `CRYPTO_CHECKOUT_URL` thật.
- [ ] Tự gửi thử 1 giao dịch nhỏ vào chính địa chỉ đó, xác nhận đúng mạng (mặc định Base) + đúng token USDC.
- [ ] Chuẩn bị sẵn `webhookguard-kit.zip` để gửi; tạo file `orders.csv` từ `orders.example.csv` (không commit file đơn thật lên repo public).

## Khi khách báo đã trả (gửi tx hash)
1. Mở tx trên explorer của mạng đó (Base: basescan.org). Kiểm tra đủ 5 điểm:
   - [ ] Trạng thái success/confirmed, đủ số block xác nhận theo mức bạn chấp nhận.
   - [ ] Token là USDC đúng contract của mạng (Base: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`).
   - [ ] Địa chỉ nhận = địa chỉ công khai của bạn.
   - [ ] Số tiền >= giá bán (19 USDC).
   - [ ] `tx_hash` chưa từng dùng cho đơn nào trong `orders.csv` (chống dùng lại biên lai).
2. Thiếu/sai bất kỳ điểm nào: chưa gửi file, nhắn khách rõ điểm chưa khớp. Không hoàn tiền cho token/mạng gửi sai nếu trang bán đã cảnh báo — xử lý theo thiện chí từng trường hợp.
3. Đủ hết: gửi `webhookguard-kit.zip` qua email/kênh khách đã liên lạc, kèm 3 dòng: cách chạy test (`npm test`), file README, kênh hỗ trợ.
4. Ghi 1 dòng vào `orders.csv`: ngày, tx_hash, mạng, số tiền, liên lạc khách, thời điểm gửi zip.

## An toàn
- Không bao giờ hỏi/nhận private key hay seed phrase của khách hay của chính bạn trong chat/code.
- Địa chỉ nhận tiền là thông tin công khai; khóa của ví giữ ở ví lạnh/phần cứng của người bán, ngoài repo này.
- Khi đơn đủ nhiều để việc thủ công thành gánh nặng: chuyển sang checkout tự động + billing-worker trên VPS (xem `../CLOUD_DEPLOY.md`).
