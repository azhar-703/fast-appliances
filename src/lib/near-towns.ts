import { JOB_PHOTOS as J, corrected, type JobPhoto } from "./job-photos";

// Our main towns: a photo from one of our jobs at the top of the
// page, and the towns that really are next door. Other areas keep the full list of areas.
export const NEAR_TOWNS: Record<string, { photo: JobPhoto; nearby: string[] }> = {
  stanwell: { photo: corrected(J.boschIntegratedWasher), nearby: ["staines-upon-thames", "ashford", "feltham-hounslow", "west-drayton", "hounslow", "sunbury-shepperton"] },
  "staines-upon-thames": { photo: corrected(J.stovesRangeCooker), nearby: ["stanwell", "ashford", "egham-windsor-slough", "sunbury-shepperton", "feltham-hounslow", "west-drayton"] },
  ashford: { photo: corrected(J.americanFridgeFreezer), nearby: ["stanwell", "staines-upon-thames", "feltham-hounslow", "sunbury-shepperton", "hounslow", "twickenham"] },
  "feltham-hounslow": { photo: corrected(J.boschTumbleDryer), nearby: ["hounslow", "ashford", "stanwell", "sunbury-shepperton", "twickenham", "isleworth"] },
  hounslow: { photo: corrected(J.ceramicHob), nearby: ["feltham-hounslow", "isleworth", "southall", "hayes", "twickenham", "stanwell"] },
  "sunbury-shepperton": { photo: corrected(J.integratedDishwasher), nearby: ["ashford", "staines-upon-thames", "feltham-hounslow", "stanwell", "twickenham", "hounslow"] },
  "egham-windsor-slough": { photo: corrected(J.ceramicHob), nearby: ["staines-upon-thames", "windsor", "ascot-sunningdale", "stanwell", "ashford", "datchet-langley-wraysbury"] },
  windsor: { photo: corrected(J.stovesRangeCooker), nearby: ["datchet-langley-wraysbury", "slough", "egham-windsor-slough", "ascot-sunningdale", "maidenhead", "staines-upon-thames"] },
  "datchet-langley-wraysbury": { photo: corrected(J.integratedDishwasher), nearby: ["windsor", "slough", "stanwell", "staines-upon-thames", "egham-windsor-slough", "west-drayton"] },
  "ascot-sunningdale": { photo: corrected(J.americanFridgeFreezer), nearby: ["egham-windsor-slough", "windsor", "wokingham-bracknell", "staines-upon-thames", "camberley-farnborough", "maidenhead"] },
  ealing: { photo: corrected(J.boschIntegratedWasher), nearby: ["hanwell-ealing", "brentford", "greenford-northolt", "chiswick", "southall", "isleworth"] },
  "hanwell-ealing": { photo: corrected(J.ceramicHob), nearby: ["ealing", "southall", "greenford-northolt", "brentford", "isleworth", "hayes"] },
  isleworth: { photo: corrected(J.ceramicHob), nearby: ["hounslow", "brentford", "twickenham", "feltham-hounslow", "ealing", "richmond"] },
  brentford: { photo: corrected(J.aegIntegratedWasher), nearby: ["isleworth", "ealing", "chiswick", "hounslow", "richmond", "hanwell-ealing"] },
  ruislip: { photo: corrected(J.boschIntegratedWasher), nearby: ["uxbridge", "harrow", "greenford-northolt", "hayes", "west-drayton", "wembley"] },
  "greenford-northolt": { photo: corrected(J.boschTumbleDryer), nearby: ["southall", "hayes", "ealing", "ruislip", "harrow", "wembley"] },
  hayes: { photo: corrected(J.aegIntegratedWasher), nearby: ["west-drayton", "southall", "uxbridge", "hounslow", "hanwell-ealing", "stanwell"] },
  southall: { photo: corrected(J.stovesRangeCooker), nearby: ["hayes", "hanwell-ealing", "hounslow", "west-drayton", "uxbridge", "isleworth"] },
  uxbridge: { photo: corrected(J.integratedDishwasher), nearby: ["west-drayton", "hayes", "southall", "gerrards-cross-beaconsfield", "harrow", "stanwell"] },
  reading: { photo: corrected(J.boschIntegratedWasher), nearby: ["wokingham-bracknell", "maidenhead", "henley-on-thames", "newbury-thatcham", "basingstoke", "ascot-sunningdale"] },
  "high-wycombe": { photo: corrected(J.ceramicHob), nearby: ["gerrards-cross-beaconsfield", "amersham-chesham", "princes-risborough-stokenchurch", "maidenhead", "henley-on-thames", "slough"] },
  "west-drayton": { photo: corrected(J.americanFridgeFreezer), nearby: ["hayes", "uxbridge", "stanwell", "southall", "hounslow", "staines-upon-thames"] },
};
