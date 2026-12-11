export interface MockUser {
  id: string;
  fullName: string;
  email: string;
  profilePhoto: string | null;
}

export const mockUser: MockUser = {
  id: "user-001",
  fullName: "Ayesha Khan",
  email: "ayesha.khan@example.com",
  profilePhoto: null,
};