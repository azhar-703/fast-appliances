import { JOB_PHOTOS as J, corrected, type JobPhoto } from "./job-photos";

// The towns closest to our Stanwell base: a photo from one of our jobs at the top of the
// page, and the towns that really are next door. Other areas keep the full list of areas.
export const NEAR_TOWNS: Record<string, { photo: JobPhoto; nearby: string[] }> = {
  stanwell: { photo: corrected(J.boschIntegratedWasher), nearby: ["staines-upon-thames", "ashford", "feltham-hounslow", "west-drayton", "hounslow", "sunbury-shepperton"] },
  "staines-upon-thames": { photo: corrected(J.stovesRangeCooker), nearby: ["stanwell", "ashford", "egham-windsor-slough", "sunbury-shepperton", "feltham-hounslow", "west-drayton"] },
  ashford: { photo: corrected(J.americanFridgeFreezer), nearby: ["stanwell", "staines-upon-thames", "feltham-hounslow", "sunbury-shepperton", "hounslow", "twickenham"] },
  "feltham-hounslow": { photo: corrected(J.boschTumbleDryer), nearby: ["hounslow", "ashford", "stanwell", "sunbury-shepperton", "twickenham", "isleworth"] },
  hounslow: { photo: corrected(J.ceramicHob), nearby: ["feltham-hounslow", "isleworth", "southall", "hayes", "twickenham", "stanwell"] },
  "sunbury-shepperton": { photo: corrected(J.integratedDishwasher), nearby: ["ashford", "staines-upon-thames", "feltham-hounslow", "stanwell", "twickenham", "hounslow"] },
  "egham-windsor-slough": { photo: corrected(J.ceramicHob), nearby: ["staines-upon-thames", "stanwell", "ashford", "windsor", "slough", "sunbury-shepperton"] },
  hayes: { photo: corrected(J.aegIntegratedWasher), nearby: ["west-drayton", "southall", "uxbridge", "hounslow", "hanwell-ealing", "stanwell"] },
  southall: { photo: corrected(J.stovesRangeCooker), nearby: ["hayes", "hanwell-ealing", "hounslow", "west-drayton", "uxbridge", "isleworth"] },
  uxbridge: { photo: corrected(J.integratedDishwasher), nearby: ["west-drayton", "hayes", "southall", "gerrards-cross-beaconsfield", "harrow", "stanwell"] },
  "west-drayton": { photo: corrected(J.americanFridgeFreezer), nearby: ["hayes", "uxbridge", "stanwell", "southall", "hounslow", "staines-upon-thames"] },
};
