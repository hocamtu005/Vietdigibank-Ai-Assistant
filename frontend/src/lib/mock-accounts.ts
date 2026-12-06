// Mock Accounts for VietDigiBank
// Dùng để giả lập đăng nhập và phân quyền (RBAC) ở Frontend.

export type Role = 'customer' | 'ops' | 'compliance' | 'system_admin';

export interface MockUser {
  id: string;
  username: string;
  password?: string; // Chỉ dùng cho mock login
  fullName: string;
  email: string;
  roles: Role[];
  avatarUrl?: string;
}

export const MOCK_USERS: MockUser[] = [
  // ==========================================
  // 1. KHÁCH HÀNG (CUSTOMER)
  // ==========================================
  {
    id: 'usr_cust_01',
    username: 'customer',
    password: '123456',
    fullName: 'Nguyễn Minh Anh',
    email: 'minhanh.nguyen@email.com',
    roles: ['customer'],
  },
  {
    id: 'usr_cust_02',
    username: 'customer2',
    password: '123456',
    fullName: 'Trần Văn Bình',
    email: 'binh.tran@email.com',
    roles: ['customer'],
  },

  // ==========================================
  // 2. NHÂN VIÊN VẬN HÀNH (BANK OPS)
  // ==========================================
  {
    id: 'usr_ops_01',
    username: 'ops',
    password: '123456',
    fullName: 'Lê Thị Ops',
    email: 'ops@vietdigibank.com',
    roles: ['ops'],
  },

  // ==========================================
  // 3. CÁN BỘ TUÂN THỦ (COMPLIANCE)
  // ==========================================
  {
    id: 'usr_comp_01',
    username: 'compliance',
    password: '123456',
    fullName: 'Phạm Văn Compliance',
    email: 'compliance@vietdigibank.com',
    roles: ['compliance'],
  },

  // ==========================================
  // 4. QUẢN TRỊ HỆ THỐNG (SYSTEM ADMIN)
  // ==========================================
  {
    id: 'usr_admin_01',
    username: 'admin',
    password: '123456',
    fullName: 'Hoàng Thị System Admin',
    email: 'admin@vietdigibank.com',
    roles: ['system_admin'],
  },

  // ==========================================
  // 5. TÀI KHOẢN ĐA QUYỀN (MULTI-ROLE)
  // Dùng để test trường hợp 1 người có nhiều role (ACC-04)
  // ==========================================
  {
    id: 'usr_super_01',
    username: 'superadmin',
    password: '123456',
    fullName: 'Nguyễn Văn Super',
    email: 'super@vietdigibank.com',
    roles: ['ops', 'compliance', 'system_admin'], // Có quyền của cả 3
  },
];

// Helper function để lấy user theo username (dùng cho mock login)
export const getUserByUsername = (username: string) => {
  return MOCK_USERS.find((u) => u.username === username);
};