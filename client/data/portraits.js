const _ = null;
const S  = "#D4BCA8"; const Sl = "#B8A090"; const Sc = "#907870";
const E  = "#2A3040"; const M  = "#B09088"; const Hr = "#4A3830";

const wH = "#6B6B78"; const wD = "#4A4A56"; const wL = "#8B8B98";
const wA = "#7A6A52"; const wAd= "#5C4E3A"; const wAl= "#968262";
const wC = "#606878"; const wSw= "#A0A0B0"; const wSd= "#707080";
const wG = "#C8A84E"; const wR = "#6A6A78"; const wRd= "#505060";

const mR = "#4A4A68"; const mD = "#363650"; const mL = "#6A6A88";
const mF = "#6B4A30"; const mFd= "#4A3020"; const mO = "#7AA0C8";
const mOl= "#A0C8E8"; const mG = "#8A80A0"; const mT = "#52526E";

const rC = "#4A4840"; const rCd= "#363430"; const rCl= "#5E5C52";
const rL = "#6A5A48"; const rLd= "#4E4234"; const rLl= "#887860";
const rB = "#B0B0C0"; const rBd= "#808090"; const rSf= "#3A3832";
const rG = "#8A8070";

const WARRIOR_PIXELS = [
  [_,_,_,_,_,_,_,_,_,wR,wR,wR,wR,wR,wR,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,_,wR,wRd,wR,wR,wR,wRd,wR,wR,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,wR,wRd,wR,wR,wR,wR,wR,wRd,wR,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,_,wD,wL,wH,wH,wH,wL,wD,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,wD,wH,wL,wL,wL,wL,wL,wH,wD,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,wD,wH,wL,wH,wH,wG,wH,wH,wL,wH,wD,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,wH,wH,wH,wH,wG,wG,wG,wH,wH,wH,wH,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,wD,wH,wH,wD,wD,wD,wD,wD,wH,wH,wD,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,wD,Hr,S,S,S,S,S,Hr,wD,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,S,Sl,E,E,S,E,E,Sl,S,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,S,Sc,Sc,S,S,S,Sc,Sc,S,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,S,S,S,S,Sl,S,S,S,S,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,S,S,Sl,Sl,S,Sl,Sl,S,S,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,Sl,S,S,M,Sl,M,S,S,Sl,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,_,Sl,S,S,S,S,S,Sl,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,wG,wG,wC,wC,wC,wC,wC,wC,wC,wG,wG,_,_,_,_,_,_,_],
  [_,_,_,_,_,wG,wA,wAl,wC,wC,wC,wC,wC,wC,wC,wAl,wA,wG,_,_,_,_,_,_],
  [_,_,_,_,wSw,wG,wA,wA,wAl,wC,wC,wC,wC,wC,wAl,wA,wA,wG,_,_,_,_,_,_],
  [_,_,_,_,wSw,wAd,wA,wA,wA,wAl,wA,wA,wA,wAl,wA,wA,wA,wAd,_,_,_,_,_,_],
  [_,_,_,_,wSd,wAd,wA,wA,wA,wA,wA,wG,wA,wA,wA,wA,wA,wAd,_,_,_,_,_,_],
  [_,_,_,_,wSw,wAd,wA,wA,wA,wA,wG,wG,wG,wA,wA,wA,wA,wAd,_,_,_,_,_,_],
  [_,_,_,_,wSd,wAd,wA,wA,wA,wA,wA,wG,wA,wA,wA,wA,wA,wAd,_,_,_,_,_,_],
  [_,_,_,_,wSw,wAd,wA,wAl,wA,wA,wA,wA,wA,wA,wA,wAl,wA,wAd,_,_,_,_,_,_],
  [_,_,_,_,wSd,wAd,wAl,wAl,wA,wA,wA,wA,wA,wA,wA,wAl,wAl,wAd,_,_,_,_,_,_],
  [_,_,_,_,wSw,wG,wAd,wAl,wAl,wA,wA,wA,wA,wA,wAl,wAl,wAd,wG,_,_,_,_,_,_],
  [_,_,_,_,wSd,_,wG,wAd,wAl,wAl,wA,wA,wA,wAl,wAl,wAd,wG,_,_,_,_,_,_,_],
  [_,_,_,_,wSw,_,_,wG,wAd,wA,wA,wA,wA,wA,wAd,wG,_,_,_,_,_,_,_,_],
  [_,_,_,_,wSw,_,_,_,wC,wA,wA,wA,wA,wA,wC,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,wSd,_,_,wC,wAd,wA,wA,wA,wA,wA,wAd,wC,_,_,_,_,_,_,_,_],
  [_,_,_,_,wG,_,_,wC,wAd,wAd,wA,wA,wA,wAd,wAd,wC,_,_,_,_,_,_,_,_],
  [_,_,_,_,wG,_,_,wA,wA,wAd,wAd,wAd,wAd,wAd,wA,wA,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,wA,wA,wA,wA,wA,wA,wA,wA,wA,_,_,_,_,_,_,_,_],
];

const MAGE_PIXELS = [
  [_,_,_,_,_,_,_,_,_,_,_,mD,mR,_,_,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,_,_,_,mD,mR,mL,mD,_,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,_,_,mD,mR,mL,mL,mR,mD,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,_,mD,mR,mL,mL,mL,mL,mR,mD,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,mD,mR,mL,mL,mL,mL,mL,mL,mR,mD,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,mD,mR,mL,mR,mR,mR,mR,mR,mL,mR,mD,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,mD,mR,mR,mD,mD,mD,mD,mD,mR,mR,mD,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,mD,mR,mD,mD,mD,mD,mD,mR,mD,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,mD,Hr,S,S,S,S,S,Hr,mD,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,S,Sl,E,E,S,E,E,Sl,S,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,S,Sc,Sc,S,S,S,Sc,Sc,S,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,S,S,S,S,Sl,S,S,S,S,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,S,S,Sl,Sl,S,Sl,Sl,S,S,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,Sl,S,S,M,Sl,M,S,S,Sl,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,_,Sl,S,S,S,S,S,Sl,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,mD,mR,mR,mR,mR,mR,mR,mR,mR,mR,mD,_,_,_,_,_,_,_],
  [_,_,_,_,_,mD,mR,mL,mR,mR,mR,mR,mR,mR,mR,mL,mR,mD,_,_,_,_,_,_],
  [_,_,_,_,mF,mD,mR,mR,mL,mR,mR,mT,mR,mR,mL,mR,mR,mD,_,_,_,_,_,_],
  [_,_,_,_,mF,mD,mR,mR,mR,mL,mR,mR,mR,mL,mR,mR,mR,mD,_,_,_,_,_,_],
  [_,_,_,_,mFd,mD,mR,mR,mR,mR,mR,mT,mR,mR,mR,mR,mR,mD,_,_,_,_,_,_],
  [_,_,_,_,mF,mD,mR,mR,mR,mR,mT,mG,mT,mR,mR,mR,mR,mD,_,_,_,_,_,_],
  [_,_,_,_,mFd,mD,mR,mR,mR,mR,mR,mT,mR,mR,mR,mR,mR,mD,_,_,_,_,_,_],
  [_,_,_,_,mF,mD,mR,mL,mR,mR,mR,mR,mR,mR,mR,mL,mR,mD,_,_,_,_,_,_],
  [_,_,_,_,mFd,mD,mL,mL,mR,mR,mR,mR,mR,mR,mR,mL,mL,mD,_,_,_,_,_,_],
  [_,_,_,_,mF,_,mD,mL,mL,mR,mR,mR,mR,mR,mL,mL,mD,_,_,_,_,_,_,_],
  [_,_,_,mO,mFd,_,_,mD,mR,mL,mR,mR,mR,mL,mR,mD,_,_,_,_,_,_,_,_],
  [_,_,mOl,mO,mF,_,_,_,mD,mR,mR,mR,mR,mR,mD,_,_,_,_,_,_,_,_,_],
  [_,_,_,mO,mF,_,_,mD,mR,mR,mR,mR,mR,mR,mR,mD,_,_,_,_,_,_,_,_],
  [_,_,_,_,mFd,_,_,mD,mR,mL,mR,mR,mR,mL,mR,mD,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,mD,mR,mR,mL,mR,mL,mR,mR,mD,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,mD,mR,mR,mR,mR,mD,mR,mR,mR,mR,mD,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,mD,mR,mR,mR,mD,_,mD,mR,mR,mR,mD,_,_,_,_,_,_,_],
];

const ROGUE_PIXELS = [
  [_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,_,_,rCd,rC,rC,rC,rC,rCd,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,_,rCd,rC,rCl,rCl,rCl,rC,rCd,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,rCd,rC,rCl,rCl,rCl,rCl,rCl,rC,rCd,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,rCd,rC,rCl,rCl,rCl,rCl,rCl,rCl,rCl,rC,rCd,_,_,_,_,_,_,_],
  [_,_,_,_,_,rCd,rC,rCl,rC,rC,rCd,rCd,rCd,rC,rCl,rC,rCd,_,_,_,_,_,_,_],
  [_,_,_,_,_,rCd,rC,rC,rCd,rCd,rCd,rCd,rCd,rCd,rC,rC,rCd,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,rCd,rC,rCd,rCd,rCd,rCd,rCd,rCd,rC,rCd,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,rCd,Hr,S,S,S,S,S,Hr,rCd,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,S,Sl,E,E,S,E,E,Sl,S,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,S,Sc,Sc,S,S,S,Sc,Sc,S,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,S,S,S,S,Sl,S,S,S,S,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,rSf,rSf,rSf,rSf,rSf,rSf,rSf,rSf,rSf,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,rCd,rSf,rSf,rSf,rSf,rSf,rSf,rSf,rCd,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,_,rCd,rSf,rSf,rSf,rSf,rSf,rCd,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,rCd,rC,rL,rL,rL,rL,rL,rL,rL,rC,rCd,_,_,_,_,_,_,_],
  [_,_,_,_,_,rCd,rL,rLl,rL,rL,rL,rL,rL,rL,rL,rLl,rL,rCd,_,_,_,_,_,_],
  [_,_,_,_,rB,rCd,rL,rL,rLl,rL,rL,rL,rL,rL,rLl,rL,rL,rCd,_,_,_,_,_,_],
  [_,_,_,_,rB,rLd,rL,rL,rL,rLl,rL,rL,rL,rLl,rL,rL,rL,rLd,_,_,_,_,_,_],
  [_,_,_,_,rBd,rLd,rL,rL,rL,rL,rL,rG,rL,rL,rL,rL,rL,rLd,_,_,_,_,_,_],
  [_,_,_,_,rB,rLd,rL,rL,rL,rL,rG,rG,rG,rL,rL,rL,rL,rLd,_,_,_,_,_,_],
  [_,_,_,_,rBd,rLd,rL,rL,rL,rL,rL,rG,rL,rL,rL,rL,rL,rLd,_,_,_,_,_,_],
  [_,_,_,_,rB,rLd,rL,rLl,rL,rL,rL,rL,rL,rL,rL,rLl,rL,rLd,_,_,_,_,_,_],
  [_,_,_,_,rBd,rLd,rLl,rLl,rL,rL,rL,rL,rL,rL,rL,rLl,rLl,rLd,_,_,_,_,_,_],
  [_,_,_,_,rB,rCd,rLd,rLl,rLl,rL,rL,rL,rL,rL,rLl,rLl,rLd,rCd,_,_,_,_,_,_],
  [_,_,_,_,rBd,_,rCd,rLd,rLl,rLl,rL,rL,rL,rLl,rLl,rLd,rCd,_,_,_,_,_,_,_],
  [_,_,_,_,rB,_,_,rCd,rLd,rL,rL,rL,rL,rL,rLd,rCd,_,_,_,_,_,_,_,_],
  [_,_,_,_,rB,_,_,_,rC,rL,rL,rL,rL,rL,rC,_,_,_,_,_,_,_,_,_],
  [_,_,_,_,rBd,_,_,rC,rLd,rL,rL,rL,rL,rL,rLd,rC,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,rC,rLd,rLd,rL,rL,rL,rLd,rLd,rC,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,rL,rL,rLd,rLd,rLd,rLd,rLd,rL,rL,_,_,_,_,_,_,_,_],
  [_,_,_,_,_,_,_,rL,rL,rL,rL,rL,rL,rL,rL,rL,_,_,_,_,_,_,_,_],
];

export const CLASS_PORTRAITS = {
  warrior: WARRIOR_PIXELS,
  mage: MAGE_PIXELS,
  rogue: ROGUE_PIXELS,
};
