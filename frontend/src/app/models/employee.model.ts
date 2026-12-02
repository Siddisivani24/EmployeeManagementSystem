export interface Department {
  id: number;
  name: string;
}

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  jobTitle: string;
  salary: number;
  dateOfJoining: string;
  departmentId: number;
  departmentName: string;
}

export interface SaveEmployee {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  jobTitle: string;
  salary: number;
  dateOfJoining: string;
  departmentId: number;
}
