export interface NoticeEntry {
  code: string;
  label: string;
  description: string;
}

export const NOTICE_CATALOG: NoticeEntry[] = [
  {
    code: "CP2000",
    label: "CP2000",
    description: "Proposed changes to your tax return based on income or payments reported by third parties",
  },
  {
    code: "CP14",
    label: "CP14",
    description: "You owe money on unpaid taxes — first notice of balance due",
  },
  {
    code: "CP503",
    label: "CP503",
    description: "Second reminder that you have a balance due",
  },
  {
    code: "CP504",
    label: "CP504",
    description: "Final notice before the IRS intends to levy your state tax refund",
  },
  {
    code: "LT11",
    label: "LT11",
    description: "Final notice of intent to levy and your right to a hearing",
  },
  {
    code: "Letter 1058",
    label: "Letter 1058",
    description: "Final notice — right to request a Collection Due Process hearing",
  },
  {
    code: "Letter 2205-A",
    label: "Letter 2205-A",
    description: "Audit/examination of your tax return has been selected",
  },
  {
    code: "Letter 2202",
    label: "Letter 2202",
    description: "Request for extension of statute of limitations on assessment",
  },
];
