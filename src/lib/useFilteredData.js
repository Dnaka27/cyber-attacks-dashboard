import { useMemo } from "react";
import rawData from "../data/data.json";
import { useFilters } from "../context/FilterContext";

export const ALL_ATTACK_VECTORS = [
  ...new Set(rawData.map((r) => r.attack_vector_primary)),
].sort();

export const ALL_SECTORS = [...new Set(rawData.map((r) => r.industry_name))].sort();

export const ALL_QUALITY_GRADES = ["Gold", "Silver", "Bronze"];

export const ALL_COUNTRIES = [...new Set(rawData.map((r) => r.country_name))].sort();

/**
 * Central filtering hook.
 * Empty arrays in attackVectors/sectors/qualityGrades/countries = "all selected".
 * `ignoreCountries` skips the country filter (the globe needs every country to draw markers).
 */
export function useFilteredData({ ignoreCountries = false } = {}) {
  const { attackVectors, sectors, qualityGrades, publicOnly, yearRange, countries } =
    useFilters();

  return useMemo(() => {
    return rawData.filter((row) => {
      if (attackVectors.length && !attackVectors.includes(row.attack_vector_primary))
        return false;
      if (sectors.length && !sectors.includes(row.industry_name)) return false;
      if (qualityGrades.length && !qualityGrades.includes(row.quality_grade)) return false;
      if (publicOnly && !row.is_public_company) return false;
      if (row.year < yearRange[0] || row.year > yearRange[1]) return false;
      if (!ignoreCountries && countries.length && !countries.includes(row.country_name))
        return false;
      return true;
    });
  }, [attackVectors, sectors, qualityGrades, publicOnly, yearRange, countries, ignoreCountries]);
}
