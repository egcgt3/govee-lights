export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  city: string;
  service: string;
  homeType: string;
  message: string;
};

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<keyof ContactValues, string>>;
  values?: ContactValues;
};

export const serviceOptions = [
  "Permanent roofline lights",
  "Outdoor string lights",
  "Pathway & garden lights",
  "Wall & flood lights",
  "Holiday lighting package",
  "Not sure yet — help me decide",
];

export const homeTypeOptions = [
  "Single story",
  "Two story",
  "Three+ story",
  "Townhome / condo",
  "Commercial",
];
