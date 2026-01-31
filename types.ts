
export type ProductCategory = 'Credit Cards' | 'Personal Loans' | 'Mortgages' | 'Investments' | 'Insurance';

export interface FinancialProduct {
  id: number;
  name: string;
  institution: string;
  description: string;
  category: ProductCategory;
  imageUrl: string;
  promoted: boolean;
  applyUrl: string;
  keyFeatures: string[];

  // Category-specific fields
  annualFee?: number; // For Credit Cards
  rewardRate?: string; // For Credit Cards
  cardImageUrl?: string; // For AI-generated card background

  interestRate?: string; // For Loans/Mortgages
  maxLoanAmount?: number; // For Loans/Mortgages
  tenure?: string; // For Loans/Mortgages

  expectedReturn?: string; // For Investments
  riskLevel?: 'Low' | 'Medium' | 'High'; // For Investments
  minInvestment?: number; // For Investments
}