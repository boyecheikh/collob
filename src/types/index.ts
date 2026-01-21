export type AppUser = {
  uid: string;
  email: string | null;
  displayName?: string | null;
};

export type Workspace = {
  id?: string;
  ownerId: string;
  title: string;
  createdAt: string;
};
