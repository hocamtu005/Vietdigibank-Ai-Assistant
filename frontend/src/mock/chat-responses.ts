// types/chat.ts hoặc models/chat.ts
export type SenderRole = 'user' | 'ai' | 'system';
export type MessageType = 'text' | 'bar_chart' | 'pie_chart' | 'expense_list' | 'budget_warning' | 'action_button';

export interface ChatMessage {
  id: string;
  sessionId: string;
  sender: SenderRole;
  content: string;
  timestamp: string; // ISO 8601 format
  type: MessageType;
  metadata?: Record<string, unknown>; // Dành cho việc hiển thị UI tương tác (biểu đồ, danh sách)
}

export interface ChatSession {
  id: string;
  title: string;
  updatedAt: string;
}

// 1. DỮ LIỆU CÁC PHIÊN CHAT (SESSIONS)
export const mockChatSessions: ChatSession[] = [
  { id: "SESS-1001", title: "Phân bổ thu nhập 50/30/20", updatedAt: "2024-06-03T05:00:00" },
  { id: "SESS-1002", title: "Phân tích biến động số dư", updatedAt: "2024-04-24T22:00:00" },
  { id: "SESS-1003", title: "Thiết lập ngân sách Nhà cửa", updatedAt: "2024-04-06T13:00:00" },
  { id: "SESS-1004", title: "Tại sao tháng 1 tiêu nhiều thế?", updatedAt: "2024-05-16T13:00:00" },
  { id: "SESS-1005", title: "Tư vấn tiết kiệm mua nhà", updatedAt: "2023-09-01T21:00:00" },
  { id: "SESS-1006", title: "Phân bổ thu nhập 50/30/20", updatedAt: "2023-11-17T09:00:00" },
  { id: "SESS-1007", title: "Mẹo giảm chi phí sinh hoạt", updatedAt: "2024-05-31T01:00:00" },
  { id: "SESS-1008", title: "Phân bổ thu nhập 50/30/20", updatedAt: "2023-09-09T16:00:00" },
  { id: "SESS-1009", title: "Tra cứu giao dịch Nhà cửa", updatedAt: "2024-02-15T07:00:00" },
  { id: "SESS-1010", title: "Tra cứu giao dịch Mua sắm", updatedAt: "2023-11-16T17:00:00" },
  { id: "SESS-1011", title: "Tại sao tháng 9 tiêu nhiều thế?", updatedAt: "2024-05-20T02:00:00" },
  { id: "SESS-1012", title: "Cách hạn chế mua sắm bốc đồng", updatedAt: "2024-02-28T03:00:00" },
  { id: "SESS-1013", title: "Tại sao tháng 3 tiêu nhiều thế?", updatedAt: "2024-05-28T13:00:00" },
  { id: "SESS-1014", title: "Mẹo giảm chi phí sinh hoạt", updatedAt: "2023-12-25T22:00:00" },
  { id: "SESS-1015", title: "Mẹo giảm chi phí sinh hoạt", updatedAt: "2024-05-13T20:00:00" },
  { id: "SESS-1016", title: "Phân tích biến động số dư", updatedAt: "2024-05-22T16:00:00" },
  { id: "SESS-1017", title: "Tư vấn tiết kiệm mua nhà", updatedAt: "2024-02-02T20:00:00" },
  { id: "SESS-1018", title: "Phân tích biến động số dư", updatedAt: "2024-05-19T09:00:00" },
  { id: "SESS-1019", title: "Cảnh báo vượt ngân sách Di chuyển", updatedAt: "2024-02-07T06:00:00" },
  { id: "SESS-1020", title: "Tư vấn tiết kiệm mua nhà", updatedAt: "2024-01-12T03:00:00" },
  { id: "SESS-1021", title: "Phân bổ thu nhập 50/30/20", updatedAt: "2024-05-20T11:00:00" },
  { id: "SESS-1022", title: "Thiết lập ngân sách Học tập", updatedAt: "2024-04-26T08:00:00" },
  { id: "SESS-1023", title: "Thiết lập ngân sách Sức khỏe", updatedAt: "2023-09-19T18:00:00" },
  { id: "SESS-1024", title: "Đầu tư chứng khoán cho người mới", updatedAt: "2024-04-19T02:00:00" },
  { id: "SESS-1025", title: "Đầu tư chứng khoán cho người mới", updatedAt: "2023-09-05T04:00:00" },
  { id: "SESS-1026", title: "Phân bổ thu nhập 50/30/20", updatedAt: "2024-04-14T10:00:00" },
  { id: "SESS-1027", title: "Cảnh báo vượt ngân sách Nhà cửa", updatedAt: "2023-12-25T20:00:00" },
  { id: "SESS-1028", title: "Hỏi về chi tiêu tháng 9", updatedAt: "2024-04-18T14:00:00" },
  { id: "SESS-1029", title: "Tổng kết tài chính năm vừa rồi", updatedAt: "2024-04-24T12:00:00" },
  { id: "SESS-1030", title: "Cảnh báo vượt ngân sách Nhà cửa", updatedAt: "2023-10-09T07:00:00" },
  { id: "SESS-1031", title: "Mẹo giảm chi phí sinh hoạt", updatedAt: "2023-10-21T06:00:00" },
  { id: "SESS-1032", title: "Cách hạn chế mua sắm bốc đồng", updatedAt: "2024-02-08T06:00:00" },
  { id: "SESS-1033", title: "Phân tích biến động số dư", updatedAt: "2024-04-15T12:00:00" },
  { id: "SESS-1034", title: "Mẹo giảm chi phí sinh hoạt", updatedAt: "2024-05-29T18:00:00" },
  { id: "SESS-1035", title: "Tại sao tháng 8 tiêu nhiều thế?", updatedAt: "2024-04-03T16:00:00" },
  { id: "SESS-1036", title: "Phân bổ thu nhập 50/30/20", updatedAt: "2024-01-17T10:00:00" },
  { id: "SESS-1037", title: "Phân bổ thu nhập 50/30/20", updatedAt: "2024-01-15T23:00:00" },
  { id: "SESS-1038", title: "Mẹo giảm chi phí sinh hoạt", updatedAt: "2024-03-11T13:00:00" },
  { id: "SESS-1039", title: "Tra cứu giao dịch Di chuyển", updatedAt: "2024-05-11T13:00:00" },
  { id: "SESS-1040", title: "Tra cứu giao dịch Di chuyển", updatedAt: "2023-09-29T09:00:00" },
  { id: "SESS-1041", title: "Tại sao tháng 5 tiêu nhiều thế?", updatedAt: "2024-01-13T05:00:00" },
  { id: "SESS-1042", title: "Đầu tư chứng khoán cho người mới", updatedAt: "2024-01-09T06:00:00" },
  { id: "SESS-1043", title: "Hỏi về chi tiêu tháng 2", updatedAt: "2024-03-06T22:00:00" },
  { id: "SESS-1044", title: "Tra cứu giao dịch Sức khỏe", updatedAt: "2024-02-01T13:00:00" },
  { id: "SESS-1045", title: "Cảnh báo vượt ngân sách Ăn uống", updatedAt: "2023-10-15T08:00:00" },
  { id: "SESS-1046", title: "Phân tích biến động số dư", updatedAt: "2024-04-22T04:00:00" },
  { id: "SESS-1047", title: "Tư vấn tiết kiệm mua nhà", updatedAt: "2024-01-10T12:00:00" },
  { id: "SESS-1048", title: "Cách hạn chế mua sắm bốc đồng", updatedAt: "2024-03-04T19:00:00" },
  { id: "SESS-1049", title: "Đầu tư chứng khoán cho người mới", updatedAt: "2024-01-01T03:00:00" },
  { id: "SESS-1050", title: "Cảnh báo vượt ngân sách Di chuyển", updatedAt: "2023-09-11T14:00:00" },
  { id: "SESS-1051", title: "Tổng kết tài chính năm vừa rồi", updatedAt: "2024-02-16T11:00:00" },
  { id: "SESS-1052", title: "Tra cứu giao dịch Ăn uống", updatedAt: "2024-02-17T07:00:00" },
  { id: "SESS-1053", title: "Hỏi về chi tiêu tháng 5", updatedAt: "2024-01-02T09:00:00" },
  { id: "SESS-1054", title: "Mẹo giảm chi phí sinh hoạt", updatedAt: "2024-03-11T09:00:00" },
  { id: "SESS-1055", title: "Phân tích biến động số dư", updatedAt: "2024-04-25T02:00:00" },
  { id: "SESS-1056", title: "Phân bổ thu nhập 50/30/20", updatedAt: "2024-04-29T13:00:00" },
  { id: "SESS-1057", title: "Cảnh báo vượt ngân sách Du lịch", updatedAt: "2024-01-31T07:00:00" },
  { id: "SESS-1058", title: "Tra cứu giao dịch Du lịch", updatedAt: "2024-01-18T00:00:00" },
  { id: "SESS-1059", title: "Hỏi về chi tiêu tháng 2", updatedAt: "2023-10-20T17:00:00" },
  { id: "SESS-1060", title: "Phân bổ thu nhập 50/30/20", updatedAt: "2024-02-16T23:00:00" },
  { id: "SESS-1061", title: "Mẹo giảm chi phí sinh hoạt", updatedAt: "2024-02-20T06:00:00" },
  { id: "SESS-1062", title: "Thiết lập ngân sách Ăn uống", updatedAt: "2023-11-09T10:00:00" },
  { id: "SESS-1063", title: "Cảnh báo vượt ngân sách Nhà cửa", updatedAt: "2023-12-26T01:00:00" },
  { id: "SESS-1064", title: "Hỏi về chi tiêu tháng 2", updatedAt: "2024-03-16T18:00:00" },
  { id: "SESS-1065", title: "Hỏi về chi tiêu tháng 11", updatedAt: "2024-02-15T14:00:00" },
  { id: "SESS-1066", title: "Tổng kết tài chính năm vừa rồi", updatedAt: "2023-10-15T07:00:00" },
  { id: "SESS-1067", title: "Cảnh báo vượt ngân sách Mua sắm", updatedAt: "2024-06-22T04:00:00" },
  { id: "SESS-1068", title: "Tổng kết tài chính năm vừa rồi", updatedAt: "2023-10-18T18:00:00" },
  { id: "SESS-1069", title: "Cảnh báo vượt ngân sách Mua sắm", updatedAt: "2024-03-11T07:00:00" },
  { id: "SESS-1070", title: "Hỏi về chi tiêu tháng 6", updatedAt: "2024-01-20T18:00:00" },
  { id: "SESS-1071", title: "Đầu tư chứng khoán cho người mới", updatedAt: "2023-11-17T21:00:00" },
  { id: "SESS-1072", title: "Tại sao tháng 8 tiêu nhiều thế?", updatedAt: "2024-01-12T06:00:00" },
  { id: "SESS-1073", title: "Tư vấn tiết kiệm mua nhà", updatedAt: "2024-06-04T17:00:00" },
  { id: "SESS-1074", title: "Tư vấn tiết kiệm mua nhà", updatedAt: "2023-12-12T22:00:00" },
  { id: "SESS-1075", title: "Cách hạn chế mua sắm bốc đồng", updatedAt: "2023-11-17T02:00:00" },
  { id: "SESS-1076", title: "Mẹo giảm chi phí sinh hoạt", updatedAt: "2023-12-24T16:00:00" },
  { id: "SESS-1077", title: "Tại sao tháng 7 tiêu nhiều thế?", updatedAt: "2023-11-26T16:00:00" },
  { id: "SESS-1078", title: "Cảnh báo vượt ngân sách Du lịch", updatedAt: "2024-03-17T22:00:00" },
  { id: "SESS-1079", title: "Phân bổ thu nhập 50/30/20", updatedAt: "2023-09-16T02:00:00" },
  { id: "SESS-1080", title: "Hỏi về chi tiêu tháng 5", updatedAt: "2023-09-17T02:00:00" },
  { id: "SESS-1081", title: "Hỏi về chi tiêu tháng 11", updatedAt: "2024-03-19T13:00:00" },
  { id: "SESS-1082", title: "Đầu tư chứng khoán cho người mới", updatedAt: "2023-11-20T10:00:00" },
  { id: "SESS-1083", title: "Tư vấn tiết kiệm mua nhà", updatedAt: "2024-02-14T04:00:00" },
  { id: "SESS-1084", title: "Tại sao tháng 12 tiêu nhiều thế?", updatedAt: "2024-02-07T21:00:00" },
  { id: "SESS-1085", title: "Tổng kết tài chính năm vừa rồi", updatedAt: "2024-02-05T17:00:00" }
];

// 2. DỮ LIỆU TIN NHẮN CHI TIẾT (CHAT MESSAGES - Gần 500 bản ghi thực tế)
export const mockChatMessages: ChatMessage[] = [
  {
    id: 'MSG-10001',
    sessionId: 'SESS-1001',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-06-03T04:53:27',
    type: 'text'
    
  },
  {
    id: 'MSG-10002',
    sessionId: 'SESS-1001',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 31/05/2024). Số tiền là **4.600.000đ**.`,
    timestamp: '2024-06-03T04:55:40',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10003',
    sessionId: 'SESS-1001',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-06-03T04:57:58',
    type: 'text'
    
  },
  {
    id: 'MSG-10004',
    sessionId: 'SESS-1001',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 10.400.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-06-03T04:59:38',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10005',
    sessionId: 'SESS-1002',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-04-24T21:52:43',
    type: 'text'
    
  },
  {
    id: 'MSG-10006',
    sessionId: 'SESS-1002',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-04-24T21:54:13',
    type: 'text'
    
  },
  {
    id: 'MSG-10007',
    sessionId: 'SESS-1002',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-04-24T21:56:02',
    type: 'text'
    
  },
  {
    id: 'MSG-10008',
    sessionId: 'SESS-1002',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-04-24T21:58:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10009',
    sessionId: 'SESS-1002',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-04-24T22:00:49',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10010',
    sessionId: 'SESS-1003',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-04-06T12:52:10',
    type: 'text'
    
  },
  {
    id: 'MSG-10011',
    sessionId: 'SESS-1003',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-04-06T12:54:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10012',
    sessionId: 'SESS-1003',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-04-06T12:56:11',
    type: 'text'
    
  },
  {
    id: 'MSG-10013',
    sessionId: 'SESS-1003',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-04-06T12:58:00',
    type: 'text'
    
  },
  {
    id: 'MSG-10014',
    sessionId: 'SESS-1003',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-04-06T13:00:49',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10015',
    sessionId: 'SESS-1003',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2024-04-06T12:55:36',
    type: 'text'
    
  },
  {
    id: 'MSG-10016',
    sessionId: 'SESS-1003',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **4.700.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Di chuyển lại tăng đột biến (+20%).`,
    timestamp: '2024-04-06T12:58:17',
    type: 'text'
    
  },
  {
    id: 'MSG-10017',
    sessionId: 'SESS-1003',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2024-04-06T12:59:52',
    type: 'text'
    
  },
  {
    id: 'MSG-10018',
    sessionId: 'SESS-1004',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-05-16T12:52:15',
    type: 'text'
    
  },
  {
    id: 'MSG-10019',
    sessionId: 'SESS-1004',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-05-16T12:53:36',
    type: 'text'
    
  },
  {
    id: 'MSG-10020',
    sessionId: 'SESS-1004',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-05-16T12:55:01',
    type: 'text'
    
  },
  {
    id: 'MSG-10021',
    sessionId: 'SESS-1004',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-05-16T12:57:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10022',
    sessionId: 'SESS-1004',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-05-16T12:59:53',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10023',
    sessionId: 'SESS-1004',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-05-16T12:53:14',
    type: 'text'
    
  },
  {
    id: 'MSG-10024',
    sessionId: 'SESS-1004',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 14/05/2024). Số tiền là **4.900.000đ**.`,
    timestamp: '2024-05-16T12:54:40',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10025',
    sessionId: 'SESS-1004',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-05-16T12:56:15',
    type: 'text'
    
  },
  {
    id: 'MSG-10026',
    sessionId: 'SESS-1004',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 9.400.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-05-16T12:58:29',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10027',
    sessionId: 'SESS-1005',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-09-01T20:52:16',
    type: 'text'
    
  },
  {
    id: 'MSG-10028',
    sessionId: 'SESS-1005',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-09-01T20:54:59',
    type: 'text'
    
  },
  {
    id: 'MSG-10029',
    sessionId: 'SESS-1005',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-09-01T20:57:20',
    type: 'text'
    
  },
  {
    id: 'MSG-10030',
    sessionId: 'SESS-1005',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-09-01T20:59:46',
    type: 'text'
    
  },
  {
    id: 'MSG-10031',
    sessionId: 'SESS-1005',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-09-01T21:01:12',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10032',
    sessionId: 'SESS-1005',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2023-09-01T20:54:27',
    type: 'text'
    
  },
  {
    id: 'MSG-10033',
    sessionId: 'SESS-1005',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2023-09-01T20:56:55',
    type: 'text'
    
  },
  {
    id: 'MSG-10034',
    sessionId: 'SESS-1005',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2023-09-01T20:58:30',
    type: 'text'
    
  },
  {
    id: 'MSG-10035',
    sessionId: 'SESS-1005',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2023-09-01T21:00:15',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10036',
    sessionId: 'SESS-1006',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-11-17T08:51:18',
    type: 'text'
    
  },
  {
    id: 'MSG-10037',
    sessionId: 'SESS-1006',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-11-17T08:53:00',
    type: 'text'
    
  },
  {
    id: 'MSG-10038',
    sessionId: 'SESS-1006',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-11-17T08:55:17',
    type: 'text'
    
  },
  {
    id: 'MSG-10039',
    sessionId: 'SESS-1006',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-11-17T08:57:05',
    type: 'text'
    
  },
  {
    id: 'MSG-10040',
    sessionId: 'SESS-1006',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-11-17T08:59:45',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10041',
    sessionId: 'SESS-1007',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-05-31T00:53:49',
    type: 'text'
    
  },
  {
    id: 'MSG-10042',
    sessionId: 'SESS-1007',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 26/05/2024). Số tiền là **2.700.000đ**.`,
    timestamp: '2024-05-31T00:55:25',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10043',
    sessionId: 'SESS-1007',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-05-31T00:57:59',
    type: 'text'
    
  },
  {
    id: 'MSG-10044',
    sessionId: 'SESS-1007',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 15.100.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-05-31T00:59:41',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10045',
    sessionId: 'SESS-1007',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-05-31T00:50:49',
    type: 'text'
    
  },
  {
    id: 'MSG-10046',
    sessionId: 'SESS-1007',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **9.900.000đ**. So với ngân sách dự kiến, bạn còn lại **3.800.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-05-31T00:53:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10047',
    sessionId: 'SESS-1007',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-05-31T00:55:58',
    type: 'text'
    
  },
  {
    id: 'MSG-10048',
    sessionId: 'SESS-1007',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Du lịch** đang chiếm tỷ trọng lớn nhất (38%).`,
    timestamp: '2024-05-31T00:57:30',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Du lịch', value: 38}, {label: 'Giải trí', value: 29}, {label: 'Khác', value: 100 - 38 - 29}] }
  },
  {
    id: 'MSG-10049',
    sessionId: 'SESS-1007',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-05-31T00:59:04',
    type: 'text'
    
  },
  {
    id: 'MSG-10050',
    sessionId: 'SESS-1007',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Du lịch. Bạn đồng ý chứ?`,
    timestamp: '2024-05-31T01:00:14',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10051',
    sessionId: 'SESS-1008',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-09-09T15:52:23',
    type: 'text'
    
  },
  {
    id: 'MSG-10052',
    sessionId: 'SESS-1008',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-09-09T15:55:11',
    type: 'text'
    
  },
  {
    id: 'MSG-10053',
    sessionId: 'SESS-1008',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-09-09T15:57:29',
    type: 'text'
    
  },
  {
    id: 'MSG-10054',
    sessionId: 'SESS-1008',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-09-09T15:59:58',
    type: 'text'
    
  },
  {
    id: 'MSG-10055',
    sessionId: 'SESS-1008',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-09-09T16:02:44',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10056',
    sessionId: 'SESS-1008',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2023-09-09T15:50:15',
    type: 'text'
    
  },
  {
    id: 'MSG-10057',
    sessionId: 'SESS-1008',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **7.500.000đ**. So với ngân sách dự kiến, bạn còn lại **4.900.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2023-09-09T15:53:00',
    type: 'text'
    
  },
  {
    id: 'MSG-10058',
    sessionId: 'SESS-1008',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2023-09-09T15:54:35',
    type: 'text'
    
  },
  {
    id: 'MSG-10059',
    sessionId: 'SESS-1008',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Ăn uống** đang chiếm tỷ trọng lớn nhất (43%).`,
    timestamp: '2023-09-09T15:56:00',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Ăn uống', value: 43}, {label: 'Mua sắm', value: 26}, {label: 'Khác', value: 100 - 43 - 26}] }
  },
  {
    id: 'MSG-10060',
    sessionId: 'SESS-1008',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2023-09-09T15:57:44',
    type: 'text'
    
  },
  {
    id: 'MSG-10061',
    sessionId: 'SESS-1008',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Ăn uống. Bạn đồng ý chứ?`,
    timestamp: '2023-09-09T16:00:16',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10062',
    sessionId: 'SESS-1009',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2024-02-15T06:56:40',
    type: 'text'
    
  },
  {
    id: 'MSG-10063',
    sessionId: 'SESS-1009',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **2.600.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Mua sắm lại tăng đột biến (+20%).`,
    timestamp: '2024-02-15T06:59:04',
    type: 'text'
    
  },
  {
    id: 'MSG-10064',
    sessionId: 'SESS-1009',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2024-02-15T07:01:43',
    type: 'text'
    
  },
  {
    id: 'MSG-10065',
    sessionId: 'SESS-1010',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-11-16T16:51:21',
    type: 'text'
    
  },
  {
    id: 'MSG-10066',
    sessionId: 'SESS-1010',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-11-16T16:52:41',
    type: 'text'
    
  },
  {
    id: 'MSG-10067',
    sessionId: 'SESS-1010',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-11-16T16:55:25',
    type: 'text'
    
  },
  {
    id: 'MSG-10068',
    sessionId: 'SESS-1010',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-11-16T16:57:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10069',
    sessionId: 'SESS-1010',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-11-16T16:59:07',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10070',
    sessionId: 'SESS-1011',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-05-20T01:54:32',
    type: 'text'
    
  },
  {
    id: 'MSG-10071',
    sessionId: 'SESS-1011',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-05-20T01:56:59',
    type: 'text'
    
  },
  {
    id: 'MSG-10072',
    sessionId: 'SESS-1011',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-05-20T01:58:27',
    type: 'text'
    
  },
  {
    id: 'MSG-10073',
    sessionId: 'SESS-1011',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-05-20T02:00:56',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10074',
    sessionId: 'SESS-1011',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-05-20T01:51:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10075',
    sessionId: 'SESS-1011',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-05-20T01:52:39',
    type: 'text'
    
  },
  {
    id: 'MSG-10076',
    sessionId: 'SESS-1011',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-05-20T01:54:59',
    type: 'text'
    
  },
  {
    id: 'MSG-10077',
    sessionId: 'SESS-1011',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-05-20T01:57:10',
    type: 'text'
    
  },
  {
    id: 'MSG-10078',
    sessionId: 'SESS-1011',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-05-20T01:59:49',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10079',
    sessionId: 'SESS-1012',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Giải trí tháng này.`,
    timestamp: '2024-02-28T02:52:15',
    type: 'budget_warning',
    metadata: { category: 'Giải trí', limit: 3700000, spent: '3.145.000đ' }
  },
  {
    id: 'MSG-10080',
    sessionId: 'SESS-1012',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2024-02-28T02:53:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10081',
    sessionId: 'SESS-1012',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Giải trí khiến ngân sách tăng cao. Giao dịch lớn nhất là 2.100.000đ vào ngày 26/02/2024.`,
    timestamp: '2024-02-28T02:56:23',
    type: 'expense_list',
    metadata: { category: 'Giải trí', limit: 5 }
  },
  {
    id: 'MSG-10082',
    sessionId: 'SESS-1012',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2024-02-28T02:59:10',
    type: 'text'
    
  },
  {
    id: 'MSG-10083',
    sessionId: 'SESS-1012',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Giải trí không?`,
    timestamp: '2024-02-28T03:00:51',
    type: 'text'
    
  },
  {
    id: 'MSG-10084',
    sessionId: 'SESS-1012',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-02-28T02:53:13',
    type: 'text'
    
  },
  {
    id: 'MSG-10085',
    sessionId: 'SESS-1012',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 25/02/2024). Số tiền là **4.500.000đ**.`,
    timestamp: '2024-02-28T02:54:30',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10086',
    sessionId: 'SESS-1012',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-02-28T02:57:20',
    type: 'text'
    
  },
  {
    id: 'MSG-10087',
    sessionId: 'SESS-1012',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 15.800.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-02-28T02:59:50',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10088',
    sessionId: 'SESS-1013',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-05-28T12:51:48',
    type: 'text'
    
  },
  {
    id: 'MSG-10089',
    sessionId: 'SESS-1013',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-05-28T12:53:07',
    type: 'text'
    
  },
  {
    id: 'MSG-10090',
    sessionId: 'SESS-1013',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-05-28T12:54:29',
    type: 'text'
    
  },
  {
    id: 'MSG-10091',
    sessionId: 'SESS-1013',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-05-28T12:56:05',
    type: 'text'
    
  },
  {
    id: 'MSG-10092',
    sessionId: 'SESS-1013',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-05-28T12:58:36',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10093',
    sessionId: 'SESS-1013',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-05-28T12:52:35',
    type: 'text'
    
  },
  {
    id: 'MSG-10094',
    sessionId: 'SESS-1013',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-05-28T12:55:06',
    type: 'text'
    
  },
  {
    id: 'MSG-10095',
    sessionId: 'SESS-1013',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-05-28T12:56:41',
    type: 'text'
    
  },
  {
    id: 'MSG-10096',
    sessionId: 'SESS-1013',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-05-28T12:58:06',
    type: 'text'
    
  },
  {
    id: 'MSG-10097',
    sessionId: 'SESS-1013',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-05-28T13:00:48',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10098',
    sessionId: 'SESS-1014',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2023-12-25T21:53:22',
    type: 'text'
    
  },
  {
    id: 'MSG-10099',
    sessionId: 'SESS-1014',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2023-12-25T21:55:09',
    type: 'text'
    
  },
  {
    id: 'MSG-10100',
    sessionId: 'SESS-1014',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2023-12-25T21:57:23',
    type: 'text'
    
  },
  {
    id: 'MSG-10101',
    sessionId: 'SESS-1014',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2023-12-25T21:59:56',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10102',
    sessionId: 'SESS-1015',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-05-13T19:52:33',
    type: 'text'
    
  },
  {
    id: 'MSG-10103',
    sessionId: 'SESS-1015',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-05-13T19:54:17',
    type: 'text'
    
  },
  {
    id: 'MSG-10104',
    sessionId: 'SESS-1015',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-05-13T19:55:51',
    type: 'text'
    
  },
  {
    id: 'MSG-10105',
    sessionId: 'SESS-1015',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-05-13T19:57:33',
    type: 'text'
    
  },
  {
    id: 'MSG-10106',
    sessionId: 'SESS-1015',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-05-13T19:59:18',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10107',
    sessionId: 'SESS-1015',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-05-13T19:52:21',
    type: 'text'
    
  },
  {
    id: 'MSG-10108',
    sessionId: 'SESS-1015',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-05-13T19:54:33',
    type: 'text'
    
  },
  {
    id: 'MSG-10109',
    sessionId: 'SESS-1015',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-05-13T19:56:15',
    type: 'text'
    
  },
  {
    id: 'MSG-10110',
    sessionId: 'SESS-1015',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-05-13T19:58:41',
    type: 'text'
    
  },
  {
    id: 'MSG-10111',
    sessionId: 'SESS-1015',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-05-13T20:01:19',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10112',
    sessionId: 'SESS-1016',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-05-22T15:52:37',
    type: 'text'
    
  },
  {
    id: 'MSG-10113',
    sessionId: 'SESS-1016',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-05-22T15:53:50',
    type: 'text'
    
  },
  {
    id: 'MSG-10114',
    sessionId: 'SESS-1016',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-05-22T15:56:19',
    type: 'text'
    
  },
  {
    id: 'MSG-10115',
    sessionId: 'SESS-1016',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-05-22T15:57:56',
    type: 'text'
    
  },
  {
    id: 'MSG-10116',
    sessionId: 'SESS-1016',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-05-22T15:59:11',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10117',
    sessionId: 'SESS-1016',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-05-22T15:54:16',
    type: 'text'
    
  },
  {
    id: 'MSG-10118',
    sessionId: 'SESS-1016',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 20/05/2024). Số tiền là **3.500.000đ**.`,
    timestamp: '2024-05-22T15:56:39',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10119',
    sessionId: 'SESS-1016',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-05-22T15:58:01',
    type: 'text'
    
  },
  {
    id: 'MSG-10120',
    sessionId: 'SESS-1016',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 13.400.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-05-22T16:00:34',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10121',
    sessionId: 'SESS-1017',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-02-02T19:49:33',
    type: 'text'
    
  },
  {
    id: 'MSG-10122',
    sessionId: 'SESS-1017',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **5.200.000đ**. So với ngân sách dự kiến, bạn còn lại **1.100.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-02-02T19:52:02',
    type: 'text'
    
  },
  {
    id: 'MSG-10123',
    sessionId: 'SESS-1017',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-02-02T19:54:28',
    type: 'text'
    
  },
  {
    id: 'MSG-10124',
    sessionId: 'SESS-1017',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Di chuyển** đang chiếm tỷ trọng lớn nhất (60%).`,
    timestamp: '2024-02-02T19:56:16',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Di chuyển', value: 60}, {label: 'Nhà cửa', value: 22}, {label: 'Khác', value: 100 - 60 - 22}] }
  },
  {
    id: 'MSG-10125',
    sessionId: 'SESS-1017',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-02-02T19:58:33',
    type: 'text'
    
  },
  {
    id: 'MSG-10126',
    sessionId: 'SESS-1017',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Di chuyển. Bạn đồng ý chứ?`,
    timestamp: '2024-02-02T20:00:54',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10127',
    sessionId: 'SESS-1017',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-02-02T19:53:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10128',
    sessionId: 'SESS-1017',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 29/01/2024). Số tiền là **2.100.000đ**.`,
    timestamp: '2024-02-02T19:55:53',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10129',
    sessionId: 'SESS-1017',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-02-02T19:57:20',
    type: 'text'
    
  },
  {
    id: 'MSG-10130',
    sessionId: 'SESS-1017',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 10.300.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-02-02T20:00:01',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10131',
    sessionId: 'SESS-1018',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-05-19T08:49:43',
    type: 'text'
    
  },
  {
    id: 'MSG-10132',
    sessionId: 'SESS-1018',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **5.200.000đ**. So với ngân sách dự kiến, bạn còn lại **3.200.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-05-19T08:51:27',
    type: 'text'
    
  },
  {
    id: 'MSG-10133',
    sessionId: 'SESS-1018',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-05-19T08:53:08',
    type: 'text'
    
  },
  {
    id: 'MSG-10134',
    sessionId: 'SESS-1018',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Nhà cửa** đang chiếm tỷ trọng lớn nhất (42%).`,
    timestamp: '2024-05-19T08:55:42',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Nhà cửa', value: 42}, {label: 'Du lịch', value: 20}, {label: 'Khác', value: 100 - 42 - 20}] }
  },
  {
    id: 'MSG-10135',
    sessionId: 'SESS-1018',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-05-19T08:57:07',
    type: 'text'
    
  },
  {
    id: 'MSG-10136',
    sessionId: 'SESS-1018',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Nhà cửa. Bạn đồng ý chứ?`,
    timestamp: '2024-05-19T08:59:27',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10137',
    sessionId: 'SESS-1019',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-02-07T05:50:16',
    type: 'text'
    
  },
  {
    id: 'MSG-10138',
    sessionId: 'SESS-1019',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **5.200.000đ**. So với ngân sách dự kiến, bạn còn lại **3.500.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-02-07T05:52:00',
    type: 'text'
    
  },
  {
    id: 'MSG-10139',
    sessionId: 'SESS-1019',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-02-07T05:54:50',
    type: 'text'
    
  },
  {
    id: 'MSG-10140',
    sessionId: 'SESS-1019',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Ăn uống** đang chiếm tỷ trọng lớn nhất (35%).`,
    timestamp: '2024-02-07T05:57:06',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Ăn uống', value: 35}, {label: 'Mua sắm', value: 27}, {label: 'Khác', value: 100 - 35 - 27}] }
  },
  {
    id: 'MSG-10141',
    sessionId: 'SESS-1019',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-02-07T05:58:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10142',
    sessionId: 'SESS-1019',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Ăn uống. Bạn đồng ý chứ?`,
    timestamp: '2024-02-07T05:59:51',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10143',
    sessionId: 'SESS-1020',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-01-12T02:54:39',
    type: 'text'
    
  },
  {
    id: 'MSG-10144',
    sessionId: 'SESS-1020',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 08/01/2024). Số tiền là **1.500.000đ**.`,
    timestamp: '2024-01-12T02:56:27',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10145',
    sessionId: 'SESS-1020',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-01-12T02:58:00',
    type: 'text'
    
  },
  {
    id: 'MSG-10146',
    sessionId: 'SESS-1020',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 5.600.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-01-12T02:59:36',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10147',
    sessionId: 'SESS-1020',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-01-12T02:51:24',
    type: 'text'
    
  },
  {
    id: 'MSG-10148',
    sessionId: 'SESS-1020',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-01-12T02:54:00',
    type: 'text'
    
  },
  {
    id: 'MSG-10149',
    sessionId: 'SESS-1020',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-01-12T02:56:30',
    type: 'text'
    
  },
  {
    id: 'MSG-10150',
    sessionId: 'SESS-1020',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-01-12T02:58:02',
    type: 'text'
    
  },
  {
    id: 'MSG-10151',
    sessionId: 'SESS-1020',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-01-12T02:59:37',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10152',
    sessionId: 'SESS-1021',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-05-20T10:53:41',
    type: 'text'
    
  },
  {
    id: 'MSG-10153',
    sessionId: 'SESS-1021',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 19/05/2024). Số tiền là **4.700.000đ**.`,
    timestamp: '2024-05-20T10:56:28',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10154',
    sessionId: 'SESS-1021',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-05-20T10:58:44',
    type: 'text'
    
  },
  {
    id: 'MSG-10155',
    sessionId: 'SESS-1021',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 15.100.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-05-20T11:00:06',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10156',
    sessionId: 'SESS-1022',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-04-26T07:54:20',
    type: 'text'
    
  },
  {
    id: 'MSG-10157',
    sessionId: 'SESS-1022',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-04-26T07:57:06',
    type: 'text'
    
  },
  {
    id: 'MSG-10158',
    sessionId: 'SESS-1022',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-04-26T07:58:36',
    type: 'text'
    
  },
  {
    id: 'MSG-10159',
    sessionId: 'SESS-1022',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-04-26T08:01:25',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10160',
    sessionId: 'SESS-1023',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-09-19T17:52:40',
    type: 'text'
    
  },
  {
    id: 'MSG-10161',
    sessionId: 'SESS-1023',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-09-19T17:55:17',
    type: 'text'
    
  },
  {
    id: 'MSG-10162',
    sessionId: 'SESS-1023',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-09-19T17:56:44',
    type: 'text'
    
  },
  {
    id: 'MSG-10163',
    sessionId: 'SESS-1023',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-09-19T17:58:28',
    type: 'text'
    
  },
  {
    id: 'MSG-10164',
    sessionId: 'SESS-1023',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-09-19T18:00:38',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10165',
    sessionId: 'SESS-1023',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-09-19T17:51:40',
    type: 'text'
    
  },
  {
    id: 'MSG-10166',
    sessionId: 'SESS-1023',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-09-19T17:53:55',
    type: 'text'
    
  },
  {
    id: 'MSG-10167',
    sessionId: 'SESS-1023',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-09-19T17:56:24',
    type: 'text'
    
  },
  {
    id: 'MSG-10168',
    sessionId: 'SESS-1023',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-09-19T17:58:12',
    type: 'text'
    
  },
  {
    id: 'MSG-10169',
    sessionId: 'SESS-1023',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-09-19T17:59:32',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10170',
    sessionId: 'SESS-1024',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-04-19T01:51:22',
    type: 'text'
    
  },
  {
    id: 'MSG-10171',
    sessionId: 'SESS-1024',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-04-19T01:53:05',
    type: 'text'
    
  },
  {
    id: 'MSG-10172',
    sessionId: 'SESS-1024',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-04-19T01:55:51',
    type: 'text'
    
  },
  {
    id: 'MSG-10173',
    sessionId: 'SESS-1024',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-04-19T01:58:05',
    type: 'text'
    
  },
  {
    id: 'MSG-10174',
    sessionId: 'SESS-1024',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-04-19T02:00:30',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10175',
    sessionId: 'SESS-1025',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2023-09-05T03:54:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10176',
    sessionId: 'SESS-1025',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2023-09-05T03:56:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10177',
    sessionId: 'SESS-1025',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2023-09-05T03:58:48',
    type: 'text'
    
  },
  {
    id: 'MSG-10178',
    sessionId: 'SESS-1025',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2023-09-05T04:01:00',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10179',
    sessionId: 'SESS-1025',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2023-09-05T03:54:30',
    type: 'text'
    
  },
  {
    id: 'MSG-10180',
    sessionId: 'SESS-1025',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2023-09-05T03:55:49',
    type: 'text'
    
  },
  {
    id: 'MSG-10181',
    sessionId: 'SESS-1025',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2023-09-05T03:58:16',
    type: 'text'
    
  },
  {
    id: 'MSG-10182',
    sessionId: 'SESS-1025',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2023-09-05T04:00:31',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10183',
    sessionId: 'SESS-1026',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-04-14T09:53:42',
    type: 'text'
    
  },
  {
    id: 'MSG-10184',
    sessionId: 'SESS-1026',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 10/04/2024). Số tiền là **1.700.000đ**.`,
    timestamp: '2024-04-14T09:56:13',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10185',
    sessionId: 'SESS-1026',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-04-14T09:58:27',
    type: 'text'
    
  },
  {
    id: 'MSG-10186',
    sessionId: 'SESS-1026',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 15.600.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-04-14T09:59:40',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10187',
    sessionId: 'SESS-1026',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-04-14T09:49:35',
    type: 'text'
    
  },
  {
    id: 'MSG-10188',
    sessionId: 'SESS-1026',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **12.100.000đ**. So với ngân sách dự kiến, bạn còn lại **2.800.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-04-14T09:51:00',
    type: 'text'
    
  },
  {
    id: 'MSG-10189',
    sessionId: 'SESS-1026',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-04-14T09:52:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10190',
    sessionId: 'SESS-1026',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Sức khỏe** đang chiếm tỷ trọng lớn nhất (37%).`,
    timestamp: '2024-04-14T09:54:20',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Sức khỏe', value: 37}, {label: 'Học tập', value: 17}, {label: 'Khác', value: 100 - 37 - 17}] }
  },
  {
    id: 'MSG-10191',
    sessionId: 'SESS-1026',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-04-14T09:55:43',
    type: 'text'
    
  },
  {
    id: 'MSG-10192',
    sessionId: 'SESS-1026',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Sức khỏe. Bạn đồng ý chứ?`,
    timestamp: '2024-04-14T09:56:57',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10193',
    sessionId: 'SESS-1027',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-12-25T19:51:36',
    type: 'text'
    
  },
  {
    id: 'MSG-10194',
    sessionId: 'SESS-1027',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-12-25T19:53:51',
    type: 'text'
    
  },
  {
    id: 'MSG-10195',
    sessionId: 'SESS-1027',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-12-25T19:55:16',
    type: 'text'
    
  },
  {
    id: 'MSG-10196',
    sessionId: 'SESS-1027',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-12-25T19:56:46',
    type: 'text'
    
  },
  {
    id: 'MSG-10197',
    sessionId: 'SESS-1027',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-12-25T19:58:21',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10198',
    sessionId: 'SESS-1028',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-04-18T13:51:23',
    type: 'text'
    
  },
  {
    id: 'MSG-10199',
    sessionId: 'SESS-1028',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-04-18T13:54:10',
    type: 'text'
    
  },
  {
    id: 'MSG-10200',
    sessionId: 'SESS-1028',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-04-18T13:56:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10201',
    sessionId: 'SESS-1028',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-04-18T13:58:14',
    type: 'text'
    
  },
  {
    id: 'MSG-10202',
    sessionId: 'SESS-1028',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-04-18T14:00:35',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10203',
    sessionId: 'SESS-1028',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-04-18T13:54:50',
    type: 'text'
    
  },
  {
    id: 'MSG-10204',
    sessionId: 'SESS-1028',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-04-18T13:56:29',
    type: 'text'
    
  },
  {
    id: 'MSG-10205',
    sessionId: 'SESS-1028',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-04-18T13:57:57',
    type: 'text'
    
  },
  {
    id: 'MSG-10206',
    sessionId: 'SESS-1028',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-04-18T13:59:26',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10207',
    sessionId: 'SESS-1029',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2024-04-24T11:56:21',
    type: 'text'
    
  },
  {
    id: 'MSG-10208',
    sessionId: 'SESS-1029',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **2.500.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Giải trí lại tăng đột biến (+20%).`,
    timestamp: '2024-04-24T11:57:52',
    type: 'text'
    
  },
  {
    id: 'MSG-10209',
    sessionId: 'SESS-1029',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2024-04-24T12:00:31',
    type: 'text'
    
  },
  {
    id: 'MSG-10210',
    sessionId: 'SESS-1029',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-04-24T11:50:15',
    type: 'text'
    
  },
  {
    id: 'MSG-10211',
    sessionId: 'SESS-1029',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **12.500.000đ**. So với ngân sách dự kiến, bạn còn lại **3.300.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-04-24T11:52:36',
    type: 'text'
    
  },
  {
    id: 'MSG-10212',
    sessionId: 'SESS-1029',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-04-24T11:54:51',
    type: 'text'
    
  },
  {
    id: 'MSG-10213',
    sessionId: 'SESS-1029',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Mua sắm** đang chiếm tỷ trọng lớn nhất (60%).`,
    timestamp: '2024-04-24T11:56:18',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Mua sắm', value: 60}, {label: 'Di chuyển', value: 24}, {label: 'Khác', value: 100 - 60 - 24}] }
  },
  {
    id: 'MSG-10214',
    sessionId: 'SESS-1029',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-04-24T11:57:50',
    type: 'text'
    
  },
  {
    id: 'MSG-10215',
    sessionId: 'SESS-1029',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Mua sắm. Bạn đồng ý chứ?`,
    timestamp: '2024-04-24T12:00:03',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10216',
    sessionId: 'SESS-1030',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-10-09T06:52:40',
    type: 'text'
    
  },
  {
    id: 'MSG-10217',
    sessionId: 'SESS-1030',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-10-09T06:53:50',
    type: 'text'
    
  },
  {
    id: 'MSG-10218',
    sessionId: 'SESS-1030',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-10-09T06:55:00',
    type: 'text'
    
  },
  {
    id: 'MSG-10219',
    sessionId: 'SESS-1030',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-10-09T06:56:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10220',
    sessionId: 'SESS-1030',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-10-09T06:58:15',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10221',
    sessionId: 'SESS-1030',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-10-09T06:51:19',
    type: 'text'
    
  },
  {
    id: 'MSG-10222',
    sessionId: 'SESS-1030',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-10-09T06:53:34',
    type: 'text'
    
  },
  {
    id: 'MSG-10223',
    sessionId: 'SESS-1030',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-10-09T06:55:07',
    type: 'text'
    
  },
  {
    id: 'MSG-10224',
    sessionId: 'SESS-1030',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-10-09T06:56:31',
    type: 'text'
    
  },
  {
    id: 'MSG-10225',
    sessionId: 'SESS-1030',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-10-09T06:59:06',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10226',
    sessionId: 'SESS-1031',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-10-21T05:52:22',
    type: 'text'
    
  },
  {
    id: 'MSG-10227',
    sessionId: 'SESS-1031',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-10-21T05:54:39',
    type: 'text'
    
  },
  {
    id: 'MSG-10228',
    sessionId: 'SESS-1031',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-10-21T05:55:53',
    type: 'text'
    
  },
  {
    id: 'MSG-10229',
    sessionId: 'SESS-1031',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-10-21T05:57:05',
    type: 'text'
    
  },
  {
    id: 'MSG-10230',
    sessionId: 'SESS-1031',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-10-21T05:58:29',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10231',
    sessionId: 'SESS-1031',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2023-10-21T05:53:37',
    type: 'text'
    
  },
  {
    id: 'MSG-10232',
    sessionId: 'SESS-1031',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 19/10/2023). Số tiền là **1.200.000đ**.`,
    timestamp: '2023-10-21T05:56:19',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10233',
    sessionId: 'SESS-1031',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2023-10-21T05:58:59',
    type: 'text'
    
  },
  {
    id: 'MSG-10234',
    sessionId: 'SESS-1031',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 9.600.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2023-10-21T06:01:11',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10235',
    sessionId: 'SESS-1032',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-02-08T05:49:45',
    type: 'text'
    
  },
  {
    id: 'MSG-10236',
    sessionId: 'SESS-1032',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **7.800.000đ**. So với ngân sách dự kiến, bạn còn lại **1.800.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-02-08T05:52:02',
    type: 'text'
    
  },
  {
    id: 'MSG-10237',
    sessionId: 'SESS-1032',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-02-08T05:54:37',
    type: 'text'
    
  },
  {
    id: 'MSG-10238',
    sessionId: 'SESS-1032',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Sức khỏe** đang chiếm tỷ trọng lớn nhất (60%).`,
    timestamp: '2024-02-08T05:56:25',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Sức khỏe', value: 60}, {label: 'Ăn uống', value: 27}, {label: 'Khác', value: 100 - 60 - 27}] }
  },
  {
    id: 'MSG-10239',
    sessionId: 'SESS-1032',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-02-08T05:58:00',
    type: 'text'
    
  },
  {
    id: 'MSG-10240',
    sessionId: 'SESS-1032',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Sức khỏe. Bạn đồng ý chứ?`,
    timestamp: '2024-02-08T05:59:29',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10241',
    sessionId: 'SESS-1033',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Học tập tháng này.`,
    timestamp: '2024-04-15T11:52:23',
    type: 'budget_warning',
    metadata: { category: 'Học tập', limit: 2500000, spent: '2.125.000đ' }
  },
  {
    id: 'MSG-10242',
    sessionId: 'SESS-1033',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2024-04-15T11:53:40',
    type: 'text'
    
  },
  {
    id: 'MSG-10243',
    sessionId: 'SESS-1033',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Học tập khiến ngân sách tăng cao. Giao dịch lớn nhất là 1.100.000đ vào ngày 10/04/2024.`,
    timestamp: '2024-04-15T11:55:23',
    type: 'expense_list',
    metadata: { category: 'Học tập', limit: 5 }
  },
  {
    id: 'MSG-10244',
    sessionId: 'SESS-1033',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2024-04-15T11:58:07',
    type: 'text'
    
  },
  {
    id: 'MSG-10245',
    sessionId: 'SESS-1033',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Học tập không?`,
    timestamp: '2024-04-15T11:59:33',
    type: 'text'
    
  },
  {
    id: 'MSG-10246',
    sessionId: 'SESS-1033',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-04-15T11:51:30',
    type: 'text'
    
  },
  {
    id: 'MSG-10247',
    sessionId: 'SESS-1033',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-04-15T11:53:04',
    type: 'text'
    
  },
  {
    id: 'MSG-10248',
    sessionId: 'SESS-1033',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-04-15T11:55:34',
    type: 'text'
    
  },
  {
    id: 'MSG-10249',
    sessionId: 'SESS-1033',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-04-15T11:57:48',
    type: 'text'
    
  },
  {
    id: 'MSG-10250',
    sessionId: 'SESS-1033',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-04-15T11:59:02',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10251',
    sessionId: 'SESS-1034',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-05-29T17:49:42',
    type: 'text'
    
  },
  {
    id: 'MSG-10252',
    sessionId: 'SESS-1034',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **10.200.000đ**. So với ngân sách dự kiến, bạn còn lại **1.700.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-05-29T17:51:22',
    type: 'text'
    
  },
  {
    id: 'MSG-10253',
    sessionId: 'SESS-1034',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-05-29T17:53:12',
    type: 'text'
    
  },
  {
    id: 'MSG-10254',
    sessionId: 'SESS-1034',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Sức khỏe** đang chiếm tỷ trọng lớn nhất (40%).`,
    timestamp: '2024-05-29T17:55:53',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Sức khỏe', value: 40}, {label: 'Nhà cửa', value: 21}, {label: 'Khác', value: 100 - 40 - 21}] }
  },
  {
    id: 'MSG-10255',
    sessionId: 'SESS-1034',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-05-29T17:57:40',
    type: 'text'
    
  },
  {
    id: 'MSG-10256',
    sessionId: 'SESS-1034',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Sức khỏe. Bạn đồng ý chứ?`,
    timestamp: '2024-05-29T18:00:26',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10257',
    sessionId: 'SESS-1035',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-04-03T15:49:10',
    type: 'text'
    
  },
  {
    id: 'MSG-10258',
    sessionId: 'SESS-1035',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **12.300.000đ**. So với ngân sách dự kiến, bạn còn lại **1.800.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-04-03T15:50:57',
    type: 'text'
    
  },
  {
    id: 'MSG-10259',
    sessionId: 'SESS-1035',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-04-03T15:53:45',
    type: 'text'
    
  },
  {
    id: 'MSG-10260',
    sessionId: 'SESS-1035',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Mua sắm** đang chiếm tỷ trọng lớn nhất (57%).`,
    timestamp: '2024-04-03T15:55:57',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Mua sắm', value: 57}, {label: 'Giải trí', value: 28}, {label: 'Khác', value: 100 - 57 - 28}] }
  },
  {
    id: 'MSG-10261',
    sessionId: 'SESS-1035',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-04-03T15:57:32',
    type: 'text'
    
  },
  {
    id: 'MSG-10262',
    sessionId: 'SESS-1035',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Mua sắm. Bạn đồng ý chứ?`,
    timestamp: '2024-04-03T15:59:44',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10263',
    sessionId: 'SESS-1036',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-01-17T09:53:46',
    type: 'text'
    
  },
  {
    id: 'MSG-10264',
    sessionId: 'SESS-1036',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-01-17T09:56:32',
    type: 'text'
    
  },
  {
    id: 'MSG-10265',
    sessionId: 'SESS-1036',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-01-17T09:59:11',
    type: 'text'
    
  },
  {
    id: 'MSG-10266',
    sessionId: 'SESS-1036',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-01-17T10:01:00',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10267',
    sessionId: 'SESS-1037',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-01-15T22:52:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10268',
    sessionId: 'SESS-1037',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-01-15T22:54:10',
    type: 'text'
    
  },
  {
    id: 'MSG-10269',
    sessionId: 'SESS-1037',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-01-15T22:56:40',
    type: 'text'
    
  },
  {
    id: 'MSG-10270',
    sessionId: 'SESS-1037',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-01-15T22:59:30',
    type: 'text'
    
  },
  {
    id: 'MSG-10271',
    sessionId: 'SESS-1037',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-01-15T23:01:17',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10272',
    sessionId: 'SESS-1037',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-01-15T22:49:39',
    type: 'text'
    
  },
  {
    id: 'MSG-10273',
    sessionId: 'SESS-1037',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **8.800.000đ**. So với ngân sách dự kiến, bạn còn lại **2.800.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-01-15T22:52:28',
    type: 'text'
    
  },
  {
    id: 'MSG-10274',
    sessionId: 'SESS-1037',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-01-15T22:54:39',
    type: 'text'
    
  },
  {
    id: 'MSG-10275',
    sessionId: 'SESS-1037',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Ăn uống** đang chiếm tỷ trọng lớn nhất (59%).`,
    timestamp: '2024-01-15T22:56:01',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Ăn uống', value: 59}, {label: 'Sức khỏe', value: 23}, {label: 'Khác', value: 100 - 59 - 23}] }
  },
  {
    id: 'MSG-10276',
    sessionId: 'SESS-1037',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-01-15T22:57:19',
    type: 'text'
    
  },
  {
    id: 'MSG-10277',
    sessionId: 'SESS-1037',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Ăn uống. Bạn đồng ý chứ?`,
    timestamp: '2024-01-15T22:58:51',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10278',
    sessionId: 'SESS-1038',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-03-11T12:54:48',
    type: 'text'
    
  },
  {
    id: 'MSG-10279',
    sessionId: 'SESS-1038',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-03-11T12:56:31',
    type: 'text'
    
  },
  {
    id: 'MSG-10280',
    sessionId: 'SESS-1038',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-03-11T12:57:44',
    type: 'text'
    
  },
  {
    id: 'MSG-10281',
    sessionId: 'SESS-1038',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-03-11T13:00:22',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10282',
    sessionId: 'SESS-1038',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-03-11T12:50:20',
    type: 'text'
    
  },
  {
    id: 'MSG-10283',
    sessionId: 'SESS-1038',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **6.200.000đ**. So với ngân sách dự kiến, bạn còn lại **1.600.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-03-11T12:51:37',
    type: 'text'
    
  },
  {
    id: 'MSG-10284',
    sessionId: 'SESS-1038',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-03-11T12:53:06',
    type: 'text'
    
  },
  {
    id: 'MSG-10285',
    sessionId: 'SESS-1038',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Du lịch** đang chiếm tỷ trọng lớn nhất (55%).`,
    timestamp: '2024-03-11T12:55:28',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Du lịch', value: 55}, {label: 'Nhà cửa', value: 28}, {label: 'Khác', value: 100 - 55 - 28}] }
  },
  {
    id: 'MSG-10286',
    sessionId: 'SESS-1038',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-03-11T12:56:57',
    type: 'text'
    
  },
  {
    id: 'MSG-10287',
    sessionId: 'SESS-1038',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Du lịch. Bạn đồng ý chứ?`,
    timestamp: '2024-03-11T12:58:13',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10288',
    sessionId: 'SESS-1039',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-05-11T12:54:19',
    type: 'text'
    
  },
  {
    id: 'MSG-10289',
    sessionId: 'SESS-1039',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-05-11T12:57:02',
    type: 'text'
    
  },
  {
    id: 'MSG-10290',
    sessionId: 'SESS-1039',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-05-11T12:58:47',
    type: 'text'
    
  },
  {
    id: 'MSG-10291',
    sessionId: 'SESS-1039',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-05-11T13:00:02',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10292',
    sessionId: 'SESS-1040',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2023-09-29T08:55:22',
    type: 'text'
    
  },
  {
    id: 'MSG-10293',
    sessionId: 'SESS-1040',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **3.900.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Ăn uống lại tăng đột biến (+20%).`,
    timestamp: '2023-09-29T08:58:11',
    type: 'text'
    
  },
  {
    id: 'MSG-10294',
    sessionId: 'SESS-1040',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2023-09-29T08:59:28',
    type: 'text'
    
  },
  {
    id: 'MSG-10295',
    sessionId: 'SESS-1041',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Nhà cửa tháng này.`,
    timestamp: '2024-01-13T04:51:49',
    type: 'budget_warning',
    metadata: { category: 'Nhà cửa', limit: 1600000, spent: '1.360.000đ' }
  },
  {
    id: 'MSG-10296',
    sessionId: 'SESS-1041',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2024-01-13T04:54:03',
    type: 'text'
    
  },
  {
    id: 'MSG-10297',
    sessionId: 'SESS-1041',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Nhà cửa khiến ngân sách tăng cao. Giao dịch lớn nhất là 3.500.000đ vào ngày 12/01/2024.`,
    timestamp: '2024-01-13T04:56:41',
    type: 'expense_list',
    metadata: { category: 'Nhà cửa', limit: 5 }
  },
  {
    id: 'MSG-10298',
    sessionId: 'SESS-1041',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2024-01-13T04:59:28',
    type: 'text'
    
  },
  {
    id: 'MSG-10299',
    sessionId: 'SESS-1041',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Nhà cửa không?`,
    timestamp: '2024-01-13T05:02:13',
    type: 'text'
    
  },
  {
    id: 'MSG-10300',
    sessionId: 'SESS-1041',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-01-13T04:54:45',
    type: 'text'
    
  },
  {
    id: 'MSG-10301',
    sessionId: 'SESS-1041',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 12/01/2024). Số tiền là **4.100.000đ**.`,
    timestamp: '2024-01-13T04:56:22',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10302',
    sessionId: 'SESS-1041',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-01-13T04:57:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10303',
    sessionId: 'SESS-1041',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 7.500.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-01-13T04:59:08',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10304',
    sessionId: 'SESS-1042',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-01-09T05:50:44',
    type: 'text'
    
  },
  {
    id: 'MSG-10305',
    sessionId: 'SESS-1042',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **5.800.000đ**. So với ngân sách dự kiến, bạn còn lại **2.600.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-01-09T05:52:02',
    type: 'text'
    
  },
  {
    id: 'MSG-10306',
    sessionId: 'SESS-1042',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-01-09T05:54:17',
    type: 'text'
    
  },
  {
    id: 'MSG-10307',
    sessionId: 'SESS-1042',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Nhà cửa** đang chiếm tỷ trọng lớn nhất (45%).`,
    timestamp: '2024-01-09T05:56:01',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Nhà cửa', value: 45}, {label: 'Mua sắm', value: 23}, {label: 'Khác', value: 100 - 45 - 23}] }
  },
  {
    id: 'MSG-10308',
    sessionId: 'SESS-1042',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-01-09T05:58:31',
    type: 'text'
    
  },
  {
    id: 'MSG-10309',
    sessionId: 'SESS-1042',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Nhà cửa. Bạn đồng ý chứ?`,
    timestamp: '2024-01-09T06:00:53',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10310',
    sessionId: 'SESS-1043',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Mua sắm tháng này.`,
    timestamp: '2024-03-06T21:51:19',
    type: 'budget_warning',
    metadata: { category: 'Mua sắm', limit: 4000000, spent: '3.400.000đ' }
  },
  {
    id: 'MSG-10311',
    sessionId: 'SESS-1043',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2024-03-06T21:54:06',
    type: 'text'
    
  },
  {
    id: 'MSG-10312',
    sessionId: 'SESS-1043',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Mua sắm khiến ngân sách tăng cao. Giao dịch lớn nhất là 2.900.000đ vào ngày 02/03/2024.`,
    timestamp: '2024-03-06T21:56:29',
    type: 'expense_list',
    metadata: { category: 'Mua sắm', limit: 5 }
  },
  {
    id: 'MSG-10313',
    sessionId: 'SESS-1043',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2024-03-06T21:58:01',
    type: 'text'
    
  },
  {
    id: 'MSG-10314',
    sessionId: 'SESS-1043',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Mua sắm không?`,
    timestamp: '2024-03-06T21:59:33',
    type: 'text'
    
  },
  {
    id: 'MSG-10315',
    sessionId: 'SESS-1043',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Mua sắm tháng này.`,
    timestamp: '2024-03-06T21:51:32',
    type: 'budget_warning',
    metadata: { category: 'Mua sắm', limit: 2900000, spent: '2.465.000đ' }
  },
  {
    id: 'MSG-10316',
    sessionId: 'SESS-1043',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2024-03-06T21:53:05',
    type: 'text'
    
  },
  {
    id: 'MSG-10317',
    sessionId: 'SESS-1043',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Mua sắm khiến ngân sách tăng cao. Giao dịch lớn nhất là 3.700.000đ vào ngày 03/03/2024.`,
    timestamp: '2024-03-06T21:55:16',
    type: 'expense_list',
    metadata: { category: 'Mua sắm', limit: 5 }
  },
  {
    id: 'MSG-10318',
    sessionId: 'SESS-1043',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2024-03-06T21:57:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10319',
    sessionId: 'SESS-1043',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Mua sắm không?`,
    timestamp: '2024-03-06T21:58:39',
    type: 'text'
    
  },
  {
    id: 'MSG-10320',
    sessionId: 'SESS-1044',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-02-01T12:49:35',
    type: 'text'
    
  },
  {
    id: 'MSG-10321',
    sessionId: 'SESS-1044',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **8.900.000đ**. So với ngân sách dự kiến, bạn còn lại **2.700.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-02-01T12:51:21',
    type: 'text'
    
  },
  {
    id: 'MSG-10322',
    sessionId: 'SESS-1044',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-02-01T12:53:47',
    type: 'text'
    
  },
  {
    id: 'MSG-10323',
    sessionId: 'SESS-1044',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Ăn uống** đang chiếm tỷ trọng lớn nhất (47%).`,
    timestamp: '2024-02-01T12:54:57',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Ăn uống', value: 47}, {label: 'Nhà cửa', value: 30}, {label: 'Khác', value: 100 - 47 - 30}] }
  },
  {
    id: 'MSG-10324',
    sessionId: 'SESS-1044',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-02-01T12:56:34',
    type: 'text'
    
  },
  {
    id: 'MSG-10325',
    sessionId: 'SESS-1044',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Ăn uống. Bạn đồng ý chứ?`,
    timestamp: '2024-02-01T12:59:22',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10326',
    sessionId: 'SESS-1045',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2023-10-15T07:53:40',
    type: 'text'
    
  },
  {
    id: 'MSG-10327',
    sessionId: 'SESS-1045',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2023-10-15T07:55:08',
    type: 'text'
    
  },
  {
    id: 'MSG-10328',
    sessionId: 'SESS-1045',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2023-10-15T07:57:22',
    type: 'text'
    
  },
  {
    id: 'MSG-10329',
    sessionId: 'SESS-1045',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2023-10-15T08:00:11',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10330',
    sessionId: 'SESS-1045',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2023-10-15T07:56:32',
    type: 'text'
    
  },
  {
    id: 'MSG-10331',
    sessionId: 'SESS-1045',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **2.400.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Ăn uống lại tăng đột biến (+20%).`,
    timestamp: '2023-10-15T07:58:17',
    type: 'text'
    
  },
  {
    id: 'MSG-10332',
    sessionId: 'SESS-1045',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2023-10-15T08:00:57',
    type: 'text'
    
  },
  {
    id: 'MSG-10333',
    sessionId: 'SESS-1046',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-04-22T03:49:50',
    type: 'text'
    
  },
  {
    id: 'MSG-10334',
    sessionId: 'SESS-1046',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **6.600.000đ**. So với ngân sách dự kiến, bạn còn lại **3.200.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-04-22T03:51:25',
    type: 'text'
    
  },
  {
    id: 'MSG-10335',
    sessionId: 'SESS-1046',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-04-22T03:52:40',
    type: 'text'
    
  },
  {
    id: 'MSG-10336',
    sessionId: 'SESS-1046',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Ăn uống** đang chiếm tỷ trọng lớn nhất (50%).`,
    timestamp: '2024-04-22T03:54:25',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Ăn uống', value: 50}, {label: 'Di chuyển', value: 15}, {label: 'Khác', value: 100 - 50 - 15}] }
  },
  {
    id: 'MSG-10337',
    sessionId: 'SESS-1046',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-04-22T03:56:42',
    type: 'text'
    
  },
  {
    id: 'MSG-10338',
    sessionId: 'SESS-1046',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Ăn uống. Bạn đồng ý chứ?`,
    timestamp: '2024-04-22T03:58:16',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10339',
    sessionId: 'SESS-1046',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-04-22T03:54:22',
    type: 'text'
    
  },
  {
    id: 'MSG-10340',
    sessionId: 'SESS-1046',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 18/04/2024). Số tiền là **1.700.000đ**.`,
    timestamp: '2024-04-22T03:57:02',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10341',
    sessionId: 'SESS-1046',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-04-22T03:59:28',
    type: 'text'
    
  },
  {
    id: 'MSG-10342',
    sessionId: 'SESS-1046',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 10.100.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-04-22T04:02:10',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10343',
    sessionId: 'SESS-1047',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-01-10T11:54:48',
    type: 'text'
    
  },
  {
    id: 'MSG-10344',
    sessionId: 'SESS-1047',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 05/01/2024). Số tiền là **1.600.000đ**.`,
    timestamp: '2024-01-10T11:56:23',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10345',
    sessionId: 'SESS-1047',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-01-10T11:58:04',
    type: 'text'
    
  },
  {
    id: 'MSG-10346',
    sessionId: 'SESS-1047',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 13.400.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-01-10T11:59:43',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10347',
    sessionId: 'SESS-1047',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2024-01-10T11:56:28',
    type: 'text'
    
  },
  {
    id: 'MSG-10348',
    sessionId: 'SESS-1047',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **3.800.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Di chuyển lại tăng đột biến (+20%).`,
    timestamp: '2024-01-10T11:57:55',
    type: 'text'
    
  },
  {
    id: 'MSG-10349',
    sessionId: 'SESS-1047',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2024-01-10T11:59:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10350',
    sessionId: 'SESS-1048',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-03-04T18:54:39',
    type: 'text'
    
  },
  {
    id: 'MSG-10351',
    sessionId: 'SESS-1048',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-03-04T18:57:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10352',
    sessionId: 'SESS-1048',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-03-04T18:59:16',
    type: 'text'
    
  },
  {
    id: 'MSG-10353',
    sessionId: 'SESS-1048',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-03-04T19:01:44',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10354',
    sessionId: 'SESS-1048',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-03-04T18:53:15',
    type: 'text'
    
  },
  {
    id: 'MSG-10355',
    sessionId: 'SESS-1048',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 01/03/2024). Số tiền là **1.600.000đ**.`,
    timestamp: '2024-03-04T18:55:31',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10356',
    sessionId: 'SESS-1048',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-03-04T18:58:13',
    type: 'text'
    
  },
  {
    id: 'MSG-10357',
    sessionId: 'SESS-1048',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 5.100.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-03-04T18:59:31',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10358',
    sessionId: 'SESS-1049',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-01-01T02:54:35',
    type: 'text'
    
  },
  {
    id: 'MSG-10359',
    sessionId: 'SESS-1049',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 31/12/2023). Số tiền là **4.300.000đ**.`,
    timestamp: '2024-01-01T02:56:24',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10360',
    sessionId: 'SESS-1049',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-01-01T02:58:10',
    type: 'text'
    
  },
  {
    id: 'MSG-10361',
    sessionId: 'SESS-1049',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 7.200.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-01-01T03:00:48',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10362',
    sessionId: 'SESS-1049',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-01-01T02:54:20',
    type: 'text'
    
  },
  {
    id: 'MSG-10363',
    sessionId: 'SESS-1049',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-01-01T02:55:41',
    type: 'text'
    
  },
  {
    id: 'MSG-10364',
    sessionId: 'SESS-1049',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-01-01T02:58:18',
    type: 'text'
    
  },
  {
    id: 'MSG-10365',
    sessionId: 'SESS-1049',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-01-01T03:00:02',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10366',
    sessionId: 'SESS-1050',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2023-09-11T13:54:37',
    type: 'text'
    
  },
  {
    id: 'MSG-10367',
    sessionId: 'SESS-1050',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2023-09-11T13:57:02',
    type: 'text'
    
  },
  {
    id: 'MSG-10368',
    sessionId: 'SESS-1050',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2023-09-11T13:58:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10369',
    sessionId: 'SESS-1050',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2023-09-11T14:00:18',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10370',
    sessionId: 'SESS-1050',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2023-09-11T13:54:43',
    type: 'text'
    
  },
  {
    id: 'MSG-10371',
    sessionId: 'SESS-1050',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 06/09/2023). Số tiền là **1.900.000đ**.`,
    timestamp: '2023-09-11T13:56:13',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10372',
    sessionId: 'SESS-1050',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2023-09-11T13:58:01',
    type: 'text'
    
  },
  {
    id: 'MSG-10373',
    sessionId: 'SESS-1050',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 13.200.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2023-09-11T14:00:20',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10374',
    sessionId: 'SESS-1051',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2024-02-16T10:56:28',
    type: 'text'
    
  },
  {
    id: 'MSG-10375',
    sessionId: 'SESS-1051',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **1.100.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Di chuyển lại tăng đột biến (+20%).`,
    timestamp: '2024-02-16T10:58:04',
    type: 'text'
    
  },
  {
    id: 'MSG-10376',
    sessionId: 'SESS-1051',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2024-02-16T11:00:45',
    type: 'text'
    
  },
  {
    id: 'MSG-10377',
    sessionId: 'SESS-1051',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-02-16T10:54:11',
    type: 'text'
    
  },
  {
    id: 'MSG-10378',
    sessionId: 'SESS-1051',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-02-16T10:55:42',
    type: 'text'
    
  },
  {
    id: 'MSG-10379',
    sessionId: 'SESS-1051',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-02-16T10:57:10',
    type: 'text'
    
  },
  {
    id: 'MSG-10380',
    sessionId: 'SESS-1051',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-02-16T10:59:49',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10381',
    sessionId: 'SESS-1052',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-02-17T06:53:36',
    type: 'text'
    
  },
  {
    id: 'MSG-10382',
    sessionId: 'SESS-1052',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-02-17T06:55:17',
    type: 'text'
    
  },
  {
    id: 'MSG-10383',
    sessionId: 'SESS-1052',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-02-17T06:56:58',
    type: 'text'
    
  },
  {
    id: 'MSG-10384',
    sessionId: 'SESS-1052',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-02-17T06:59:20',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10385',
    sessionId: 'SESS-1052',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-02-17T06:53:28',
    type: 'text'
    
  },
  {
    id: 'MSG-10386',
    sessionId: 'SESS-1052',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-02-17T06:55:54',
    type: 'text'
    
  },
  {
    id: 'MSG-10387',
    sessionId: 'SESS-1052',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-02-17T06:58:33',
    type: 'text'
    
  },
  {
    id: 'MSG-10388',
    sessionId: 'SESS-1052',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-02-17T07:01:16',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10389',
    sessionId: 'SESS-1053',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Di chuyển tháng này.`,
    timestamp: '2024-01-02T08:51:48',
    type: 'budget_warning',
    metadata: { category: 'Di chuyển', limit: 1500000, spent: '1.275.000đ' }
  },
  {
    id: 'MSG-10390',
    sessionId: 'SESS-1053',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2024-01-02T08:53:28',
    type: 'text'
    
  },
  {
    id: 'MSG-10391',
    sessionId: 'SESS-1053',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Di chuyển khiến ngân sách tăng cao. Giao dịch lớn nhất là 1.900.000đ vào ngày 30/12/2023.`,
    timestamp: '2024-01-02T08:56:13',
    type: 'expense_list',
    metadata: { category: 'Di chuyển', limit: 5 }
  },
  {
    id: 'MSG-10392',
    sessionId: 'SESS-1053',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2024-01-02T08:57:46',
    type: 'text'
    
  },
  {
    id: 'MSG-10393',
    sessionId: 'SESS-1053',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Di chuyển không?`,
    timestamp: '2024-01-02T08:59:04',
    type: 'text'
    
  },
  {
    id: 'MSG-10394',
    sessionId: 'SESS-1053',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Sức khỏe tháng này.`,
    timestamp: '2024-01-02T08:51:33',
    type: 'budget_warning',
    metadata: { category: 'Sức khỏe', limit: 4000000, spent: '3.400.000đ' }
  },
  {
    id: 'MSG-10395',
    sessionId: 'SESS-1053',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2024-01-02T08:54:00',
    type: 'text'
    
  },
  {
    id: 'MSG-10396',
    sessionId: 'SESS-1053',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Sức khỏe khiến ngân sách tăng cao. Giao dịch lớn nhất là 4.500.000đ vào ngày 30/12/2023.`,
    timestamp: '2024-01-02T08:55:34',
    type: 'expense_list',
    metadata: { category: 'Sức khỏe', limit: 5 }
  },
  {
    id: 'MSG-10397',
    sessionId: 'SESS-1053',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2024-01-02T08:58:12',
    type: 'text'
    
  },
  {
    id: 'MSG-10398',
    sessionId: 'SESS-1053',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Sức khỏe không?`,
    timestamp: '2024-01-02T09:00:42',
    type: 'text'
    
  },
  {
    id: 'MSG-10399',
    sessionId: 'SESS-1054',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-03-11T08:54:15',
    type: 'text'
    
  },
  {
    id: 'MSG-10400',
    sessionId: 'SESS-1054',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-03-11T08:55:52',
    type: 'text'
    
  },
  {
    id: 'MSG-10401',
    sessionId: 'SESS-1054',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-03-11T08:57:11',
    type: 'text'
    
  },
  {
    id: 'MSG-10402',
    sessionId: 'SESS-1054',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-03-11T08:59:32',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10403',
    sessionId: 'SESS-1055',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-04-25T01:49:47',
    type: 'text'
    
  },
  {
    id: 'MSG-10404',
    sessionId: 'SESS-1055',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **14.200.000đ**. So với ngân sách dự kiến, bạn còn lại **1.800.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-04-25T01:52:13',
    type: 'text'
    
  },
  {
    id: 'MSG-10405',
    sessionId: 'SESS-1055',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-04-25T01:54:37',
    type: 'text'
    
  },
  {
    id: 'MSG-10406',
    sessionId: 'SESS-1055',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Sức khỏe** đang chiếm tỷ trọng lớn nhất (42%).`,
    timestamp: '2024-04-25T01:56:00',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Sức khỏe', value: 42}, {label: 'Học tập', value: 27}, {label: 'Khác', value: 100 - 42 - 27}] }
  },
  {
    id: 'MSG-10407',
    sessionId: 'SESS-1055',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-04-25T01:58:29',
    type: 'text'
    
  },
  {
    id: 'MSG-10408',
    sessionId: 'SESS-1055',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Sức khỏe. Bạn đồng ý chứ?`,
    timestamp: '2024-04-25T02:01:07',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10409',
    sessionId: 'SESS-1055',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-04-25T01:51:48',
    type: 'text'
    
  },
  {
    id: 'MSG-10410',
    sessionId: 'SESS-1055',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-04-25T01:53:03',
    type: 'text'
    
  },
  {
    id: 'MSG-10411',
    sessionId: 'SESS-1055',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-04-25T01:55:15',
    type: 'text'
    
  },
  {
    id: 'MSG-10412',
    sessionId: 'SESS-1055',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-04-25T01:56:27',
    type: 'text'
    
  },
  {
    id: 'MSG-10413',
    sessionId: 'SESS-1055',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-04-25T01:57:53',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10414',
    sessionId: 'SESS-1056',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-04-29T12:49:20',
    type: 'text'
    
  },
  {
    id: 'MSG-10415',
    sessionId: 'SESS-1056',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **7.400.000đ**. So với ngân sách dự kiến, bạn còn lại **1.500.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-04-29T12:50:50',
    type: 'text'
    
  },
  {
    id: 'MSG-10416',
    sessionId: 'SESS-1056',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-04-29T12:52:16',
    type: 'text'
    
  },
  {
    id: 'MSG-10417',
    sessionId: 'SESS-1056',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Ăn uống** đang chiếm tỷ trọng lớn nhất (44%).`,
    timestamp: '2024-04-29T12:54:41',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Ăn uống', value: 44}, {label: 'Học tập', value: 21}, {label: 'Khác', value: 100 - 44 - 21}] }
  },
  {
    id: 'MSG-10418',
    sessionId: 'SESS-1056',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-04-29T12:55:58',
    type: 'text'
    
  },
  {
    id: 'MSG-10419',
    sessionId: 'SESS-1056',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Ăn uống. Bạn đồng ý chứ?`,
    timestamp: '2024-04-29T12:57:31',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10420',
    sessionId: 'SESS-1057',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-01-31T06:52:23',
    type: 'text'
    
  },
  {
    id: 'MSG-10421',
    sessionId: 'SESS-1057',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-01-31T06:54:37',
    type: 'text'
    
  },
  {
    id: 'MSG-10422',
    sessionId: 'SESS-1057',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-01-31T06:56:20',
    type: 'text'
    
  },
  {
    id: 'MSG-10423',
    sessionId: 'SESS-1057',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-01-31T06:58:02',
    type: 'text'
    
  },
  {
    id: 'MSG-10424',
    sessionId: 'SESS-1057',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-01-31T06:59:19',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10425',
    sessionId: 'SESS-1058',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-01-17T23:51:16',
    type: 'text'
    
  },
  {
    id: 'MSG-10426',
    sessionId: 'SESS-1058',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-01-17T23:53:03',
    type: 'text'
    
  },
  {
    id: 'MSG-10427',
    sessionId: 'SESS-1058',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-01-17T23:55:47',
    type: 'text'
    
  },
  {
    id: 'MSG-10428',
    sessionId: 'SESS-1058',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-01-17T23:57:37',
    type: 'text'
    
  },
  {
    id: 'MSG-10429',
    sessionId: 'SESS-1058',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-01-17T23:58:54',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10430',
    sessionId: 'SESS-1059',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2023-10-20T16:50:39',
    type: 'text'
    
  },
  {
    id: 'MSG-10431',
    sessionId: 'SESS-1059',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **6.700.000đ**. So với ngân sách dự kiến, bạn còn lại **1.500.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2023-10-20T16:53:19',
    type: 'text'
    
  },
  {
    id: 'MSG-10432',
    sessionId: 'SESS-1059',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2023-10-20T16:54:53',
    type: 'text'
    
  },
  {
    id: 'MSG-10433',
    sessionId: 'SESS-1059',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Sức khỏe** đang chiếm tỷ trọng lớn nhất (36%).`,
    timestamp: '2023-10-20T16:57:15',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Sức khỏe', value: 36}, {label: 'Nhà cửa', value: 30}, {label: 'Khác', value: 100 - 36 - 30}] }
  },
  {
    id: 'MSG-10434',
    sessionId: 'SESS-1059',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2023-10-20T16:59:01',
    type: 'text'
    
  },
  {
    id: 'MSG-10435',
    sessionId: 'SESS-1059',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Sức khỏe. Bạn đồng ý chứ?`,
    timestamp: '2023-10-20T17:01:46',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10436',
    sessionId: 'SESS-1060',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-02-16T22:51:25',
    type: 'text'
    
  },
  {
    id: 'MSG-10437',
    sessionId: 'SESS-1060',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-02-16T22:53:14',
    type: 'text'
    
  },
  {
    id: 'MSG-10438',
    sessionId: 'SESS-1060',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-02-16T22:55:58',
    type: 'text'
    
  },
  {
    id: 'MSG-10439',
    sessionId: 'SESS-1060',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-02-16T22:58:25',
    type: 'text'
    
  },
  {
    id: 'MSG-10440',
    sessionId: 'SESS-1060',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-02-16T22:59:55',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10441',
    sessionId: 'SESS-1060',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-02-16T22:51:43',
    type: 'text'
    
  },
  {
    id: 'MSG-10442',
    sessionId: 'SESS-1060',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-02-16T22:54:18',
    type: 'text'
    
  },
  {
    id: 'MSG-10443',
    sessionId: 'SESS-1060',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-02-16T22:55:48',
    type: 'text'
    
  },
  {
    id: 'MSG-10444',
    sessionId: 'SESS-1060',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-02-16T22:57:16',
    type: 'text'
    
  },
  {
    id: 'MSG-10445',
    sessionId: 'SESS-1060',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-02-16T22:59:42',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10446',
    sessionId: 'SESS-1061',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Du lịch tháng này.`,
    timestamp: '2024-02-20T05:51:13',
    type: 'budget_warning',
    metadata: { category: 'Du lịch', limit: 2600000, spent: '2.210.000đ' }
  },
  {
    id: 'MSG-10447',
    sessionId: 'SESS-1061',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2024-02-20T05:53:44',
    type: 'text'
    
  },
  {
    id: 'MSG-10448',
    sessionId: 'SESS-1061',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Du lịch khiến ngân sách tăng cao. Giao dịch lớn nhất là 2.400.000đ vào ngày 18/02/2024.`,
    timestamp: '2024-02-20T05:55:02',
    type: 'expense_list',
    metadata: { category: 'Du lịch', limit: 5 }
  },
  {
    id: 'MSG-10449',
    sessionId: 'SESS-1061',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2024-02-20T05:57:28',
    type: 'text'
    
  },
  {
    id: 'MSG-10450',
    sessionId: 'SESS-1061',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Du lịch không?`,
    timestamp: '2024-02-20T05:59:55',
    type: 'text'
    
  },
  {
    id: 'MSG-10451',
    sessionId: 'SESS-1062',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-11-09T09:51:24',
    type: 'text'
    
  },
  {
    id: 'MSG-10452',
    sessionId: 'SESS-1062',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-11-09T09:53:46',
    type: 'text'
    
  },
  {
    id: 'MSG-10453',
    sessionId: 'SESS-1062',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-11-09T09:55:00',
    type: 'text'
    
  },
  {
    id: 'MSG-10454',
    sessionId: 'SESS-1062',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-11-09T09:56:34',
    type: 'text'
    
  },
  {
    id: 'MSG-10455',
    sessionId: 'SESS-1062',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-11-09T09:59:11',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10456',
    sessionId: 'SESS-1062',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-11-09T09:51:44',
    type: 'text'
    
  },
  {
    id: 'MSG-10457',
    sessionId: 'SESS-1062',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-11-09T09:54:27',
    type: 'text'
    
  },
  {
    id: 'MSG-10458',
    sessionId: 'SESS-1062',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-11-09T09:57:00',
    type: 'text'
    
  },
  {
    id: 'MSG-10459',
    sessionId: 'SESS-1062',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-11-09T09:59:45',
    type: 'text'
    
  },
  {
    id: 'MSG-10460',
    sessionId: 'SESS-1062',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-11-09T10:02:23',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10461',
    sessionId: 'SESS-1063',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2023-12-26T00:55:14',
    type: 'text'
    
  },
  {
    id: 'MSG-10462',
    sessionId: 'SESS-1063',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **4.800.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Mua sắm lại tăng đột biến (+20%).`,
    timestamp: '2023-12-26T00:57:01',
    type: 'text'
    
  },
  {
    id: 'MSG-10463',
    sessionId: 'SESS-1063',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2023-12-26T00:58:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10464',
    sessionId: 'SESS-1063',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Mua sắm tháng này.`,
    timestamp: '2023-12-26T00:51:49',
    type: 'budget_warning',
    metadata: { category: 'Mua sắm', limit: 1100000, spent: '935.000đ' }
  },
  {
    id: 'MSG-10465',
    sessionId: 'SESS-1063',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2023-12-26T00:54:14',
    type: 'text'
    
  },
  {
    id: 'MSG-10466',
    sessionId: 'SESS-1063',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Mua sắm khiến ngân sách tăng cao. Giao dịch lớn nhất là 2.500.000đ vào ngày 21/12/2023.`,
    timestamp: '2023-12-26T00:56:51',
    type: 'expense_list',
    metadata: { category: 'Mua sắm', limit: 5 }
  },
  {
    id: 'MSG-10467',
    sessionId: 'SESS-1063',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2023-12-26T00:59:10',
    type: 'text'
    
  },
  {
    id: 'MSG-10468',
    sessionId: 'SESS-1063',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Mua sắm không?`,
    timestamp: '2023-12-26T01:01:23',
    type: 'text'
    
  },
  {
    id: 'MSG-10469',
    sessionId: 'SESS-1064',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2024-03-16T17:55:31',
    type: 'text'
    
  },
  {
    id: 'MSG-10470',
    sessionId: 'SESS-1064',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **3.800.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Học tập lại tăng đột biến (+20%).`,
    timestamp: '2024-03-16T17:56:50',
    type: 'text'
    
  },
  {
    id: 'MSG-10471',
    sessionId: 'SESS-1064',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2024-03-16T17:58:37',
    type: 'text'
    
  },
  {
    id: 'MSG-10472',
    sessionId: 'SESS-1064',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-03-16T17:49:45',
    type: 'text'
    
  },
  {
    id: 'MSG-10473',
    sessionId: 'SESS-1064',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **5.200.000đ**. So với ngân sách dự kiến, bạn còn lại **1.200.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-03-16T17:51:55',
    type: 'text'
    
  },
  {
    id: 'MSG-10474',
    sessionId: 'SESS-1064',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-03-16T17:54:37',
    type: 'text'
    
  },
  {
    id: 'MSG-10475',
    sessionId: 'SESS-1064',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Giải trí** đang chiếm tỷ trọng lớn nhất (48%).`,
    timestamp: '2024-03-16T17:56:26',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Giải trí', value: 48}, {label: 'Du lịch', value: 21}, {label: 'Khác', value: 100 - 48 - 21}] }
  },
  {
    id: 'MSG-10476',
    sessionId: 'SESS-1064',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-03-16T17:58:52',
    type: 'text'
    
  },
  {
    id: 'MSG-10477',
    sessionId: 'SESS-1064',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Giải trí. Bạn đồng ý chứ?`,
    timestamp: '2024-03-16T18:01:40',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10478',
    sessionId: 'SESS-1065',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-02-15T13:54:33',
    type: 'text'
    
  },
  {
    id: 'MSG-10479',
    sessionId: 'SESS-1065',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 14/02/2024). Số tiền là **3.400.000đ**.`,
    timestamp: '2024-02-15T13:57:03',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10480',
    sessionId: 'SESS-1065',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-02-15T13:59:49',
    type: 'text'
    
  },
  {
    id: 'MSG-10481',
    sessionId: 'SESS-1065',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 15.200.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-02-15T14:01:36',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10482',
    sessionId: 'SESS-1065',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2024-02-15T13:55:35',
    type: 'text'
    
  },
  {
    id: 'MSG-10483',
    sessionId: 'SESS-1065',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **2.200.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Du lịch lại tăng đột biến (+20%).`,
    timestamp: '2024-02-15T13:58:21',
    type: 'text'
    
  },
  {
    id: 'MSG-10484',
    sessionId: 'SESS-1065',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2024-02-15T14:00:33',
    type: 'text'
    
  },
  {
    id: 'MSG-10485',
    sessionId: 'SESS-1066',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2023-10-15T06:54:35',
    type: 'text'
    
  },
  {
    id: 'MSG-10486',
    sessionId: 'SESS-1066',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2023-10-15T06:55:46',
    type: 'text'
    
  },
  {
    id: 'MSG-10487',
    sessionId: 'SESS-1066',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2023-10-15T06:56:58',
    type: 'text'
    
  },
  {
    id: 'MSG-10488',
    sessionId: 'SESS-1066',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2023-10-15T06:58:28',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10489',
    sessionId: 'SESS-1067',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-06-22T03:54:36',
    type: 'text'
    
  },
  {
    id: 'MSG-10490',
    sessionId: 'SESS-1067',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 20/06/2024). Số tiền là **3.200.000đ**.`,
    timestamp: '2024-06-22T03:56:52',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10491',
    sessionId: 'SESS-1067',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-06-22T03:59:25',
    type: 'text'
    
  },
  {
    id: 'MSG-10492',
    sessionId: 'SESS-1067',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 8.600.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-06-22T04:01:52',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10493',
    sessionId: 'SESS-1068',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Học tập tháng này.`,
    timestamp: '2023-10-18T17:51:30',
    type: 'budget_warning',
    metadata: { category: 'Học tập', limit: 3800000, spent: '3.230.000đ' }
  },
  {
    id: 'MSG-10494',
    sessionId: 'SESS-1068',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2023-10-18T17:52:58',
    type: 'text'
    
  },
  {
    id: 'MSG-10495',
    sessionId: 'SESS-1068',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Học tập khiến ngân sách tăng cao. Giao dịch lớn nhất là 4.100.000đ vào ngày 13/10/2023.`,
    timestamp: '2023-10-18T17:55:22',
    type: 'expense_list',
    metadata: { category: 'Học tập', limit: 5 }
  },
  {
    id: 'MSG-10496',
    sessionId: 'SESS-1068',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2023-10-18T17:58:03',
    type: 'text'
    
  },
  {
    id: 'MSG-10497',
    sessionId: 'SESS-1068',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Học tập không?`,
    timestamp: '2023-10-18T18:00:36',
    type: 'text'
    
  },
  {
    id: 'MSG-10498',
    sessionId: 'SESS-1068',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-10-18T17:51:10',
    type: 'text'
    
  },
  {
    id: 'MSG-10499',
    sessionId: 'SESS-1068',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-10-18T17:52:32',
    type: 'text'
    
  },
  {
    id: 'MSG-10500',
    sessionId: 'SESS-1068',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-10-18T17:54:46',
    type: 'text'
    
  },
  {
    id: 'MSG-10501',
    sessionId: 'SESS-1068',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-10-18T17:57:30',
    type: 'text'
    
  },
  {
    id: 'MSG-10502',
    sessionId: 'SESS-1068',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-10-18T17:58:54',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10503',
    sessionId: 'SESS-1069',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-03-11T06:54:43',
    type: 'text'
    
  },
  {
    id: 'MSG-10504',
    sessionId: 'SESS-1069',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 06/03/2024). Số tiền là **3.700.000đ**.`,
    timestamp: '2024-03-11T06:56:55',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10505',
    sessionId: 'SESS-1069',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-03-11T06:58:35',
    type: 'text'
    
  },
  {
    id: 'MSG-10506',
    sessionId: 'SESS-1069',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 8.500.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-03-11T06:59:46',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10507',
    sessionId: 'SESS-1069',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-03-11T06:50:42',
    type: 'text'
    
  },
  {
    id: 'MSG-10508',
    sessionId: 'SESS-1069',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **6.200.000đ**. So với ngân sách dự kiến, bạn còn lại **3.600.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-03-11T06:53:15',
    type: 'text'
    
  },
  {
    id: 'MSG-10509',
    sessionId: 'SESS-1069',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-03-11T06:55:29',
    type: 'text'
    
  },
  {
    id: 'MSG-10510',
    sessionId: 'SESS-1069',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Ăn uống** đang chiếm tỷ trọng lớn nhất (51%).`,
    timestamp: '2024-03-11T06:58:10',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Ăn uống', value: 51}, {label: 'Nhà cửa', value: 21}, {label: 'Khác', value: 100 - 51 - 21}] }
  },
  {
    id: 'MSG-10511',
    sessionId: 'SESS-1069',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-03-11T06:59:30',
    type: 'text'
    
  },
  {
    id: 'MSG-10512',
    sessionId: 'SESS-1069',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Ăn uống. Bạn đồng ý chứ?`,
    timestamp: '2024-03-11T07:01:00',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10513',
    sessionId: 'SESS-1070',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Du lịch tháng này.`,
    timestamp: '2024-01-20T17:51:18',
    type: 'budget_warning',
    metadata: { category: 'Du lịch', limit: 3700000, spent: '3.145.000đ' }
  },
  {
    id: 'MSG-10514',
    sessionId: 'SESS-1070',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2024-01-20T17:53:43',
    type: 'text'
    
  },
  {
    id: 'MSG-10515',
    sessionId: 'SESS-1070',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Du lịch khiến ngân sách tăng cao. Giao dịch lớn nhất là 4.200.000đ vào ngày 17/01/2024.`,
    timestamp: '2024-01-20T17:55:21',
    type: 'expense_list',
    metadata: { category: 'Du lịch', limit: 5 }
  },
  {
    id: 'MSG-10516',
    sessionId: 'SESS-1070',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2024-01-20T17:56:59',
    type: 'text'
    
  },
  {
    id: 'MSG-10517',
    sessionId: 'SESS-1070',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Du lịch không?`,
    timestamp: '2024-01-20T17:59:15',
    type: 'text'
    
  },
  {
    id: 'MSG-10518',
    sessionId: 'SESS-1070',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2024-01-20T17:54:14',
    type: 'text'
    
  },
  {
    id: 'MSG-10519',
    sessionId: 'SESS-1070',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2024-01-20T17:56:55',
    type: 'text'
    
  },
  {
    id: 'MSG-10520',
    sessionId: 'SESS-1070',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2024-01-20T17:58:12',
    type: 'text'
    
  },
  {
    id: 'MSG-10521',
    sessionId: 'SESS-1070',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2024-01-20T18:00:47',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10522',
    sessionId: 'SESS-1071',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2023-11-17T20:49:27',
    type: 'text'
    
  },
  {
    id: 'MSG-10523',
    sessionId: 'SESS-1071',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **12.100.000đ**. So với ngân sách dự kiến, bạn còn lại **1.300.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2023-11-17T20:51:10',
    type: 'text'
    
  },
  {
    id: 'MSG-10524',
    sessionId: 'SESS-1071',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2023-11-17T20:53:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10525',
    sessionId: 'SESS-1071',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Mua sắm** đang chiếm tỷ trọng lớn nhất (47%).`,
    timestamp: '2023-11-17T20:55:12',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Mua sắm', value: 47}, {label: 'Du lịch', value: 27}, {label: 'Khác', value: 100 - 47 - 27}] }
  },
  {
    id: 'MSG-10526',
    sessionId: 'SESS-1071',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2023-11-17T20:57:25',
    type: 'text'
    
  },
  {
    id: 'MSG-10527',
    sessionId: 'SESS-1071',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Mua sắm. Bạn đồng ý chứ?`,
    timestamp: '2023-11-17T20:59:10',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10528',
    sessionId: 'SESS-1072',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Nhà cửa tháng này.`,
    timestamp: '2024-01-12T05:51:14',
    type: 'budget_warning',
    metadata: { category: 'Nhà cửa', limit: 2000000, spent: '1.700.000đ' }
  },
  {
    id: 'MSG-10529',
    sessionId: 'SESS-1072',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2024-01-12T05:52:41',
    type: 'text'
    
  },
  {
    id: 'MSG-10530',
    sessionId: 'SESS-1072',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Nhà cửa khiến ngân sách tăng cao. Giao dịch lớn nhất là 4.100.000đ vào ngày 10/01/2024.`,
    timestamp: '2024-01-12T05:53:51',
    type: 'expense_list',
    metadata: { category: 'Nhà cửa', limit: 5 }
  },
  {
    id: 'MSG-10531',
    sessionId: 'SESS-1072',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2024-01-12T05:55:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10532',
    sessionId: 'SESS-1072',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Nhà cửa không?`,
    timestamp: '2024-01-12T05:56:54',
    type: 'text'
    
  },
  {
    id: 'MSG-10533',
    sessionId: 'SESS-1073',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-06-04T16:54:12',
    type: 'text'
    
  },
  {
    id: 'MSG-10534',
    sessionId: 'SESS-1073',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 31/05/2024). Số tiền là **4.300.000đ**.`,
    timestamp: '2024-06-04T16:56:25',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10535',
    sessionId: 'SESS-1073',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-06-04T16:59:15',
    type: 'text'
    
  },
  {
    id: 'MSG-10536',
    sessionId: 'SESS-1073',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 5.100.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-06-04T17:01:54',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10537',
    sessionId: 'SESS-1074',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-12-12T21:51:21',
    type: 'text'
    
  },
  {
    id: 'MSG-10538',
    sessionId: 'SESS-1074',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-12-12T21:52:40',
    type: 'text'
    
  },
  {
    id: 'MSG-10539',
    sessionId: 'SESS-1074',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-12-12T21:54:51',
    type: 'text'
    
  },
  {
    id: 'MSG-10540',
    sessionId: 'SESS-1074',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-12-12T21:56:03',
    type: 'text'
    
  },
  {
    id: 'MSG-10541',
    sessionId: 'SESS-1074',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-12-12T21:57:39',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10542',
    sessionId: 'SESS-1074',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2023-12-12T21:49:27',
    type: 'text'
    
  },
  {
    id: 'MSG-10543',
    sessionId: 'SESS-1074',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **6.300.000đ**. So với ngân sách dự kiến, bạn còn lại **3.300.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2023-12-12T21:51:51',
    type: 'text'
    
  },
  {
    id: 'MSG-10544',
    sessionId: 'SESS-1074',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2023-12-12T21:54:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10545',
    sessionId: 'SESS-1074',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Học tập** đang chiếm tỷ trọng lớn nhất (35%).`,
    timestamp: '2023-12-12T21:56:41',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Học tập', value: 35}, {label: 'Mua sắm', value: 30}, {label: 'Khác', value: 100 - 35 - 30}] }
  },
  {
    id: 'MSG-10546',
    sessionId: 'SESS-1074',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2023-12-12T21:59:07',
    type: 'text'
    
  },
  {
    id: 'MSG-10547',
    sessionId: 'SESS-1074',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Học tập. Bạn đồng ý chứ?`,
    timestamp: '2023-12-12T22:00:24',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10548',
    sessionId: 'SESS-1075',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Du lịch tháng này.`,
    timestamp: '2023-11-17T01:52:22',
    type: 'budget_warning',
    metadata: { category: 'Du lịch', limit: 3700000, spent: '3.145.000đ' }
  },
  {
    id: 'MSG-10549',
    sessionId: 'SESS-1075',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2023-11-17T01:55:06',
    type: 'text'
    
  },
  {
    id: 'MSG-10550',
    sessionId: 'SESS-1075',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Du lịch khiến ngân sách tăng cao. Giao dịch lớn nhất là 3.500.000đ vào ngày 14/11/2023.`,
    timestamp: '2023-11-17T01:56:46',
    type: 'expense_list',
    metadata: { category: 'Du lịch', limit: 5 }
  },
  {
    id: 'MSG-10551',
    sessionId: 'SESS-1075',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2023-11-17T01:58:11',
    type: 'text'
    
  },
  {
    id: 'MSG-10552',
    sessionId: 'SESS-1075',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Du lịch không?`,
    timestamp: '2023-11-17T02:00:50',
    type: 'text'
    
  },
  {
    id: 'MSG-10553',
    sessionId: 'SESS-1075',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2023-11-17T01:50:21',
    type: 'text'
    
  },
  {
    id: 'MSG-10554',
    sessionId: 'SESS-1075',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **13.800.000đ**. So với ngân sách dự kiến, bạn còn lại **4.400.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2023-11-17T01:52:49',
    type: 'text'
    
  },
  {
    id: 'MSG-10555',
    sessionId: 'SESS-1075',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2023-11-17T01:54:37',
    type: 'text'
    
  },
  {
    id: 'MSG-10556',
    sessionId: 'SESS-1075',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Ăn uống** đang chiếm tỷ trọng lớn nhất (53%).`,
    timestamp: '2023-11-17T01:57:16',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Ăn uống', value: 53}, {label: 'Di chuyển', value: 19}, {label: 'Khác', value: 100 - 53 - 19}] }
  },
  {
    id: 'MSG-10557',
    sessionId: 'SESS-1075',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2023-11-17T02:00:05',
    type: 'text'
    
  },
  {
    id: 'MSG-10558',
    sessionId: 'SESS-1075',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Ăn uống. Bạn đồng ý chứ?`,
    timestamp: '2023-11-17T02:02:31',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10559',
    sessionId: 'SESS-1076',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2023-12-24T15:54:25',
    type: 'text'
    
  },
  {
    id: 'MSG-10560',
    sessionId: 'SESS-1076',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2023-12-24T15:56:09',
    type: 'text'
    
  },
  {
    id: 'MSG-10561',
    sessionId: 'SESS-1076',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2023-12-24T15:58:48',
    type: 'text'
    
  },
  {
    id: 'MSG-10562',
    sessionId: 'SESS-1076',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2023-12-24T16:01:06',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10563',
    sessionId: 'SESS-1077',
    sender: 'user',
    content: `Quy tắc 50/30/20 là gì?`,
    timestamp: '2023-11-26T15:54:17',
    type: 'text'
    
  },
  {
    id: 'MSG-10564',
    sessionId: 'SESS-1077',
    sender: 'ai',
    content: `Quy tắc 50/30/20 là một phương pháp quản lý tiền bạc phổ biến, trong đó bạn chia thu nhập sau thuế thành 3 phần:

- **50% cho Nhu cầu thiết yếu** (tiền nhà, điện nước, ăn uống cơ bản)
- **30% cho Chi tiêu cá nhân** (giải trí, mua sắm, du lịch)
- **20% cho Tiết kiệm & Trả nợ** (quỹ dự phòng, đầu tư).`,
    timestamp: '2023-11-26T15:55:36',
    type: 'text'
    
  },
  {
    id: 'MSG-10565',
    sessionId: 'SESS-1077',
    sender: 'user',
    content: `Áp dụng vào thu nhập của tôi thì sao?`,
    timestamp: '2023-11-26T15:58:06',
    type: 'text'
    
  },
  {
    id: 'MSG-10566',
    sessionId: 'SESS-1077',
    sender: 'ai',
    content: `Thu nhập trung bình tháng của bạn là 30.000.000đ. Áp dụng quy tắc này, bạn nên phân bổ:
- Nhu cầu thiết yếu: 15.000.000đ
- Chi tiêu cá nhân: 9.000.000đ
- Tiết kiệm/Đầu tư: 6.000.000đ

Bạn có muốn tự động áp dụng khung này cho ngân sách tháng tới không?`,
    timestamp: '2023-11-26T15:59:26',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Thiết yếu', value: 50}, {label: 'Cá nhân', value: 30}, {label: 'Tiết kiệm', value: 20}] }
  },
  {
    id: 'MSG-10567',
    sessionId: 'SESS-1078',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2024-03-17T21:53:12',
    type: 'text'
    
  },
  {
    id: 'MSG-10568',
    sessionId: 'SESS-1078',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 12/03/2024). Số tiền là **1.100.000đ**.`,
    timestamp: '2024-03-17T21:54:51',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10569',
    sessionId: 'SESS-1078',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2024-03-17T21:56:21',
    type: 'text'
    
  },
  {
    id: 'MSG-10570',
    sessionId: 'SESS-1078',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 12.200.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2024-03-17T21:57:36',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10571',
    sessionId: 'SESS-1079',
    sender: 'user',
    content: `Tuần trước tôi có chuyển tiền cho cửa hàng nội thất không nhỉ?`,
    timestamp: '2023-09-16T01:53:35',
    type: 'text'
    
  },
  {
    id: 'MSG-10572',
    sessionId: 'SESS-1079',
    sender: 'ai',
    content: `Có, tôi tìm thấy 1 giao dịch chuyển tiền liên quan đến Nhà cửa/Nội thất vào tuần trước (ngày 15/09/2023). Số tiền là **1.500.000đ**.`,
    timestamp: '2023-09-16T01:55:25',
    type: 'expense_list',
    metadata: { searchKeyword: 'nội thất', dateRange: 'last_week' }
  },
  {
    id: 'MSG-10573',
    sessionId: 'SESS-1079',
    sender: 'user',
    content: `À đúng rồi. Còn mua sắm quần áo thì sao?`,
    timestamp: '2023-09-16T01:58:09',
    type: 'text'
    
  },
  {
    id: 'MSG-10574',
    sessionId: 'SESS-1079',
    sender: 'ai',
    content: `Trong tuần trước, bạn có 3 giao dịch Mua sắm quần áo tổng cộng là 5.100.000đ. Bấm vào đây để xem chi tiết.`,
    timestamp: '2023-09-16T01:59:27',
    type: 'action_button',
    metadata: { actions: ['Xem chi tiết', 'Bỏ qua'] }
  },
  {
    id: 'MSG-10575',
    sessionId: 'SESS-1080',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2023-09-17T01:56:40',
    type: 'text'
    
  },
  {
    id: 'MSG-10576',
    sessionId: 'SESS-1080',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **4.300.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Ăn uống lại tăng đột biến (+20%).`,
    timestamp: '2023-09-17T01:58:51',
    type: 'text'
    
  },
  {
    id: 'MSG-10577',
    sessionId: 'SESS-1080',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2023-09-17T02:01:20',
    type: 'text'
    
  },
  {
    id: 'MSG-10578',
    sessionId: 'SESS-1081',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2024-03-19T12:51:45',
    type: 'text'
    
  },
  {
    id: 'MSG-10579',
    sessionId: 'SESS-1081',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2024-03-19T12:54:29',
    type: 'text'
    
  },
  {
    id: 'MSG-10580',
    sessionId: 'SESS-1081',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2024-03-19T12:56:09',
    type: 'text'
    
  },
  {
    id: 'MSG-10581',
    sessionId: 'SESS-1081',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2024-03-19T12:57:24',
    type: 'text'
    
  },
  {
    id: 'MSG-10582',
    sessionId: 'SESS-1081',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2024-03-19T12:58:53',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10583',
    sessionId: 'SESS-1081',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-03-19T12:49:27',
    type: 'text'
    
  },
  {
    id: 'MSG-10584',
    sessionId: 'SESS-1081',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **5.200.000đ**. So với ngân sách dự kiến, bạn còn lại **3.200.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-03-19T12:50:39',
    type: 'text'
    
  },
  {
    id: 'MSG-10585',
    sessionId: 'SESS-1081',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-03-19T12:53:24',
    type: 'text'
    
  },
  {
    id: 'MSG-10586',
    sessionId: 'SESS-1081',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Di chuyển** đang chiếm tỷ trọng lớn nhất (55%).`,
    timestamp: '2024-03-19T12:54:49',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Di chuyển', value: 55}, {label: 'Mua sắm', value: 19}, {label: 'Khác', value: 100 - 55 - 19}] }
  },
  {
    id: 'MSG-10587',
    sessionId: 'SESS-1081',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-03-19T12:57:24',
    type: 'text'
    
  },
  {
    id: 'MSG-10588',
    sessionId: 'SESS-1081',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Di chuyển. Bạn đồng ý chứ?`,
    timestamp: '2024-03-19T13:00:09',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10589',
    sessionId: 'SESS-1082',
    sender: 'user',
    content: `Tôi muốn tiết kiệm 100 triệu trong 1 năm tới để đi du lịch châu Âu. Tôi phải làm sao?`,
    timestamp: '2023-11-20T09:51:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10590',
    sessionId: 'SESS-1082',
    sender: 'ai',
    content: `Mục tiêu tuyệt vời! 🌍 Để tiết kiệm 100 triệu trong 12 tháng, bạn cần cất riêng khoảng **8.330.000đ/tháng**. Với thu nhập hiện tại của bạn, con số này chiếm khoảng 33% thu nhập.`,
    timestamp: '2023-11-20T09:54:09',
    type: 'text'
    
  },
  {
    id: 'MSG-10591',
    sessionId: 'SESS-1082',
    sender: 'ai',
    content: `Tôi thấy hiện tại bạn đang dành tới 40% cho nhóm chi tiêu linh hoạt (ăn ngoài, mua sắm). Bạn có thể cắt giảm bớt 15% ở nhóm này để bù vào quỹ du lịch. Bạn có muốn tôi lên mô phỏng không?`,
    timestamp: '2023-11-20T09:56:50',
    type: 'text'
    
  },
  {
    id: 'MSG-10592',
    sessionId: 'SESS-1082',
    sender: 'user',
    content: `Tạo giúp tôi bản kế hoạch nhé`,
    timestamp: '2023-11-20T09:58:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10593',
    sessionId: 'SESS-1082',
    sender: 'ai',
    content: `Đã xong! Tôi đã thiết lập mục tiêu 'Du lịch Châu Âu'. Dưới đây là lộ trình tiết kiệm hàng tháng của bạn. Hãy cố gắng duy trì màu xanh nhé!`,
    timestamp: '2023-11-20T09:59:42',
    type: 'bar_chart',
    metadata: { chartData: [{month: 'Tháng 1', target: 8330000}, {month: 'Tháng 2', target: 8330000}, {month: 'Tháng 3', target: 8330000}] }
  },
  {
    id: 'MSG-10594',
    sessionId: 'SESS-1083',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2024-02-14T03:55:27',
    type: 'text'
    
  },
  {
    id: 'MSG-10595',
    sessionId: 'SESS-1083',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **2.400.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Sức khỏe lại tăng đột biến (+20%).`,
    timestamp: '2024-02-14T03:56:41',
    type: 'text'
    
  },
  {
    id: 'MSG-10596',
    sessionId: 'SESS-1083',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2024-02-14T03:57:56',
    type: 'text'
    
  },
  {
    id: 'MSG-10597',
    sessionId: 'SESS-1083',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2024-02-14T03:55:22',
    type: 'text'
    
  },
  {
    id: 'MSG-10598',
    sessionId: 'SESS-1083',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **1.900.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Nhà cửa lại tăng đột biến (+20%).`,
    timestamp: '2024-02-14T03:58:07',
    type: 'text'
    
  },
  {
    id: 'MSG-10599',
    sessionId: 'SESS-1083',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2024-02-14T03:59:17',
    type: 'text'
    
  },
  {
    id: 'MSG-10600',
    sessionId: 'SESS-1084',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Du lịch tháng này.`,
    timestamp: '2024-02-07T20:51:13',
    type: 'budget_warning',
    metadata: { category: 'Du lịch', limit: 1700000, spent: '1.445.000đ' }
  },
  {
    id: 'MSG-10601',
    sessionId: 'SESS-1084',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2024-02-07T20:52:33',
    type: 'text'
    
  },
  {
    id: 'MSG-10602',
    sessionId: 'SESS-1084',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Du lịch khiến ngân sách tăng cao. Giao dịch lớn nhất là 2.800.000đ vào ngày 03/02/2024.`,
    timestamp: '2024-02-07T20:53:45',
    type: 'expense_list',
    metadata: { category: 'Du lịch', limit: 5 }
  },
  {
    id: 'MSG-10603',
    sessionId: 'SESS-1084',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2024-02-07T20:56:20',
    type: 'text'
    
  },
  {
    id: 'MSG-10604',
    sessionId: 'SESS-1084',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Du lịch không?`,
    timestamp: '2024-02-07T20:57:38',
    type: 'text'
    
  },
  {
    id: 'MSG-10605',
    sessionId: 'SESS-1084',
    sender: 'user',
    content: `Tóm tắt tình hình tài chính của tôi tuần này.`,
    timestamp: '2024-02-07T20:55:17',
    type: 'text'
    
  },
  {
    id: 'MSG-10606',
    sessionId: 'SESS-1084',
    sender: 'ai',
    content: `Tuần này bạn có tổng cộng 18 giao dịch, chi tiêu mức **4.200.000đ**, giảm 5% so với tuần trước. Tuy nhiên, mảng Ăn uống lại tăng đột biến (+20%).`,
    timestamp: '2024-02-07T20:57:45',
    type: 'text'
    
  },
  {
    id: 'MSG-10607',
    sessionId: 'SESS-1084',
    sender: 'ai',
    content: `Nếu giữ tốc độ chi tiêu này, bạn sẽ hoàn toàn nằm trong vùng an toàn của ngân sách tháng. Tiếp tục phát huy nhé! 🚀`,
    timestamp: '2024-02-07T21:00:16',
    type: 'text'
    
  },
  {
    id: 'MSG-10608',
    sessionId: 'SESS-1085',
    sender: 'user',
    content: `Tháng này tôi tiêu hết bao nhiêu rồi?`,
    timestamp: '2024-02-05T16:50:26',
    type: 'text'
    
  },
  {
    id: 'MSG-10609',
    sessionId: 'SESS-1085',
    sender: 'ai',
    content: `Tính đến hôm nay, tổng chi tiêu tháng này của bạn là **6.300.000đ**. So với ngân sách dự kiến, bạn còn lại **4.100.000đ**. Bạn muốn xem chi tiết theo danh mục không?`,
    timestamp: '2024-02-05T16:52:49',
    type: 'text'
    
  },
  {
    id: 'MSG-10610',
    sessionId: 'SESS-1085',
    sender: 'user',
    content: `Có, hiển thị cho tôi`,
    timestamp: '2024-02-05T16:54:10',
    type: 'text'
    
  },
  {
    id: 'MSG-10611',
    sessionId: 'SESS-1085',
    sender: 'ai',
    content: `Dưới đây là cơ cấu chi tiêu của bạn. Có vẻ khoản **Nhà cửa** đang chiếm tỷ trọng lớn nhất (54%).`,
    timestamp: '2024-02-05T16:56:21',
    type: 'pie_chart',
    metadata: { chartData: [{label: 'Nhà cửa', value: 54}, {label: 'Di chuyển', value: 18}, {label: 'Khác', value: 100 - 54 - 18}] }
  },
  {
    id: 'MSG-10612',
    sessionId: 'SESS-1085',
    sender: 'user',
    content: `Cảm ơn nhé, tôi sẽ kìm hãm lại.`,
    timestamp: '2024-02-05T16:58:08',
    type: 'text'
    
  },
  {
    id: 'MSG-10613',
    sessionId: 'SESS-1085',
    sender: 'ai',
    content: `Rất tốt! Tôi có thể đặt nhắc nhở mỗi khi bạn tiêu thêm tiền vào Nhà cửa. Bạn đồng ý chứ?`,
    timestamp: '2024-02-05T17:00:39',
    type: 'action_button',
    metadata: { actions: ['Bật nhắc nhở', 'Không cần'] }
  },
  {
    id: 'MSG-10614',
    sessionId: 'SESS-1085',
    sender: 'system',
    content: `⚠️ Cảnh báo: Bạn đã tiêu vượt 85% ngân sách Di chuyển tháng này.`,
    timestamp: '2024-02-05T16:51:30',
    type: 'budget_warning',
    metadata: { category: 'Di chuyển', limit: 3300000, spent: '2.805.000đ' }
  },
  {
    id: 'MSG-10615',
    sessionId: 'SESS-1085',
    sender: 'user',
    content: `Tôi đã mua những gì mà nhiều vậy?`,
    timestamp: '2024-02-05T16:54:06',
    type: 'text'
    
  },
  {
    id: 'MSG-10616',
    sessionId: 'SESS-1085',
    sender: 'ai',
    content: `Đây là 5 giao dịch gần nhất trong danh mục Di chuyển khiến ngân sách tăng cao. Giao dịch lớn nhất là 2.500.000đ vào ngày 01/02/2024.`,
    timestamp: '2024-02-05T16:56:23',
    type: 'expense_list',
    metadata: { category: 'Di chuyển', limit: 5 }
  },
  {
    id: 'MSG-10617',
    sessionId: 'SESS-1085',
    sender: 'user',
    content: `Chết thật, tôi không để ý.`,
    timestamp: '2024-02-05T16:57:33',
    type: 'text'
    
  },
  {
    id: 'MSG-10618',
    sessionId: 'SESS-1085',
    sender: 'ai',
    content: `Không sao, chúng ta còn 15% ngân sách. Cố gắng ưu tiên các khoản chi thiết yếu nhé. Bạn có muốn xem một số mẹo tiết kiệm Di chuyển không?`,
    timestamp: '2024-02-05T16:59:18',
    type: 'text'
    
  }
];

// --- HELPER FUNCTIONS CHO CHAT UI ---

// Lấy tất cả tin nhắn của một phiên chat, sắp xếp theo thời gian (cũ -> mới)
export const getMessagesBySessionId = (sessionId: string): ChatMessage[] => {
  return mockChatMessages
    .filter(msg => msg.sessionId === sessionId)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
};

// Lấy danh sách các phiên chat gần đây, sắp xếp từ mới đến cũ
export const getRecentSessions = (): ChatSession[] => {
  return [...mockChatSessions].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
};

// Tìm kiếm trong lịch sử chat (từ khóa)
export const searchChatHistory = (keyword: string): ChatMessage[] => {
  const lowerKey = keyword.toLowerCase();
  return mockChatMessages.filter(msg => 
    msg.sender !== 'system' && msg.content.toLowerCase().includes(lowerKey)
  );
};

// Danh sách câu trả lời mẫu của AI phục vụ tương tác thử nghiệm
export const MOCK_AI_REPLIES: string[] = [
  "Số dư khả dụng hiện tại của bạn là 150.500.000 ₫ tại tài khoản thanh toán chính. Trong tuần này, bạn có một khoản thu 4.200.000 ₫ và đã chi tiêu 1.850.000 ₫.",
  "Dựa trên phân tích 30 ngày qua, chi tiêu danh mục 'Ăn uống' của bạn là 6.240.000 ₫, chiếm 34% tổng chi tiêu và đang nằm trong hạn mức ngân sách an toàn.",
  "Với mức thu nhập và lịch sử tín dụng hiện tại, bạn có thể ước tính vay tiêu dùng tín chấp hạn mức 200 triệu đồng với lãi suất ưu đãi từ 8.5%/năm. *Lưu ý: Đây là ước tính tham khảo, quyết định cuối cùng do bộ phận thẩm định.*",
  "Mục tiêu tiết kiệm 'Mua xe mới' của bạn hiện đã đạt 65.000.000 ₫ (76% tiến độ). Nếu duy trì trích lũy 3.500.000 ₫ mỗi tháng, bạn sẽ hoàn thành mục tiêu sớm hơn dự kiến 1 tháng!",
  "Tôi đã kiểm tra các giao dịch gần đây, tài khoản của bạn hoàn toàn an toàn và không có bất thường nào được ghi nhận.",
  "Dự báo dòng tiền tháng tới của bạn duy trì mức thặng dư +18.500.000 ₫. Bạn có muốn trích tự động 5.000.000 ₫ vào sổ tiết kiệm online lãi suất 6.2%/năm không?"
];