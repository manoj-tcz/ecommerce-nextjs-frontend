export type EcommercePage = {
  slug: string;
  title: string;
  subtitle: string;
  cta: string;
  highlights: string[];
};

export const ecommercePages: EcommercePage[] = [
  {
    slug: "shop",
    title: "Shop All Products",
    subtitle: "Discover the full catalog with curated picks for every style and budget.",
    cta: "Browse products",
    highlights: [
      "Explore over 500 products across fashion, electronics, and accessories.",
      "Use filters for size, color, rating, and delivery speed.",
      "Compare products side-by-side before making your final choice.",
    ],
  },
  {
    slug: "category-men",
    title: "Men's Collection",
    subtitle: "Tailored essentials, sneakers, and accessories built for everyday wear.",
    cta: "Shop men",
    highlights: [
      "Premium basics and streetwear inspired by seasonal trends.",
      "Smart-fit denim, performance tees, and all-day comfort sneakers.",
      "New capsule drops every month with limited stock availability.",
    ],
  },
  {
    slug: "category-women",
    title: "Women's Collection",
    subtitle: "Fresh arrivals featuring premium fabrics, bold colors, and modern fits.",
    cta: "Shop women",
    highlights: [
      "Handpicked styles designed for workdays and weekend looks.",
      "Flowy dresses, minimalist sets, and timeless wardrobe staples.",
      "Inclusive size range with fit guides for confident shopping.",
    ],
  },
  {
    slug: "category-kids",
    title: "Kids' Collection",
    subtitle: "Comfort-first outfits, playful designs, and durable materials for active days.",
    cta: "Shop kids",
    highlights: [
      "Colorful everyday wear for toddlers, kids, and pre-teens.",
      "Soft, skin-friendly materials and easy-care fabrics.",
      "Value packs and seasonal bundles for fast-growing children.",
    ],
  },
  {
    slug: "product-listing",
    title: "Product Listing",
    subtitle: "Filter by category, price, and ratings to quickly find what you need.",
    cta: "Use filters",
    highlights: [
      "Sort by popularity, newest, low price, or highest rating.",
      "Apply dynamic filters without losing your search results.",
      "View detailed product cards with quick-add and wishlisting.",
    ],
  },
  {
    slug: "product-details",
    title: "Product Details",
    subtitle: "View sizes, color options, shipping estimates, and detailed specifications.",
    cta: "Select options",
    highlights: [
      "Zoom-enabled image gallery with fabric and finish closeups.",
      "Clear size chart, material details, and care instructions.",
      "Real buyer reviews and verified fit recommendations.",
    ],
  },
  {
    slug: "new-arrivals",
    title: "New Arrivals",
    subtitle: "Stay ahead with the latest launches updated weekly across top categories.",
    cta: "See what's new",
    highlights: [
      "Weekly drops include limited editions and first-access items.",
      "Get notified for restocks and upcoming product launches.",
      "Preview curated looks built around the latest arrivals.",
    ],
  },
  {
    slug: "best-sellers",
    title: "Best Sellers",
    subtitle: "Top-rated products trusted by thousands of customers and repeat buyers.",
    cta: "View best sellers",
    highlights: [
      "Most purchased items ranked by customer demand.",
      "Backed by top reviews and high reorder rates.",
      "Fast-shipping tags for products available in local warehouses.",
    ],
  },
  {
    slug: "sale",
    title: "Sale & Offers",
    subtitle: "Limited-time discounts and bundles that help you save on your next order.",
    cta: "Grab deals",
    highlights: [
      "Flash deals with countdown timers on selected categories.",
      "Bundle discounts for multi-item purchases and combo packs.",
      "Extra savings with loyalty points and member-only coupons.",
    ],
  },
  {
    slug: "cart",
    title: "Shopping Cart",
    subtitle: "Review selected items, update quantities, and apply promo codes in one place.",
    cta: "Review cart",
    highlights: [
      "Edit quantities instantly while viewing updated totals.",
      "Apply gift cards and promotional codes before checkout.",
      "See shipping estimates based on selected delivery location.",
    ],
  },
  {
    slug: "checkout",
    title: "Checkout",
    subtitle: "Fast, secure checkout with shipping methods and delivery date estimates.",
    cta: "Proceed to checkout",
    highlights: [
      "Guest checkout available for faster one-time purchases.",
      "Address validation helps avoid shipping delays.",
      "Order summary stays visible throughout the checkout process.",
    ],
  },
  {
    slug: "payment",
    title: "Payment",
    subtitle: "Pay with cards, wallets, or COD while keeping transactions protected.",
    cta: "Choose payment",
    highlights: [
      "Secure payment gateway with end-to-end encryption.",
      "Support for UPI, cards, wallets, and cash on delivery.",
      "Saved payment methods available for returning customers.",
    ],
  },
  {
    slug: "order-confirmation",
    title: "Order Confirmation",
    subtitle: "Get an order summary, invoice details, and delivery timeline instantly.",
    cta: "View confirmation",
    highlights: [
      "Order ID, items, and payment status shown immediately.",
      "Downloadable invoice and shipment details in one place.",
      "Track delivery progress from warehouse to doorstep.",
    ],
  },
  {
    slug: "my-account",
    title: "My Account",
    subtitle: "Manage profile details, saved addresses, and account preferences easily.",
    cta: "Manage account",
    highlights: [
      "Update profile details and communication preferences.",
      "Save multiple addresses for home, office, and gifting.",
      "Review purchase history and reorder favorites quickly.",
    ],
  },
  {
    slug: "wishlist",
    title: "Wishlist",
    subtitle: "Save your favorite products now and move them to cart anytime.",
    cta: "See wishlist",
    highlights: [
      "Organize saved items into personal collections.",
      "Get alerts when wishlisted products go on sale.",
      "Share your wishlist with friends and family.",
    ],
  },
  {
    slug: "track-order",
    title: "Track Order",
    subtitle: "Follow package movement with real-time shipping and delivery updates.",
    cta: "Track package",
    highlights: [
      "Live shipment timeline with location checkpoints.",
      "Delivery date updates based on carrier data.",
      "Instant support link if tracking status is delayed.",
    ],
  },
  {
    slug: "about",
    title: "About Us",
    subtitle: "Learn about our story, sustainability efforts, and customer-first values.",
    cta: "Read our story",
    highlights: [
      "Founded to simplify modern online shopping experiences.",
      "Committed to ethical sourcing and responsible packaging.",
      "Focused on fast support and long-term customer trust.",
    ],
  },
  {
    slug: "contact",
    title: "Contact",
    subtitle: "Reach support by email or phone for help with orders, returns, and billing.",
    cta: "Contact support",
    highlights: [
      "Support team available Monday to Saturday, 9 AM to 8 PM.",
      "Dedicated help for order edits, returns, and refunds.",
      "Average first response time under 30 minutes during business hours.",
    ],
  },
  {
    slug: "food-blog",
    title: "Food Blog",
    subtitle: "Explore trending recipes, chef stories, and healthy meal inspirations.",
    cta: "Read food blog",
    highlights: [
      "Weekly recipes with quick ingredients and cooking tips.",
      "Restaurant-style plating ideas for home kitchens.",
      "Nutrition-friendly meal plans for busy weekdays.",
    ],
  },
  {
    slug: "faq",
    title: "FAQ",
    subtitle: "Quick answers for shipping, exchanges, payments, and product care.",
    cta: "Read FAQs",
    highlights: [
      "Find answers for shipping timelines and delivery charges.",
      "Understand return windows and exchange eligibility rules.",
      "Learn payment, cancellation, and refund processing steps.",
    ],
  },
];
