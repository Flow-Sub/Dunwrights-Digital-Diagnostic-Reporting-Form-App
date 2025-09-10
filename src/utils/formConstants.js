export const SECTIONS = [
  { id: 1, title: "Header & Client Details", required: true },
  { id: 2, title: "Fault Condition – Test Results", required: true },
  { id: 3, title: "Solar Section", required: false },
  { id: 4, title: "Battery System", required: false },
  { id: 5, title: "Motor Section", required: false },
  { id: 6, title: "Tenancy Section", required: false },
  { id: 7, title: "Smoke Alarm Section", required: false },
  { id: 8, title: "Signature & Completion", required: true },
];

export const BATTERY_TYPE_OPTIONS = [
  { label: "Lithium", value: "lithium" },
  { label: "Lead Acid", value: "lead_acid" },
  { label: "Gel", value: "gel" },
];

export const BATTERY_CONDITION_OPTIONS = [
  { label: "Good", value: "good" },
  { label: "Fair", value: "fair" },
  { label: "Weak", value: "weak" },
  { label: "Fail", value: "fail" },
];

export const SAFETY_DEVICE_OPTIONS = [
  { label: "Safety beam 1", value: "safety_beam_1" },
  { label: "Safety beam 2", value: "safety_beam_2" },
  { label: "Loop detector 1", value: "loop_detector_1" },
  { label: "Loop detector 2", value: "loop_detector_2" },
  { label: "Safety Edge", value: "safety_edge" },
  { label: "Other", value: "other" },
];
