// types/alert.ts hoặc models/alert.ts
export type AlertSeverity = 'low' | 'medium' | 'high';
export type AlertCategory = 'fraud' | 'budget' | 'low_balance' | 'other';

export interface Alert {
  id: string;
  severity: AlertSeverity;
  title?: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  source: string;
  type?: AlertCategory;
  relatedDeviceId?: string;
}

// Dữ liệu cảnh báo (gồm bản ghi ngân hàng thực tế và cảnh báo mô phỏng)
export const mockAlerts: Alert[] = [
  {
    id: "ALT-FRD-01",
    severity: "high",
    title: "Giao dịch bất thường tại nước ngoài",
    message: "Thẻ ghi nợ quốc tế VISA vừa phát sinh thanh toán 18.500.000 ₫ tại POS London, United Kingdom. Vui lòng xác thực ngay.",
    timestamp: "2026-11-01T13:45:00Z",
    isRead: false,
    source: "Hệ thống AI Phát hiện gian lận",
    type: "fraud",
  },
  {
    id: "ALT-FRD-02",
    severity: "high",
    title: "Phát hiện đăng nhập từ thiết bị lạ",
    message: "Tài khoản của bạn vừa đăng nhập từ địa chỉ IP 103.25.14.9 (Singapore) trên trình duyệt Safari lúc 02:15 sáng.",
    timestamp: "2026-11-01T11:20:00Z",
    isRead: false,
    source: "Hệ thống Bảo mật danh tính",
    type: "fraud",
  },
  {
    id: "ALT-BDG-01",
    severity: "medium",
    title: "Cảnh báo vượt 85% hạn mức ngân sách Ăn uống",
    message: "Bạn đã chi tiêu 6.800.000 / 8.000.000 ₫ cho hạng mục Ăn uống tháng này. Dự kiến sẽ chạm ngưỡng hạn mức trong 4 ngày tới.",
    timestamp: "2026-11-01T09:15:00Z",
    isRead: false,
    source: "Hệ thống Quản lý ngân sách PFM",
    type: "budget",
  },
  {
    id: "ALT-BDG-02",
    severity: "medium",
    title: "Chi tiêu Mua sắm tăng đột biến",
    message: "Chi tiêu nhóm Mua sắm tuần này tăng 45% so với tuần trước (tổng chi 4.250.000 ₫). Hãy cân nhắc điều chỉnh để đạt mục tiêu tích lũy.",
    timestamp: "2026-10-31T16:30:00Z",
    isRead: true,
    source: "Hệ thống Phân tích hành vi",
    type: "budget",
  },
  {
    id: "ALT-BAL-01",
    severity: "medium",
    title: "Số dư thấp trước kỳ trích nợ tự động",
    message: "Khoản trả góp định kỳ 3.200.000 ₫ sẽ được tự động trích nợ vào ngày 05/11. Số dư tài khoản thanh toán phụ hiện chỉ còn 850.000 ₫.",
    timestamp: "2026-10-31T08:00:00Z",
    isRead: true,
    source: "Dịch vụ Thanh toán tự động",
    type: "low_balance",
  },
  {
    id: "ALT-BAL-02",
    severity: "low",
    title: "Số dư tài khoản tiết kiệm linh hoạt chạm ngưỡng cảnh báo",
    message: "Tài khoản ví tiêu dùng nhanh hiện còn 350.000 ₫ (dưới ngưỡng tối thiểu 500.000 ₫ cài đặt trong tài khoản).",
    timestamp: "2026-10-30T14:10:00Z",
    isRead: true,
    source: "Cảnh báo số dư cá nhân",
    type: "low_balance",
  },
  {
    "id": "ALT-1001",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực D.",
    "timestamp": "2026-08-01T03:47:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-14"
  },
  {
    "id": "ALT-1002",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực B.",
    "timestamp": "2026-08-01T05:25:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-49"
  },
  {
    "id": "ALT-1003",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế B.",
    "timestamp": "2026-08-01T07:13:00Z",
    "isRead": true,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-99"
  },
  {
    "id": "ALT-1004",
    "severity": "medium",
    "message": "Pin của cảm biến Cụm chiếu sáng đang ở mức thấp (2%).",
    "timestamp": "2026-08-01T07:25:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-43"
  },
  {
    "id": "ALT-1005",
    "severity": "medium",
    "message": "Tải CPU của Gateway Cụm chiếu sáng cao bất thường (92%).",
    "timestamp": "2026-08-01T08:34:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-70"
  },
  {
    "id": "ALT-1006",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Tầng hầm.",
    "timestamp": "2026-08-01T09:49:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-76"
  },
  {
    "id": "ALT-1007",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Router Core sắp đầy (còn lại 72%).",
    "timestamp": "2026-08-01T11:03:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-43"
  },
  {
    "id": "ALT-1008",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Gateway trung tâm sắp đầy (còn lại 50%).",
    "timestamp": "2026-08-01T12:09:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-19"
  },
  {
    "id": "ALT-1009",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực Khu trung tâm.",
    "timestamp": "2026-08-01T14:05:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-62"
  },
  {
    "id": "ALT-1010",
    "severity": "medium",
    "message": "Pin của cảm biến Gateway trung tâm đang ở mức thấp (16%).",
    "timestamp": "2026-08-01T14:25:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-81"
  },
  {
    "id": "ALT-1011",
    "severity": "low",
    "message": "Thiết bị Gateway trung tâm đã được khởi động lại thành công.",
    "timestamp": "2026-08-01T15:48:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-89"
  },
  {
    "id": "ALT-1012",
    "severity": "high",
    "message": "Mất kết nối với Camera PTZ tại tầng 55.",
    "timestamp": "2026-08-01T17:48:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-31"
  },
  {
    "id": "ALT-1013",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Trạm kiểm soát sắp đầy (còn lại 39%).",
    "timestamp": "2026-08-01T18:43:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-48"
  },
  {
    "id": "ALT-1014",
    "severity": "low",
    "message": "Thiết bị Cụm chiếu sáng đã được khởi động lại thành công.",
    "timestamp": "2026-08-01T19:41:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-59"
  },
  {
    "id": "ALT-1015",
    "severity": "high",
    "message": "Mất kết nối với Gateway trung tâm tại tầng 80.",
    "timestamp": "2026-08-01T20:53:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-81"
  },
  {
    "id": "ALT-1016",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Router Core.",
    "timestamp": "2026-08-01T21:27:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-76"
  },
  {
    "id": "ALT-1017",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ DB-Master.",
    "timestamp": "2026-08-01T23:23:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-89"
  },
  {
    "id": "ALT-1018",
    "severity": "high",
    "message": "Mất kết nối với Gateway trung tâm tại tầng 92.",
    "timestamp": "2026-08-02T00:00:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-34"
  },
  {
    "id": "ALT-1019",
    "severity": "low",
    "message": "Thiết bị Gateway trung tâm đã được khởi động lại thành công.",
    "timestamp": "2026-08-02T00:47:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-24"
  },
  {
    "id": "ALT-1020",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Cảm biến độ ẩm sắp đầy (còn lại 95%).",
    "timestamp": "2026-08-02T01:37:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-60"
  },
  {
    "id": "ALT-1021",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Access Point sắp đầy (còn lại 64%).",
    "timestamp": "2026-08-02T02:28:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-73"
  },
  {
    "id": "ALT-1022",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Tầng hầm.",
    "timestamp": "2026-08-02T03:53:00Z",
    "isRead": true,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-46"
  },
  {
    "id": "ALT-1023",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Kho bãi.",
    "timestamp": "2026-08-02T05:17:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-82"
  },
  {
    "id": "ALT-1024",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ DB-Master vượt quá ngưỡng nguy hiểm (42°C).",
    "timestamp": "2026-08-02T05:29:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-28"
  },
  {
    "id": "ALT-1025",
    "severity": "high",
    "message": "Cửa an ninh Router Core không thể khóa.",
    "timestamp": "2026-08-02T05:46:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-47"
  },
  {
    "id": "ALT-1026",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ App-Node-2.",
    "timestamp": "2026-08-02T06:27:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-81"
  },
  {
    "id": "ALT-1027",
    "severity": "high",
    "message": "Mất kết nối với Access Point tại tầng 15.",
    "timestamp": "2026-08-02T07:45:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-69"
  },
  {
    "id": "ALT-1028",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực D.",
    "timestamp": "2026-08-02T09:45:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-11"
  },
  {
    "id": "ALT-1029",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Cụm chiếu sáng.",
    "timestamp": "2026-08-02T10:47:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-31"
  },
  {
    "id": "ALT-1030",
    "severity": "medium",
    "message": "Pin của cảm biến Gateway trung tâm đang ở mức thấp (68%).",
    "timestamp": "2026-08-02T11:06:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-29"
  },
  {
    "id": "ALT-1031",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Tầng hầm.",
    "timestamp": "2026-08-02T12:54:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-88"
  },
  {
    "id": "ALT-1032",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực C, đang sử dụng UPS.",
    "timestamp": "2026-08-02T13:55:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-29"
  },
  {
    "id": "ALT-1033",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 77.",
    "timestamp": "2026-08-02T14:54:00Z",
    "isRead": true,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-23"
  },
  {
    "id": "ALT-1034",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Khu ngoại vi.",
    "timestamp": "2026-08-02T16:27:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-22"
  },
  {
    "id": "ALT-1035",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Camera PTZ.",
    "timestamp": "2026-08-02T17:15:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-41"
  },
  {
    "id": "ALT-1036",
    "severity": "high",
    "message": "Camera giám sát Cụm chiếu sáng ngoại tuyến.",
    "timestamp": "2026-08-02T18:55:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-38"
  },
  {
    "id": "ALT-1037",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực B.",
    "timestamp": "2026-08-02T20:15:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-10"
  },
  {
    "id": "ALT-1038",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế D.",
    "timestamp": "2026-08-02T21:26:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-98"
  },
  {
    "id": "ALT-1039",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực A.",
    "timestamp": "2026-08-02T22:16:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-66"
  },
  {
    "id": "ALT-1040",
    "severity": "high",
    "message": "Camera giám sát Access Point ngoại tuyến.",
    "timestamp": "2026-08-02T22:24:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-57"
  },
  {
    "id": "ALT-1041",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Trạm kiểm soát.",
    "timestamp": "2026-08-02T22:55:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-99"
  },
  {
    "id": "ALT-1042",
    "severity": "medium",
    "message": "Tải CPU của Gateway Cảm biến độ ẩm cao bất thường (82%).",
    "timestamp": "2026-08-03T00:03:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-77"
  },
  {
    "id": "ALT-1043",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Cảm biến độ ẩm sắp đầy (còn lại 71%).",
    "timestamp": "2026-08-03T01:23:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-22"
  },
  {
    "id": "ALT-1044",
    "severity": "low",
    "message": "Thiết bị Cảm biến độ ẩm đã được khởi động lại thành công.",
    "timestamp": "2026-08-03T01:43:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-21"
  },
  {
    "id": "ALT-1045",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ Backup-NAS.",
    "timestamp": "2026-08-03T03:36:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-40"
  },
  {
    "id": "ALT-1046",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Trạm kiểm soát.",
    "timestamp": "2026-08-03T03:49:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-91"
  },
  {
    "id": "ALT-1047",
    "severity": "high",
    "message": "Mất kết nối với Gateway trung tâm tại tầng 66.",
    "timestamp": "2026-08-03T05:05:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-46"
  },
  {
    "id": "ALT-1048",
    "severity": "high",
    "message": "Camera giám sát Camera PTZ ngoại tuyến.",
    "timestamp": "2026-08-03T06:25:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-86"
  },
  {
    "id": "ALT-1049",
    "severity": "high",
    "message": "Cửa an ninh Camera PTZ không thể khóa.",
    "timestamp": "2026-08-03T06:56:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-89"
  },
  {
    "id": "ALT-1050",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Khu trung tâm.",
    "timestamp": "2026-08-03T07:50:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-15"
  },
  {
    "id": "ALT-1051",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Cụm chiếu sáng.",
    "timestamp": "2026-08-03T09:36:00Z",
    "isRead": false,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-92"
  },
  {
    "id": "ALT-1052",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Gateway trung tâm.",
    "timestamp": "2026-08-03T09:49:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-27"
  },
  {
    "id": "ALT-1053",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Camera PTZ.",
    "timestamp": "2026-08-03T10:56:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-15"
  },
  {
    "id": "ALT-1054",
    "severity": "high",
    "message": "Camera giám sát Trạm kiểm soát ngoại tuyến.",
    "timestamp": "2026-08-03T11:33:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-47"
  },
  {
    "id": "ALT-1055",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ Backup-NAS.",
    "timestamp": "2026-08-03T11:47:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-96"
  },
  {
    "id": "ALT-1056",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Router Core sắp đầy (còn lại 6%).",
    "timestamp": "2026-08-03T11:55:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-77"
  },
  {
    "id": "ALT-1057",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Cụm chiếu sáng.",
    "timestamp": "2026-08-03T12:58:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-14"
  },
  {
    "id": "ALT-1058",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Camera PTZ.",
    "timestamp": "2026-08-03T14:54:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-95"
  },
  {
    "id": "ALT-1059",
    "severity": "high",
    "message": "Mất kết nối với Access Point tại tầng 83.",
    "timestamp": "2026-08-03T15:58:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-93"
  },
  {
    "id": "ALT-1060",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Router Core sắp đầy (còn lại 61%).",
    "timestamp": "2026-08-03T16:17:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-79"
  },
  {
    "id": "ALT-1061",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Access Point.",
    "timestamp": "2026-08-03T17:59:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-40"
  },
  {
    "id": "ALT-1062",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực C.",
    "timestamp": "2026-08-03T19:07:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-55"
  },
  {
    "id": "ALT-1063",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Access Point.",
    "timestamp": "2026-08-03T19:35:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-81"
  },
  {
    "id": "ALT-1064",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Cụm chiếu sáng.",
    "timestamp": "2026-08-03T20:26:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-37"
  },
  {
    "id": "ALT-1065",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Camera PTZ.",
    "timestamp": "2026-08-03T22:01:00Z",
    "isRead": false,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-55"
  },
  {
    "id": "ALT-1066",
    "severity": "high",
    "message": "Camera giám sát Gateway trung tâm ngoại tuyến.",
    "timestamp": "2026-08-03T22:55:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-49"
  },
  {
    "id": "ALT-1067",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ DB-Master.",
    "timestamp": "2026-08-03T23:52:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-16"
  },
  {
    "id": "ALT-1068",
    "severity": "high",
    "message": "Cửa an ninh Camera PTZ không thể khóa.",
    "timestamp": "2026-08-04T00:05:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-72"
  },
  {
    "id": "ALT-1069",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Gateway trung tâm sắp đầy (còn lại 58%).",
    "timestamp": "2026-08-04T00:53:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-88"
  },
  {
    "id": "ALT-1070",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực A, đang sử dụng UPS.",
    "timestamp": "2026-08-04T02:35:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-55"
  },
  {
    "id": "ALT-1071",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Router Core.",
    "timestamp": "2026-08-04T03:29:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-16"
  },
  {
    "id": "ALT-1072",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 93.",
    "timestamp": "2026-08-04T05:17:00Z",
    "isRead": true,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-58"
  },
  {
    "id": "ALT-1073",
    "severity": "medium",
    "message": "Pin của cảm biến Access Point đang ở mức thấp (84%).",
    "timestamp": "2026-08-04T06:24:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-19"
  },
  {
    "id": "ALT-1074",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Router Core.",
    "timestamp": "2026-08-04T07:05:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-63"
  },
  {
    "id": "ALT-1075",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực B.",
    "timestamp": "2026-08-04T07:43:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-51"
  },
  {
    "id": "ALT-1076",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ App-Node-2.",
    "timestamp": "2026-08-04T08:47:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-28"
  },
  {
    "id": "ALT-1077",
    "severity": "medium",
    "message": "Tải CPU của Gateway Access Point cao bất thường (28%).",
    "timestamp": "2026-08-04T09:57:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-82"
  },
  {
    "id": "ALT-1078",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 2.",
    "timestamp": "2026-08-04T10:47:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-91"
  },
  {
    "id": "ALT-1079",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực Khu ngoại vi.",
    "timestamp": "2026-08-04T11:50:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-99"
  },
  {
    "id": "ALT-1080",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực D.",
    "timestamp": "2026-08-04T12:03:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-24"
  },
  {
    "id": "ALT-1081",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực D, đang sử dụng UPS.",
    "timestamp": "2026-08-04T12:54:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-86"
  },
  {
    "id": "ALT-1082",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ DB-Master.",
    "timestamp": "2026-08-04T13:59:00Z",
    "isRead": true,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-61"
  },
  {
    "id": "ALT-1083",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Khu ngoại vi.",
    "timestamp": "2026-08-04T14:26:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-69"
  },
  {
    "id": "ALT-1084",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Trạm kiểm soát sắp đầy (còn lại 25%).",
    "timestamp": "2026-08-04T16:03:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-82"
  },
  {
    "id": "ALT-1085",
    "severity": "high",
    "message": "Cửa an ninh Camera PTZ không thể khóa.",
    "timestamp": "2026-08-04T16:22:00Z",
    "isRead": true,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-40"
  },
  {
    "id": "ALT-1086",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ App-Node-2 vượt quá ngưỡng nguy hiểm (6°C).",
    "timestamp": "2026-08-04T18:12:00Z",
    "isRead": true,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-13"
  },
  {
    "id": "ALT-1087",
    "severity": "high",
    "message": "Mất kết nối với Cụm chiếu sáng tại tầng 38.",
    "timestamp": "2026-08-04T19:41:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-62"
  },
  {
    "id": "ALT-1088",
    "severity": "medium",
    "message": "Tải CPU của Gateway Cụm chiếu sáng cao bất thường (18%).",
    "timestamp": "2026-08-04T21:08:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-16"
  },
  {
    "id": "ALT-1089",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ Backup-NAS vượt quá ngưỡng nguy hiểm (24°C).",
    "timestamp": "2026-08-04T22:21:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-15"
  },
  {
    "id": "ALT-1090",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế C.",
    "timestamp": "2026-08-04T22:50:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-17"
  },
  {
    "id": "ALT-1091",
    "severity": "low",
    "message": "Thiết bị Access Point đã được khởi động lại thành công.",
    "timestamp": "2026-08-05T00:14:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-44"
  },
  {
    "id": "ALT-1092",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế B.",
    "timestamp": "2026-08-05T02:09:00Z",
    "isRead": true,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-16"
  },
  {
    "id": "ALT-1093",
    "severity": "high",
    "message": "Camera giám sát Gateway trung tâm ngoại tuyến.",
    "timestamp": "2026-08-05T03:17:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-23"
  },
  {
    "id": "ALT-1094",
    "severity": "high",
    "message": "Mất kết nối với Router Core tại tầng 9.",
    "timestamp": "2026-08-05T04:05:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-57"
  },
  {
    "id": "ALT-1095",
    "severity": "high",
    "message": "Cửa an ninh Cảm biến độ ẩm không thể khóa.",
    "timestamp": "2026-08-05T04:10:00Z",
    "isRead": true,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-38"
  },
  {
    "id": "ALT-1096",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực D.",
    "timestamp": "2026-08-05T05:02:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-50"
  },
  {
    "id": "ALT-1097",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực A.",
    "timestamp": "2026-08-05T05:47:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-75"
  },
  {
    "id": "ALT-1098",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Tầng hầm.",
    "timestamp": "2026-08-05T07:41:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-72"
  },
  {
    "id": "ALT-1099",
    "severity": "low",
    "message": "Thiết bị Camera PTZ đã được khởi động lại thành công.",
    "timestamp": "2026-08-05T08:23:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-36"
  },
  {
    "id": "ALT-1100",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 41.",
    "timestamp": "2026-08-05T10:18:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-37"
  },
  {
    "id": "ALT-1101",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Khu trung tâm.",
    "timestamp": "2026-08-05T12:10:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-68"
  },
  {
    "id": "ALT-1102",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Trạm kiểm soát.",
    "timestamp": "2026-08-05T12:33:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-85"
  },
  {
    "id": "ALT-1103",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Khu ngoại vi.",
    "timestamp": "2026-08-05T13:45:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-70"
  },
  {
    "id": "ALT-1104",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Camera PTZ sắp đầy (còn lại 47%).",
    "timestamp": "2026-08-05T14:29:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-53"
  },
  {
    "id": "ALT-1105",
    "severity": "high",
    "message": "Camera giám sát Cảm biến độ ẩm ngoại tuyến.",
    "timestamp": "2026-08-05T15:51:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-89"
  },
  {
    "id": "ALT-1106",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 11.",
    "timestamp": "2026-08-05T17:46:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-28"
  },
  {
    "id": "ALT-1107",
    "severity": "low",
    "message": "Thiết bị Gateway trung tâm đã được khởi động lại thành công.",
    "timestamp": "2026-08-05T19:17:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-35"
  },
  {
    "id": "ALT-1108",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế A.",
    "timestamp": "2026-08-05T20:40:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-68"
  },
  {
    "id": "ALT-1109",
    "severity": "high",
    "message": "Mất kết nối với Access Point tại tầng 68.",
    "timestamp": "2026-08-05T21:20:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-84"
  },
  {
    "id": "ALT-1110",
    "severity": "high",
    "message": "Cửa an ninh Router Core không thể khóa.",
    "timestamp": "2026-08-05T21:55:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-13"
  },
  {
    "id": "ALT-1111",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Cảm biến độ ẩm.",
    "timestamp": "2026-08-05T23:46:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-89"
  },
  {
    "id": "ALT-1112",
    "severity": "high",
    "message": "Mất kết nối với Camera PTZ tại tầng 24.",
    "timestamp": "2026-08-06T00:00:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-76"
  },
  {
    "id": "ALT-1113",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 32.",
    "timestamp": "2026-08-06T01:21:00Z",
    "isRead": true,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-90"
  },
  {
    "id": "ALT-1114",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Cụm chiếu sáng.",
    "timestamp": "2026-08-06T02:39:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-40"
  },
  {
    "id": "ALT-1115",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Router Core.",
    "timestamp": "2026-08-06T04:04:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-97"
  },
  {
    "id": "ALT-1116",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Tầng hầm.",
    "timestamp": "2026-08-06T05:45:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-68"
  },
  {
    "id": "ALT-1117",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ App-Node-2 vượt quá ngưỡng nguy hiểm (66°C).",
    "timestamp": "2026-08-06T07:35:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-40"
  },
  {
    "id": "ALT-1118",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Trạm kiểm soát.",
    "timestamp": "2026-08-06T09:10:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-56"
  },
  {
    "id": "ALT-1119",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Access Point.",
    "timestamp": "2026-08-06T09:49:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-34"
  },
  {
    "id": "ALT-1120",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực C, đang sử dụng UPS.",
    "timestamp": "2026-08-06T10:10:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-69"
  },
  {
    "id": "ALT-1121",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Cảm biến độ ẩm sắp đầy (còn lại 1%).",
    "timestamp": "2026-08-06T10:15:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-80"
  },
  {
    "id": "ALT-1122",
    "severity": "high",
    "message": "Mất kết nối với Gateway trung tâm tại tầng 56.",
    "timestamp": "2026-08-06T11:38:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-54"
  },
  {
    "id": "ALT-1123",
    "severity": "medium",
    "message": "Tải CPU của Gateway Trạm kiểm soát cao bất thường (72%).",
    "timestamp": "2026-08-06T11:53:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-55"
  },
  {
    "id": "ALT-1124",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế D.",
    "timestamp": "2026-08-06T11:58:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-83"
  },
  {
    "id": "ALT-1125",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Kho bãi.",
    "timestamp": "2026-08-06T13:37:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-76"
  },
  {
    "id": "ALT-1126",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế B.",
    "timestamp": "2026-08-06T13:46:00Z",
    "isRead": true,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-86"
  },
  {
    "id": "ALT-1127",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Trạm kiểm soát.",
    "timestamp": "2026-08-06T14:46:00Z",
    "isRead": false,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-62"
  },
  {
    "id": "ALT-1128",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Gateway trung tâm.",
    "timestamp": "2026-08-06T16:05:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-62"
  },
  {
    "id": "ALT-1129",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Cảm biến độ ẩm.",
    "timestamp": "2026-08-06T17:26:00Z",
    "isRead": false,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-12"
  },
  {
    "id": "ALT-1130",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Camera PTZ.",
    "timestamp": "2026-08-06T18:32:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-43"
  },
  {
    "id": "ALT-1131",
    "severity": "high",
    "message": "Mất kết nối với Camera PTZ tại tầng 31.",
    "timestamp": "2026-08-06T18:43:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-49"
  },
  {
    "id": "ALT-1132",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Khu ngoại vi.",
    "timestamp": "2026-08-06T20:17:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-37"
  },
  {
    "id": "ALT-1133",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ App-Node-2.",
    "timestamp": "2026-08-06T20:43:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-55"
  },
  {
    "id": "ALT-1134",
    "severity": "high",
    "message": "Cửa an ninh Camera PTZ không thể khóa.",
    "timestamp": "2026-08-06T21:07:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-12"
  },
  {
    "id": "ALT-1135",
    "severity": "high",
    "message": "Mất kết nối với Gateway trung tâm tại tầng 44.",
    "timestamp": "2026-08-06T21:42:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-52"
  },
  {
    "id": "ALT-1136",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế C.",
    "timestamp": "2026-08-06T23:34:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-73"
  },
  {
    "id": "ALT-1137",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ App-Node-2 vượt quá ngưỡng nguy hiểm (39°C).",
    "timestamp": "2026-08-07T01:09:00Z",
    "isRead": true,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-15"
  },
  {
    "id": "ALT-1138",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Trạm kiểm soát.",
    "timestamp": "2026-08-07T03:09:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-70"
  },
  {
    "id": "ALT-1139",
    "severity": "high",
    "message": "Cửa an ninh Cảm biến độ ẩm không thể khóa.",
    "timestamp": "2026-08-07T04:15:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-16"
  },
  {
    "id": "ALT-1140",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Router Core sắp đầy (còn lại 72%).",
    "timestamp": "2026-08-07T05:29:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-82"
  },
  {
    "id": "ALT-1141",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế A.",
    "timestamp": "2026-08-07T06:46:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-57"
  },
  {
    "id": "ALT-1142",
    "severity": "low",
    "message": "Thiết bị Trạm kiểm soát đã được khởi động lại thành công.",
    "timestamp": "2026-08-07T07:33:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-29"
  },
  {
    "id": "ALT-1143",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Gateway trung tâm.",
    "timestamp": "2026-08-07T08:25:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-53"
  },
  {
    "id": "ALT-1144",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Cảm biến độ ẩm.",
    "timestamp": "2026-08-07T09:32:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-62"
  },
  {
    "id": "ALT-1145",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Khu ngoại vi.",
    "timestamp": "2026-08-07T10:58:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-25"
  },
  {
    "id": "ALT-1146",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Camera PTZ.",
    "timestamp": "2026-08-07T11:52:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-11"
  },
  {
    "id": "ALT-1147",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Tầng hầm, đang sử dụng UPS.",
    "timestamp": "2026-08-07T12:03:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-37"
  },
  {
    "id": "ALT-1148",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ Cache-Server.",
    "timestamp": "2026-08-07T14:01:00Z",
    "isRead": true,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-36"
  },
  {
    "id": "ALT-1149",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Khu trung tâm.",
    "timestamp": "2026-08-07T15:01:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-74"
  },
  {
    "id": "ALT-1150",
    "severity": "medium",
    "message": "Tải CPU của Gateway Trạm kiểm soát cao bất thường (93%).",
    "timestamp": "2026-08-07T15:56:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-54"
  },
  {
    "id": "ALT-1151",
    "severity": "low",
    "message": "Thiết bị Gateway trung tâm đã được khởi động lại thành công.",
    "timestamp": "2026-08-07T16:33:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-14"
  },
  {
    "id": "ALT-1152",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Kho bãi, đang sử dụng UPS.",
    "timestamp": "2026-08-07T17:07:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-19"
  },
  {
    "id": "ALT-1153",
    "severity": "high",
    "message": "Cửa an ninh Cụm chiếu sáng không thể khóa.",
    "timestamp": "2026-08-07T18:49:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-37"
  },
  {
    "id": "ALT-1154",
    "severity": "high",
    "message": "Mất kết nối với Cảm biến độ ẩm tại tầng 90.",
    "timestamp": "2026-08-07T19:55:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-53"
  },
  {
    "id": "ALT-1155",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ Cache-Server.",
    "timestamp": "2026-08-07T20:19:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-67"
  },
  {
    "id": "ALT-1156",
    "severity": "high",
    "message": "Camera giám sát Camera PTZ ngoại tuyến.",
    "timestamp": "2026-08-07T21:14:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-11"
  },
  {
    "id": "ALT-1157",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Tầng hầm.",
    "timestamp": "2026-08-07T21:59:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-80"
  },
  {
    "id": "ALT-1158",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Cảm biến độ ẩm.",
    "timestamp": "2026-08-07T22:36:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-20"
  },
  {
    "id": "ALT-1159",
    "severity": "low",
    "message": "Thiết bị Gateway trung tâm đã được khởi động lại thành công.",
    "timestamp": "2026-08-07T22:45:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-16"
  },
  {
    "id": "ALT-1160",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực C, đang sử dụng UPS.",
    "timestamp": "2026-08-08T00:03:00Z",
    "isRead": true,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-46"
  },
  {
    "id": "ALT-1161",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực B.",
    "timestamp": "2026-08-08T01:31:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-82"
  },
  {
    "id": "ALT-1162",
    "severity": "high",
    "message": "Mất kết nối với Cảm biến độ ẩm tại tầng 69.",
    "timestamp": "2026-08-08T03:29:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-34"
  },
  {
    "id": "ALT-1163",
    "severity": "high",
    "message": "Camera giám sát Access Point ngoại tuyến.",
    "timestamp": "2026-08-08T03:56:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-95"
  },
  {
    "id": "ALT-1164",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Tầng hầm.",
    "timestamp": "2026-08-08T05:14:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-34"
  },
  {
    "id": "ALT-1165",
    "severity": "high",
    "message": "Mất kết nối với Access Point tại tầng 48.",
    "timestamp": "2026-08-08T05:35:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-53"
  },
  {
    "id": "ALT-1166",
    "severity": "low",
    "message": "Thiết bị Camera PTZ đã được khởi động lại thành công.",
    "timestamp": "2026-08-08T05:46:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-55"
  },
  {
    "id": "ALT-1167",
    "severity": "medium",
    "message": "Pin của cảm biến Access Point đang ở mức thấp (7%).",
    "timestamp": "2026-08-08T07:10:00Z",
    "isRead": false,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-99"
  },
  {
    "id": "ALT-1168",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Khu ngoại vi, đang sử dụng UPS.",
    "timestamp": "2026-08-08T08:26:00Z",
    "isRead": true,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-63"
  },
  {
    "id": "ALT-1169",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Camera PTZ.",
    "timestamp": "2026-08-08T08:40:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-35"
  },
  {
    "id": "ALT-1170",
    "severity": "medium",
    "message": "Pin của cảm biến Router Core đang ở mức thấp (7%).",
    "timestamp": "2026-08-08T10:19:00Z",
    "isRead": false,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-38"
  },
  {
    "id": "ALT-1171",
    "severity": "medium",
    "message": "Pin của cảm biến Cụm chiếu sáng đang ở mức thấp (94%).",
    "timestamp": "2026-08-08T10:24:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-52"
  },
  {
    "id": "ALT-1172",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Cảm biến độ ẩm.",
    "timestamp": "2026-08-08T11:33:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-39"
  },
  {
    "id": "ALT-1173",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Trạm kiểm soát.",
    "timestamp": "2026-08-08T11:47:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-48"
  },
  {
    "id": "ALT-1174",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ Backup-NAS vượt quá ngưỡng nguy hiểm (98°C).",
    "timestamp": "2026-08-08T12:13:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-70"
  },
  {
    "id": "ALT-1175",
    "severity": "low",
    "message": "Thiết bị Access Point đã được khởi động lại thành công.",
    "timestamp": "2026-08-08T12:51:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-66"
  },
  {
    "id": "ALT-1176",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Tầng hầm.",
    "timestamp": "2026-08-08T13:03:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-15"
  },
  {
    "id": "ALT-1177",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 6.",
    "timestamp": "2026-08-08T14:57:00Z",
    "isRead": true,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-23"
  },
  {
    "id": "ALT-1178",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 99.",
    "timestamp": "2026-08-08T15:09:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-20"
  },
  {
    "id": "ALT-1179",
    "severity": "low",
    "message": "Thiết bị Access Point đã được khởi động lại thành công.",
    "timestamp": "2026-08-08T16:02:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-93"
  },
  {
    "id": "ALT-1180",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Gateway trung tâm.",
    "timestamp": "2026-08-08T16:46:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-26"
  },
  {
    "id": "ALT-1181",
    "severity": "high",
    "message": "Camera giám sát Cảm biến độ ẩm ngoại tuyến.",
    "timestamp": "2026-08-08T17:14:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-60"
  },
  {
    "id": "ALT-1182",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực C, đang sử dụng UPS.",
    "timestamp": "2026-08-08T18:55:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-93"
  },
  {
    "id": "ALT-1183",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Trạm kiểm soát sắp đầy (còn lại 12%).",
    "timestamp": "2026-08-08T20:47:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-56"
  },
  {
    "id": "ALT-1184",
    "severity": "medium",
    "message": "Pin của cảm biến Trạm kiểm soát đang ở mức thấp (87%).",
    "timestamp": "2026-08-08T22:04:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-76"
  },
  {
    "id": "ALT-1185",
    "severity": "medium",
    "message": "Pin của cảm biến Access Point đang ở mức thấp (14%).",
    "timestamp": "2026-08-08T23:56:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-97"
  },
  {
    "id": "ALT-1186",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Cụm chiếu sáng.",
    "timestamp": "2026-08-09T00:59:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-73"
  },
  {
    "id": "ALT-1187",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực D, đang sử dụng UPS.",
    "timestamp": "2026-08-09T02:00:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-70"
  },
  {
    "id": "ALT-1188",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Trạm kiểm soát.",
    "timestamp": "2026-08-09T03:17:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-86"
  },
  {
    "id": "ALT-1189",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 86.",
    "timestamp": "2026-08-09T04:49:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-74"
  },
  {
    "id": "ALT-1190",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 5.",
    "timestamp": "2026-08-09T05:57:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-61"
  },
  {
    "id": "ALT-1191",
    "severity": "medium",
    "message": "Pin của cảm biến Cảm biến độ ẩm đang ở mức thấp (39%).",
    "timestamp": "2026-08-09T07:55:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-98"
  },
  {
    "id": "ALT-1192",
    "severity": "medium",
    "message": "Pin của cảm biến Cảm biến độ ẩm đang ở mức thấp (87%).",
    "timestamp": "2026-08-09T09:44:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-23"
  },
  {
    "id": "ALT-1193",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 14.",
    "timestamp": "2026-08-09T11:17:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-59"
  },
  {
    "id": "ALT-1194",
    "severity": "high",
    "message": "Mất kết nối với Access Point tại tầng 14.",
    "timestamp": "2026-08-09T11:46:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-77"
  },
  {
    "id": "ALT-1195",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Gateway trung tâm.",
    "timestamp": "2026-08-09T13:35:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-82"
  },
  {
    "id": "ALT-1196",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế B.",
    "timestamp": "2026-08-09T15:33:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-66"
  },
  {
    "id": "ALT-1197",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Trạm kiểm soát.",
    "timestamp": "2026-08-09T16:20:00Z",
    "isRead": false,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-21"
  },
  {
    "id": "ALT-1198",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ DB-Master vượt quá ngưỡng nguy hiểm (1°C).",
    "timestamp": "2026-08-09T17:54:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-73"
  },
  {
    "id": "ALT-1199",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực B.",
    "timestamp": "2026-08-09T18:09:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-18"
  },
  {
    "id": "ALT-1200",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực D.",
    "timestamp": "2026-08-09T19:38:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-40"
  },
  {
    "id": "ALT-1201",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Access Point.",
    "timestamp": "2026-08-09T20:22:00Z",
    "isRead": false,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-32"
  },
  {
    "id": "ALT-1202",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ DB-Master.",
    "timestamp": "2026-08-09T20:40:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-69"
  },
  {
    "id": "ALT-1203",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực A, đang sử dụng UPS.",
    "timestamp": "2026-08-09T22:04:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-22"
  },
  {
    "id": "ALT-1204",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế A.",
    "timestamp": "2026-08-09T23:28:00Z",
    "isRead": true,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-55"
  },
  {
    "id": "ALT-1205",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Cụm chiếu sáng.",
    "timestamp": "2026-08-10T00:25:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-17"
  },
  {
    "id": "ALT-1206",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ Backup-NAS.",
    "timestamp": "2026-08-10T02:15:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-86"
  },
  {
    "id": "ALT-1207",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ DB-Master vượt quá ngưỡng nguy hiểm (99°C).",
    "timestamp": "2026-08-10T03:59:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-67"
  },
  {
    "id": "ALT-1208",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 61.",
    "timestamp": "2026-08-10T04:33:00Z",
    "isRead": true,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-35"
  },
  {
    "id": "ALT-1209",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Kho bãi.",
    "timestamp": "2026-08-10T05:27:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-94"
  },
  {
    "id": "ALT-1210",
    "severity": "high",
    "message": "Cửa an ninh Gateway trung tâm không thể khóa.",
    "timestamp": "2026-08-10T07:09:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-37"
  },
  {
    "id": "ALT-1211",
    "severity": "high",
    "message": "Cửa an ninh Cụm chiếu sáng không thể khóa.",
    "timestamp": "2026-08-10T08:32:00Z",
    "isRead": true,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-97"
  },
  {
    "id": "ALT-1212",
    "severity": "high",
    "message": "Mất kết nối với Router Core tại tầng 79.",
    "timestamp": "2026-08-10T08:57:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-19"
  },
  {
    "id": "ALT-1213",
    "severity": "low",
    "message": "Thiết bị Router Core đã được khởi động lại thành công.",
    "timestamp": "2026-08-10T09:40:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-96"
  },
  {
    "id": "ALT-1214",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Trạm kiểm soát sắp đầy (còn lại 30%).",
    "timestamp": "2026-08-10T09:49:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-87"
  },
  {
    "id": "ALT-1215",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Khu ngoại vi, đang sử dụng UPS.",
    "timestamp": "2026-08-10T11:38:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-14"
  },
  {
    "id": "ALT-1216",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ Cache-Server.",
    "timestamp": "2026-08-10T13:30:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-82"
  },
  {
    "id": "ALT-1217",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực C, đang sử dụng UPS.",
    "timestamp": "2026-08-10T15:11:00Z",
    "isRead": true,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-35"
  },
  {
    "id": "ALT-1218",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Trạm kiểm soát.",
    "timestamp": "2026-08-10T17:07:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-50"
  },
  {
    "id": "ALT-1219",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Kho bãi, đang sử dụng UPS.",
    "timestamp": "2026-08-10T17:19:00Z",
    "isRead": true,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-27"
  },
  {
    "id": "ALT-1220",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Khu ngoại vi, đang sử dụng UPS.",
    "timestamp": "2026-08-10T17:33:00Z",
    "isRead": true,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-73"
  },
  {
    "id": "ALT-1221",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Router Core.",
    "timestamp": "2026-08-10T18:26:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-75"
  },
  {
    "id": "ALT-1222",
    "severity": "low",
    "message": "Thiết bị Cụm chiếu sáng đã được khởi động lại thành công.",
    "timestamp": "2026-08-10T19:24:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-81"
  },
  {
    "id": "ALT-1223",
    "severity": "high",
    "message": "Mất kết nối với Router Core tại tầng 99.",
    "timestamp": "2026-08-10T20:40:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-84"
  },
  {
    "id": "ALT-1224",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Khu trung tâm.",
    "timestamp": "2026-08-10T22:26:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-56"
  },
  {
    "id": "ALT-1225",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Cảm biến độ ẩm.",
    "timestamp": "2026-08-11T00:17:00Z",
    "isRead": false,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-19"
  },
  {
    "id": "ALT-1226",
    "severity": "medium",
    "message": "Tải CPU của Gateway Router Core cao bất thường (98%).",
    "timestamp": "2026-08-11T01:22:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-31"
  },
  {
    "id": "ALT-1227",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế C.",
    "timestamp": "2026-08-11T03:16:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-44"
  },
  {
    "id": "ALT-1228",
    "severity": "medium",
    "message": "Tải CPU của Gateway Cụm chiếu sáng cao bất thường (9%).",
    "timestamp": "2026-08-11T05:08:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-89"
  },
  {
    "id": "ALT-1229",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ Cache-Server vượt quá ngưỡng nguy hiểm (4°C).",
    "timestamp": "2026-08-11T05:47:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-23"
  },
  {
    "id": "ALT-1230",
    "severity": "medium",
    "message": "Pin của cảm biến Access Point đang ở mức thấp (57%).",
    "timestamp": "2026-08-11T07:03:00Z",
    "isRead": false,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-36"
  },
  {
    "id": "ALT-1231",
    "severity": "high",
    "message": "Cửa an ninh Cụm chiếu sáng không thể khóa.",
    "timestamp": "2026-08-11T07:40:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-74"
  },
  {
    "id": "ALT-1232",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Cảm biến độ ẩm.",
    "timestamp": "2026-08-11T09:25:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-55"
  },
  {
    "id": "ALT-1233",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Khu ngoại vi.",
    "timestamp": "2026-08-11T10:53:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-24"
  },
  {
    "id": "ALT-1234",
    "severity": "low",
    "message": "Thiết bị Trạm kiểm soát đã được khởi động lại thành công.",
    "timestamp": "2026-08-11T12:37:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-67"
  },
  {
    "id": "ALT-1235",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 84.",
    "timestamp": "2026-08-11T14:28:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-92"
  },
  {
    "id": "ALT-1236",
    "severity": "high",
    "message": "Camera giám sát Access Point ngoại tuyến.",
    "timestamp": "2026-08-11T14:48:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-10"
  },
  {
    "id": "ALT-1237",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ Backup-NAS vượt quá ngưỡng nguy hiểm (48°C).",
    "timestamp": "2026-08-11T15:31:00Z",
    "isRead": true,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-39"
  },
  {
    "id": "ALT-1238",
    "severity": "medium",
    "message": "Pin của cảm biến Cụm chiếu sáng đang ở mức thấp (91%).",
    "timestamp": "2026-08-11T15:59:00Z",
    "isRead": false,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-10"
  },
  {
    "id": "ALT-1239",
    "severity": "high",
    "message": "Cửa an ninh Gateway trung tâm không thể khóa.",
    "timestamp": "2026-08-11T16:35:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-58"
  },
  {
    "id": "ALT-1240",
    "severity": "high",
    "message": "Cửa an ninh Trạm kiểm soát không thể khóa.",
    "timestamp": "2026-08-11T16:41:00Z",
    "isRead": true,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-64"
  },
  {
    "id": "ALT-1241",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Kho bãi.",
    "timestamp": "2026-08-11T18:31:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-74"
  },
  {
    "id": "ALT-1242",
    "severity": "medium",
    "message": "Pin của cảm biến Cụm chiếu sáng đang ở mức thấp (83%).",
    "timestamp": "2026-08-11T20:05:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-27"
  },
  {
    "id": "ALT-1243",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ DB-Master.",
    "timestamp": "2026-08-11T20:13:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-52"
  },
  {
    "id": "ALT-1244",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Cảm biến độ ẩm sắp đầy (còn lại 74%).",
    "timestamp": "2026-08-11T20:25:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-14"
  },
  {
    "id": "ALT-1245",
    "severity": "high",
    "message": "Camera giám sát Access Point ngoại tuyến.",
    "timestamp": "2026-08-11T20:45:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-17"
  },
  {
    "id": "ALT-1246",
    "severity": "high",
    "message": "Mất kết nối với Access Point tại tầng 1.",
    "timestamp": "2026-08-11T21:52:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-98"
  },
  {
    "id": "ALT-1247",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực D, đang sử dụng UPS.",
    "timestamp": "2026-08-11T22:20:00Z",
    "isRead": true,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-74"
  },
  {
    "id": "ALT-1248",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ Backup-NAS.",
    "timestamp": "2026-08-11T22:53:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-59"
  },
  {
    "id": "ALT-1249",
    "severity": "high",
    "message": "Camera giám sát Trạm kiểm soát ngoại tuyến.",
    "timestamp": "2026-08-11T23:09:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-27"
  },
  {
    "id": "ALT-1250",
    "severity": "medium",
    "message": "Tải CPU của Gateway Access Point cao bất thường (16%).",
    "timestamp": "2026-08-12T01:03:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-94"
  },
  {
    "id": "ALT-1251",
    "severity": "high",
    "message": "Mất kết nối với Camera PTZ tại tầng 58.",
    "timestamp": "2026-08-12T02:45:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-83"
  },
  {
    "id": "ALT-1252",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực D.",
    "timestamp": "2026-08-12T04:13:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-12"
  },
  {
    "id": "ALT-1253",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực A.",
    "timestamp": "2026-08-12T05:22:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-15"
  },
  {
    "id": "ALT-1254",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 58.",
    "timestamp": "2026-08-12T05:43:00Z",
    "isRead": true,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-63"
  },
  {
    "id": "ALT-1255",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ Cache-Server vượt quá ngưỡng nguy hiểm (60°C).",
    "timestamp": "2026-08-12T06:28:00Z",
    "isRead": true,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-52"
  },
  {
    "id": "ALT-1256",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực B, đang sử dụng UPS.",
    "timestamp": "2026-08-12T07:07:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-19"
  },
  {
    "id": "ALT-1257",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 56.",
    "timestamp": "2026-08-12T07:23:00Z",
    "isRead": true,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-64"
  },
  {
    "id": "ALT-1258",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực C.",
    "timestamp": "2026-08-12T08:14:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-35"
  },
  {
    "id": "ALT-1259",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực Tầng hầm.",
    "timestamp": "2026-08-12T10:08:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-79"
  },
  {
    "id": "ALT-1260",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực C.",
    "timestamp": "2026-08-12T11:44:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-92"
  },
  {
    "id": "ALT-1261",
    "severity": "high",
    "message": "Camera giám sát Router Core ngoại tuyến.",
    "timestamp": "2026-08-12T12:22:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-53"
  },
  {
    "id": "ALT-1262",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ Backup-NAS vượt quá ngưỡng nguy hiểm (58°C).",
    "timestamp": "2026-08-12T12:33:00Z",
    "isRead": true,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-18"
  },
  {
    "id": "ALT-1263",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 18.",
    "timestamp": "2026-08-12T14:27:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-90"
  },
  {
    "id": "ALT-1264",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ DB-Master.",
    "timestamp": "2026-08-12T16:04:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-35"
  },
  {
    "id": "ALT-1265",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Gateway trung tâm sắp đầy (còn lại 95%).",
    "timestamp": "2026-08-12T17:41:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-30"
  },
  {
    "id": "ALT-1266",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Khu trung tâm, đang sử dụng UPS.",
    "timestamp": "2026-08-12T18:04:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-54"
  },
  {
    "id": "ALT-1267",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Gateway trung tâm sắp đầy (còn lại 61%).",
    "timestamp": "2026-08-12T19:33:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-57"
  },
  {
    "id": "ALT-1268",
    "severity": "medium",
    "message": "Tải CPU của Gateway Cụm chiếu sáng cao bất thường (73%).",
    "timestamp": "2026-08-12T20:05:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-48"
  },
  {
    "id": "ALT-1269",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Kho bãi.",
    "timestamp": "2026-08-12T21:02:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-57"
  },
  {
    "id": "ALT-1270",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Gateway trung tâm.",
    "timestamp": "2026-08-12T21:47:00Z",
    "isRead": false,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-72"
  },
  {
    "id": "ALT-1271",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Cảm biến độ ẩm.",
    "timestamp": "2026-08-12T22:28:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-42"
  },
  {
    "id": "ALT-1272",
    "severity": "medium",
    "message": "Tải CPU của Gateway Gateway trung tâm cao bất thường (91%).",
    "timestamp": "2026-08-12T23:22:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-62"
  },
  {
    "id": "ALT-1273",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Kho bãi, đang sử dụng UPS.",
    "timestamp": "2026-08-13T00:18:00Z",
    "isRead": true,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-25"
  },
  {
    "id": "ALT-1274",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 50.",
    "timestamp": "2026-08-13T01:37:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-57"
  },
  {
    "id": "ALT-1275",
    "severity": "medium",
    "message": "Tải CPU của Gateway Camera PTZ cao bất thường (28%).",
    "timestamp": "2026-08-13T03:07:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-51"
  },
  {
    "id": "ALT-1276",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực B, đang sử dụng UPS.",
    "timestamp": "2026-08-13T03:32:00Z",
    "isRead": true,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-29"
  },
  {
    "id": "ALT-1277",
    "severity": "low",
    "message": "Thiết bị Cụm chiếu sáng đã được khởi động lại thành công.",
    "timestamp": "2026-08-13T04:08:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-16"
  },
  {
    "id": "ALT-1278",
    "severity": "high",
    "message": "Cửa an ninh Cụm chiếu sáng không thể khóa.",
    "timestamp": "2026-08-13T04:58:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-16"
  },
  {
    "id": "ALT-1279",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Camera PTZ.",
    "timestamp": "2026-08-13T05:18:00Z",
    "isRead": false,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-57"
  },
  {
    "id": "ALT-1280",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Tầng hầm.",
    "timestamp": "2026-08-13T06:41:00Z",
    "isRead": true,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-53"
  },
  {
    "id": "ALT-1281",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Trạm kiểm soát sắp đầy (còn lại 55%).",
    "timestamp": "2026-08-13T07:34:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-39"
  },
  {
    "id": "ALT-1282",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Gateway trung tâm sắp đầy (còn lại 7%).",
    "timestamp": "2026-08-13T08:00:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-46"
  },
  {
    "id": "ALT-1283",
    "severity": "medium",
    "message": "Tải CPU của Gateway Router Core cao bất thường (48%).",
    "timestamp": "2026-08-13T08:49:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-38"
  },
  {
    "id": "ALT-1284",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Camera PTZ sắp đầy (còn lại 87%).",
    "timestamp": "2026-08-13T10:18:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-41"
  },
  {
    "id": "ALT-1285",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ Cache-Server vượt quá ngưỡng nguy hiểm (16°C).",
    "timestamp": "2026-08-13T10:40:00Z",
    "isRead": true,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-71"
  },
  {
    "id": "ALT-1286",
    "severity": "high",
    "message": "Mất kết nối với Camera PTZ tại tầng 71.",
    "timestamp": "2026-08-13T11:41:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-69"
  },
  {
    "id": "ALT-1287",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực A.",
    "timestamp": "2026-08-13T11:57:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-90"
  },
  {
    "id": "ALT-1288",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ DB-Master vượt quá ngưỡng nguy hiểm (99°C).",
    "timestamp": "2026-08-13T12:47:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-71"
  },
  {
    "id": "ALT-1289",
    "severity": "high",
    "message": "Cửa an ninh Camera PTZ không thể khóa.",
    "timestamp": "2026-08-13T13:09:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-11"
  },
  {
    "id": "ALT-1290",
    "severity": "high",
    "message": "Cửa an ninh Access Point không thể khóa.",
    "timestamp": "2026-08-13T14:22:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-96"
  },
  {
    "id": "ALT-1291",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 26.",
    "timestamp": "2026-08-13T14:50:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-67"
  },
  {
    "id": "ALT-1292",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Kho bãi.",
    "timestamp": "2026-08-13T16:16:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-83"
  },
  {
    "id": "ALT-1293",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Cảm biến độ ẩm sắp đầy (còn lại 86%).",
    "timestamp": "2026-08-13T18:05:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-64"
  },
  {
    "id": "ALT-1294",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 97.",
    "timestamp": "2026-08-13T20:03:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-79"
  },
  {
    "id": "ALT-1295",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 37.",
    "timestamp": "2026-08-13T20:10:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-14"
  },
  {
    "id": "ALT-1296",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Router Core sắp đầy (còn lại 63%).",
    "timestamp": "2026-08-13T20:53:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-35"
  },
  {
    "id": "ALT-1297",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực B.",
    "timestamp": "2026-08-13T22:15:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-13"
  },
  {
    "id": "ALT-1298",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Router Core.",
    "timestamp": "2026-08-13T23:12:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-51"
  },
  {
    "id": "ALT-1299",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Khu ngoại vi, đang sử dụng UPS.",
    "timestamp": "2026-08-14T00:12:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-13"
  },
  {
    "id": "ALT-1300",
    "severity": "high",
    "message": "Mất kết nối với Camera PTZ tại tầng 97.",
    "timestamp": "2026-08-14T00:25:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-97"
  },
  {
    "id": "ALT-1301",
    "severity": "low",
    "message": "Thiết bị Access Point đã được khởi động lại thành công.",
    "timestamp": "2026-08-14T00:58:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-17"
  },
  {
    "id": "ALT-1302",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Khu trung tâm.",
    "timestamp": "2026-08-14T02:25:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-15"
  },
  {
    "id": "ALT-1303",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 31.",
    "timestamp": "2026-08-14T03:32:00Z",
    "isRead": true,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-25"
  },
  {
    "id": "ALT-1304",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Trạm kiểm soát.",
    "timestamp": "2026-08-14T05:30:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-47"
  },
  {
    "id": "ALT-1305",
    "severity": "high",
    "message": "Camera giám sát Trạm kiểm soát ngoại tuyến.",
    "timestamp": "2026-08-14T07:23:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-89"
  },
  {
    "id": "ALT-1306",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực C.",
    "timestamp": "2026-08-14T07:52:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-51"
  },
  {
    "id": "ALT-1307",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực B.",
    "timestamp": "2026-08-14T09:05:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-33"
  },
  {
    "id": "ALT-1308",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Tầng hầm.",
    "timestamp": "2026-08-14T10:22:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-33"
  },
  {
    "id": "ALT-1309",
    "severity": "medium",
    "message": "Pin của cảm biến Camera PTZ đang ở mức thấp (54%).",
    "timestamp": "2026-08-14T11:18:00Z",
    "isRead": false,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-89"
  },
  {
    "id": "ALT-1310",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực C, đang sử dụng UPS.",
    "timestamp": "2026-08-14T12:15:00Z",
    "isRead": true,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-87"
  },
  {
    "id": "ALT-1311",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 31.",
    "timestamp": "2026-08-14T13:10:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-79"
  },
  {
    "id": "ALT-1312",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực C.",
    "timestamp": "2026-08-14T14:53:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-51"
  },
  {
    "id": "ALT-1313",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Access Point sắp đầy (còn lại 80%).",
    "timestamp": "2026-08-14T16:36:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-68"
  },
  {
    "id": "ALT-1314",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Cụm chiếu sáng.",
    "timestamp": "2026-08-14T16:52:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-27"
  },
  {
    "id": "ALT-1315",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực A.",
    "timestamp": "2026-08-14T18:42:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-47"
  },
  {
    "id": "ALT-1316",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Trạm kiểm soát.",
    "timestamp": "2026-08-14T19:39:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-93"
  },
  {
    "id": "ALT-1317",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực B.",
    "timestamp": "2026-08-14T21:03:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-85"
  },
  {
    "id": "ALT-1318",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực D.",
    "timestamp": "2026-08-14T22:30:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-84"
  },
  {
    "id": "ALT-1319",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ DB-Master vượt quá ngưỡng nguy hiểm (55°C).",
    "timestamp": "2026-08-14T22:36:00Z",
    "isRead": true,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-17"
  },
  {
    "id": "ALT-1320",
    "severity": "low",
    "message": "Thiết bị Trạm kiểm soát đã được khởi động lại thành công.",
    "timestamp": "2026-08-14T23:30:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-59"
  },
  {
    "id": "ALT-1321",
    "severity": "low",
    "message": "Thiết bị Router Core đã được khởi động lại thành công.",
    "timestamp": "2026-08-15T00:47:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-65"
  },
  {
    "id": "ALT-1322",
    "severity": "medium",
    "message": "Pin của cảm biến Cụm chiếu sáng đang ở mức thấp (2%).",
    "timestamp": "2026-08-15T01:48:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-97"
  },
  {
    "id": "ALT-1323",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực Khu ngoại vi.",
    "timestamp": "2026-08-15T02:05:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-91"
  },
  {
    "id": "ALT-1324",
    "severity": "high",
    "message": "Mất kết nối với Router Core tại tầng 63.",
    "timestamp": "2026-08-15T02:47:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-15"
  },
  {
    "id": "ALT-1325",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 47.",
    "timestamp": "2026-08-15T04:21:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-43"
  },
  {
    "id": "ALT-1326",
    "severity": "high",
    "message": "Camera giám sát Trạm kiểm soát ngoại tuyến.",
    "timestamp": "2026-08-15T06:16:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-73"
  },
  {
    "id": "ALT-1327",
    "severity": "high",
    "message": "Mất kết nối với Camera PTZ tại tầng 15.",
    "timestamp": "2026-08-15T07:40:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-81"
  },
  {
    "id": "ALT-1328",
    "severity": "medium",
    "message": "Tải CPU của Gateway Trạm kiểm soát cao bất thường (42%).",
    "timestamp": "2026-08-15T08:37:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-43"
  },
  {
    "id": "ALT-1329",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Khu ngoại vi.",
    "timestamp": "2026-08-15T10:14:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-72"
  },
  {
    "id": "ALT-1330",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 9.",
    "timestamp": "2026-08-15T11:37:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-78"
  },
  {
    "id": "ALT-1331",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Kho bãi.",
    "timestamp": "2026-08-15T12:59:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-27"
  },
  {
    "id": "ALT-1332",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Cụm chiếu sáng.",
    "timestamp": "2026-08-15T13:14:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-46"
  },
  {
    "id": "ALT-1333",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ DB-Master vượt quá ngưỡng nguy hiểm (5°C).",
    "timestamp": "2026-08-15T14:55:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-76"
  },
  {
    "id": "ALT-1334",
    "severity": "low",
    "message": "Thiết bị Gateway trung tâm đã được khởi động lại thành công.",
    "timestamp": "2026-08-15T16:17:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-98"
  },
  {
    "id": "ALT-1335",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế D.",
    "timestamp": "2026-08-15T17:00:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-89"
  },
  {
    "id": "ALT-1336",
    "severity": "high",
    "message": "Mất kết nối với Trạm kiểm soát tại tầng 31.",
    "timestamp": "2026-08-15T18:37:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-97"
  },
  {
    "id": "ALT-1337",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Gateway trung tâm.",
    "timestamp": "2026-08-15T20:07:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-63"
  },
  {
    "id": "ALT-1338",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Camera PTZ.",
    "timestamp": "2026-08-15T22:03:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-28"
  },
  {
    "id": "ALT-1339",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ Backup-NAS vượt quá ngưỡng nguy hiểm (60°C).",
    "timestamp": "2026-08-16T00:01:00Z",
    "isRead": true,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-21"
  },
  {
    "id": "ALT-1340",
    "severity": "medium",
    "message": "Tải CPU của Gateway Trạm kiểm soát cao bất thường (97%).",
    "timestamp": "2026-08-16T01:40:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-13"
  },
  {
    "id": "ALT-1341",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ App-Node-2.",
    "timestamp": "2026-08-16T02:09:00Z",
    "isRead": true,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-96"
  },
  {
    "id": "ALT-1342",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 4.",
    "timestamp": "2026-08-16T03:47:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-62"
  },
  {
    "id": "ALT-1343",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Gateway trung tâm.",
    "timestamp": "2026-08-16T04:13:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-41"
  },
  {
    "id": "ALT-1344",
    "severity": "high",
    "message": "Cửa an ninh Cảm biến độ ẩm không thể khóa.",
    "timestamp": "2026-08-16T06:07:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-81"
  },
  {
    "id": "ALT-1345",
    "severity": "high",
    "message": "Cửa an ninh Camera PTZ không thể khóa.",
    "timestamp": "2026-08-16T08:03:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-73"
  },
  {
    "id": "ALT-1346",
    "severity": "high",
    "message": "Cửa an ninh Camera PTZ không thể khóa.",
    "timestamp": "2026-08-16T08:43:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-99"
  },
  {
    "id": "ALT-1347",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Camera PTZ.",
    "timestamp": "2026-08-16T09:21:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-48"
  },
  {
    "id": "ALT-1348",
    "severity": "medium",
    "message": "Pin của cảm biến Cụm chiếu sáng đang ở mức thấp (91%).",
    "timestamp": "2026-08-16T09:46:00Z",
    "isRead": false,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-44"
  },
  {
    "id": "ALT-1349",
    "severity": "high",
    "message": "Mất kết nối với Access Point tại tầng 10.",
    "timestamp": "2026-08-16T10:00:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-23"
  },
  {
    "id": "ALT-1350",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực A, đang sử dụng UPS.",
    "timestamp": "2026-08-16T11:44:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-94"
  },
  {
    "id": "ALT-1351",
    "severity": "high",
    "message": "Cửa an ninh Router Core không thể khóa.",
    "timestamp": "2026-08-16T13:27:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-61"
  },
  {
    "id": "ALT-1352",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Trạm kiểm soát.",
    "timestamp": "2026-08-16T15:19:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-57"
  },
  {
    "id": "ALT-1353",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 2.",
    "timestamp": "2026-08-16T15:32:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-45"
  },
  {
    "id": "ALT-1354",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực B.",
    "timestamp": "2026-08-16T16:13:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-41"
  },
  {
    "id": "ALT-1355",
    "severity": "medium",
    "message": "Tải CPU của Gateway Cảm biến độ ẩm cao bất thường (64%).",
    "timestamp": "2026-08-16T16:52:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-34"
  },
  {
    "id": "ALT-1356",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Khu trung tâm, đang sử dụng UPS.",
    "timestamp": "2026-08-16T18:32:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-39"
  },
  {
    "id": "ALT-1357",
    "severity": "medium",
    "message": "Pin của cảm biến Camera PTZ đang ở mức thấp (7%).",
    "timestamp": "2026-08-16T20:10:00Z",
    "isRead": false,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-11"
  },
  {
    "id": "ALT-1358",
    "severity": "low",
    "message": "Thiết bị Trạm kiểm soát đã được khởi động lại thành công.",
    "timestamp": "2026-08-16T20:27:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-81"
  },
  {
    "id": "ALT-1359",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Router Core.",
    "timestamp": "2026-08-16T22:10:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-79"
  },
  {
    "id": "ALT-1360",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Gateway trung tâm.",
    "timestamp": "2026-08-16T23:01:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-23"
  },
  {
    "id": "ALT-1361",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực A.",
    "timestamp": "2026-08-17T00:53:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-64"
  },
  {
    "id": "ALT-1362",
    "severity": "high",
    "message": "Cửa an ninh Gateway trung tâm không thể khóa.",
    "timestamp": "2026-08-17T02:31:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-39"
  },
  {
    "id": "ALT-1363",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Khu ngoại vi.",
    "timestamp": "2026-08-17T04:10:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-82"
  },
  {
    "id": "ALT-1364",
    "severity": "low",
    "message": "Thiết bị Cụm chiếu sáng đã được khởi động lại thành công.",
    "timestamp": "2026-08-17T05:57:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-97"
  },
  {
    "id": "ALT-1365",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Trạm kiểm soát sắp đầy (còn lại 30%).",
    "timestamp": "2026-08-17T07:27:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-30"
  },
  {
    "id": "ALT-1366",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực C.",
    "timestamp": "2026-08-17T08:58:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-26"
  },
  {
    "id": "ALT-1367",
    "severity": "medium",
    "message": "Pin của cảm biến Cụm chiếu sáng đang ở mức thấp (38%).",
    "timestamp": "2026-08-17T09:03:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-29"
  },
  {
    "id": "ALT-1368",
    "severity": "medium",
    "message": "Tải CPU của Gateway Router Core cao bất thường (98%).",
    "timestamp": "2026-08-17T09:27:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-65"
  },
  {
    "id": "ALT-1369",
    "severity": "low",
    "message": "Thiết bị Access Point đã được khởi động lại thành công.",
    "timestamp": "2026-08-17T10:21:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-56"
  },
  {
    "id": "ALT-1370",
    "severity": "medium",
    "message": "Tải CPU của Gateway Cụm chiếu sáng cao bất thường (62%).",
    "timestamp": "2026-08-17T11:35:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-85"
  },
  {
    "id": "ALT-1371",
    "severity": "high",
    "message": "Cửa an ninh Access Point không thể khóa.",
    "timestamp": "2026-08-17T12:51:00Z",
    "isRead": true,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-69"
  },
  {
    "id": "ALT-1372",
    "severity": "medium",
    "message": "Tải CPU của Gateway Camera PTZ cao bất thường (11%).",
    "timestamp": "2026-08-17T13:45:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-50"
  },
  {
    "id": "ALT-1373",
    "severity": "low",
    "message": "Thiết bị Trạm kiểm soát đã được khởi động lại thành công.",
    "timestamp": "2026-08-17T14:11:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-39"
  },
  {
    "id": "ALT-1374",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực Kho bãi.",
    "timestamp": "2026-08-17T15:55:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-44"
  },
  {
    "id": "ALT-1375",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 99.",
    "timestamp": "2026-08-17T17:00:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-47"
  },
  {
    "id": "ALT-1376",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực A, đang sử dụng UPS.",
    "timestamp": "2026-08-17T18:44:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-76"
  },
  {
    "id": "ALT-1377",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 56.",
    "timestamp": "2026-08-17T19:19:00Z",
    "isRead": true,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-70"
  },
  {
    "id": "ALT-1378",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 34.",
    "timestamp": "2026-08-17T19:49:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-40"
  },
  {
    "id": "ALT-1379",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ App-Node-2.",
    "timestamp": "2026-08-17T21:42:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-35"
  },
  {
    "id": "ALT-1380",
    "severity": "medium",
    "message": "Pin của cảm biến Gateway trung tâm đang ở mức thấp (64%).",
    "timestamp": "2026-08-17T22:48:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-24"
  },
  {
    "id": "ALT-1381",
    "severity": "high",
    "message": "Mất kết nối với Camera PTZ tại tầng 69.",
    "timestamp": "2026-08-17T23:43:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-52"
  },
  {
    "id": "ALT-1382",
    "severity": "low",
    "message": "Thiết bị Trạm kiểm soát đã được khởi động lại thành công.",
    "timestamp": "2026-08-18T01:08:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-89"
  },
  {
    "id": "ALT-1383",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Kho bãi.",
    "timestamp": "2026-08-18T01:24:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-28"
  },
  {
    "id": "ALT-1384",
    "severity": "medium",
    "message": "Tải CPU của Gateway Cảm biến độ ẩm cao bất thường (44%).",
    "timestamp": "2026-08-18T02:11:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-74"
  },
  {
    "id": "ALT-1385",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ App-Node-2.",
    "timestamp": "2026-08-18T02:22:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-99"
  },
  {
    "id": "ALT-1386",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ Cache-Server.",
    "timestamp": "2026-08-18T03:29:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-43"
  },
  {
    "id": "ALT-1387",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 27.",
    "timestamp": "2026-08-18T04:48:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-26"
  },
  {
    "id": "ALT-1388",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Cụm chiếu sáng sắp đầy (còn lại 32%).",
    "timestamp": "2026-08-18T06:47:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-15"
  },
  {
    "id": "ALT-1389",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực A.",
    "timestamp": "2026-08-18T07:47:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-72"
  },
  {
    "id": "ALT-1390",
    "severity": "high",
    "message": "Mất kết nối với Cụm chiếu sáng tại tầng 58.",
    "timestamp": "2026-08-18T09:33:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-37"
  },
  {
    "id": "ALT-1391",
    "severity": "high",
    "message": "Cửa an ninh Cụm chiếu sáng không thể khóa.",
    "timestamp": "2026-08-18T10:21:00Z",
    "isRead": true,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-78"
  },
  {
    "id": "ALT-1392",
    "severity": "high",
    "message": "Camera giám sát Camera PTZ ngoại tuyến.",
    "timestamp": "2026-08-18T12:21:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-21"
  },
  {
    "id": "ALT-1393",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Camera PTZ.",
    "timestamp": "2026-08-18T13:25:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-70"
  },
  {
    "id": "ALT-1394",
    "severity": "high",
    "message": "Cửa an ninh Cảm biến độ ẩm không thể khóa.",
    "timestamp": "2026-08-18T14:30:00Z",
    "isRead": true,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-36"
  },
  {
    "id": "ALT-1395",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Access Point sắp đầy (còn lại 84%).",
    "timestamp": "2026-08-18T15:26:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-52"
  },
  {
    "id": "ALT-1396",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Access Point.",
    "timestamp": "2026-08-18T15:53:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-73"
  },
  {
    "id": "ALT-1397",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực D, đang sử dụng UPS.",
    "timestamp": "2026-08-18T15:58:00Z",
    "isRead": true,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-76"
  },
  {
    "id": "ALT-1398",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Router Core sắp đầy (còn lại 66%).",
    "timestamp": "2026-08-18T17:00:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-48"
  },
  {
    "id": "ALT-1399",
    "severity": "medium",
    "message": "Tải CPU của Gateway Router Core cao bất thường (68%).",
    "timestamp": "2026-08-18T18:30:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-27"
  },
  {
    "id": "ALT-1400",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Khu trung tâm.",
    "timestamp": "2026-08-18T19:40:00Z",
    "isRead": true,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-13"
  },
  {
    "id": "ALT-1401",
    "severity": "high",
    "message": "Camera giám sát Camera PTZ ngoại tuyến.",
    "timestamp": "2026-08-18T20:25:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-63"
  },
  {
    "id": "ALT-1402",
    "severity": "medium",
    "message": "Pin của cảm biến Cảm biến độ ẩm đang ở mức thấp (54%).",
    "timestamp": "2026-08-18T21:07:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-36"
  },
  {
    "id": "ALT-1403",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực C, đang sử dụng UPS.",
    "timestamp": "2026-08-18T21:33:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-90"
  },
  {
    "id": "ALT-1404",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ DB-Master.",
    "timestamp": "2026-08-18T22:08:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-11"
  },
  {
    "id": "ALT-1405",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Cụm chiếu sáng.",
    "timestamp": "2026-08-19T00:07:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-52"
  },
  {
    "id": "ALT-1406",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực Kho bãi.",
    "timestamp": "2026-08-19T01:40:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-22"
  },
  {
    "id": "ALT-1407",
    "severity": "high",
    "message": "Mất kết nối với Camera PTZ tại tầng 98.",
    "timestamp": "2026-08-19T03:14:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-93"
  },
  {
    "id": "ALT-1408",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế A.",
    "timestamp": "2026-08-19T04:50:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-86"
  },
  {
    "id": "ALT-1409",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ App-Node-2.",
    "timestamp": "2026-08-19T06:49:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-34"
  },
  {
    "id": "ALT-1410",
    "severity": "medium",
    "message": "Tải CPU của Gateway Trạm kiểm soát cao bất thường (26%).",
    "timestamp": "2026-08-19T08:47:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-98"
  },
  {
    "id": "ALT-1411",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ Cache-Server vượt quá ngưỡng nguy hiểm (31°C).",
    "timestamp": "2026-08-19T10:30:00Z",
    "isRead": true,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-38"
  },
  {
    "id": "ALT-1412",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế D.",
    "timestamp": "2026-08-19T11:23:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-52"
  },
  {
    "id": "ALT-1413",
    "severity": "high",
    "message": "Mất kết nối với Camera PTZ tại tầng 80.",
    "timestamp": "2026-08-19T11:34:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-55"
  },
  {
    "id": "ALT-1414",
    "severity": "high",
    "message": "Cửa an ninh Gateway trung tâm không thể khóa.",
    "timestamp": "2026-08-19T12:27:00Z",
    "isRead": true,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-91"
  },
  {
    "id": "ALT-1415",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Khu ngoại vi, đang sử dụng UPS.",
    "timestamp": "2026-08-19T14:16:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-86"
  },
  {
    "id": "ALT-1416",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 24.",
    "timestamp": "2026-08-19T15:56:00Z",
    "isRead": true,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-91"
  },
  {
    "id": "ALT-1417",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực D.",
    "timestamp": "2026-08-19T17:00:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-18"
  },
  {
    "id": "ALT-1418",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ DB-Master vượt quá ngưỡng nguy hiểm (82°C).",
    "timestamp": "2026-08-19T17:41:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-16"
  },
  {
    "id": "ALT-1419",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 98.",
    "timestamp": "2026-08-19T18:37:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-62"
  },
  {
    "id": "ALT-1420",
    "severity": "medium",
    "message": "Pin của cảm biến Access Point đang ở mức thấp (69%).",
    "timestamp": "2026-08-19T19:15:00Z",
    "isRead": false,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-77"
  },
  {
    "id": "ALT-1421",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế B.",
    "timestamp": "2026-08-19T19:29:00Z",
    "isRead": true,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-71"
  },
  {
    "id": "ALT-1422",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Cảm biến độ ẩm.",
    "timestamp": "2026-08-19T20:04:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-18"
  },
  {
    "id": "ALT-1423",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế B.",
    "timestamp": "2026-08-19T21:41:00Z",
    "isRead": true,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-40"
  },
  {
    "id": "ALT-1424",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Tầng hầm.",
    "timestamp": "2026-08-19T23:37:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-42"
  },
  {
    "id": "ALT-1425",
    "severity": "medium",
    "message": "Pin của cảm biến Cụm chiếu sáng đang ở mức thấp (54%).",
    "timestamp": "2026-08-19T23:52:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-78"
  },
  {
    "id": "ALT-1426",
    "severity": "medium",
    "message": "Tải CPU của Gateway Cụm chiếu sáng cao bất thường (78%).",
    "timestamp": "2026-08-20T00:37:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-17"
  },
  {
    "id": "ALT-1427",
    "severity": "high",
    "message": "Camera giám sát Cụm chiếu sáng ngoại tuyến.",
    "timestamp": "2026-08-20T01:06:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-84"
  },
  {
    "id": "ALT-1428",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Cụm chiếu sáng sắp đầy (còn lại 91%).",
    "timestamp": "2026-08-20T02:55:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-96"
  },
  {
    "id": "ALT-1429",
    "severity": "high",
    "message": "Cửa an ninh Camera PTZ không thể khóa.",
    "timestamp": "2026-08-20T04:46:00Z",
    "isRead": true,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-85"
  },
  {
    "id": "ALT-1430",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực A, đang sử dụng UPS.",
    "timestamp": "2026-08-20T05:03:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-89"
  },
  {
    "id": "ALT-1431",
    "severity": "low",
    "message": "Thiết bị Router Core đã được khởi động lại thành công.",
    "timestamp": "2026-08-20T06:13:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-32"
  },
  {
    "id": "ALT-1432",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Tầng hầm.",
    "timestamp": "2026-08-20T06:27:00Z",
    "isRead": true,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-93"
  },
  {
    "id": "ALT-1433",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 85.",
    "timestamp": "2026-08-20T06:57:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-10"
  },
  {
    "id": "ALT-1434",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế B.",
    "timestamp": "2026-08-20T08:06:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-65"
  },
  {
    "id": "ALT-1435",
    "severity": "high",
    "message": "Mất kết nối với Gateway trung tâm tại tầng 42.",
    "timestamp": "2026-08-20T09:52:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-29"
  },
  {
    "id": "ALT-1436",
    "severity": "medium",
    "message": "Tải CPU của Gateway Router Core cao bất thường (40%).",
    "timestamp": "2026-08-20T09:57:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-38"
  },
  {
    "id": "ALT-1437",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Khu trung tâm.",
    "timestamp": "2026-08-20T10:04:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-21"
  },
  {
    "id": "ALT-1438",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Router Core.",
    "timestamp": "2026-08-20T10:29:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-80"
  },
  {
    "id": "ALT-1439",
    "severity": "medium",
    "message": "Tải CPU của Gateway Camera PTZ cao bất thường (31%).",
    "timestamp": "2026-08-20T12:26:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-42"
  },
  {
    "id": "ALT-1440",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 27.",
    "timestamp": "2026-08-20T13:24:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-46"
  },
  {
    "id": "ALT-1441",
    "severity": "high",
    "message": "Mất kết nối với Cảm biến độ ẩm tại tầng 34.",
    "timestamp": "2026-08-20T14:05:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-95"
  },
  {
    "id": "ALT-1442",
    "severity": "high",
    "message": "Camera giám sát Cảm biến độ ẩm ngoại tuyến.",
    "timestamp": "2026-08-20T15:31:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-78"
  },
  {
    "id": "ALT-1443",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Khu trung tâm, đang sử dụng UPS.",
    "timestamp": "2026-08-20T16:41:00Z",
    "isRead": true,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-20"
  },
  {
    "id": "ALT-1444",
    "severity": "medium",
    "message": "Pin của cảm biến Gateway trung tâm đang ở mức thấp (87%).",
    "timestamp": "2026-08-20T17:30:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-60"
  },
  {
    "id": "ALT-1445",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Kho bãi.",
    "timestamp": "2026-08-20T18:40:00Z",
    "isRead": true,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-41"
  },
  {
    "id": "ALT-1446",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế C.",
    "timestamp": "2026-08-20T19:16:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-13"
  },
  {
    "id": "ALT-1447",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 67.",
    "timestamp": "2026-08-20T20:42:00Z",
    "isRead": false,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-86"
  },
  {
    "id": "ALT-1448",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế Tầng hầm.",
    "timestamp": "2026-08-20T21:18:00Z",
    "isRead": false,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-64"
  },
  {
    "id": "ALT-1449",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Tầng hầm.",
    "timestamp": "2026-08-20T21:53:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-62"
  },
  {
    "id": "ALT-1450",
    "severity": "high",
    "message": "Cửa an ninh Trạm kiểm soát không thể khóa.",
    "timestamp": "2026-08-20T23:21:00Z",
    "isRead": false,
    "source": "Hệ thống Cửa thông minh",
    "relatedDeviceId": "DR-47"
  },
  {
    "id": "ALT-1451",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ Cache-Server vượt quá ngưỡng nguy hiểm (30°C).",
    "timestamp": "2026-08-20T23:39:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-90"
  },
  {
    "id": "ALT-1452",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Trạm kiểm soát.",
    "timestamp": "2026-08-21T01:22:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-12"
  },
  {
    "id": "ALT-1453",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực C, đang sử dụng UPS.",
    "timestamp": "2026-08-21T02:05:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-80"
  },
  {
    "id": "ALT-1454",
    "severity": "high",
    "message": "Mất kết nối với Router Core tại tầng 27.",
    "timestamp": "2026-08-21T02:59:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-65"
  },
  {
    "id": "ALT-1455",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ Backup-NAS.",
    "timestamp": "2026-08-21T03:35:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-82"
  },
  {
    "id": "ALT-1456",
    "severity": "low",
    "message": "Thiết bị Cảm biến độ ẩm đã được khởi động lại thành công.",
    "timestamp": "2026-08-21T04:11:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-61"
  },
  {
    "id": "ALT-1457",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực A.",
    "timestamp": "2026-08-21T04:47:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-30"
  },
  {
    "id": "ALT-1458",
    "severity": "medium",
    "message": "Pin của cảm biến Camera PTZ đang ở mức thấp (61%).",
    "timestamp": "2026-08-21T05:02:00Z",
    "isRead": false,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-85"
  },
  {
    "id": "ALT-1459",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ DB-Master.",
    "timestamp": "2026-08-21T06:17:00Z",
    "isRead": true,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-86"
  },
  {
    "id": "ALT-1460",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Gateway trung tâm.",
    "timestamp": "2026-08-21T06:39:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-72"
  },
  {
    "id": "ALT-1461",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực B.",
    "timestamp": "2026-08-21T07:04:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-34"
  },
  {
    "id": "ALT-1462",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Tầng hầm.",
    "timestamp": "2026-08-21T08:37:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-36"
  },
  {
    "id": "ALT-1463",
    "severity": "high",
    "message": "Xâm nhập trái phép vào khu vực hạn chế B.",
    "timestamp": "2026-08-21T09:25:00Z",
    "isRead": true,
    "source": "Hệ thống An ninh",
    "relatedDeviceId": "SEC-32"
  },
  {
    "id": "ALT-1464",
    "severity": "high",
    "message": "Phát hiện khói tại hành lang tầng 78.",
    "timestamp": "2026-08-21T10:32:00Z",
    "isRead": true,
    "source": "Cảm biến Báo cháy",
    "relatedDeviceId": "SMK-13"
  },
  {
    "id": "ALT-1465",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Camera PTZ.",
    "timestamp": "2026-08-21T11:02:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-55"
  },
  {
    "id": "ALT-1466",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực A, đang sử dụng UPS.",
    "timestamp": "2026-08-21T12:16:00Z",
    "isRead": true,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-14"
  },
  {
    "id": "ALT-1467",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Cụm chiếu sáng sắp đầy (còn lại 44%).",
    "timestamp": "2026-08-21T13:56:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-45"
  },
  {
    "id": "ALT-1468",
    "severity": "medium",
    "message": "Pin của cảm biến Camera PTZ đang ở mức thấp (76%).",
    "timestamp": "2026-08-21T15:11:00Z",
    "isRead": false,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-66"
  },
  {
    "id": "ALT-1469",
    "severity": "medium",
    "message": "Tải CPU của Gateway Cảm biến độ ẩm cao bất thường (70%).",
    "timestamp": "2026-08-21T17:06:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-24"
  },
  {
    "id": "ALT-1470",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực A.",
    "timestamp": "2026-08-21T17:24:00Z",
    "isRead": true,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-45"
  },
  {
    "id": "ALT-1471",
    "severity": "low",
    "message": "Đã sao lưu cấu hình hệ thống khu vực Tầng hầm.",
    "timestamp": "2026-08-21T18:53:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-72"
  },
  {
    "id": "ALT-1472",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Access Point.",
    "timestamp": "2026-08-21T20:02:00Z",
    "isRead": false,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-39"
  },
  {
    "id": "ALT-1473",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Access Point.",
    "timestamp": "2026-08-21T20:54:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-20"
  },
  {
    "id": "ALT-1474",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ Backup-NAS.",
    "timestamp": "2026-08-21T22:30:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-38"
  },
  {
    "id": "ALT-1475",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Camera PTZ.",
    "timestamp": "2026-08-21T23:21:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-47"
  },
  {
    "id": "ALT-1476",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Router Core.",
    "timestamp": "2026-08-22T00:45:00Z",
    "isRead": true,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-47"
  },
  {
    "id": "ALT-1477",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Gateway trung tâm.",
    "timestamp": "2026-08-22T02:10:00Z",
    "isRead": true,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-66"
  },
  {
    "id": "ALT-1478",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực B.",
    "timestamp": "2026-08-22T03:39:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-14"
  },
  {
    "id": "ALT-1479",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Router Core sắp đầy (còn lại 16%).",
    "timestamp": "2026-08-22T04:01:00Z",
    "isRead": true,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-92"
  },
  {
    "id": "ALT-1480",
    "severity": "low",
    "message": "Thiết bị Trạm kiểm soát đã được khởi động lại thành công.",
    "timestamp": "2026-08-22T04:26:00Z",
    "isRead": false,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-31"
  },
  {
    "id": "ALT-1481",
    "severity": "high",
    "message": "Mất kết nối với Cảm biến độ ẩm tại tầng 82.",
    "timestamp": "2026-08-22T05:49:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-64"
  },
  {
    "id": "ALT-1482",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Access Point.",
    "timestamp": "2026-08-22T07:42:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-39"
  },
  {
    "id": "ALT-1483",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ Cache-Server vượt quá ngưỡng nguy hiểm (70°C).",
    "timestamp": "2026-08-22T08:05:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-33"
  },
  {
    "id": "ALT-1484",
    "severity": "low",
    "message": "Cập nhật phần mềm OTA thành công cho Camera PTZ.",
    "timestamp": "2026-08-22T08:44:00Z",
    "isRead": false,
    "source": "Hệ thống Cập nhật",
    "relatedDeviceId": "MGT-21"
  },
  {
    "id": "ALT-1485",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Khu ngoại vi, đang sử dụng UPS.",
    "timestamp": "2026-08-22T09:22:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-64"
  },
  {
    "id": "ALT-1486",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực D.",
    "timestamp": "2026-08-22T10:10:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-96"
  },
  {
    "id": "ALT-1487",
    "severity": "high",
    "message": "Lỗi phần cứng nghiêm trọng trên máy chủ App-Node-2.",
    "timestamp": "2026-08-22T11:53:00Z",
    "isRead": false,
    "source": "Hệ thống Server",
    "relatedDeviceId": "SRV-35"
  },
  {
    "id": "ALT-1488",
    "severity": "medium",
    "message": "Tải CPU của Gateway Camera PTZ cao bất thường (47%).",
    "timestamp": "2026-08-22T13:02:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-86"
  },
  {
    "id": "ALT-1489",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ DB-Master vượt quá ngưỡng nguy hiểm (56°C).",
    "timestamp": "2026-08-22T14:38:00Z",
    "isRead": true,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-57"
  },
  {
    "id": "ALT-1490",
    "severity": "high",
    "message": "Nhiệt độ phòng máy chủ Backup-NAS vượt quá ngưỡng nguy hiểm (52°C).",
    "timestamp": "2026-08-22T16:19:00Z",
    "isRead": false,
    "source": "Hệ thống Cảm biến Nhiệt",
    "relatedDeviceId": "MGT-66"
  },
  {
    "id": "ALT-1491",
    "severity": "low",
    "message": "Bảo trì định kỳ hoàn tất cho cụm Camera PTZ.",
    "timestamp": "2026-08-22T18:03:00Z",
    "isRead": true,
    "source": "Hệ thống Bảo trì",
    "relatedDeviceId": "MNT-21"
  },
  {
    "id": "ALT-1492",
    "severity": "low",
    "message": "Thiết bị Gateway trung tâm đã được khởi động lại thành công.",
    "timestamp": "2026-08-22T18:34:00Z",
    "isRead": true,
    "source": "Hệ thống Quản lý",
    "relatedDeviceId": "MGT-88"
  },
  {
    "id": "ALT-1493",
    "severity": "high",
    "message": "Mất kết nối với Gateway trung tâm tại tầng 51.",
    "timestamp": "2026-08-22T19:43:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-75"
  },
  {
    "id": "ALT-1494",
    "severity": "medium",
    "message": "Tải CPU của Gateway Gateway trung tâm cao bất thường (32%).",
    "timestamp": "2026-08-22T20:32:00Z",
    "isRead": false,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-11"
  },
  {
    "id": "ALT-1495",
    "severity": "medium",
    "message": "Pin của cảm biến Cảm biến độ ẩm đang ở mức thấp (52%).",
    "timestamp": "2026-08-22T21:18:00Z",
    "isRead": true,
    "source": "Cảm biến Môi trường",
    "relatedDeviceId": "ENV-99"
  },
  {
    "id": "ALT-1496",
    "severity": "medium",
    "message": "Phát hiện chuyển động ngoài giờ hành chính tại khu vực Khu trung tâm.",
    "timestamp": "2026-08-22T21:51:00Z",
    "isRead": false,
    "source": "Cảm biến Chuyển động",
    "relatedDeviceId": "MOT-64"
  },
  {
    "id": "ALT-1497",
    "severity": "high",
    "message": "Mất điện toàn bộ khu vực Khu trung tâm, đang sử dụng UPS.",
    "timestamp": "2026-08-22T23:21:00Z",
    "isRead": false,
    "source": "Hệ thống Nguồn",
    "relatedDeviceId": "UPS-72"
  },
  {
    "id": "ALT-1498",
    "severity": "medium",
    "message": "Dung lượng lưu trữ của Gateway trung tâm sắp đầy (còn lại 65%).",
    "timestamp": "2026-08-23T00:12:00Z",
    "isRead": false,
    "source": "Hệ thống Camera",
    "relatedDeviceId": "CAM-57"
  },
  {
    "id": "ALT-1499",
    "severity": "high",
    "message": "Lỗi đồng bộ dữ liệu với trạm Cảm biến độ ẩm.",
    "timestamp": "2026-08-23T00:29:00Z",
    "isRead": false,
    "source": "Hệ thống Lưu trữ",
    "relatedDeviceId": "STG-72"
  },
  {
    "id": "ALT-1500",
    "severity": "high",
    "message": "Mất kết nối với Camera PTZ tại tầng 28.",
    "timestamp": "2026-08-23T02:11:00Z",
    "isRead": true,
    "source": "Hệ thống Mạng",
    "relatedDeviceId": "GW-86"
  }
];


// Các hàm hỗ trợ lọc và xử lý dữ liệu (FR-05a, FR-05b, FR-09)
export const getUnreadAlertsCount = (): number => {
  return mockAlerts.filter(alert => !alert.isRead).length;
};

export const getAlertsBySeverity = (severity: AlertSeverity): Alert[] => {
  return mockAlerts.filter(alert => alert.severity === severity);
};

export const markAlertAsRead = (id: string): void => {
  const alert = mockAlerts.find(a => a.id === id);
  if (alert) {
    alert.isRead = true;
  }
};

export const markAllAsRead = (): void => {
  mockAlerts.forEach(alert => {
    alert.isRead = true;
  });
};

// Lấy cảnh báo theo khoảng thời gian
export const getAlertsByDateRange = (startDate: Date, endDate: Date): Alert[] => {
  return mockAlerts.filter(alert => {
    const alertDate = new Date(alert.timestamp);
    return alertDate >= startDate && alertDate <= endDate;
  });
};
