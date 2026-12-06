(function () {
  'use strict';

  var STEEL_DENSITY_KG_M3 = 7850;
  var DENSITIES = { steel: 7850, stainless: 7930, aluminum: 2700, copper: 8960, brass: 8500, bronze: 8800,
    stainless316: 7980, galvanized: 7850, castiron: 7200, ductile: 7100, zinc: 7140, lead: 11340, titanium: 4500, nickel: 8900, tin: 7280, magnesium: 1740 };
  var KG_PER_LB = 0.45359237;
  var METERS_PER_FOOT = 0.3048;
  var MM_PER_INCH = 25.4;

  function isPositive(value) {
    return Number.isFinite(value) && value > 0;
  }

  function profileKgPerM(profile) {
    if (Number.isFinite(profile.kgPerM) && profile.kgPerM > 0) return profile.kgPerM;
    if (Number.isFinite(profile.weightLbFt) && profile.weightLbFt > 0) {
      return profile.weightLbFt * KG_PER_LB / METERS_PER_FOOT;
    }
    return null;
  }

  function calculateItem(item, profileById) {
    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      return { valid: false, error: 'quantity' };
    }

    var kilograms;
    var massPerMeter;
    if (item.type === 'profile') {
      var profile = profileById[item.profileId];
      massPerMeter = profile && profileKgPerM(profile);
      if (!massPerMeter) return { valid: false, error: 'profile' };
      if (!isPositive(item.lengthM)) return { valid: false, error: 'length' };
      kilograms = massPerMeter * item.lengthM * item.quantity;
    } else if (item.type === 'plate') {
      if (!isPositive(item.widthMm) || !isPositive(item.lengthMm) || !isPositive(item.thicknessMm)) {
        return { valid: false, error: 'dimensions' };
      }
      kilograms = item.widthMm * item.lengthMm * item.thicknessMm
        * (DENSITIES[item.material] || STEEL_DENSITY_KG_M3) / 1000000000 * item.quantity;
      massPerMeter = kilograms / item.quantity / (item.lengthMm / 1000);
    } else {
      var areaMm2;
      if (item.type === 'tube') {
        if (!isPositive(item.widthMm) || !isPositive(item.heightMm) || !isPositive(item.thicknessMm)
          || item.thicknessMm * 2 >= Math.min(item.widthMm, item.heightMm)) {
          return { valid: false, error: 'dimensions' };
        }
        var t = item.thicknessMm;
        var outerRadius = t <= 6 ? 2 * t : t <= 10 ? 2.5 * t : 3 * t;
        outerRadius = Math.min(outerRadius, Math.min(item.widthMm, item.heightMm) / 2);
        var innerRadius = Math.max(0, outerRadius - t);
        areaMm2 = 2 * t * (item.widthMm + item.heightMm - 2 * t)
          - (4 - Math.PI) * (outerRadius * outerRadius - innerRadius * innerRadius);
      } else if (item.type === 'pipe') {
        if (!isPositive(item.diameterMm) || !isPositive(item.thicknessMm)
          || item.thicknessMm * 2 >= item.diameterMm) {
          return { valid: false, error: 'dimensions' };
        }
        var innerDiameter = item.diameterMm - 2 * item.thicknessMm;
        areaMm2 = Math.PI / 4 * (item.diameterMm ** 2 - innerDiameter ** 2);
      } else if (item.type === 'roundBar') {
        if (!isPositive(item.diameterMm)) return { valid: false, error: 'dimensions' };
        areaMm2 = Math.PI * item.diameterMm ** 2 / 4;
      } else if (item.type === 'angle') {
        if (!isPositive(item.legAMm) || !isPositive(item.legBMm) || !isPositive(item.thicknessMm)
          || item.thicknessMm >= Math.min(item.legAMm, item.legBMm)) {
          return { valid: false, error: 'dimensions' };
        }
        areaMm2 = item.thicknessMm * (item.legAMm + item.legBMm - item.thicknessMm);
      } else if (item.type === 'channel') {
        if (!isPositive(item.heightMm) || !isPositive(item.widthMm)
          || !isPositive(item.webThicknessMm) || !isPositive(item.flangeThicknessMm)
          || item.webThicknessMm > item.widthMm || item.flangeThicknessMm * 2 >= item.heightMm) {
          return { valid: false, error: 'dimensions' };
        }
        areaMm2 = item.heightMm * item.webThicknessMm
          + 2 * (item.widthMm - item.webThicknessMm) * item.flangeThicknessMm;
      } else {
        return { valid: false, error: 'profile' };
      }

      if (!isPositive(item.lengthM)) return { valid: false, error: 'length' };
      massPerMeter = areaMm2 / 1000000 * (DENSITIES[item.material] || STEEL_DENSITY_KG_M3);
      kilograms = massPerMeter * item.lengthM * item.quantity;
    }

    if (!Number.isFinite(kilograms) || kilograms <= 0 || !Number.isFinite(massPerMeter)) {
      return { valid: false, error: 'dimensions' };
    }
    return { valid: true, kilograms: kilograms, kgPerM: massPerMeter };
  }

  window.SteelCalculator = {
    steelDensityKgM3: STEEL_DENSITY_KG_M3,
    densities: DENSITIES,
    kgPerLb: KG_PER_LB,
    metersPerFoot: METERS_PER_FOOT,
    millimetersPerInch: MM_PER_INCH,
    profileKgPerM: profileKgPerM,
    calculateItem: calculateItem
  };
})();
