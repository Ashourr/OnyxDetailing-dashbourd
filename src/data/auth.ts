export interface AdminAccount {
  name: string;
  email: string;
  password: string;
  role: string;
}

export const DEFAULT_ADMIN_ACCOUNT: AdminAccount = {
  name: "مدير أونيكس",
  email: "admin@onyxdetailing.com",
  password: "admin123",
  role: "Admin",
};
