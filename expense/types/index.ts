// ================= USERS =================
export interface User {
  userid: number;
  username: string;
  emailaddress: string;
  password: string;
  mobileno: string;
  profileimage?: string;
  created: string;
  modified: string;
}

// ================= PEOPLES =================
export interface People {
  peopleid: number;
  peoplecode?: string;
  password: string;
  peoplename: string;
  email: string;
  mobileno: string;
  description?: string;
  userid: number;
  created: string;
  modified: string;
  isactive?: boolean;
}

// ================= CATEGORIES =================
export interface Category {
  categoryid: number;
  categoryname: string;
  logopath?: string;
  isexpense: boolean;
  isincome: boolean;
  isactive: boolean;
  description?: string;
  userid: number;
  created: string;
  modified: string;
  sequence?: number;
}

// ================= SUB CATEGORIES =================
export interface SubCategory {
  subcategoryid: number;
  categoryid: number;
  subcategoryname: string;
  logopath?: string;
  isexpense: boolean;
  isincome: boolean;
  isactive: boolean;
  description?: string;
  userid: number;
  created: string;
  modified: string;
  sequence?: number;
}

// ================= PROJECTS =================
export interface Project {
  projectid: number;
  projectname: string;
  projectlogo?: string;
  projectstartdate?: string;
  projectenddate?: string;
  projectdetail?: string;
  description?: string;
  userid: number;
  created: string;
  modified: string;
  isactive?: boolean;
}

// ================= EXPENSES =================
export interface Expense {
  expenseid: number;
  expensedate: string;
  categoryid?: number;
  subcategoryid?: number;
  peopleid: number;
  projectid?: number;
  amount: number;
  expensedetail?: string;
  attachmentpath?: string;
  description?: string;
  userid: number;
  created: string;
  modified: string;
}

// ================= INCOMES =================
export interface Income {
  incomeid: number;
  incomedate: string;
  categoryid: number;
  subcategoryid: number;
  peopleid: number;
  projectid?: number;
  amount: number;
  incomedetail?: string;
  attachmentpath?: string;
  description?: string;
  userid: number;
  created: string;
  modified: string;
}
