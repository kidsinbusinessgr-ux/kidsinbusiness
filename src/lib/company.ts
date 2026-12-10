// Legal details shown in /privacy. Fill them in once the company exists
// (name, ΑΦΜ, ΓΕΜΗ, address). Empty fields are simply not shown.
// Keep in step with src/lib/company.ts in the Buddy repo.
export const COMPANY = {
  legalName: "", // e.g. «Kids in Business Ι.Κ.Ε.»
  vatNumber: "", // Α.Φ.Μ.
  gemiNumber: "", // αριθμός Γ.Ε.ΜΗ.
  address: "", // street, number, postcode, city
};

export function companyLine(): string {
  return [
    COMPANY.legalName,
    COMPANY.vatNumber && `Α.Φ.Μ. ${COMPANY.vatNumber}`,
    COMPANY.gemiNumber && `Γ.Ε.ΜΗ. ${COMPANY.gemiNumber}`,
    COMPANY.address && `έδρα: ${COMPANY.address}`,
  ]
    .filter(Boolean)
    .join(", ");
}
