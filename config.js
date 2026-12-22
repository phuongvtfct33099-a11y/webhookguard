// Chọn 1 trong 2 cách bán, không cần VPS:
// A) Checkout ngoài: điền CRYPTO_CHECKOUT_URL (link cổng thanh toán USDC).
// B) Thủ công: để checkout là placeholder, điền MANUAL_PAYMENT bằng ĐỊA CHỈ CÔNG KHAI
//    nhận USDC + kênh liên lạc. Tuyệt đối không điền private key/seed phrase.
window.WEBHOOKGUARD_CONFIG = {
  CRYPTO_CHECKOUT_URL: "[CRYPTO_CHECKOUT_URL]",
  PRICE_USD: 19,
  LIST_PRICE_USD: 39,
  MANUAL_PAYMENT: {
    NETWORK: "Base",
    AMOUNT_USDC: 19,
    PUBLIC_ADDRESS: "[PUBLIC_USDC_ADDRESS]",
    CONTACT: "[EMAIL_OR_TELEGRAM]",
    // Tùy chọn: link mở ví EIP-681. VD Base USDC:
    // ethereum:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913@8453/transfer?address=<PUBLIC_ADDRESS>&uint256=19000000
    PAYMENT_URI: "",
  },
  BANK_QR: {
    IMAGE: "assets/bank-qr.png",
    ACCOUNT_NAME: "[TÊN CHỦ TK]",
    BANK: "[NGÂN HÀNG]",
    PRICES_VND: { "MINI-01": 99000, "MINI-02": 129000, "MINI-03": 99000, "BUNDLE-MINI": 229000, "WEBHOOKGUARD": 499000 },
  },
};
