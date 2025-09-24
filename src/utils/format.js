export const formatVND = (n) => {
    if (!n && n !== 0) return '';
    try { return n.toLocaleString('vi-VN') + ' ₫'; } catch { return n + ' ₫'; }
};