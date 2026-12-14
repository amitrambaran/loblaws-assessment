/** Shape of a product as returned by the Fake Store API. */
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

/**
 * Rich content blocks inserted into the product grid. Each block type is a
 * member of this discriminated union, so adding a type means adding a member
 * here and a case in <RichContentBlock>.
 */
interface RichContentBase {
  id: string;
  /** 1-based product row this block renders after (1 = between rows 1 and 2). */
  afterRow: number;
}

export interface TextBannerContent extends RichContentBase {
  type: "textBanner";
  heading: string;
  body?: string;
}

export type RichContent = TextBannerContent;
